# チャットアプリ勉強会（2027 年 1 月）の事前準備

次の 3 つのツールを自分の PC に入れてください。

- Google Chrome: 作ったアプリの画面を確かめる
- Visual Studio Code（VS Code）: コードを書く
- Bun（バン）: 作ったアプリを自分の PC で動かす

次のうち、使っている PC に当てはまる手順に進んでください。

- Windows の人: [Windows の手順](#windows-の手順)
- Mac の人: [Mac の手順](#mac-の手順)
- 3 つとも入っている人: [準備ができたか確かめる](#準備ができたか確かめる)

うまくいかないときは Discord で質問してください。

## Windows の手順

### W-1. Google Chrome を入れる

Chrome が入っている人は W-2 に進んでください。

1. Google Chrome のページ <https://www.google.com/chrome/> を開く
2. ダウンロードのボタンを押す

   ブラウザの右上に、ダウンロードしたファイルの名前が出れば OK です。

3. そのファイルの名前を押す

   ファイルの名前が見つからないときは、エクスプローラー（黄色いフォルダのアイコン）で「ダウンロード」を開き、`ChromeSetup` という名前のファイルをダブルクリックします。

   「このアプリがデバイスに変更を加えることを許可しますか？」と出れば OK です。

4. 「はい」を押し、終わるまで待つ

   Chrome の画面が開けば OK です。

### W-2. VS Code を入れる

VS Code が入っている人は W-3 に進んでください。

1. Chrome で VS Code のページ <https://code.visualstudio.com/> を開く
2. ダウンロードのボタンを押す

   Chrome の右上に `VSCodeUserSetup` で始まる名前のファイルが出れば OK です。

3. そのファイルの名前を押す

   ファイルの名前が見つからないときは、エクスプローラー（黄色いフォルダのアイコン）で「ダウンロード」を開き、`VSCodeUserSetup` で始まる名前のファイルをダブルクリックします。

   インストールの画面が開けば OK です。

4. インストールの画面を次のように進める

   使用許諾の画面では、「同意する」を選び、「次へ」を押します。

   「GitHub Copilot CLI」の画面では、「Don't add the copilot command」を選び、「次へ」を押します。

   そのほかの画面では、設定を変えずに「次へ」を押します。

   「インストール」のボタンが出れば OK です。

5. 「インストール」を押し、終わったら「完了」を押す

   VS Code の画面が開けば OK です。

### W-3. Bun を入れる

Bun には、ボタンを押して進めるインストールの画面がありません。
代わりに、「ターミナル」というアプリにコマンドを貼り付けて入れます。

1. 画面の下にあるスタートボタンを右クリックする
2. 「ターミナル」を押す

   「ターミナル（管理者）」は選ばないでください。

   文字だけの画面が開き、最後の行が `PS C:\Users\` で始まっていれば OK です。

3. 次のコマンドをコピーする

   ```powershell
   powershell -c "irm bun.sh/install.ps1|iex"
   ```

4. ターミナルの中で右クリックして貼り付ける
5. Enter を押す

   `installed successfully` を含む行が出れば OK です。

終わったら [準備ができたか確かめる](#準備ができたか確かめる) に進んでください。

## Mac の手順

### M-1. Google Chrome を入れる

Chrome が入っている人は M-2 に進んでください。

1. Google Chrome のページ <https://www.google.com/chrome/> を開く
2. ダウンロードのボタンを押す

   「ダウンロード」フォルダに `googlechrome.dmg` が入れば OK です。

3. Finder（画面の下に並ぶ、青い顔のアイコン）で「ダウンロード」を開く
4. `googlechrome.dmg` をダブルクリックする

   Chrome のアイコンと「Applications」フォルダのアイコンが並んだ画面が開けば OK です。

5. Chrome のアイコンを「Applications」フォルダのアイコンの上にドラッグする

   Finder の「アプリケーション」に Google Chrome が入れば OK です。

### M-2. VS Code を入れる

VS Code が入っている人は M-3 に進んでください。

1. Chrome で VS Code のページ <https://code.visualstudio.com/> を開く
2. ダウンロードのボタンを押す

   「ダウンロード」フォルダに、`VSCode` で始まり `.dmg` で終わる名前のファイルが入れば OK です。

3. そのファイルをダブルクリックする

   Visual Studio Code のアイコンと「Applications」フォルダのアイコンが並んだ画面が開けば OK です。

4. Visual Studio Code のアイコンを「Applications」フォルダのアイコンの上にドラッグする

   Finder の「アプリケーション」に Visual Studio Code が入れば OK です。

5. Finder の「アプリケーション」で Visual Studio Code をダブルクリックする

   開いてよいか聞かれたら、「開く」を押します。

   VS Code の画面が開けば OK です。

### M-3. Bun を入れる

Bun には、ボタンを押して進めるインストールの画面がありません。
代わりに、「ターミナル」というアプリにコマンドを貼り付けて入れます。

1. `Cmd + Space` を押す
2. 「ターミナル」と入力して Enter を押す

   文字だけの画面が開けば OK です。

3. 次のコマンドをコピーする

   ```bash
   touch ~/.zshrc && curl -fsSL https://bun.com/install | bash
   ```

4. ターミナルの画面の中をクリックしてから、`Cmd + V` で貼り付ける
5. Enter を押す

   `installed successfully` を含む行が出れば OK です。

終わったら [準備ができたか確かめる](#準備ができたか確かめる) に進んでください。

## 準備ができたか確かめる

ここからは Windows と Mac で共通の手順です。

1. 開いている VS Code をすべて閉じる
2. VS Code を開き直す
3. VS Code の上のメニューから「ターミナル」→「新しいターミナル」を選ぶ

   英語の表示のときは、「Terminal」→「New Terminal」を選びます。

   VS Code の下のほうに、文字を入力できる画面が出れば OK です。

4. 出てきた画面に次のコマンドを貼り付ける

   ```bash
   bun --version
   ```

5. Enter を押す

   `1.4.3` のようなバージョン番号が出れば、準備は完了です（この例と違うバージョン番号でも問題ありません）。

## 詰まったとき

- `bun: command not found`（Windows は「bun という名前は認識されません」）：ターミナルを開き直します。直らなければ VS Code を、それでも直らなければ PC を再起動して、`bun --version` を試します。最後の手段は、Bun の入れ直しです
