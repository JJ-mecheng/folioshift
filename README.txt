FolioShift（PWA版）
=================

■ 中身
  index.html              アプリ本体（元のFolioShiftにPWA用の設定を追加したもの）
  manifest.webmanifest    アプリ名・アイコン・全画面表示の設定
  sw.js                   オフライン起動用のService Worker
  icons/                  ホーム画面用アイコン（iPhone 180px、Android 192/512px など）

■ 公開のしかた（どちらか）
  [GitHub Pages]
    1. 公開リポジトリ（例: folioshift）を作り、このフォルダの中身をそのまま一番上に置く
    2. Settings → Pages → Branch を main / (root) にして保存
    3. https://<ユーザー名>.github.io/folioshift/ で開けるようになる
  [Netlify Drop]
    https://app.netlify.com/drop にこのフォルダごとドラッグ

  ※ HTTPSで配信する必要があります（上の2つはどちらも自動でHTTPS）。
  ※ index.html をダブルクリックで開いた場合はオフライン機能は動きません（普通のHTMLとしては動きます）。

■ iPhoneの人に伝えること
  1. Safariで URL を開く
  2. 共有ボタン → 「ホーム画面に追加」
  3. 一度ネットにつながった状態で開けば、以降は機内モードでも起動できる
  PDFは「共有」ボタンから「"ファイル"に保存」やAirDropもできます。

■ アプリを更新するとき
  1. index.html を差し替える
  2. sw.js の先頭の VERSION を 'v1' → 'v2' のように上げる
  3. 利用者側は、次にオンラインで起動したときから新しい版になる
     （ホーム画面のアプリは裏で止まっているだけのことがあるので、アプリスイッチャーで一度閉じてから開く）
