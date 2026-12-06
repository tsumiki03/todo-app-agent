# フロントエンド

React、TypeScript、Vite、Mantineを使ったTodoアプリの画面です。

## 起動

Node.js 24とpnpmが必要です。`frontend` ディレクトリで実行します。

```bash
pnpm install --frozen-lockfile
pnpm dev --port 5173 --strictPort
```

ブラウザーで http://localhost:5173 を開きます。既定では `.env.development` の `VITE_ENABLE_MOCK=true` により、MSWがモックAPIを提供します。

実際のAPIを使う場合は、[バックエンド](../backend/README.md)を起動し、フロントエンドを以下で起動します。接続先は `VITE_API_BASE_URL` で、開発時の既定値は `http://localhost:8000` です。

```bash
VITE_ENABLE_MOCK=false pnpm dev --port 5173 --strictPort
```

## 検証

```bash
pnpm test:run
pnpm exec tsc --project tsconfig.app.json --noEmit --incremental false
pnpm lint
pnpm format:check
```
