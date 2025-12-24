# Node.js の公式イメージ
FROM node:18

# 作業ディレクトリを設定
WORKDIR /app

# 依存関係をインストール
COPY package*.json ./
RUN npm install

# アプリのコードをすべてコピー
COPY . .

# 静的ファイルとビューの設定があるので public/ と views/ も含める
EXPOSE 8080

# アプリ起動
CMD ["node", "app.js"]