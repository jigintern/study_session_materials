---
marp: true
theme: academic
paginate: true
size: 16:9
title: チャットをつくろう
style: |
  :root {
    --primary: #1d6fd1;
  }
  section h1, section h2, section h3 {
    color: #333;
  }
  section strong {
    color: var(--primary);
  }
  section a {
    color: var(--primary);
  }
  .columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5em;
  }
  section.record::before,
  section.tips::before {
    content: "記述";
    position: absolute;
    border: 3px solid var(--primary);
    color: var(--primary);
    top: 42px;
    right: 42px;
    padding: 4px 14px;
    font-size: 1.2em;
    font-weight: 700;
    letter-spacing: 0.1em;
    z-index: 10;
  }
  section.tips::before {
    content: "Tips";
    border-color: #888;
    color: #888;
  }
  .nowrap {
    white-space: nowrap;
  }
  .roles {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 0.8em;
    margin-top: 0.6em;
    width: 100%;
  }
  .roles + p {
    margin-top: 1em;
  }
  .roles .role {
    border: 3px solid #ccc;
    border-radius: 12px;
    padding: 12px 18px;
    font-size: 0.9em;
  }
  .roles .role b {
    display: block;
    font-size: 1.15em;
  }
  .roles .view { border-color: #1d6fd1; }
  .roles .logic { border-color: #b8501e; }
  .roles .store { border-color: #2c6b4f; }
  .flow {
    display: grid;
    grid-template-columns: 1.25fr 1fr 1fr 1fr 1.25fr;
    gap: 0.5em;
    align-items: stretch;
    margin: 0.6em 0 0.8em;
  }
  .flow .box {
    border: 4px solid #1d6fd1;
    border-radius: 14px;
    padding: 24px 4px;
    text-align: center;
    white-space: nowrap;
    font-size: 0.78em;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 6px;
  }
  .flow .box b {
    font-size: 1.1em;
  }
  .flow .server {
    border-color: #2c6b4f;
  }
  .flow .pipes {
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    justify-content: center;
  }
  .flow .pipe {
    white-space: nowrap;
    border: 3px solid #999;
    border-radius: 10px;
    padding: 12px 4px;
    text-align: center;
    font-size: 0.7em;
    line-height: 1.4;
  }
  .flow .pipe.loop {
    border-style: dashed;
  }
  .flow.focus .box,
  .flow.focus .pipe {
    opacity: 0.28;
  }
  .flow.m1 .client,
  .flow.m2 .get,
  .flow.m3 .post,
  .flow.m4 .loop {
    opacity: 1;
    border-color: var(--primary);
    background: #e8f1fb;
    font-weight: 700;
  }
  .layers {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0.4em 0 0.8em;
  }
  .layers .layer {
    border: 3px solid #ccc;
    border-radius: 12px;
    padding: 18px 20px;
    display: flex;
    gap: 1em;
    align-items: center;
    font-size: 0.95em;
  }
  .layers .layer b {
    min-width: 8.5em;
  }
  .layers .ui { border-color: #1d6fd1; }
  .layers .logic { border-color: #b8501e; }
  .layers .state { border-color: #2c6b4f; }
  .layers .link {
    display: flex;
    justify-content: center;
    gap: 5em;
    font-size: 0.8em;
    color: #555;
  }
  .cs {
    display: grid;
    grid-template-columns: 1fr 0.9fr 1.2fr;
    gap: 0.8em;
    align-items: center;
    margin: 0.4em 0 0.6em;
    font-size: 0.8em;
  }
  .cs .clients {
    display: flex;
    flex-direction: column;
    gap: 0.4em;
  }
  .cs .node {
    border: 3px solid #1d6fd1;
    border-radius: 10px;
    padding: 10px;
    text-align: center;
  }
  .cs .node.srv {
    border: 4px solid #2c6b4f;
    padding: 36px 10px;
  }
  .cs .node.srv b {
    display: block;
    font-size: 1.2em;
  }
  .cs .wire {
    text-align: center;
    line-height: 1.6;
    border-top: 3px solid #999;
    border-bottom: 3px solid #999;
    padding: 8px 0;
  }
  .ways {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 0.8em;
    margin: 0.3em 0 0.5em;
    font-size: 0.86em;
  }
  .ways .way {
    border: 3px solid #ccc;
    border-radius: 12px;
    padding: 12px 14px;
  }
  .ways .way b {
    font-size: 1.2em;
    margin-right: 0.4em;
  }
  .ways .seq {
    margin: 0.6em 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .ways .seq div {
    border-radius: 6px;
    padding: 4px 8px;
    white-space: nowrap;
  }
  .ways .seq .up { background: #e8f1fb; }
  .ways .seq .down { background: #e6f2ec; margin-left: 1.2em; }
  .ways .way p {
    margin: 0;
    font-size: 0.95em;
  }
  svg.seqs {
    width: 100%;
    height: auto;
  }
  svg.usecase {
    width: 100%;
    height: auto;
    margin-top: 0.2em;
  }
  .legend {
    font-size: 0.8em;
  }
  .legend .out {
    color: #999;
  }
  section mark {
    background: #ffe066;
    color: inherit;
    padding: 0 0.15em;
    border-radius: 4px;
  }
  section.compact pre {
    font-size: 0.75em;
  }
  section.dense ol {
    font-size: 0.8em;
  }
  section.spec td:first-child {
    white-space: nowrap;
  }
  section.compact table {
    font-size: 0.85em;
  }
---

<!-- _class: lead -->

# **チャットアプリ** をつくろう

## HTML / CSS / JavaScript でつくるWebチャットアプリ

---

## ゴール

### チャットアプリの動作原理を理解して<br>簡単なものを自分で作成できるようになる

![bg right:40% fit](screenshots/completed.png)

- 名前と本文を入力して送信する
- 送信したメッセージが一覧に表示される
- 他の参加者のメッセージが自動で表示される

---

## 流れ

1. **はじめに** — 環境構築
2. **チャットアプリの構成** — 画面の分解、クライアントとサーバー、使う技術
3. **今回の仕様** — ユースケース、仕様と理由、新着を受け取る方式
4. **ミッション 1：UI** — HTML で画面の構造を作る
5. **ミッション 2：受信** — GET でメッセージ一覧を取得して表示する
6. **ミッション 3：送信** — POST でメッセージを送る
7. **ミッション 4：更新** — ポーリングで新着を反映する
8. **振り返り** — アーキテクチャとコードの対応

早く終わった人は **応用ミッション** へ

---

## 進め方

- 手順はすべて **手元資料（`DOCS.md`）** にある
- スライドでは、各ミッションの設計と、書くコードの要点を説明する
- 説明を聞いてから進めても、先に進めてもよい
- 詰まったら、随時質問してください！

---

## 準備：使う道具

| 道具 | 用途 |
|---|---|
| **Google Chrome** | 動作確認と開発者ツール |
| **VS Code** | エディタ |
| **Bun** | JavaScript ランタイム。この教材では開発サーバーとして使う |

- 上記3つが入っている人は、**次のスライドの手順**から
- まだの人は、手元資料の「準備 2」でインストールする
- Bun が入らない人は、**同じテンプレートを StackBlitz で開く**（手元資料の「StackBlitz で開く」）

---

## 準備 1・3・4. テンプレートを開く

1. 手元資料のリンクから **`chat.zip` をダウンロード**して展開する
2. VS Code の「ファイル」→「フォルダーを開く」で、**`chat` フォルダごと**開く
3. `script.js` の `API` と `ROOM` を、**指定の値** に書き換える（次のスライド）
4. 「ターミナル」→「新しいターミナル」で、開発サーバーを起動する

```bash
bun run index.html
```

5. 出た URL を **Chrome で開き**、`F12`（Mac は `Cmd + Option + I`）で **Console** を見る

**成功** — 薄いグレーの **空の画面** が出て、Console に「**あなたの ID は #1a2b です**」のような行が出る

---

<!-- _class: record -->

## 準備 3. `API` と `ROOM` を設定する

**書く場所** — `script.js` の先頭の 2 行。`'` と `'` の間を、指定の値に書き換える

```javascript
const API = '指定の URL';
const ROOM = '指定の ROOM';
```

| 定数 | 中身 |
|---|---|
| `API` | サーバーの URL |
| `ROOM` | ルームの名前。同じ ROOM の人どうしで、メッセージが見える |

---

<!-- _class: record -->

## スライドの記号

### 右上に「記述」があるスライドは、コードを書く

**書く場所** — `sendMessage` の中（どのファイルの、どこに書くか）

```javascript
async function sendMessage() {
  const name = document.getElementById('name-input').value;
  %%console.log(name, text);%%
  @@await fetch(API + '/messages', {@@
    // …… 3-2 のまま
  @@});@@
}
```

<mark>ハイライト</mark> は書き足す行、<del>取り消し線</del> は消す行。印の無い行と `…… のまま` の行は、前に書いたまま残す。

**成功** — こうなったら、次に進んでよい

---

<!-- _class: lead -->

# チャットアプリの構成

## 何が必要で、どう動いているか

---

## チャットアプリに必要なものは？

普段使っているチャットアプリを思い出して、考えてみてください。

- UI には何がある？
- どんな機能がある？
- 他人が送ったメッセージは、どういう経路で自分の画面に届く？

---

<!-- _class: dense -->

## 画面を分解する

![bg left:60% fit](screenshots/modern-chat.png)

1. **ルーム一覧** — 切り替え、未読数
2. **ルーム名** — 参加者数
3. **メッセージ** — アイコン・名前・時刻・本文
4. **リアクション** — 絵文字で反応
5. **画像** — ファイルの送信
6. **自分のメッセージ** — 右寄せ、既読数
7. **入力中の表示** — 他の人の状態
8. **入力フォーム** — 入力、添付、送信

---

<!-- _class: compact -->

## 要素を整理する

### どの機能も、**送信・受信・表示** の組み合わせでできている

<div class="columns" style="grid-template-columns: 1fr 1.15fr">
<div>

| 土台 | 中身 |
|---|---|
| **送信** | ⑧ の入力フォームから、<br>メッセージをサーバーに送る |
| **受信** | 他の人が送ったメッセージを、<br>サーバーから受け取る |
| **表示** | 受け取ったメッセージを、<br>③ のように一覧に並べる |

</div>
<div>

| 土台の上の機能 | 言い換えると |
|---|---|
| ① ② ルーム | 送受信の宛先をルームで分ける |
| ④ リアクション | 絵文字を送受信して表示 |
| ⑤ 画像 | ファイルを送受信して表示 |
| ⑥ 既読 | 「読んだ」を送受信して数を表示 |
| ⑦ 入力中の表示 | 「入力中」を送受信して表示 |

</div>
</div>

---

<!-- _class: compact -->

## 今回作る画面

![bg left:36% fit](screenshots/anatomy.png)

今回は、土台の **送信・受信・表示** だけを持つ画面を作る。

| | 要素 | 役割 |
|---|---|---|
| ① | 見出し | アプリ名 |
| ② | メッセージ一覧 | 受信したメッセージを古い順に並べる |
| ③ | メッセージ | 送信者名と本文。件数分繰り返す |
| ④ | 名前の入力欄 | 送信者名を入れる |
| ⑤ | 本文の入力欄 | 送るメッセージを入れる |
| ⑥ | 送信ボタン | 押すと ④⑤ の内容を送信する |

---

## 構成要素：UI・処理・状態

<div class="layers">
<div class="layer ui"><b>UI</b><span>② メッセージ一覧　③ メッセージ　④⑤ 入力欄　⑥ 送信ボタン</span></div>
<div class="link"><span>↓ ⑥ がクリックされる</span><span>↑ ② に描画する</span></div>
<div class="layer logic"><b>処理（JavaScript）</b><span>送信する　受信する　表示する（5 秒ごとに受信し直す）</span></div>
<div class="link"><span>↓ メッセージを追加する</span><span>↑ メッセージを読み出す</span></div>
<div class="layer state"><b>状態（データ）</b><span>メッセージの配列 <code>[{ name, text, createdAt }, …]</code></span></div>
</div>

**状態（メッセージの配列）は、どこに置くか？**

---

## クライアントとサーバー

### 状態を全員で共有するには、サーバーが要る

<div class="cs">
<div class="clients"><div class="node">ブラウザ A</div><div class="node">ブラウザ B</div><div class="node">ブラウザ C</div></div>
<div class="wire">リクエスト →<br>← レスポンス<br><small>HTTP</small></div>
<div class="node srv"><b>サーバー</b>メッセージの配列を保存<br>（データベース）</div>
</div>

- ブラウザの中だけに保存したメッセージは、**他の参加者から見えない**
- 全員がアクセスできる **サーバー** に状態を置き、各ブラウザ（**クライアント**）は<br>そこへ送信し、そこから取得する

---

## 使う技術

| 要素 | 技術 | この教材では |
|---|---|---|
| UI の構造 | **HTML** | 自分で書く |
| 見た目 | **CSS** | 配布したものを使う |
| 処理 | **JavaScript** | 自分で書く |
| 通信 | **HTTP**（GET・POST） | `fetch` で使う |
| データ形式 | **JSON** | サーバーとやりとりする |
| 保存 | **サーバー**・**データベース** | 用意済みの API サーバーを使う |

---

## メッセージのデータ構造

```json
{
  "id": "0b7d3c52-8f4e-4d1a-9c2b-5e6f7a8b9c0d",
  "name": "たろう",
  "text": "届きました！",
  "createdAt": "2026-04-01T07:53:00.000Z"
}
```

| キー | 中身 |
|---|---|
| `id` | メッセージを区別する ID（UUID）。サーバーが付ける |
| `name`・`text` | 送信者の名前と本文。クライアントが送る |
| `createdAt` | 送信日時（ISO 8601、UTC）。サーバーが付ける |

---

## アーキテクチャ

<div class="flow">
<div class="box client"><b>クライアント A</b>自分のブラウザ</div>
<div class="pipes"><div class="pipe post">① POST /messages →<br>{ name, text }</div></div>
<div class="box server"><b>サーバー</b>② メッセージを<br>保存する</div>
<div class="pipes"><div class="pipe get">③ GET /messages →<br>メッセージの配列</div><div class="pipe loop">5 秒ごとにポーリング</div></div>
<div class="box client"><b>クライアント B</b>他の参加者の<br>ブラウザ</div>
</div>

④ クライアント B は、受け取った配列を DOM に描画する。<br>実際には、どのクライアントも **POST と GET の両方** を行う。

---

<!-- _class: lead -->

# 今回の仕様

## この講座で作成するアプリ

---

## 今回の仕様：ユースケース

<svg class="usecase" viewBox="0 0 1100 420" xmlns="http://www.w3.org/2000/svg">
  <g stroke="#333" stroke-width="3" fill="none">
    <circle cx="90" cy="120" r="22"/>
    <line x1="90" y1="142" x2="90" y2="205"/>
    <line x1="50" y1="165" x2="130" y2="165"/>
    <line x1="90" y1="205" x2="58" y2="255"/>
    <line x1="90" y1="205" x2="122" y2="255"/>
  </g>
  <text x="90" y="292" text-anchor="middle" font-size="24">参加者</text>
  <rect x="200" y="12" width="660" height="400" rx="10" fill="none" stroke="#333" stroke-width="2.5"/>
  <text x="215" y="44" font-size="23" font-weight="700">チャットアプリ</text>
  <g stroke="#333" stroke-width="2.5">
    <line x1="130" y1="155" x2="356" y2="85"/>
    <line x1="130" y1="170" x2="356" y2="170"/>
    <line x1="130" y1="185" x2="356" y2="255"/>
    <line x1="704" y1="85" x2="900" y2="150"/>
    <line x1="704" y1="170" x2="900" y2="168"/>
    <line x1="704" y1="255" x2="900" y2="186"/>
  </g>
  <g text-anchor="middle">
    <g stroke="#1d6fd1" stroke-width="3" fill="#e8f1fb">
      <ellipse cx="530" cy="85" rx="174" ry="38"/>
      <ellipse cx="530" cy="170" rx="174" ry="38"/>
      <ellipse cx="530" cy="255" rx="174" ry="38"/>
    </g>
    <text x="530" y="80" font-size="24">メッセージを送信する</text>
    <text x="530" y="106" font-size="21">名前と本文</text>
    <text x="530" y="179" font-size="24">メッセージ一覧を見る</text>
    <text x="530" y="250" font-size="24">新着を受け取る</text>
    <text x="530" y="276" font-size="21">5 秒ごと</text>
    <g stroke="#aaa" stroke-width="2" stroke-dasharray="7 5" fill="none">
      <ellipse cx="295" cy="362" rx="76" ry="28"/>
      <ellipse cx="455" cy="362" rx="76" ry="28"/>
      <ellipse cx="615" cy="362" rx="76" ry="28"/>
      <ellipse cx="775" cy="362" rx="76" ry="28"/>
    </g>
    <g fill="#999" font-size="21">
      <text x="295" y="369">ログインする</text>
      <text x="455" y="369">ルームを選ぶ</text>
      <text x="615" y="369">既読を付ける</text>
      <text x="775" y="369">画像を送る</text>
    </g>
  </g>
  <rect x="900" y="128" width="185" height="80" rx="6" fill="#fff" stroke="#2c6b4f" stroke-width="3"/>
  <text x="992" y="158" text-anchor="middle" font-size="21" fill="#555">«system»</text>
  <text x="992" y="188" text-anchor="middle" font-size="23" font-weight="700">API サーバー</text>
</svg>

<span class="legend"><b class="in">実線</b>：今回作る　<b class="out">点線</b>：今回は作らない</span>

---

<!-- _class: spec compact -->

## 仕様と理由

| 項目 | 仕様 | 理由 |
|---|---|---|
| ルーム | 全員が同じ 1 つを使う | ルームの作成・選択が要らず、送受信に集中できる |
| ログイン | なし | ログインは、それだけで大きなテーマになる |
| 送信者名 | 送信のたびに入力欄の値を送る | ログインが無いので、サーバーは名前を知らない |
| 表示する項目 | 名前と本文 | UI を最小限にする。日時の表示は応用ミッション |
| 新着の反映 | 5 秒ごとのポーリング | 次のスライドで比較する |

---

## 新着を受け取る方式

<svg class="seqs" viewBox="0 0 1110 410" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="ah" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="12" refY="7" orient="auto"><path d="M0,0 L14,7 L0,14 z" fill="#333"/></marker>
<marker id="ahs" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="2" refY="7" orient="auto"><path d="M14,0 L0,7 L14,14 z" fill="#333"/></marker></defs>
<text x="175" y="30" text-anchor="middle" font-size="25" font-weight="700">ポーリング</text>
<rect x="10" y="70" width="140" height="38" rx="6" fill="#fff" stroke="#1d6fd1" stroke-width="3"/>
<text x="80" y="97" text-anchor="middle" font-size="21">クライアント</text>
<line x1="80" y1="108" x2="80" y2="360" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/>
<rect x="200" y="70" width="140" height="38" rx="6" fill="#fff" stroke="#2c6b4f" stroke-width="3"/>
<text x="270" y="97" text-anchor="middle" font-size="21">サーバー</text>
<line x1="270" y1="108" x2="270" y2="360" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/>
<line x1="80" y1="150" x2="262" y2="150" stroke="#333" stroke-width="2.5" marker-end="url(#ah)"/>
<text x="175" y="141" text-anchor="middle" font-size="21">GET</text>
<line x1="270" y1="195" x2="88" y2="195" stroke="#333" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ah)"/>
<text x="175" y="186" text-anchor="middle" font-size="21">新着なし</text>
<text x="90" y="240" font-size="21" fill="#555">… 5 秒待つ</text>
<line x1="80" y1="290" x2="262" y2="290" stroke="#333" stroke-width="2.5" marker-end="url(#ah)"/>
<text x="175" y="281" text-anchor="middle" font-size="21">GET</text>
<line x1="270" y1="335" x2="88" y2="335" stroke="#333" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ah)"/>
<text x="175" y="326" text-anchor="middle" font-size="21">新着 1 件</text>
<text x="175" y="395" text-anchor="middle" font-size="22">一定間隔で問い合わせる</text>
<text x="555" y="30" text-anchor="middle" font-size="25" font-weight="700">SSE</text>
<text x="555" y="56" text-anchor="middle" font-size="21" fill="#555">Server-Sent Events</text>
<rect x="390" y="70" width="140" height="38" rx="6" fill="#fff" stroke="#1d6fd1" stroke-width="3"/>
<text x="460" y="97" text-anchor="middle" font-size="21">クライアント</text>
<line x1="460" y1="108" x2="460" y2="360" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/>
<rect x="580" y="70" width="140" height="38" rx="6" fill="#fff" stroke="#2c6b4f" stroke-width="3"/>
<text x="650" y="97" text-anchor="middle" font-size="21">サーバー</text>
<line x1="650" y1="108" x2="650" y2="360" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/>
<rect x="466" y="160" width="178" height="130" fill="#e6f2ec"/>
<text x="555" y="282" text-anchor="middle" font-size="21" fill="#2c6b4f">1 つのレスポンス</text>
<line x1="460" y1="150" x2="642" y2="150" stroke="#333" stroke-width="2.5" marker-end="url(#ah)"/>
<text x="555" y="141" text-anchor="middle" font-size="21">GET（1 回だけ）</text>
<line x1="650" y1="200" x2="468" y2="200" stroke="#333" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ah)"/>
<text x="555" y="191" text-anchor="middle" font-size="21">新着 1 件</text>
<line x1="650" y1="250" x2="468" y2="250" stroke="#333" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ah)"/>
<text x="555" y="241" text-anchor="middle" font-size="21">新着 1 件</text>
<line x1="460" y1="340" x2="642" y2="340" stroke="#333" stroke-width="2.5" marker-end="url(#ah)"/>
<text x="555" y="331" text-anchor="middle" font-size="21">送信は別の POST</text>
<text x="555" y="395" text-anchor="middle" font-size="22">レスポンスを返し続ける</text>
<text x="935" y="30" text-anchor="middle" font-size="25" font-weight="700">WebSocket</text>
<rect x="770" y="70" width="140" height="38" rx="6" fill="#fff" stroke="#1d6fd1" stroke-width="3"/>
<text x="840" y="97" text-anchor="middle" font-size="21">クライアント</text>
<line x1="840" y1="108" x2="840" y2="360" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/>
<rect x="960" y="70" width="140" height="38" rx="6" fill="#fff" stroke="#2c6b4f" stroke-width="3"/>
<text x="1030" y="97" text-anchor="middle" font-size="21">サーバー</text>
<line x1="1030" y1="108" x2="1030" y2="360" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/>
<rect x="846" y="160" width="178" height="200" fill="#e6f2ec"/>
<text x="935" y="352" text-anchor="middle" font-size="21" fill="#2c6b4f">WebSocket の接続</text>
<line x1="848" y1="150" x2="1022" y2="150" stroke="#333" stroke-width="2.5" marker-end="url(#ah)" marker-start="url(#ahs)"/>
<text x="935" y="141" text-anchor="middle" font-size="21">接続を切り替え</text>
<line x1="1030" y1="200" x2="848" y2="200" stroke="#333" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ah)"/>
<text x="935" y="191" text-anchor="middle" font-size="21">新着 1 件</text>
<line x1="840" y1="250" x2="1022" y2="250" stroke="#333" stroke-width="2.5" marker-end="url(#ah)"/>
<text x="935" y="241" text-anchor="middle" font-size="21">送信</text>
<line x1="1030" y1="300" x2="848" y2="300" stroke="#333" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ah)"/>
<text x="935" y="291" text-anchor="middle" font-size="21">新着 1 件</text>
<text x="935" y="395" text-anchor="middle" font-size="22">同じ接続で双方向に送る</text>
</svg>

**SSE**：GET の **レスポンスを閉じずに** 送り続ける。逆向きには送れない<br>**WebSocket**：HTTP の接続を **WebSocket に切り替え**、どちらからも送れる

---

## ポーリングを選ぶ理由

| 方式 | 新着の遅れ | クライアントの実装 | サーバーの実装 |
|---|---|---|---|
| **ポーリング** | 最大で間隔ぶん（5 秒） | `fetch` と `setInterval` | 通常の HTTP API |
| **SSE** | ほぼ無い | `EventSource` | 接続を保ったまま送り続ける |
| **WebSocket** | ほぼ無い | `WebSocket` と受信のイベント処理 | 接続の管理と、全員への配信 |

ポーリングは、**GET と POST だけで動く**。サーバーも通常の HTTP API のままでよい。<br>代わりに遅れとリクエスト数が増える。

---

## 実装範囲

| | 中身 |
|---|---|
| **実装する** | UI の構造（HTML）、送信・受信・ポーリング（JavaScript） |
| **用意済み** | 見た目（CSS）、API サーバー（保存とデータベース） |

---

## ミッションとアーキテクチャの対応

| ミッション | 実装するもの | 図の該当箇所 |
|---|---|---|
| 1 | UI の構造（HTML） | **クライアント** |
| 2 | 受信 | **③ GET** と ④ 描画 |
| 3 | 送信 | **① POST** |
| 4 | 更新 | **5 秒ごとにポーリング** |

4 つそろうと、① から ④ がつながってチャットとして動く。

---

<!-- _class: lead -->

# ミッション 1

## UI：HTML で画面の構造を作る

---

## 実装箇所：**UI**

<div class="flow focus m1">
<div class="box client"><b>クライアント A</b>自分のブラウザ</div>
<div class="pipes"><div class="pipe post">① POST /messages →<br>{ name, text }</div></div>
<div class="box server"><b>サーバー</b>② メッセージを<br>保存する</div>
<div class="pipes"><div class="pipe get">③ GET /messages →<br>メッセージの配列</div><div class="pipe loop">5 秒ごとにポーリング</div></div>
<div class="box client"><b>クライアント B</b>他の参加者の<br>ブラウザ</div>
</div>

HTML だけで UI の構造を作る。この時点では、まだ動作しない。

---

## 設計：HTML には **構造だけ** を書く

- メッセージは送信されるたびに増えるので、HTML に直接は書けない
- HTML には、**空のメッセージ一覧** と入力フォームだけを置く
- 中身は、JavaScript が DOM を操作して入れる
- そのために、JavaScript から探す要素に **`id`** を付ける
- 件数は決まっていないので、メッセージ 1 件分の **テンプレート** を 1 つ用意する

| 要素 | 使う場面 |
|---|---|
| メッセージ一覧 `#messages` | ミッション 2 で、JavaScript が中身を入れる |
| 入力欄・送信ボタン | ミッション 3 で、値を読んで送信する |
| テンプレート `#message-template` | ミッション 2 で、複製して一覧に追加する |

---

## `id` と `class`

| 属性 | 用途 | 例 |
|---|---|---|
| `id` | ページ内で **一意**。JavaScript が要素を取得するのに使う | `id="messages"` |
| `class` | CSS で見た目を当てる。同じ値を何度でも使える | `class="message"` |

配布した CSS は、決まった class 名に対してスタイルを当てている。<br>class 名は **手元資料のとおり** に書く。

---

## `<template>` 要素

- `<template>` の中身は **描画されない**
- JavaScript で中身を **複製** し、値を入れて一覧に追加する
- 10 件なら 10 回複製する

1 件分の構造を HTML 側に書いておけるので、JavaScript で要素を 1 つずつ組み立てずに済む。

---

<!-- _class: record -->

## 1-1. 枠と見出し

**書く場所** — `index.html` の `<body>` の中（`<!-- ここから下に書いていきます -->` の下）

```html
<div class="chat">
  <h1 class="chat-title">チャット</h1>
</div>
```

このあと書く要素は、すべて `<div class="chat">` の中（`<h1>` の下）に入れる。

**成功** — 画面の中央に白い枠が出て、上に「チャット」と表示される

---

<!-- _class: record -->

## 1-2. メッセージ一覧

**書く場所** — `<h1>` の下

```html
<div class="chat">
  <h1 class="chat-title">チャット</h1>
  @@<div id="messages" class="messages"></div>@@
</div>
```

**成功** — 表示は 1-1 から変わらない（一覧の中身が空のため）

---

<!-- _class: record compact -->

## 1-3. 入力欄と送信ボタン

**書く場所** — メッセージ一覧の下

```html
<div class="chat">
  <h1 class="chat-title">チャット</h1>
  <div id="messages" class="messages"></div>
  @@<div class="form">@@
    @@<input id="name-input" class="name-input" placeholder="名前">@@
    @@<input id="text-input" class="text-input" placeholder="メッセージを入力">@@
    @@<button id="send-btn" class="send-btn">送信</button>@@
  @@</div>@@
</div>
```

**成功** — 画面のいちばん下に、名前と本文の入力欄と、青い送信ボタンが表示される

---

<!-- _class: record -->

## 1-4. メッセージ 1 件を手で書く

**書く場所** — メッセージ一覧の `<div>` と `</div>` の間

```html
<div id="messages" class="messages">
  @@<div class="message">@@
    @@<div class="name">たろう</div>@@
    @@<div class="text">はじめまして！</div>@@
  @@</div>@@
</div>
```

**成功** — 一覧の上のほうに、小さな名前と吹き出しの本文が表示される

---

<!-- _class: record compact -->

## 1-5. メッセージ 1 件を `<template>` に移す

**書く場所** — 1-4 の 1 件を、`<div class="chat">` を閉じた `</div>` の下へ移す

```html
<div class="chat">
  <!-- …… 1-1 のまま -->
  <div id="messages" class="messages">
    %%<div class="message">%%
      %%<div class="name">たろう</div>%%
      %%<div class="text">はじめまして！</div>%%
    %%</div>%%
  </div>
  <!-- …… 1-3 のまま -->
</div>
@@<template id="message-template">@@
  @@<div class="message">@@
    @@<div class="name"></div>@@
    @@<div class="text"></div>@@
  @@</div>@@
@@</template>@@
```

**成功** — 1-4 で出たメッセージが消える（`<template>` の中は描画されない）

---

## ミッション 1 の完成形

![bg right:40% fit](screenshots/m1.png)

**確認項目**

- 上に見出し「チャット」
- 下に名前と本文の入力欄、「送信」ボタン
- メッセージ一覧は **空**。テンプレートの中身は表示されていない

---

<!-- _class: lead -->

# ミッション 2

## 受信：GET でメッセージ一覧を取得して表示する

---

## 実装箇所：**③ GET と ④ 描画**

<div class="flow focus m2">
<div class="box client"><b>クライアント A</b>自分のブラウザ</div>
<div class="pipes"><div class="pipe post">① POST /messages →<br>{ name, text }</div></div>
<div class="box server"><b>サーバー</b>② メッセージを<br>保存する</div>
<div class="pipes"><div class="pipe get">③ GET /messages →<br>メッセージの配列</div><div class="pipe loop">5 秒ごとにポーリング</div></div>
<div class="box client"><b>クライアント B</b>他の参加者の<br>ブラウザ</div>
</div>

サーバーからメッセージの配列を取得し、DOM に描画する。

---

## 設計：状態はサーバーが持つ

クライアントはメッセージを持っていないので、表示のたびにサーバーから取得する。

1. `GET /messages` でメッセージの配列を取得する
2. レスポンスの JSON を、JavaScript の配列に変換する
3. 一覧の中身を **いったん空** にする
4. 配列の各要素について、テンプレートを複製して値を入れ、一覧に追加する
5. 一覧を最下部（最新）までスクロールする

**毎回すべて描画し直す理由** — 差分だけを追加するより実装が単純で、サーバーの状態と表示がずれない。<br>差分だけを追加する方法は応用ミッションで扱う。

---


<!-- _class: compact -->

## HTTP メソッドとステータスコード

| メソッド | 意味 | この教材での使い方 |
|---|---|---|
| **GET** | リソースを取得する | メッセージ一覧の取得 |
| **POST** | リソースを作成する | メッセージの送信 |

| ステータスコード | 意味 |
|---|---|
| `200` OK | 取得に成功 |
| `201` Created | 作成に成功 |
| `400` Bad Request | リクエストの内容が不正（名前や本文が空など） |

**JSON** — データをテキストで表す形式。JavaScript のオブジェクト・配列とほぼ同じ書き方。

---

<!-- _class: compact -->

## `fetch` — HTTP リクエストを送る

```javascript
const res = await fetch(API + '/messages');
const messages = await res.json();
```

| コード | 意味 |
|---|---|
| `fetch(url)` | `url` に GET リクエストを送る |
| `res` | レスポンス（ステータスコードやヘッダーを含む） |
| `res.json()` | レスポンスの本文（JSON）を JavaScript の値に変換する |

返るのは **最新の 50 件** を **古い順** に並べた配列。Network タブの Response で、JSON のまま見える。

---

## 非同期処理と `await`

通信には時間がかかる。`fetch` は結果をすぐには返さず、**Promise**（あとで結果が入る値）を返す。

**ルールは 2 つ**

1. `fetch` と `res.json()` には `await` を付け、結果が返るまで待つ
2. `await` を使う関数には `async` を付ける

付け忘れると、値が `Promise { <pending> }` のままになる。

---

## DOM への描画

1. `template.content.cloneNode(true)` — テンプレートの中身を **複製** する
2. `.textContent = ...` — 複製した要素に **名前と本文を入れる**
3. `list.appendChild(item)` — 一覧の **末尾に追加** する

これを `for (const message of messages)` で配列の要素の数だけ繰り返す。<br>描画の前に `list.textContent = ''` で一覧を空にする。

---

<!-- _class: tips -->

## XSS 対策：`textContent` を使う

一覧に表示するのは、**他人が入力した文字列**。

| プロパティ | `<b>あ</b>` が送られてきたら |
|---|---|
| `textContent` | `<b>あ</b>` という **文字列として** 表示される |
| `innerHTML` | **HTML として解釈** され、太字になる |

`innerHTML` を使うと、他人が送った HTML や JavaScript がページ上で実行されうる（**XSS**）。<br>ユーザーの入力を表示するときは `textContent` を使う。

---

<!-- _class: record compact -->

## 2-1. `fetch` で取得する

**書く場所** — `script.js` の末尾（`// ここから下に書いていきます` の下）

```javascript
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();
  console.log(messages);
}

showMessages();
```

最後の `showMessages();` — 定義した関数を、ページを開いたときに 1 回実行する。

**成功** — 開発者ツールの **Console** に、メッセージの配列が出る

---

<!-- _class: record compact -->

## 2-2. テンプレートを複製して並べる

**書く場所** — `showMessages` の中

```javascript
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();
  %%console.log(messages);%%
  @@const list = document.getElementById('messages');@@
  @@const template = document.getElementById('message-template');@@
  @@list.textContent = '';@@
  @@for (const message of messages) {@@
    @@const item = template.content.cloneNode(true);@@
    @@item.querySelector('.name').textContent = message.name;@@
    @@item.querySelector('.text').textContent = message.text;@@
    @@list.appendChild(item);@@
  @@}@@
}
```

**成功** — サーバーにあるメッセージが、一覧に **古い順** に表示される

---

<!-- _class: record compact -->

## 2-3. 最新のメッセージまでスクロールする

**書く場所** — `showMessages` の中、`for` の閉じかっこ `}` の下

```javascript
  for (const message of messages) {
    // …… 2-2 のまま
  }
  @@list.scrollTop = list.scrollHeight;@@
}
```

`scrollHeight` — 一覧の中身の全体の高さ。`scrollTop` に入れると、そこまでスクロールする。

**成功** — メッセージが一覧の枠からあふれても、**いちばん下の最新のメッセージ** が見えている

---

## ミッション 2 の完成形

![bg right:40% fit](screenshots/m2.png)

**確認項目**

- すでに入っているメッセージが、**古い順** に表示される
- 開発者ツールの **Network** で、GET の `messages` のステータスが **200**
- **Console** にエラーが出ていない

送信ボタンはまだ動作しない（ミッション 3 で実装する）。

---

<!-- _class: lead -->

# ミッション 3

## 送信：POST でメッセージを送る

---

## 実装箇所：**① POST**

<div class="flow focus m3">
<div class="box client"><b>クライアント A</b>自分のブラウザ</div>
<div class="pipes"><div class="pipe post">① POST /messages →<br>{ name, text }</div></div>
<div class="box server"><b>サーバー</b>② メッセージを<br>保存する</div>
<div class="pipes"><div class="pipe get">③ GET /messages →<br>メッセージの配列</div><div class="pipe loop">5 秒ごとにポーリング</div></div>
<div class="box client"><b>クライアント B</b>他の参加者の<br>ブラウザ</div>
</div>

入力欄の名前と本文を、POST リクエストでサーバーに送る。

---

## 設計：送信後はサーバーから取得し直す

1. 入力欄から名前と本文を読む
2. `POST /messages` で送信する
3. サーバーが **`id` と `createdAt` を付けて** 保存する
4. 本文の入力欄を空にし、`showMessages()` で一覧を取得し直す

**送信したメッセージを直接 DOM に追加しない理由** — 保存に失敗しても表示されてしまう。<br>サーバーから取得し直せば、表示は常に **サーバーの状態と一致** する。

---

## POST リクエスト

```javascript
await fetch(API + '/messages', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: name, text: text }),
});
```

| キー | 意味 |
|---|---|
| `method` | HTTP メソッド。作成なので `POST` |
| `headers` | リクエストのヘッダー（本文とは別に付ける付帯情報）。`Content-Type` で、本文が JSON であることを示す |
| `body` | リクエストの本文 |

`JSON.stringify` — オブジェクトを JSON の文字列に変換する。`res.json()` の逆。

---

<!-- _class: record compact -->

## 3-1. 入力欄の値を読む

**書く場所** — `script.js` の末尾

```javascript
async function sendMessage() {
  const name = document.getElementById('name-input').value;
  const text = document.getElementById('text-input').value;
  console.log(name, text);
}

document.getElementById('send-btn').addEventListener('click', sendMessage);
```

`addEventListener(イベント名, 関数)` — 要素でイベントが起きたときに、関数を呼び出す。

**成功** — 名前と本文を入れて送信すると、**Console** に 2 つが出る

---

<!-- _class: record compact -->

## 3-2. POST で送信する

**書く場所** — `sendMessage` の中

```javascript
async function sendMessage() {
  const name = document.getElementById('name-input').value;
  const text = document.getElementById('text-input').value;
  %%console.log(name, text);%%
  @@await fetch(API + '/messages', {@@
    @@method: 'POST',@@
    @@headers: { 'Content-Type': 'application/json' },@@
    @@body: JSON.stringify({ name: name, text: text }),@@
  @@});@@
}
```

**成功** — 送信したあとにリロードすると、**自分のメッセージが一覧の末尾に** 表示される

---

<!-- _class: record compact -->

## 3-3. 送信後に一覧を取得し直す

**書く場所** — `sendMessage` の中、`fetch` の `});` の下

```javascript
  await fetch(API + '/messages', {
    // …… 3-2 のまま
  });
  @@document.getElementById('text-input').value = '';@@
  @@showMessages();@@
}
```

**成功** — 送信すると、リロードしなくても **一覧の末尾に自分のメッセージ** が表示され、本文の欄が空になる

---

## ミッション 3 の完成形

![bg right:40% fit](screenshots/m3.png)

**確認項目**

- 送信したメッセージが **末尾** に表示される
- 本文の入力欄が **空** になる（名前は残る）
- リロードしても、送信したメッセージが **残っている**（サーバーに保存された）
- Network で、POST の `messages` のステータスが **201**

---

<!-- _class: lead -->

# ミッション 4

## 更新：ポーリングで新着を反映する

---

## 実装箇所：**ポーリング**

<div class="flow focus m4">
<div class="box client"><b>クライアント A</b>自分のブラウザ</div>
<div class="pipes"><div class="pipe post">① POST /messages →<br>{ name, text }</div></div>
<div class="box server"><b>サーバー</b>② メッセージを<br>保存する</div>
<div class="pipes"><div class="pipe get">③ GET /messages →<br>メッセージの配列</div><div class="pipe loop">5 秒ごとにポーリング</div></div>
<div class="box client"><b>クライアント B</b>他の参加者の<br>ブラウザ</div>
</div>

他の参加者のメッセージを、リロードせずに表示する。

---

## 設計：ポーリング

- HTTP は、**クライアントがリクエストを送り、サーバーがレスポンスを返す** 方式
- サーバーの側から、クライアントへ新着を送ることはできない
- そこで、クライアントが **一定間隔で GET を送り直す**

この方式を **ポーリング** という。<br>実装は、`showMessages()` を 5 秒ごとに呼び出す 1 行だけ。

---

<!-- _class: record -->

## 4-1. `setInterval` で定期実行する

`setInterval(関数, ミリ秒)` — 指定した間隔ごとに、関数を呼び出す。

**書く場所** — `script.js` の末尾

```javascript
setInterval(showMessages, 5000);
```

5000 ミリ秒 = 5 秒。

**成功** — リロードしなくても、**他の参加者のメッセージが表示される**

---

## ミッション 4 の完成形

![w:720](screenshots/m4.png)

**確認項目** — タブを 2 つ開き、片方で送信 → もう片方に **5 秒以内** に表示される

---

## ポーリングのコスト

### 20 人 × 5 秒ごと × 2 時間 ≒ 約 3 万リクエスト

- 新着が 1 件も無くても、リクエストは送られ続ける
- 新着が表示されるまで、**最大 5 秒** の遅れがある
- 間隔を短くすると遅れは減るが、リクエスト数は増える
- 短い間に送りすぎると、API サーバーは **429** で断る

遅れとリクエスト数を減らすには、**SSE** や **WebSocket** を使う（「新着を受け取る方式」）。

---

<!-- _class: lead -->

# 振り返り

## アーキテクチャとコードの対応

---

## アーキテクチャ

<div class="flow">
<div class="box client"><b>クライアント A</b>自分のブラウザ</div>
<div class="pipes"><div class="pipe post">① POST /messages →<br>{ name, text }</div></div>
<div class="box server"><b>サーバー</b>② メッセージを<br>保存する</div>
<div class="pipes"><div class="pipe get">③ GET /messages →<br>メッセージの配列</div><div class="pipe loop">5 秒ごとにポーリング</div></div>
<div class="box client"><b>クライアント B</b>他の参加者の<br>ブラウザ</div>
</div>

自分が書いたコードは、この図のどこに当たるか。

---

## コードとの対応

| 図の該当箇所 | コード |
|---|---|
| クライアントの UI | `index.html`（`#messages`・入力フォーム・`<template>`） |
| ① POST | `sendMessage` の `method: 'POST'` と `JSON.stringify` |
| ③ GET | `showMessages` の `fetch` と `res.json()` |
| ④ 描画 | `cloneNode` と `textContent` |
| ポーリング | `setInterval(showMessages, 5000)` |

---

## 到達目標の確認

### チャットアプリの動作原理を説明できるか

図を指しながら、次を説明してみてください。

1. メッセージを送信すると、どのリクエストがどこへ送られるか
2. 他の参加者のメッセージが、自分の画面に表示されるまでの流れ
3. なぜポーリングが必要か

---

## 応用ミッション

### 難易度順

1. 見た目のカスタマイズ（色・吹き出し・アイコン）★
2. 送信日時の表示 ★
3. 名前の保存（`localStorage`）★
4. 自分のメッセージを右寄せ ★★
5. Enter キーで送信、空のときは送信不可 ★★
6. 差分だけ描画する（新着だけ追加）★★★

---

<!-- _class: lead -->

# おつかれさまでした！
