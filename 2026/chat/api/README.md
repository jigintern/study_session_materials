# チャットの API サーバー
<!-- doc-style: reference -->

チャットの教材で、受講者のブラウザが `fetch` で叩く API です。
[`templates/cloudflare-api-server/`](../../../templates/cloudflare-api-server/) の雛形を写し、チャットの API と CORS を足しました。
受講者のページは、開いたときに講師が開催回ごとに開いた `room` の名前を付けて `/register` からトークンを取得し、以降の API をそのトークンで叩きます。

| ルート | 中身 |
| --- | --- |
| `GET /messages` | room の最新 50 件を、古い順に返す |
| `POST /messages` | 本文 `{ name, text }` を保存し、201 で保存したメッセージを返す。名前か本文が空か、名前が 20 文字・本文が 200 文字を超えると 400 |

room を開くと、メッセージが無ければ見本の 3 件（たろう・はなこ・じろう）を入れます。
受講者のページ（localhost や StackBlitz）は API と別のオリジンなので、すべての応答に CORS のヘッダーを付け、`OPTIONS` の事前確認に 204 で答えます。

雛形は次のことを受け持ちます。

- room ごとに、トークンの発行数が講師の決めた上限に達したら発行を拒否する
- トークン単位で流量を制限し、超えたら本文に `#<ID>` を含む 429 を返す
- 講師が失効させたトークンを拒否する
- トークンとルートの組ごとに、初めて叩いた時刻と回数を記録する

トークンは `<room>.<ID>.<secret>` の形です。
ID は 16 進 4 桁で、受講者のブラウザの Console（「あなたの ID は #xxxx です」）と 429 の本文に表示されます。
room ごとの状態は 1 つの Durable Object (SQLite) が保持します。

## 講師の準備

1. 依存をインストールし、管理用のトークンを登録してデプロイする

   ```sh
   pnpm install
   pnpm wrangler secret put ADMIN_TOKEN
   pnpm run deploy
   ```

   手元で動かすときは、`.dev.vars` に `ADMIN_TOKEN=<任意の値>` を書いて `pnpm run dev` を実行します（`http://localhost:8787`）。
   完成形（`../completed/`）は、この手元の API の room `sample` を開いた状態で動くように書いてあります。

2. 開催回ごとに room を開く

   ```sh
   curl -X PUT https://<worker>/admin/rooms/<room> \
     -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
     -d '{"capacity": 45, "expiresAt": "2026-04-01T18:00:00+09:00"}'
   ```

   `capacity` は発行数の上限です。
   再起動や PC の交換で受講者が発行し直す分を見込んで、定員より多めにします。
   `expiresAt` を過ぎると、発行も API の利用も拒否します。
   同じ room に再び `PUT` すると、発行済みのトークンを残したまま上限と期限だけを変えます。

room の名前は英数字とハイフンで 32 文字までです。

## 受講者のブラウザから使う

テンプレート（`../template/script.js`）の `getToken` が、ページを開いたときに `/register` からトークンを取得し、ブラウザの `localStorage` の `token` に保存して使い回します。
続けて `window.fetch` を包み、`API` へのリクエストに `Authorization: 'Bearer ' + TOKEN` を自動で付けます。受講者はトークンを意識せず、`fetch(API + '/messages')` と書きます。
受講者から 401 の `この接続は使えません` と言われたら、開発者ツールの Application で Local storage の `token` を消して再読み込みしてもらいます。

進捗はルートの単位で記録するので、`GET /messages` を初めて叩いた時刻がミッション 2、`POST /messages` がミッション 3 の到達の目安になります。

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

失効させたトークンでは API を使えません。
受講者が localStorage の `token` を消して再読み込みすると、テンプレートの `getToken` が発行し直しますが、発行数の上限に達すると拒否されます。

## 流量制限の上限

上限は `src/room.js` の `RATE_LIMIT` と `RATE_PERIOD_MS` で設定します。
既定は、トークンごとに直近 10 秒で 20 回までです。
room ごとの Durable Object がトークンを照合した後に数えるので、上限を超えたリクエストは拠点によらず 429 になり、偽の secret のリクエストは正規のトークンの回数に数えません。

回数は Durable Object のメモリに持つので、デプロイし直したときのように Durable Object が再起動すると数え直しになります。
