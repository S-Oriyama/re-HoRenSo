// 必要なモジュールをインポート
const express = require('express'); // Expressフレームワークをインポート
const path = require('path'); // ファイルパス操作のためのNode.jsモジュール
require('dotenv').config();

// Expressアプリケーションの作成
const app = express();
app.locals.BACKEND_API_URL = process.env.BACKEND_API_URL;


// EJSテンプレートエンジンを設定
app.set('view engine', 'ejs'); // EJSをテンプレートエンジンとして使用
app.set('views', path.join(__dirname, 'views')); // ビューのディレクトリパスを設定

// ミドルウェアを設定
app.use(express.urlencoded({ extended: true })); // URLエンコードされたデータを解析するためのミドルウェア
app.use(express.static('public'));

// ルートハンドラを設定
// ホームページルート
app.get('/', (req, res) => {
    res.render('index', { BACKEND_API_URL: process.env.BACKEND_API_URL }); // `views/home.ejs` をレンダリング
});


// サーバーの起動
app.listen(8080, () => {
    console.log('ポート8080でリクエスト待受中...'); // サーバー起動時のログ
});
