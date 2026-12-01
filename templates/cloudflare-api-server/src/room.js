import { DurableObject } from "cloudflare:workers";

const ID_ATTEMPTS = 20;
const RATE_LIMIT = 20;
const RATE_PERIOD_MS = 10_000;

export class Room extends DurableObject {
  // Workers の Rate Limiting の binding で数えないのは、拠点内のインスタンスごとに数えるので本番では上限の 10 倍以上を受け付けたため
  #recent = new Map();

  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS config (
        singleton INTEGER PRIMARY KEY CHECK (singleton = 1),
        capacity INTEGER NOT NULL,
        expires_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS members (
        id TEXT PRIMARY KEY,
        secret TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        revoked_at INTEGER
      );
      CREATE TABLE IF NOT EXISTS hits (
        id TEXT NOT NULL,
        route TEXT NOT NULL,
        first_at INTEGER NOT NULL,
        count INTEGER NOT NULL,
        PRIMARY KEY (id, route)
      );
    `);
  }

  open(capacity, expiresAt) {
    this.sql.exec(
      `INSERT INTO config (singleton, capacity, expires_at) VALUES (1, ?, ?)
       ON CONFLICT (singleton) DO UPDATE SET capacity = excluded.capacity, expires_at = excluded.expires_at`,
      capacity,
      expiresAt,
    );
    return configView(this.#config());
  }

  register() {
    const config = this.#config();
    if (!config) return { error: "unknown_room" };
    if (config.expires_at <= Date.now()) return { error: "expired" };
    const issued = this.sql.exec("SELECT COUNT(*) AS n FROM members").one().n;
    if (issued >= config.capacity) return { error: "full" };

    const secret = randomBase64Url(32);
    // 表示用の短い ID なので衝突しうる。主キーの制約で弾かれたら引き直す
    for (let i = 0; i < ID_ATTEMPTS; i++) {
      const id = randomHex(2);
      const inserted = this.sql.exec(
        "INSERT INTO members (id, secret, created_at) VALUES (?, ?, ?) ON CONFLICT DO NOTHING",
        id,
        secret,
        Date.now(),
      ).rowsWritten;
      if (inserted > 0) return { id, secret };
    }
    return { error: "full" };
  }

  authorizeAndRecord(id, secret, route) {
    const config = this.#config();
    if (!config || config.expires_at <= Date.now()) return { error: "expired" };
    const member = this.sql
      .exec("SELECT secret, revoked_at FROM members WHERE id = ?", id)
      .toArray()[0];
    if (!member || member.secret !== secret) return { error: "invalid" };
    if (member.revoked_at !== null) return { error: "revoked" };
    if (!this.#admit(id)) return { error: "rate_limited" };

    this.sql.exec(
      `INSERT INTO hits (id, route, first_at, count) VALUES (?, ?, ?, 1)
       ON CONFLICT (id, route) DO UPDATE SET count = count + 1`,
      id,
      route,
      Date.now(),
    );
    return { ok: true };
  }

  revoke(id) {
    const revoked = this.sql.exec(
      "UPDATE members SET revoked_at = ? WHERE id = ? AND revoked_at IS NULL",
      Date.now(),
      id,
    ).rowsWritten;
    return { revoked: revoked > 0 };
  }

  progress() {
    const members = this.sql
      .exec("SELECT id, created_at, revoked_at FROM members ORDER BY created_at")
      .toArray()
      .map((m) => ({ id: m.id, createdAt: iso(m.created_at), revokedAt: iso(m.revoked_at), hits: [] }));
    const byId = new Map(members.map((m) => [m.id, m]));
    for (const hit of this.sql.exec("SELECT id, route, first_at, count FROM hits ORDER BY first_at")) {
      byId.get(hit.id)?.hits.push({ route: hit.route, firstAt: iso(hit.first_at), count: hit.count });
    }
    return { config: configView(this.#config()), issued: members.length, members };
  }

  #admit(id) {
    const now = Date.now();
    const recent = this.#recent.get(id) ?? [];
    if (recent.length === RATE_LIMIT && now - recent[0] < RATE_PERIOD_MS) return false;
    recent.push(now);
    if (recent.length > RATE_LIMIT) recent.shift();
    this.#recent.set(id, recent);
    return true;
  }

  #config() {
    return this.sql.exec("SELECT capacity, expires_at FROM config").toArray()[0] ?? null;
  }
}

function configView(config) {
  return config && { capacity: config.capacity, expiresAt: iso(config.expires_at) };
}

function iso(ms) {
  return ms === null ? null : new Date(ms).toISOString();
}

function randomHex(bytes) {
  return [...crypto.getRandomValues(new Uint8Array(bytes))]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function randomBase64Url(bytes) {
  return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(bytes))))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}
