export { Room } from "./room.js";

// 講座ごとの API はここに足す。キーがそのまま進捗の記録の単位になる
const routes = {
  "GET /api/hello": (_request, { id }) => Response.json({ message: `こんにちは、#${id} さん` }),
};

const ROOM_NAME = /^[A-Za-z0-9-]{1,32}$/;

const adminRoutes = {
  "PUT /admin/rooms/:room": async (request, room) => {
    const { capacity, expiresAt } = await readBody(request);
    const expires = Date.parse(expiresAt);
    if (!Number.isInteger(capacity) || capacity < 1 || Number.isNaN(expires)) {
      return json(400, { error: "bad_request", message: "capacity (正の整数) と expiresAt (ISO 8601) が必要です" });
    }
    return Response.json(await room.open(capacity, expires));
  },
  "GET /admin/rooms/:room/progress": async (_request, room) => Response.json(await room.progress()),
  "POST /admin/rooms/:room/revoke": async (request, room) => {
    const { id } = await readBody(request);
    if (typeof id !== "string") return json(400, { error: "bad_request", message: "id (トークンの ID) が必要です" });
    return Response.json(await room.revoke(id));
  },
};

const errors = {
  unknown_room: [404, "この room は開かれていません。room の名前を確認してください"],
  expired: [401, "この講座の受付は終了しました"],
  full: [403, "この講座のトークンの発行数が上限に達しました。講師に声をかけてください"],
  invalid: [401, "トークンが正しくありません。.token を消して起動し直してください"],
  revoked: [403, "このトークンは停止されています。講師に声をかけてください"],
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const key = `${request.method} ${url.pathname}`;

    if (key === "POST /register") return register(request, env);
    if (url.pathname.startsWith("/admin/")) return admin(request, env, url);

    const handler = routes[key];
    if (!handler) return json(404, { error: "not_found", message: `${key} はありません` });

    const token = parseToken(request.headers.get("Authorization"));
    if (!token) return fail("invalid");

    const result = await env.ROOM.getByName(token.room).authorizeAndRecord(token.id, token.secret, key);
    if (result.error === "rate_limited") {
      return json(429, {
        error: "rate_limited",
        message: `#${token.id} のリクエストが上限を超えました。ループや setInterval を確認してください`,
      });
    }
    if (result.error) return fail(result.error);
    return handler(request, { room: token.room, id: token.id });
  },
};

async function register(request, env) {
  const { room } = await readBody(request);
  if (typeof room !== "string" || !ROOM_NAME.test(room)) return fail("unknown_room");

  const result = await env.ROOM.getByName(room).register();
  if (result.error) return fail(result.error);
  return json(201, { id: result.id, token: `${room}.${result.id}.${result.secret}` });
}

async function admin(request, env, url) {
  if (!isAdmin(request, env)) return json(401, { error: "unauthorized" });

  for (const [route, handler] of Object.entries(adminRoutes)) {
    const [method, pathname] = route.split(" ");
    if (request.method !== method) continue;
    const room = new URLPattern({ pathname }).exec(url)?.pathname.groups.room;
    if (room && ROOM_NAME.test(room)) return handler(request, env.ROOM.getByName(room));
  }
  return json(404, { error: "not_found" });
}

function isAdmin(request, env) {
  const given = new TextEncoder().encode(request.headers.get("Authorization") ?? "");
  const expected = new TextEncoder().encode(`Bearer ${env.ADMIN_TOKEN}`);
  return given.byteLength === expected.byteLength && crypto.subtle.timingSafeEqual(given, expected);
}

// `.catch(() => ({}))` だけにすると、本文が `null` のとき呼び出し側の分割代入が例外になる
async function readBody(request) {
  return (await request.json().catch(() => null)) ?? {};
}

function parseToken(header) {
  const parts = header?.match(/^Bearer (.+)$/)?.[1].split(".");
  if (parts?.length !== 3) return null;
  const [room, id, secret] = parts;
  if (!ROOM_NAME.test(room)) return null;
  return { room, id, secret };
}

function fail(code) {
  const [status, message] = errors[code];
  return json(status, { error: code, message });
}

function json(status, body) {
  return Response.json(body, { status });
}
