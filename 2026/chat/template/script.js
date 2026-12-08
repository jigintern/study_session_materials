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
