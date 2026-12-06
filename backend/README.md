# バックエンド

Django NinjaでTodoのAPIを提供し、データをSQLiteに保存します。タスク分解にはStrands AgentsとGeminiを使います。

## 起動

Python 3.13とuvが必要です。`backend` ディレクトリに `.env` を用意し、開発用の Django `SECRET_KEY` を設定します。AIタスク分解を使う場合は `GEMINI_API_KEY` と `GEMINI_MODEL_ID` も設定します。`.env` はGit管理外です。

```dotenv
SECRET_KEY=開発用の秘密鍵に置き換える
# AIタスク分解を使う場合
# GEMINI_API_KEY=取得したAPIキー
# GEMINI_MODEL_ID=使用するモデルID
```

モデルIDを切り替えたら開発サーバーを再起動してください。

```bash
uv sync --locked
uv run python manage.py migrate
uv run python manage.py runserver
```

ヘルスチェックは http://localhost:8000/api/todo/health です。フロントエンドを既定の `http://localhost:5173` 以外で起動する場合は、`CORS_ALLOWED_ORIGINS` にそのオリジンを設定します。

## 検証

```bash
uv run python manage.py test
uv run ruff check .
uv run ruff format --check .
```
