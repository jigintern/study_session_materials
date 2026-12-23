// チャットの動きを書くファイル。サーバーとメッセージをやりとりして、画面に並べる
// API はサーバーの URL、ROOM はルームの名前。同じ ROOM の人どうしで、メッセージが見える
// ここでは手元で動かす API（api/ を pnpm run dev で起動し、room の sample を開いたもの）の値にしてある。指定のサーバーを使うときは、指定の URL と ROOM に書き換える
const API = 'http://localhost:8787';
const ROOM = 'sample';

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

// サーバーからメッセージの配列を取得し、テンプレートを複製して一覧に並べる（ミッション 2）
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

// 入力欄の名前と本文を、サーバーに「このメッセージを保存して」と送る（ミッション 3）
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

// 送信ボタンが押されたら sendMessage を動かす（ミッション 3）
document.getElementById('send-btn').addEventListener('click', sendMessage);

// ページを開いたときに 1 回、一覧を出す（ミッション 2）
showMessages();

// 5 秒ごとに一覧を取り直す。これで、ほかの人のメッセージが届くようになる（ミッション 4）
setInterval(showMessages, 5000);
