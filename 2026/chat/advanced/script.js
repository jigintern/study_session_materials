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

// すでに画面に出したメッセージの id を覚えておく入れ物（応用 6）
const shownIds = new Set();

// 時刻の文字列（2026-04-01T07:52:00.000Z）を、「16:52」の形にする（応用 2）
function formatTime(createdAt) {
  return new Date(createdAt).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
}

// サーバーからメッセージの配列を取得し、まだ出していないものだけ一覧に足す（ミッション 2、応用 6）
async function showMessages() {
  const res = await fetch(API + '/messages');
  const messages = await res.json();

  const list = document.getElementById('messages');
  const template = document.getElementById('message-template');
  const myName = document.getElementById('name-input').value.trim();
  let added = false;

  for (const message of messages) {
    // もう出したメッセージは飛ばす
    if (shownIds.has(message.id)) {
      continue;
    }
    shownIds.add(message.id);

    const item = template.content.cloneNode(true);
    item.querySelector('.name').textContent = message.name;
    item.querySelector('.time').textContent = formatTime(message.createdAt);
    item.querySelector('.text').textContent = message.text;
    // 名前の欄と同じ名前なら、自分のメッセージとして右に寄せる（応用 4）
    if (message.name === myName) {
      item.querySelector('.message').classList.add('mine');
    }
    list.appendChild(item);
    added = true;
  }

  // 新しいメッセージが足されたときだけ、いちばん下が見えるようにする
  if (added) {
    list.scrollTop = list.scrollHeight;
  }
}

// 名前か本文が空のときは、送信ボタンを押せなくする（応用 5）
function updateSendButton() {
  const name = document.getElementById('name-input').value.trim();
  const text = document.getElementById('text-input').value.trim();
  document.getElementById('send-btn').disabled = name === '' || text === '';
}

// 入力欄の名前と本文を、サーバーに「このメッセージを保存して」と送る（ミッション 3）
async function sendMessage() {
  const name = document.getElementById('name-input').value;
  const text = document.getElementById('text-input').value;

  // 空のまま送らない。Enter で送るときは、ボタンの disabled では止まらないのでここでも確かめる
  if (name.trim() === '' || text.trim() === '') {
    return;
  }

  await fetch(API + '/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name, text: text }),
  });

  // 次に開いたときも使えるように、名前をブラウザに覚えさせる（応用 3）
  localStorage.setItem('name', name);

  // 送り終わったら本文の欄を空にして、一覧を取り直す
  document.getElementById('text-input').value = '';
  updateSendButton();
  showMessages();
}

// 送信ボタンが押されたら sendMessage を動かす（ミッション 3）
document.getElementById('send-btn').addEventListener('click', sendMessage);

// 本文の欄で Enter が押されたら送る。日本語の変換を確定する Enter では送らない（応用 5）
document.getElementById('text-input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.isComposing) {
    sendMessage();
  }
});

// 入力するたびに、送信ボタンを押せるかを確かめ直す（応用 5）
document.getElementById('name-input').addEventListener('input', updateSendButton);
document.getElementById('text-input').addEventListener('input', updateSendButton);

// 前に送ったときの名前があれば、名前の欄に入れておく（応用 3）
document.getElementById('name-input').value = localStorage.getItem('name') ?? '';
updateSendButton();

// ページを開いたときに 1 回、一覧を出す（ミッション 2）
showMessages();

// 5 秒ごとに一覧を取り直す。これで、ほかの人のメッセージが届くようになる（ミッション 4）
setInterval(showMessages, 5000);
