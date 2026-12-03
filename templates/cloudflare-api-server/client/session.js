import { readFile, writeFile, rm } from "node:fs/promises";

const TOKEN_FILE = ".token";

export async function connect({ baseUrl, room }) {
  let token = await loadToken(room);
  if (!token) token = await register(baseUrl, room);
  announce(token);
  let refreshing = null;

  function send(path, init, withToken) {
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${withToken}`);
    return fetch(new URL(path, baseUrl), { ...init, headers });
  }

  async function refresh() {
    await rm(TOKEN_FILE, { force: true });
    token = await register(baseUrl, room);
    announce(token);
  }

  async function api(path, init = {}) {
    const sent = token;
    const response = await send(path, init, sent);
    if (response.status !== 401) return response;

    const { error } = await response.clone().json().catch(() => ({}));
    // 講師が room のデータを消すと手元のトークンは無効になるので、1 回だけ取り直す
    if (error !== "invalid") return response;
    // 並行した呼び出しがそれぞれ取り直すと、1 人で発行数の上限を複数消費する。
    // 取り直し中なら待ち、取り直し済みなら新しいトークンで送り直す
    if (token === sent) refreshing ??= refresh().finally(() => (refreshing = null));
    await refreshing;
    return send(path, init, token);
  }

  return { api };
}

function announce(token) {
  console.log(`[api] あなたの ID は #${token.split(".")[1]} です`);
}

async function loadToken(room) {
  const token = (await readFile(TOKEN_FILE, "utf8").catch(() => "")).trim();
  return token.startsWith(`${room}.`) ? token : null;
}

async function register(baseUrl, room) {
  const response = await fetch(new URL("/register", baseUrl), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ room }),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(`[api] ${body.message}`);
  await writeFile(TOKEN_FILE, body.token);
  return body.token;
}
