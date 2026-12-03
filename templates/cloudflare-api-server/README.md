# 受講者ごとのトークンで叩かせる講座の API サーバーの雛形
<!-- doc-style: reference -->

講座の API サーバーを Cloudflare Worker で作るときに、コピーして使う雛形です。
講座ごとにコピーし、講座の API を足して、講座ごとに別の Worker としてデプロイします。
受講者の bun サーバーは起動時に、講師が開催回ごとに開いた `room` の名前を付けて `/register` からトークンを取得し、以降の API をそのトークンで叩きます。

雛形は次のことを受け持ちます。

- room ごとに、トークンの発行数が講師の決めた上限に達したら発行を拒否する
- トークン単位で流量を制限し、超えたら本文に `#<ID>` を含む 429 を返す
- 講師が失効させたトークンを拒否する
- トークンとルートの組ごとに、初めて叩いた時刻と回数を記録する

トークンは `<room>.<ID>.<secret>` の形です。
ID は 16 進 4 桁で、受講者の起動ログと 429 の本文に表示されます。
room ごとの状態は 1 つの Durable Object (SQLite) が保持します。

## 講座用にコピーする

1. このディレクトリを教材のディレクトリにコピーする。
   `node_modules`、`.wrangler`、`.dev.vars` はコピーしない

   ```sh
   rsync -a --exclude node_modules --exclude .wrangler --exclude '.dev.vars*' \
     templates/cloudflare-api-server/ <年>/<題材名>/api/
   ```

2. `wrangler.jsonc` と `package.json` の `name` を講座の名前に書き換える。
   `name` が Worker の名前になるので、同じアカウントで別の講座と重ならないようにする

## 講師の準備

1. 依存をインストールし、管理用のトークンを登録してデプロイする

   ```sh
   pnpm install
   pnpm wrangler secret put ADMIN_TOKEN
   pnpm run deploy
   ```

   手元で動かすときは、`.dev.vars` に `ADMIN_TOKEN=<任意の値>` を書いて `pnpm run dev` を実行します。

2. 開催回ごとに room を開く

   ```sh
   curl -X PUT https://<worker>/admin/rooms/<room> \
     -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
     -d '{"capacity": 45, "expiresAt": "2027-01-20T18:00:00+09:00"}'
   ```

   `capacity` は発行数の上限です。
   再起動や PC の交換で受講者が発行し直す分を見込んで、定員より多めにします。
   `expiresAt` を過ぎると、発行も API の利用も拒否します。
   同じ room に再び `PUT` すると、発行済みのトークンを残したまま上限と期限だけを変えます。

room の名前は英数字とハイフンで 32 文字までです。

## 受講者の bun サーバーから使う

コピーした `client/session.js` を、受講者に配る教材のテンプレートに含め、サーバーの起動時に呼びます。

```js
import { connect } from "./session.js";

const { api } = await connect({ baseUrl: "https://<worker>", room: "<room>" });
const response = await api("/api/hello");
```

`connect` は `.token` があれば再利用し、なければ `/register` を叩いて保存します。
`bun --watch` で再起動を繰り返しても、同じ受講者が 1 人として数えられます。
`.token` は教材のテンプレートの `.gitignore` に追加してください。

## 講座ごとの API を足す

`src/index.js` の `routes` に `"<METHOD> <path>"` をキーにしてハンドラーを足します。
トークンの検証、流量制限、進捗の記録はハンドラーの手前で済んでいます。
ハンドラーは第 2 引数で `{ room, id }` を受け取ります。

進捗はこのキーの単位で記録するので、章の到達点に対応するルートを決めておくと集計しやすくなります。

## 講座中の操作

### 進捗の取得

```sh
curl https://<worker>/admin/rooms/<room>/progress -H "Authorization: Bearer $ADMIN_TOKEN"
```

トークンの ID ごとに、発行と失効の時刻、ルートごとの初回の時刻 (`firstAt`) と回数を返します。
管理 API が返す時刻は UTC の ISO 8601 です。

### トークンの失効

```sh
curl -X POST https://<worker>/admin/rooms/<room>/revoke \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"id": "a3f9"}'
```

失効させたトークンでは API を使えず、`connect` も発行し直しません。
受講者が手で `.token` を消して発行し直すことはできますが、発行数の上限に達すると拒否されます。

## 流量制限の上限

上限は `src/room.js` の `RATE_LIMIT` と `RATE_PERIOD_MS` で設定します。
既定は、トークンごとに直近 10 秒で 20 回までです。
room ごとの Durable Object がトークンを照合した後に数えるので、上限を超えたリクエストは拠点によらず 429 になり、偽の secret のリクエストは正規のトークンの回数に数えません。

回数は Durable Object のメモリに持つので、デプロイし直したときのように Durable Object が再起動すると数え直しになります。
