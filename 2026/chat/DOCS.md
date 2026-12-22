# チャットをつくろう 手元資料

チャットアプリを作ります。手順はすべてこの資料にあります。スライドに「記述」が出たら、同じ番号（`2-2` など）の見出しをこの資料で探してください。

- 各ミッションの「動作チェック」が全部付いたら、次のミッションに進みます
- コードの中の `// …… 2-2 のまま` は、前に書いたコードをそのまま残す印です
- 「ここまでのコード」のコメント（`//` や `<!-- -->` の行）は、書かなくても動きます
- 動かないときは「[困ったときは](#困ったときは)」を見てください

<details>
<summary>目次</summary>

- [作るもの](#作るもの)
- [準備：自分の PC でテンプレートを開く](#準備自分の-pc-でテンプレートを開く)
- [チャットアプリの構成](#チャットアプリの構成)
- [今回の仕様](#今回の仕様)
- [ミッション 1：UI](#ミッション-1ui)
- [ミッション 2：受信](#ミッション-2受信)
- [ミッション 3：送信](#ミッション-3送信)
- [ミッション 4：更新](#ミッション-4更新)
- [振り返り：アーキテクチャとコードの対応](#振り返りアーキテクチャとコードの対応)
- [応用ミッション](#応用ミッション)
- [困ったときは](#困ったときは)
- [用語集](#用語集)

</details>

## 作るもの

名前と本文を入力して送信すると、メッセージが一覧に並びます。ほかの人が送ったメッセージも、自動で表示されます。

見た目（CSS）と API サーバーは用意済みです。書くのは、UI の構造（HTML）と処理（JavaScript）です。

| ミッション | 終わったときにできること |
| --- | --- |
| 準備 | 自分の PC でテンプレートの画面が開く |
| 1. UI | 入力欄と送信ボタンが表示される |
| 2. 受信 | サーバーにあるメッセージが一覧に表示される |
| 3. 送信 | 自分のメッセージが一覧に表示される |
| 4. 更新 | リロードしなくても、ほかの人のメッセージが表示される |
| 応用 | 機能や見た目を足す |

**ゴール**：チャットアプリの動作原理を理解して、簡単なものを自分で作成できるようになる。

## 準備：自分の PC でテンプレートを開く

Google Chrome と VS Code と Bun がすでに入っている人は、準備 1 のあと準備 3 に進んでください。

#### 準備 1. chat.zip をダウンロードして展開する

- [ ] [chat.zip](https://github.com/jigintern/study_session_materials/raw/main/2026/chat/chat.zip) をダウンロードする
- [ ] 展開して `chat` フォルダを作る。Mac はダブルクリック、Windows は右クリック →「すべて展開」

  **Windows**：OneDrive の中（デスクトップや「ドキュメント」が同期されていることがあります）に置くと、`bun run` が失敗することがあります。`C:\Users\（ユーザー名）\` の直下など、OneDrive の外に置いてください。

#### 準備 2. VS Code と Bun を入れる

- [ ] [Google Chrome](https://www.google.com/chrome/) と [VS Code](https://code.visualstudio.com/) を入れる（入っていれば不要）
- [ ] ターミナルを開いて Bun を入れる。**Bun** は JavaScript ランタイムで、この教材では書いたページを配る **開発サーバー** として使います（[公式ドキュメント](https://bun.com/docs)）

  Mac は `Cmd + Space` で「ターミナル」を開き、次を実行します。

  ```bash
  curl -fsSL https://bun.com/install | bash
  ```

  Windows は、スタートボタンを右クリックして「ターミナル」（「ターミナル（管理者）」ではない方）を開き、次を実行します。

  ```powershell
  powershell -c "irm bun.sh/install.ps1|iex"
  ```

- [ ] ターミナルを閉じて開き直し、`bun --version` で `1.4.3` のような数字が出ることを確かめる。開き直さないと Bun が見つかりません

#### 準備 3. テンプレートを開く

- [ ] VS Code の「ファイル」→「フォルダーを開く」で、`chat` フォルダごと開く。「作成者を信頼しますか？」と聞かれたら「はい」を押す
- [ ] `script.js` の先頭の `API` と `ROOM` を、指定の URL と指定の ROOM に書き換える。`'` と `'` の間だけを書き換えます

  ```javascript
  const API = '指定の URL';
  const ROOM = '指定の ROOM';
  ```

  `API` はサーバーの URL、`ROOM` はルームの名前です。同じ ROOM の人どうしで、メッセージが見えます。
- [ ] VS Code の「ターミナル」→「新しいターミナル」で、次を実行する

  ```bash
  bun run index.html
  ```

- [ ] 表示された `http://localhost:3000/` のような URL を、Chrome で開く

書くのは `index.html` と `script.js` の 2 つで、`styles.css` は触りません。書いたら `Cmd + S`（Windows は `Ctrl + S`）で保存します。保存すると、ブラウザのページは自動で読み直されます。

#### 準備 4. Chrome の開発者ツールを開く

- [ ] `F12`（Mac は `Cmd + Option + I`）で開発者ツールを開き、**Console** タブを選ぶ。エラーはここに赤い字で出ます

### 動作チェック

- [ ] 薄いグレーの背景の、空の画面が開いた
- [ ] Console に「あなたの ID は #1a2b です」のような行が出た（4 文字は人によって違う）。これが出れば、API サーバーにつながっています

### 詰まったとき

- `chat` フォルダが見つからない：zip は「ダウンロード」フォルダにあります。zip のまま開かず、展開してから開きます
- `bun: command not found`（Windows は「bun という名前は認識されません」）：ターミナルを開き直します。直らなければ VS Code を、それでも直らなければ PC を再起動して、`bun --version` を試します。最後の手段は、Bun の入れ直しです
- Windows で `bun run index.html` が失敗する：`chat` フォルダを、OneDrive や日本語の名前のフォルダの外（`C:\` の直下など）に移し、VS Code で開き直します
- 画面を覆う枠か Console に、`Failed to fetch` か、`Unexpected end of JSON input` のような `JSON` を含むエラーが出る：`API` が指定の URL と 1 文字ずつ同じか、`https://` から書いているかを確かめます
- 画面を覆う枠か Console に `この room は開かれていません` と出る：`ROOM` が指定の ROOM と 1 文字ずつ同じか確かめます
- ターミナルに `error: File not found "index.html"` と出る：`index.html` のあるフォルダでコマンドを打ったか確かめます
- Bun がどうしても入らない：次の StackBlitz を使います

### Bun が入らなかった人へ：StackBlitz で開く

PC に何も入れずに、ブラウザの中で同じテンプレートを開けます。

- [ ] [StackBlitz でテンプレートを開く](https://stackblitz.com/fork/github/jigintern/study_session_materials/tree/main/2026/chat/template)
- [ ] 左にファイルの一覧、右にプレビューが出ることを確かめる

書くファイルも手順も同じです。開発者ツールは、プレビューの上で右クリック →「検証」で開きます。見づらければ、プレビューの右上のボタンで新しいタブに開いてから `F12` を押します。

## チャットアプリの構成

普段使っているチャットアプリを思い出してください。UI には何があり、どんな機能があり、ほかの人のメッセージはどういう経路で自分の画面に届くでしょうか。

### 画面を分解する

一般的なチャットアプリの画面は、次の要素でできています。

![一般的なチャットアプリの画面に ① から ⑧ の番号を振った図](screenshots/modern-chat.png)

1. **ルーム一覧**：ルームの切り替えと、未読数
2. **ルーム名**：参加者数
3. **メッセージ**：アイコン・名前・時刻・本文
4. **リアクション**：絵文字で反応する
5. **画像**：ファイルを送信する
6. **自分のメッセージ**：右寄せと、既読数
7. **入力中の表示**：ほかの人の状態
8. **入力フォーム**：入力、添付、送信

### 要素を整理する

どの機能も、**送信・受信・表示** の 3 つの組み合わせでできています。

| 土台 | 中身 |
| --- | --- |
| 送信 | ⑧ の入力フォームから、メッセージをサーバーに送る |
| 受信 | ほかの人が送ったメッセージを、サーバーから受け取る |
| 表示 | 受け取ったメッセージを、③ のように一覧に並べる |

| 土台の上の機能 | 言い換えると |
| --- | --- |
| ① ② ルーム | 送受信の宛先をルームで分ける |
| ④ リアクション | 絵文字を送受信して表示する |
| ⑤ 画像 | ファイルを送受信して表示する |
| ⑥ 既読 | 「読んだ」を送受信して、数を表示する |
| ⑦ 入力中の表示 | 「入力中」を送受信して表示する |

### 今回作る画面

今回は、土台の送信・受信・表示だけを作ります。

![今回作る画面に ① から ⑥ の番号を振った図](screenshots/anatomy.png)

| | 要素 | 役割 |
| --- | --- | --- |
| ① | 見出し | アプリ名 |
| ② | メッセージ一覧 | 受信したメッセージを古い順に並べる |
| ③ | メッセージ | 送信者名と本文。件数分繰り返す |
| ④ | 名前の入力欄 | 送信者名を入れる |
| ⑤ | 本文の入力欄 | 送るメッセージを入れる |
| ⑥ | 送信ボタン | 押すと ④⑤ の内容を送信する |

### 構成要素：UI・処理・状態

| 層 | 中身 |
| --- | --- |
| UI | ② メッセージ一覧、③ メッセージ、④⑤ 入力欄、⑥ 送信ボタン |
| 処理（JavaScript） | 送信する、受信する、表示する（5 秒ごとに受信し直す） |
| 状態（データ） | メッセージの配列 `[{ name, text, createdAt }, …]` |

⑥ がクリックされると、処理がメッセージを状態に追加します。処理は状態からメッセージを読み出して、② に描画します。

### クライアントとサーバー

ブラウザの中だけに置いた状態は、ほかの人から見えません。そこで、全員がアクセスできる **サーバー** に状態を置き、各ブラウザ（**クライアント**）はサーバーへ送信し、サーバーから取得します。

クライアントとサーバーは **HTTP** でやりとりします。クライアントが **リクエスト** を送り、サーバーが **レスポンス** を返します。

### 使う技術

| 要素 | 技術 | この教材では |
| --- | --- | --- |
| UI の構造 | HTML | 自分で書く |
| 見た目 | CSS | 配布したものを使う |
| 処理 | JavaScript | 自分で書く |
| 通信 | HTTP（GET・POST） | `fetch` で使う |
| データ形式 | JSON | サーバーとやりとりする |
| 保存 | サーバー・データベース | 用意済みの API サーバーを使う |

### メッセージのデータ構造

メッセージ 1 件は、次の JSON で表します。

```json
{
  "id": "0b7d3c52-8f4e-4d1a-9c2b-5e6f7a8b9c0d",
  "name": "たろう",
  "text": "届きました！",
  "createdAt": "2026-04-01T07:53:00.000Z"
}
```

| キー | 中身 |
| --- | --- |
| `id` | メッセージを区別する ID（UUID）。サーバーが付ける |
| `name`・`text` | 送信者の名前と本文。クライアントが送る |
| `createdAt` | 送信日時（ISO 8601、UTC）。サーバーが付ける |

### アーキテクチャ

```mermaid
sequenceDiagram
  participant A as クライアント A（自分のブラウザ）
  participant S as サーバー
  participant B as クライアント B（他の参加者のブラウザ）
  A->>S: ① POST /messages { name, text }
  Note over S: ② メッセージを保存する
  loop 5 秒ごと（ポーリング）
    B->>S: ③ GET /messages
    S-->>B: メッセージの配列
    Note over B: ④ DOM に描画する
  end
```

1. クライアント A が、名前と本文を POST で送る
2. サーバーが、`id` と `createdAt` を付けて保存する
3. クライアント B が、GET でメッセージの配列を取得する。これを 5 秒ごとに繰り返す（ポーリング）
4. クライアント B が、受け取った配列を DOM に描画する

実際には、どのクライアントも POST と GET の両方を行います。

## 今回の仕様

### ユースケース

参加者ができることは、次の 3 つです。ログイン、ルームの選択、既読、画像の送信は作りません。

- メッセージを送信する（名前と本文）
- メッセージ一覧を見る
- 新着を受け取る（5 秒ごと）

### 仕様と理由

| 項目 | 仕様 | 理由 |
| --- | --- | --- |
| ルーム | 全員が同じ 1 つを使う | ルームの作成・選択が要らず、送受信に集中できる |
| ログイン | なし | ログインは、それだけで大きなテーマになる |
| 送信者名 | 送信のたびに入力欄の値を送る | ログインが無いので、サーバーは送信者の名前を知らない |
| 表示する項目 | 名前と本文 | UI を最小限にする。日時の表示は応用ミッション |
| 新着の反映 | 5 秒ごとのポーリング | 次で比較する |

### 新着を受け取る方式

ふつうの HTTP のやりとりでは、サーバーの側から新着を送れません。新着を受け取るには、次の 3 つの方式があります。

| 方式 | 仕組み | 新着の遅れ | クライアントの実装 | サーバーの実装 |
| --- | --- | --- | --- | --- |
| ポーリング | クライアントが一定間隔で問い合わせる | 最大で間隔ぶん（5 秒） | `fetch` と `setInterval` | 通常の HTTP API |
| SSE（Server-Sent Events） | 接続を開いたまま、サーバーから一方向に送る | ほぼ無い | `EventSource` | 接続を保ったまま送り続ける |
| WebSocket | 接続を張ったまま、双方向に送る | ほぼ無い | `WebSocket` と受信のイベント処理 | 接続の管理と、全員への配信 |

今回はポーリングを使います。GET と POST だけで動き、サーバーも通常の HTTP API のままでよいためです。代わりに、遅れとリクエスト数が増えます（ミッション 4 で確かめます）。

### 実装範囲

| | 中身 |
| --- | --- |
| 実装する | UI の構造（HTML）、送信・受信・ポーリング（JavaScript） |
| 用意済み | 見た目（CSS）、API サーバー（保存とデータベース） |

| ミッション | 実装するもの | アーキテクチャの該当箇所 |
| --- | --- | --- |
| 1. UI | UI の構造（HTML） | クライアント |
| 2. 受信 | メッセージ一覧の取得と表示 | ③ GET と ④ 描画 |
| 3. 送信 | メッセージの送信 | ① POST |
| 4. 更新 | 新着の反映 | 5 秒ごとのポーリング |

4 つそろうと、① から ④ がつながって、チャットとして動きます。

## ミッション 1：UI

### 考え方

チャットの画面は、次の 4 つの部品でできています。

1. 見出し：上の「チャット」の文字
2. メッセージの並び：届いたメッセージを縦に並べる場所
3. 入力欄とボタン：名前の欄、本文の欄、送信ボタン
4. メッセージ 1 件：名前と本文

④ は、ミッション 2 で JavaScript がメッセージの数だけ複製します。そのため、画面に出ない見本として **`<template>`** の中に書きます。

HTML では、画面の部品を **要素** で作ります。要素は `<h1>チャット</h1>` のように、中身を開始タグと閉じタグ（`</h1>`）で挟んだものです。ミッション 1 で使うタグは、次の 5 個です。

| タグ | 何のタグか | チャットのどこで使うか |
| --- | --- | --- |
| `<div>` | 意味を持たない入れ物。部品をまとめて `class` を付けるのに使う | 枠、メッセージの並び、入力欄のまとまり、メッセージ 1 件 |
| `<h1>` | いちばん大きな見出し | 「チャット」の文字 |
| `<input>` | 1 行の入力欄。閉じタグは書かない | 名前の欄、本文の欄 |
| `<button>` | ボタン | 送信ボタン |
| `<template>` | 画面に出ない見本。JavaScript が複製して使う | メッセージ 1 件の見本 |

タグには **属性** で設定を書けます。`class` は用意した `styles.css` が見た目を当てるのに、`id` は JavaScript が部品を探すのに使うので、資料のとおりに付けてください。

| 属性 | 意味 | 使う例 |
| --- | --- | --- |
| `id` | 部品の名前。ページの中で 1 つだけ | `<button id="send-btn">` |
| `class` | 見た目の種類。何個でも付けられる | `<div class="form">` |
| `placeholder` | 入力欄が空のときに薄く出る文字 | `placeholder="名前"` |

### 手順

書くのは `index.html` だけです。`<body>` の中の `<!-- ここから下に書いていきます -->` の下に書きます。

#### 1-1. 枠と見出しを書く

画面全体の枠（`class="chat"`）と、見出しを書きます。

```html
<div class="chat">
  <h1 class="chat-title">チャット</h1>
</div>
```

画面の真ん中に白い枠と「チャット」の見出しが出ます。このあとの部品は、すべてこの枠の中（`<h1>` の下）に書きます。

#### 1-2. メッセージの並びを書く

見出しの下に、メッセージを並べる場所を足します。

```html
<div class="chat">
  <h1 class="chat-title">チャット</h1>

  <div id="messages" class="messages"></div>
</div>
```

`id="messages"` は、ミッション 2 で JavaScript がこの場所を探すための名前です。中身が空なので、画面は変わりません。

#### 1-3. 入力欄と送信ボタンを書く

メッセージの並びの下に、入力欄とボタンを `class="form"` でまとめて足します。

```html
<div class="form">
  <input id="name-input" class="name-input" placeholder="名前">
  <input id="text-input" class="text-input" placeholder="メッセージを入力">
  <button id="send-btn" class="send-btn">送信</button>
</div>
```

画面の下に、名前の欄・本文の欄・送信ボタンが並びます。

| `id` | 何の部品か |
| --- | --- |
| `name-input` | 名前の欄 |
| `text-input` | 本文の欄 |
| `send-btn` | 送信ボタン |

#### 1-4. メッセージ 1 件を手で書く

`#messages` の中に、メッセージ 1 件を書いてみます。

```html
<div id="messages" class="messages">
  <div class="message">
    <div class="name">たろう</div>
    <div class="text">はじめまして！</div>
  </div>
</div>
```

名前と、吹き出しの本文が出ます。この見た目は、`class="name"` と `class="text"` に `styles.css` が当てたものです。

#### 1-5. メッセージ 1 件を template に移す

ミッション 2 では、届いたメッセージの数だけ、この 1 件を複製して並べます。そのために `<template>` に移します。

- [ ] 1-4 で書いた 1 件を、`#messages` の中から切り取る（`Cmd + X`、Windows は `Ctrl + X`）
- [ ] `<div class="chat">` の閉じタグの下に `<template id="message-template">` を書き、その中に貼り付ける
- [ ] `たろう` と `はじめまして！` を消して、中身を空にする

```html
<div id="messages" class="messages"></div>
```

```html
<template id="message-template">
  <div class="message">
    <div class="name"></div>
    <div class="text"></div>
  </div>
</template>
```

`<template>` の中は画面に出ません。1-4 のメッセージが消えたら成功です。

### 動作チェック

- [ ] 上に「チャット」の見出しが出ている
- [ ] いちばん下に、名前の欄・本文の欄・送信ボタンが出ている
- [ ] 文字を入れて、入力欄が使える
- [ ] 見本のメッセージ（「たろう」など）は、画面に出ていない
- [ ] Console に赤い字が出ていない

### 詰まったとき

- 文字が素のまま左上に出る：`class` の名前を 1 文字ずつ確かめます。`message` と `messages` は別物です
- 送信ボタンが青くない：`class="send-btn"` を確かめます
- 見本のメッセージが画面に出たまま：`<template>` で囲んだか、`<div class="chat">` の外に置いたかを確かめます
- 部品の位置がずれる：閉じタグの書き忘れです。VS Code で `<div>` にカーソルを置くと、対応する `</div>` が光ります

### ここまでのコード

<details>
<summary><code>index.html</code> の <code>&lt;body&gt;</code> の中身</summary>

<!-- snapshot: m1 body -->
```html
<!-- ここから下に書いていきます -->
<div class="chat">
  <h1 class="chat-title">チャット</h1>

  <!-- メッセージの並び。JavaScript がここにメッセージを入れる -->
  <div id="messages" class="messages"></div>

  <!-- 名前と本文の入力欄と、送信ボタン -->
  <div class="form">
    <input id="name-input" class="name-input" placeholder="名前">
    <input id="text-input" class="text-input" placeholder="メッセージを入力">
    <button id="send-btn" class="send-btn">送信</button>
  </div>
</div>

<!-- メッセージ 1 件分の見本。画面には出ず、JavaScript がコピーして使う -->
<template id="message-template">
  <div class="message">
    <div class="name"></div>
    <div class="text"></div>
  </div>
</template>
```

</details>

## ミッション 2：受信

### 考え方

サーバーに GET リクエストを送ってメッセージの配列を取得し、一覧に描画します。送り先は、準備 3 で書き換えた `API` です。届くのは、「[メッセージのデータ構造](#メッセージのデータ構造)」の形のメッセージを並べた配列です。

### 手順

#### 2-1. fetch で取得する

`script.js` の `// ここから下に書いていきます` の下に書きます。

```javascript
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();
  console.log(messages);
}

showMessages();
```

保存して再読み込みし、Console を見ます。メッセージの配列が出て、`▶` を押すと 1 件ずつ中身が見えます。

レスポンスは **JSON** の文字で、`res.json()` が JavaScript の配列に変えます。返るのは **最新の 50 件** を古い順に並べたものです。Network タブで `messages` の行の **Response** を開くと、変える前の JSON が見えます。

| 書き方 | 意味 |
| --- | --- |
| `fetch(URL)` | その URL に GET リクエストを送る |
| `res.json()` | レスポンスの中身を、JavaScript の配列として取り出す |
| `await` | レスポンスが来るまで待つ |
| `async` | 中で `await` を使う関数の頭に付ける |

最後の `showMessages();` で、ページを開いたときにこの関数を 1 回動かします。

#### 2-2. テンプレートを複製して並べる

`console.log(messages);` を消して、メッセージを 1 件ずつ並べる処理に置き換えます。

```javascript
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();

  // 並べる前に、いま出ているメッセージを消す
  const list = document.getElementById('messages');
  const template = document.getElementById('message-template');
  list.textContent = '';

  // 1 件ずつ、見本をコピーして名前と本文を入れ、並びの最後に足す
  for (const message of messages) {
    const item = template.content.cloneNode(true);
    item.querySelector('.name').textContent = message.name;
    item.querySelector('.text').textContent = message.text;
    list.appendChild(item);
  }
}

showMessages();
```

保存して再読み込みすると、サーバーにあるメッセージが並びます。

| 書き方 | 意味 |
| --- | --- |
| `list.textContent = ''` | 中身を空にする。表示のたびに全部消してから並べ直す |
| `for (const message of messages)` | 配列から 1 件ずつ取り出して、`message` として使う |
| `template.content.cloneNode(true)` | 見本（`<template>` の中身）を複製する |
| `item.querySelector('.name')` | 複製の中から、`class="name"` の部品を探す |
| `.textContent = message.name` | その部品の文字を、メッセージの名前にする |
| `list.appendChild(item)` | 並びの最後に、複製を足す |

##### ほかの人が書いた文字は `textContent` で出す

`innerHTML` は文字を HTML として解釈するので、ほかの人が `<b>あ</b>` と送ると太字になり、ページを書き換えられてしまいます（XSS）。ほかの人が書いた文字は `textContent` で出します。

#### 2-3. 最新のメッセージまでスクロールする

メッセージが枠からあふれても、いちばん新しい（下の）メッセージが見えるようにします。`for` のあとに 1 行足します。

```javascript
  for (const message of messages) {
    // …… 2-2 のまま
  }

  // いちばん下（いちばん新しいメッセージ）が見えるようにする
  list.scrollTop = list.scrollHeight;
}
```

`scrollHeight` は並びの全体の高さで、それを `scrollTop` に入れると最下部までスクロールします。

### 動作チェック

- [ ] すでに入っているメッセージが、古い順に並んでいる
- [ ] 名前の下に、吹き出しのような本文が出ている
- [ ] メッセージがあふれたとき、いちばん下の新しいメッセージが見えている（ミッション 3 で何件か送ると確かめられる）
- [ ] ほかの人が送ったあとにブラウザを再読み込みすると、そのメッセージが増える

最後の 1 つは、いまは再読み込みが要ります。ミッション 4 で直します。

### 詰まったとき

Network タブを開いて再読み込みし、`messages` の行の **Status** を見ます。

- Status が `(failed)`：サーバーに届いていません。`API` を 1 文字ずつ確かめます
- Status が `401` か `403`：講師に声をかけてください
- Status が `404`：Response に `GET /message はありません` のように、誤ったパスが出ます。`'/messages'` のつづりを確かめます
- `messages` の行が 2 つある：1 つ目の `OPTIONS`（Type が `preflight`）は、ブラウザが送ってよいかを先に確かめているものです。問題ありません
- 「BUILD FAILED」（Bun が古いと「1 Build Error」）の枠に `"await" can only be used inside an "async" function` と出る：`showMessages` の頭の `async` が抜けています
- `messages is not iterable` と出る：`res.json()` の前の `await` が抜けているか、Status が `200` ではありません。Status が違うときは、Response に理由が出ます
- `res.json is not a function` と出る：`fetch` の前の `await` が抜けています
- `Cannot read properties of null` か `Cannot set properties of null` と出る：`getElementById` の `id` が、`index.html` と同じか確かめます

### ここまでのコード

`index.html` は、ミッション 1 の「ここまでのコード」のままです。`API` と `ROOM` は、準備 3 で書き換えた値のままにします。

<details>
<summary><code>script.js</code></summary>

<!-- snapshot: m2 script.js -->
```javascript
// チャットの動きを書くファイル。サーバーとメッセージをやりとりして、画面に並べる
// API はサーバーの URL、ROOM はルームの名前。同じ ROOM の人どうしで、メッセージが見える
// どちらも、指定された値に書き換える
const API = '指定の URL';
const ROOM = '指定の ROOM';

// ここから「ここから下に書いていきます」までは、API サーバーとつなぐための準備。読まなくてよい
const TOKEN = await getToken();
console.log('あなたの ID は #' + TOKEN.split('.')[1] + ' です');

// API へ送る fetch に、つなぐための情報を自動で付ける
const sendRequest = window.fetch.bind(window);
window.fetch = (url, options = {}) => {
  if (!String(url).startsWith(API)) {
    return sendRequest(url, options);
  }
  const headers = { ...options.headers, Authorization: 'Bearer ' + TOKEN };
  return sendRequest(url, { ...options, headers });
};

async function getToken() {
  const saved = localStorage.getItem('token');
  if (saved && saved.startsWith(ROOM + '.')) {
    return saved;
  }
  const res = await fetch(API + '/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ room: ROOM }),
  });
  const body = await res.json();
  if (!res.ok) {
    throw new Error(body.message);
  }
  localStorage.setItem('token', body.token);
  return body.token;
}

// ここから下に書いていきます
// サーバーからメッセージの配列を取得し、テンプレートを複製して一覧に並べる
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();

  // 並べる前に、いま出ているメッセージを消す
  const list = document.getElementById('messages');
  const template = document.getElementById('message-template');
  list.textContent = '';

  // 1 件ずつ、見本をコピーして名前と本文を入れ、並びの最後に足す
  for (const message of messages) {
    const item = template.content.cloneNode(true);
    item.querySelector('.name').textContent = message.name;
    item.querySelector('.text').textContent = message.text;
    list.appendChild(item);
  }

  // いちばん下（いちばん新しいメッセージ）が見えるようにする
  list.scrollTop = list.scrollHeight;
}

// ページを開いたときに 1 回、一覧を出す
showMessages();
```

</details>

## ミッション 3：送信

### 考え方

受け取るときは「どこへ」だけで足りました。送るときは、「どうやって」と「何を」も伝えます。

- どこへ：受け取るときと同じ URL
- どうやって：`POST`（送ったデータを、サーバーに保存してもらう）
- 何を：名前と本文を JSON にしたもの

`id` と送信日時はサーバーが付けるので、送りません。

### 手順

#### 3-1. 入力欄の値を読む

`script.js` のいちばん下に、送信の関数を作ります。まずは入力欄の値を読むだけです。

```javascript
async function sendMessage() {
  const name = document.getElementById('name-input').value;
  const text = document.getElementById('text-input').value;
  console.log(name, text);
}

document.getElementById('send-btn').addEventListener('click', sendMessage);
```

名前と本文を入れて送信ボタンを押し、Console に 2 つが出ることを確かめます。

`addEventListener('click', 関数)` は、クリックされたときにその関数を呼ぶよう登録します。`.value` は、入力欄の文字です。

#### 3-2. POST で送信する

`console.log(name, text);` を消して、送信の処理に置き換えます。

```javascript
async function sendMessage() {
  const name = document.getElementById('name-input').value;
  const text = document.getElementById('text-input').value;

  await fetch(API + '/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name, text: text }),
  });
}
```

`fetch` の 2 つ目の引数に、「どうやって」と「何を」を書きます。

| 書き方 | 意味 |
| --- | --- |
| `method: 'POST'` | HTTP メソッドを POST にする |
| `headers: { 'Content-Type': 'application/json' }` | 送る中身が JSON であることを、サーバーに伝える |
| `JSON.stringify({ ... })` | `{ name: ..., text: ... }` を JSON の文字にする |
| `body: ...` | 送る中身 |

送信したあと再読み込みすると、自分のメッセージが並びます。再読み込みしなくて済むように、次で直します。

#### 3-3. 送信後に一覧を取得し直す

`await fetch(...)` のあとに 2 行足します。

```javascript
  await fetch(API + '/messages', {
    // …… 3-2 のまま
  });

  // 送り終わったら本文の欄を空にして、一覧を取り直す
  document.getElementById('text-input').value = '';
  showMessages();
}
```

`await` があるので、サーバーが保存し終わってから次の行に進みます。そのため、`showMessages()` で取り直したときには、自分のメッセージが一覧に入っています。

### 動作チェック

- [ ] 名前と本文を入れて送信ボタンを押すと、自分のメッセージが並びの最後に出る
- [ ] 送ったあと、本文の欄が空になる（名前の欄はそのまま）
- [ ] ほかの人や、別のタブで開いた自分の画面から送ったメッセージも、再読み込みすると並ぶ
- [ ] Network タブで、POST の `messages` の行の Status が `201` になっている

#### 名前を空にして送るとどうなるか

名前を空にして送ると、画面には何も増えず、本文の欄だけが空になります。Network タブで見ると、`messages` の行の Status が `400` で、Response に `名前を入れてください` のような理由が出ています。

サーバーは、名前か本文が空のときと、名前が 20 文字・本文が 200 文字を超えるときに 400 を返し、保存しません。いまのコードは 400 でも本文の欄を空にして一覧を取り直すので、何も起きないように見えます。`res.ok` を見て、断られたら欄を空にしない、という直し方もあります。

### 詰まったとき

- 押しても何も起きない：Console のエラーと、`getElementById('send-btn')` の `id` を確かめます
- Status が `400`：名前と本文を入れたか、長すぎないかを確かめます
- 送ったのに並ばない：Network タブで POST の行の Status を見ます。`JSON.stringify` が抜けていないかも確かめます
- Console に `blocked by CORS policy` と `Failed to fetch` が出る：`'Content-Type'` のつづりを確かめます。つづりが違うと、ブラウザが送る前に止めます
- 自分のメッセージが 2 回出る：送信ボタンを 2 回押していないか確かめます

### ここまでのコード

`index.html` は、ミッション 1 の「ここまでのコード」のままです。

<details>
<summary><code>script.js</code></summary>

<!-- snapshot: m3 script.js -->
```javascript
// チャットの動きを書くファイル。サーバーとメッセージをやりとりして、画面に並べる
// API はサーバーの URL、ROOM はルームの名前。同じ ROOM の人どうしで、メッセージが見える
// どちらも、指定された値に書き換える
const API = '指定の URL';
const ROOM = '指定の ROOM';

// ここから「ここから下に書いていきます」までは、API サーバーとつなぐための準備。読まなくてよい
const TOKEN = await getToken();
console.log('あなたの ID は #' + TOKEN.split('.')[1] + ' です');

// API へ送る fetch に、つなぐための情報を自動で付ける
const sendRequest = window.fetch.bind(window);
window.fetch = (url, options = {}) => {
  if (!String(url).startsWith(API)) {
    return sendRequest(url, options);
  }
  const headers = { ...options.headers, Authorization: 'Bearer ' + TOKEN };
  return sendRequest(url, { ...options, headers });
};

async function getToken() {
  const saved = localStorage.getItem('token');
  if (saved && saved.startsWith(ROOM + '.')) {
    return saved;
  }
  const res = await fetch(API + '/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ room: ROOM }),
  });
  const body = await res.json();
  if (!res.ok) {
    throw new Error(body.message);
  }
  localStorage.setItem('token', body.token);
  return body.token;
}

// ここから下に書いていきます
// サーバーからメッセージの配列を取得し、テンプレートを複製して一覧に並べる
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();

  // 並べる前に、いま出ているメッセージを消す
  const list = document.getElementById('messages');
  const template = document.getElementById('message-template');
  list.textContent = '';

  // 1 件ずつ、見本をコピーして名前と本文を入れ、並びの最後に足す
  for (const message of messages) {
    const item = template.content.cloneNode(true);
    item.querySelector('.name').textContent = message.name;
    item.querySelector('.text').textContent = message.text;
    list.appendChild(item);
  }

  // いちばん下（いちばん新しいメッセージ）が見えるようにする
  list.scrollTop = list.scrollHeight;
}

// ページを開いたときに 1 回、一覧を出す
showMessages();

// 入力欄の名前と本文を、サーバーに「このメッセージを保存して」と送る
async function sendMessage() {
  const name = document.getElementById('name-input').value;
  const text = document.getElementById('text-input').value;

  await fetch(API + '/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name, text: text }),
  });

  // 送り終わったら本文の欄を空にして、一覧を取り直す
  document.getElementById('text-input').value = '';
  showMessages();
}

// 送信ボタンが押されたら sendMessage を動かす
document.getElementById('send-btn').addEventListener('click', sendMessage);
```

</details>

## ミッション 4：更新

### 考え方

いまは、ほかの人のメッセージを見るのに再読み込みが要ります。サーバーは、ほかの人が送ったことを自分からは知らせないためです。そこで、`showMessages` を一定の間隔で動かして、画面のほうから聞きに行きます。これが **ポーリング** です。

### 手順

#### 4-1. setInterval で定期実行する

`script.js` のいちばん下に 1 行足します。

```javascript
// 5 秒ごとに一覧を取り直す。これで、ほかの人のメッセージが届くようになる
setInterval(showMessages, 5000);
```

`setInterval(関数, ミリ秒)` は、その間隔ごとに関数を呼びます。`5000` ミリ秒は 5 秒です。

別のタブで同じ画面を開いて送ると、再読み込みしなくても、5 秒以内に元のタブに並びます。

#### 4-2. ポーリングのコスト

- 新着が無くても、リクエストは送られ続ける。20 人が 5 秒ごとに 2 時間送ると、約 3 万リクエストになる
- 新着が出るまで、最大で間隔ぶん（5 秒）遅れる
- 間隔を短くすると遅れは減るが、リクエストは増える。1 秒なら 5 倍になる

短い間にリクエストを受けすぎると、API サーバーはステータスコード 429 で断ります。

Network タブを開いておくと、5 秒ごとに `messages` の行が増えるのが見えます。遅れとリクエスト数を減らすには、「[新着を受け取る方式](#新着を受け取る方式)」の SSE や WebSocket を使います。

### 動作チェック

- [ ] ほかの人や、別のタブの自分の画面から送ったメッセージが、再読み込みしなくても 5 秒以内に並ぶ
- [ ] 自分が送ったメッセージも、ほかの人の画面に届く
- [ ] Network タブに、5 秒ごとに `messages` の行が増えていく

これでチャットの完成です。

### 詰まったとき

- 5 秒たっても増えない：Console のエラーと、`setInterval(showMessages, 5000)` の `showMessages` のうしろに `()` を付けていないかを確かめます。`()` を付けると 1 回だけ動き、5 秒ごとに `Unexpected identifier 'Promise'` の枠が出ます
- Network タブの行がとても速く増え、Status が `429` になる：`5000` の桁を確かめます
- `messages` の行が 5 秒に 2 回ずつ増える：`setInterval` を 2 回書いていないか確かめます
- ほかの人のメッセージだけが届かない：相手と `ROOM` が同じか確かめます。1 文字違うと別のルームです

### ここまでのコード

`index.html` は、ミッション 1 の「ここまでのコード」のままです。

<details>
<summary><code>script.js</code></summary>

<!-- snapshot: m4 script.js -->
```javascript
// チャットの動きを書くファイル。サーバーとメッセージをやりとりして、画面に並べる
// API はサーバーの URL、ROOM はルームの名前。同じ ROOM の人どうしで、メッセージが見える
// どちらも、指定された値に書き換える
const API = '指定の URL';
const ROOM = '指定の ROOM';

// ここから「ここから下に書いていきます」までは、API サーバーとつなぐための準備。読まなくてよい
const TOKEN = await getToken();
console.log('あなたの ID は #' + TOKEN.split('.')[1] + ' です');

// API へ送る fetch に、つなぐための情報を自動で付ける
const sendRequest = window.fetch.bind(window);
window.fetch = (url, options = {}) => {
  if (!String(url).startsWith(API)) {
    return sendRequest(url, options);
  }
  const headers = { ...options.headers, Authorization: 'Bearer ' + TOKEN };
  return sendRequest(url, { ...options, headers });
};

async function getToken() {
  const saved = localStorage.getItem('token');
  if (saved && saved.startsWith(ROOM + '.')) {
    return saved;
  }
  const res = await fetch(API + '/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ room: ROOM }),
  });
  const body = await res.json();
  if (!res.ok) {
    throw new Error(body.message);
  }
  localStorage.setItem('token', body.token);
  return body.token;
}

// ここから下に書いていきます
// サーバーからメッセージの配列を取得し、テンプレートを複製して一覧に並べる
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();

  // 並べる前に、いま出ているメッセージを消す
  const list = document.getElementById('messages');
  const template = document.getElementById('message-template');
  list.textContent = '';

  // 1 件ずつ、見本をコピーして名前と本文を入れ、並びの最後に足す
  for (const message of messages) {
    const item = template.content.cloneNode(true);
    item.querySelector('.name').textContent = message.name;
    item.querySelector('.text').textContent = message.text;
    list.appendChild(item);
  }

  // いちばん下（いちばん新しいメッセージ）が見えるようにする
  list.scrollTop = list.scrollHeight;
}

// ページを開いたときに 1 回、一覧を出す
showMessages();

// 入力欄の名前と本文を、サーバーに「このメッセージを保存して」と送る
async function sendMessage() {
  const name = document.getElementById('name-input').value;
  const text = document.getElementById('text-input').value;

  await fetch(API + '/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name, text: text }),
  });

  // 送り終わったら本文の欄を空にして、一覧を取り直す
  document.getElementById('text-input').value = '';
  showMessages();
}

// 送信ボタンが押されたら sendMessage を動かす
document.getElementById('send-btn').addEventListener('click', sendMessage);

// 5 秒ごとに一覧を取り直す。これで、ほかの人のメッセージが届くようになる
setInterval(showMessages, 5000);
```

</details>

## 振り返り：アーキテクチャとコードの対応

「[アーキテクチャ](#アーキテクチャ)」の図と、自分のコードの対応です。

| 図の中 | 自分のコード |
| --- | --- |
| クライアントの UI | `index.html` の `#messages`、`#name-input`、`#text-input`、`#send-btn`、`#message-template` |
| ① POST /messages | `sendMessage` の `fetch(..., { method: 'POST', ... })` |
| ③ GET /messages | `showMessages` の `fetch(API + '/messages')` |
| ④ DOM に描画する | `showMessages` の `for` の中の `cloneNode` と `appendChild` |
| 5 秒ごとにポーリング | `setInterval(showMessages, 5000)` |
| メッセージのデータ構造 | `messages` の 1 件ごとの `name`、`text`、`createdAt` |

図と自分のコードを指しながら、次の 3 つを説明できたら、ゴールは達成です。

1. メッセージを送信すると、どのリクエストがどこへ送られるか
2. ほかの人のメッセージが、自分の画面に表示されるまでの流れ
3. なぜポーリングが必要か

## 応用ミッション

本編が早く終わった人向けで、やさしい順（★ が少ない順）に並べています。まずヒントで挑戦し、詰まったら「答え」を開いてください。答えは、本編の完成形にそのミッションだけを足した形です。6 つ全部を入れた完成形は [advanced/](./advanced/) にあります。

### 応用 1. 見た目を自分好みにする（★）

`styles.css` を書き換えて、色・吹き出し・アイコンを自分好みにします。動きには影響しません。

- ヒント：`styles.css` の最初の `:root { ... }` に、色の名前が並んでいます。`--accent` を変えると、送信ボタンの色が変わります
- ヒント：`.message .text` の `border-radius` を大きくすると、吹き出しが丸くなります
- ヒント：開発者ツールの Elements タブで色の四角を押すと、色を選んで試せます。気に入ったら `styles.css` に写します
- ヒント：`<template>` の中に `<img>` を足すと、メッセージごとにアイコンを出せます

<details>
<summary>答え（例）</summary>

答えは 1 つではありません。たとえば、`styles.css` のいちばん下に次を足すと、ピンクの丸い吹き出しになります。

```css
:root {
  --accent: #db2777;
}

.message .text {
  background: #fce7f3;
  border-radius: 18px;
}
```

</details>

### 応用 2. 送った時刻を出す（★）

名前の横に、「16:52」のような時刻を出します。

- ヒント：`message.createdAt` に送信日時が入っています
- ヒント：`new Date(message.createdAt).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })` で「16:52」の形になります
- ヒント：名前と時刻を同じ行に並べるため、`<template>` の中を組み替えます

<details>
<summary>答え</summary>

`index.html` の `<template>` の中で、名前を `<div class="meta">` で囲み、時刻の部品を足します。

```html
<template id="message-template">
  <div class="message">
    <div class="meta">
      <span class="name"></span>
      <span class="time"></span>
    </div>
    <div class="text"></div>
  </div>
</template>
```

`script.js` の `for` の中の、`list.appendChild(item);` の前に 1 行足します。

```javascript
item.querySelector('.time').textContent = new Date(message.createdAt).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
```

時刻を名前の横に薄く出すなら、`styles.css` のいちばん下に次を足します。

```css
.message .meta {
  font-size: 12px;
  color: var(--sub);
  margin-bottom: 2px;
}

.message .time {
  margin-left: 6px;
}
```

</details>

### 応用 3. 名前を次に開いたときも覚えておく（★）

ページを開き直しても、名前を入れ直さなくて済むようにします。

- ヒント：ブラウザには、文字を覚えておける `localStorage` があります。`localStorage.setItem('name', 値)` で覚えさせ、`localStorage.getItem('name')` で取り出します
- ヒント：覚えさせるのはメッセージを送ったとき、取り出すのはページを開いたときです
- ヒント：何も覚えさせていないとき、`getItem` は `null` を返します。`?? ''` を付けると、`null` のときだけ空の文字にできます

<details>
<summary>答え</summary>

`sendMessage` の中、`await fetch(...)` のあとに 1 行足します。

```javascript
localStorage.setItem('name', name);
```

`script.js` のいちばん下に、ページを開いたときに名前の欄へ入れる 1 行を足します。

```javascript
document.getElementById('name-input').value = localStorage.getItem('name') ?? '';
```

開発者ツールの **Application** タブの「Local storage」で、覚えさせた値が見えます。並んでいる `token` の行は準備の部分が使うものなので、消さないでください。

</details>

### 応用 4. 自分のメッセージを右に寄せる（★★）

自分が送ったメッセージだけ、右に寄せて色を変えます。

- ヒント：自分のメッセージは、名前の欄の名前と `message.name` が同じメッセージです
- ヒント：部品に `class` を足すには、`部品.classList.add('mine')` と書きます
- ヒント：`cloneNode` で作った `item` の中から `.message` を探して、`class` を足します

<details>
<summary>答え</summary>

`styles.css` のいちばん下に、`mine` の見た目を足します。

```css
.message.mine {
  align-self: flex-end;
  text-align: right;
}

.message.mine .text {
  background: #dbeafe;
}
```

`script.js` の `showMessages` の中で、`for` の前に自分の名前を読んでおきます。

```javascript
const myName = document.getElementById('name-input').value.trim();
```

`for` の中の `list.appendChild(item);` の前に、次を足します。

```javascript
if (message.name === myName) {
  item.querySelector('.message').classList.add('mine');
}
```

サーバーは名前の前後の空白を取って保存するので、比べる前に `.trim()` で同じようにしています。

</details>

### 応用 5. Enter で送る、空のときは送れないようにする（★★）

本文の欄で `Enter` を押したら送れるようにします。名前か本文が空のときは、送信ボタンを押せなくします。

- ヒント：キーが押されると `'keydown'` イベントが起き、押されたキーは `event.key` で分かります
- ヒント：日本語の変換を確定する `Enter` でも `'keydown'` が起きます。このとき `event.isComposing` は `true` なので、送らないようにします
- ヒント：ボタンを押せなくするには `ボタン.disabled = true` と書きます。入力のたびに起きる `'input'` イベントで、空かどうかを調べ直します
- ヒント：空白だけのときも空とみなすには、`.trim()` を使います

<details>
<summary>答え</summary>

`script.js` に、送信ボタンを押せるかどうかを決める関数を足します。

```javascript
function updateSendButton() {
  const name = document.getElementById('name-input').value.trim();
  const text = document.getElementById('text-input').value.trim();
  document.getElementById('send-btn').disabled = name === '' || text === '';
}
```

`sendMessage` の最初の 2 行（`name` と `text` を読む行）のあとに、空のときは送らない 3 行を足します。`Enter` で送るときはボタンの `disabled` で止められないので、ここでも確かめます。

```javascript
if (name.trim() === '' || text.trim() === '') {
  return;
}
```

本文の欄を空にしたあと（`showMessages();` の前）に、ボタンの状態を直す 1 行を足します。プログラムで欄を空にしても、`'input'` イベントは起きないためです。

```javascript
updateSendButton();
```

いちばん下の近くに、`Enter` と入力のたびの処理を足します。最後の `updateSendButton();` で、ページを開いた直後のボタンを押せない状態にします。

```javascript
document.getElementById('text-input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.isComposing) {
    sendMessage();
  }
});

document.getElementById('name-input').addEventListener('input', updateSendButton);
document.getElementById('text-input').addEventListener('input', updateSendButton);
updateSendButton();
```

押せないボタンを薄くするなら、`styles.css` のいちばん下に次を足します。

```css
.send-btn:disabled {
  opacity: 0.4;
  cursor: default;
}
```

</details>

### 応用 6. 新しいメッセージだけを足す（★★★）

いまは 5 秒ごとに、全部のメッセージを消して並べ直しています。これを、まだ出していないメッセージだけを足す形に変えます。

- ヒント：メッセージの `id` は 1 件ごとに違います。出した `id` を覚えておけば、新しいものが分かります
- ヒント：覚えておくには `Set` を使います。`const shownIds = new Set();` で作り、`shownIds.add(id)` で足し、`shownIds.has(id)` で入っているかを調べます
- ヒント：`list.textContent = ''` を消し、`for` の中で、出したことのある `id` は `continue` で飛ばします
- ヒント：最下部までスクロールするのは、新しいメッセージを足したときだけにします

<details>
<summary>答え</summary>

`script.js` の `showMessages` の外（上）に、出した `id` を覚えておく入れ物を足します。

```javascript
const shownIds = new Set();
```

`showMessages` の中を次のように変え、`list.textContent = '';` は消します。応用 2 や 4 を済ませた人は、その分の行（応用 4 なら `for` の前の `const myName = …` も）を残したまま、`shownIds`・`continue`・`added` の行だけを足してください。

```javascript
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();

  const list = document.getElementById('messages');
  const template = document.getElementById('message-template');
  let added = false;

  for (const message of messages) {
    // もう出したメッセージは飛ばす
    if (shownIds.has(message.id)) {
      continue;
    }
    shownIds.add(message.id);

    const item = template.content.cloneNode(true);
    item.querySelector('.name').textContent = message.name;
    item.querySelector('.text').textContent = message.text;
    list.appendChild(item);
    added = true;
  }

  // 新しいメッセージが足されたときだけ、いちばん下が見えるようにする
  if (added) {
    list.scrollTop = list.scrollHeight;
  }
}
```

古いメッセージを読み返している途中に、5 秒ごとに最下部へ戻されることがなくなります。

</details>

## 困ったときは

画面にエラーの枠が出たら、枠の見出しで読み方が変わります。直して保存すると、枠は消えます。

- **BUILD FAILED**（Bun が古いと **Build Error**）：構文の誤りです。枠に `script.js` の行番号が出るので、その行のあたりを直します。括弧 `( ) { } [ ]` やクォート `'` の閉じ忘れが多いです
- **Runtime Error**：動かしている途中のエラーです。枠の行番号（`index-….js:37` のようなもの）は Bun がまとめ直したファイルのもので、`script.js` の行とは合いません。エラーの文言（`messages is not iterable` など）と、`at showMessages` のような関数の名前を手がかりにします

枠が出ないときは、開発者ツールの **Console** の赤い字を、同じように手がかりにします。

| こうなった | まず確かめること |
| --- | --- |
| 直したのに画面が変わらない | ファイルを保存したか（VS Code のタブ名の横に ● があれば未保存）。ブラウザを再読み込みしたか |
| `bun: command not found` | ターミナルを閉じて開き直したか |
| Windows で `bun run` が失敗する | フォルダが OneDrive の中にないか |
| ターミナルに `File not found "index.html"` | `bun run index.html` を、`index.html` のあるフォルダで実行したか |
| Console に黄色の `[Bun] Hot update was not accepted ...` | 保存したときの知らせ。ページは自動で読み直されるので、気にしなくてよい |
| `"await" can only be used inside an "async" function` | 関数の頭に `async` を付けたか |
| `Cannot read properties of null` か `Cannot set properties of null` | `getElementById` の `id` のつづり、`querySelector` の `.` の付け忘れ |
| `Failed to fetch` | `API` が指定の URL と 1 文字ずつ同じか。`headers` の `'Content-Type'` のつづり |
| Network タブの行が赤い | 行をクリックして、Response の理由を読む |
| Status が `401` か `403` | 講師に声をかける |
| Status が `429` | `setInterval` の間隔が短すぎないか、2 回以上書いていないか |
| `messages is not iterable` | `await` の付け忘れ。または Status が `200` でない（Response の理由を読む。`429` なら `setInterval` の間隔を確かめる） |
| `res.json is not a function` | `fetch` の前の `await` の付け忘れ |
| 送ったのに並ばない | 名前と本文を入れたか（空だと 400 で断られる）。`ROOM` が相手と同じか |

## 用語集

| 用語 | 意味 |
| --- | --- |
| Web アプリケーション | ブラウザの中で動くアプリ。URL を開くだけで使える |
| クライアント | サーバーにリクエストを送る側。この教材では各自のブラウザ |
| サーバー | リクエストを受けて、レスポンスを返すコンピュータ。この教材ではメッセージを保存する |
| HTML | 画面の部品と並びを書く言語 |
| CSS | 色や形などの見た目を決める言語 |
| JavaScript | 画面の動きや、サーバーとのやりとりを書く言語 |
| Bun | JavaScript をブラウザの外で動かす JavaScript ランタイム。この教材では開発サーバーとして使う |
| 開発サーバー | 書いたページを、自分の PC からブラウザに配るしくみ。`bun run index.html` で立ち上がる |
| `id` | 部品の名前。ページの中で 1 つだけ |
| `class` | 見た目の種類。何個でも付けられる |
| `<template>` | 画面に出ない見本。JavaScript が複製して使う |
| 配列 | `[ ]` でデータを並べたもの |
| オブジェクト | `{ }` で 1 件分のデータをまとめたもの |
| 関数 | 処理をまとめて名前を付けたもの。呼んだときに動く |
| JSON | サーバーとデータをやりとりするときの書き方。配列やオブジェクトとほぼ同じ形 |
| `fetch` | HTTP リクエストを送る関数 |
| GET と POST | HTTP メソッド。GET はリソースを取得する。POST はデータを送って、リソースを作成する |
| ステータスコード（Status） | レスポンスの結果を表す番号。`200` は取得に成功、`201` は作成に成功、`400` はリクエストの内容が不正、`429` はリクエストが多すぎる |
| ヘッダー | リクエストやレスポンスに、本文とは別に付ける付帯情報。`Content-Type` など |
| `textContent` | 部品の文字を、HTML として解釈せずにそのまま入れる書き方 |
| `setInterval` | 決まった間隔で、同じ処理を繰り返す関数 |
| ポーリング | クライアントから、一定の間隔でサーバーに問い合わせること |
| SSE（Server-Sent Events） | 接続を開いたまま、サーバーからクライアントへ一方向に送る方式 |
| WebSocket | 接続を張ったまま、クライアントとサーバーが双方向に送る方式 |
| `localStorage` | ブラウザに文字を覚えておく入れ物 |
| 開発者ツール | Chrome に入っている、ページの中身やエラーを調べる道具。`F12` で開く |
