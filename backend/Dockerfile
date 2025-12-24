# Python の軽量イメージを使用
FROM python:3.11-slim

# 作業ディレクトリを設定
WORKDIR /app

# requirements.txt をコピーしてインストール
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# アプリのコードをすべてコピー
COPY . .

# ポート設定（Code Engine では --port で指定する）
EXPOSE 5000

# アプリ起動
CMD ["python", "app.py"]