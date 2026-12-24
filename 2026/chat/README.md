# チャットをつくろう

> この資料は、2027 年 1 月開催のオンライン勉強会（高専生向け・初心者コース）に向けて作成したものです。
> 開催時間: 2 時間

## 目的

JavaScript でチャットアプリを作ります。
自分が書いたメッセージがサーバーに保存され、ほかの人の画面にも届く。その流れを、画面の部品づくり（HTML）から、`fetch` によるサーバーとのやりとりまで、手を動かしながら学びます。

チャットアプリの動作原理を理解して、簡単なものを自分で作成できるようになることがゴールです。
見た目（CSS）は用意してあるので、みなさんは HTML と JavaScript だけを書きます。

## 準備

次の 3 つを使います。当日までに、[事前準備の手順](./SETUP.md) を見て入れてください。

- [Visual Studio Code](https://code.visualstudio.com/)
- [Bun](https://bun.com/)
- [Google Chrome](https://www.google.com/chrome/)

手元資料の「準備」にあるリンクから [chat.zip](https://github.com/jigintern/study_session_materials/raw/main/2026/chat/chat.zip) をダウンロードし、展開します。
展開してできた `chat` フォルダで `bun run index.html` を実行し、表示された URL を Chrome で開きます。

Bun が入らなかった人は、代わりに [StackBlitz でテンプレートを開く](https://stackblitz.com/fork/github/jigintern/study_session_materials/tree/main/2026/chat/template)ことで、同じ作業ができます。

## 本編

- [手元資料（DOCS.md）](./DOCS.md)：手元で見ながら進める資料。手順と動作チェックがすべて載っている
- [スライド（slide.md）](./slide.md)：前に映す資料。概論と各ミッションの要点
- [テンプレート（template/）](./template/)：`chat.zip` の中身と同じもの
- [完成形（completed/）](./completed/)：ミッション 4 まで書き終えた状態
- [応用の答え（advanced/）](./advanced/)：完成形に、応用ミッションの 6 つ（見た目を変える・時刻を出す・名前を覚える・自分のメッセージを右に寄せる・Enter で送る／空のときは送れない・新しいメッセージだけ足す）の答えを入れたもの
- [API（api/）](./api/)：受講者が `fetch` で叩く API。Cloudflare Workers と Durable Objects で動く

## 講師向けの準備

### API を立てる

API の立て方、開催回ごとの room の開き方、受講者の進捗の取り方は、[api/README.md](./api/README.md) にあります。
公開には Cloudflare の権限が要ります。公開できたら、表示された URL（`https://kosen-chat.<アカウント>.workers.dev` のような形）と当日の `ROOM` を決め、その `ROOM` を開きます。この 2 つは教材にもリポジトリにも書かず、当日に受講者へ伝えます。

### 配る zip を作る

受講者に配る `chat.zip` は、最上位が `chat/` フォルダで、中身は `template/` と同じです。`script.js` の `API` と `ROOM` は `'指定の URL'` と `'指定の ROOM'` のままにし、受講者が当日に伝えられた値へ書き換えます。`template/` を直したら、zip を作り直してコミットします。

```sh
cd 2026/chat
rm -f chat.zip && ln -s template chat && zip -r -X chat.zip chat -x '*.DS_Store' && rm chat
```

## 困ったときは

- 質問がある場合は、ミッションの番号といっしょに質問してもらえると対応しやすいです。
- 資料に誤字脱字や誤りを見つけたら、[リポジトリ](https://github.com/jigintern/study_session_materials) に Issue を作成して知らせてください。
