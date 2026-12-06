# todo-app-agent

親タスクとサブタスクを管理するTodoアプリです。タスクの追加・編集・完了切り替え・削除に加え、Geminiで親タスクを分解し、候補を編集して一括登録できます。

| ディレクトリ | 内容 |
| --- | --- |
| [frontend](frontend/README.md) | React、TypeScript、Vite、Mantineで構成する画面 |
| [backend](backend/README.md) | Django NinjaのAPI、SQLite、Strands AgentsとGeminiによるタスク分解 |

## ローカルで動かす

- **画面だけ試す**場合は、フロントエンドを起動してください。開発時はMSWが有効で、モックデータを使って操作できます。
- **実際のAPIとGeminiを使う**場合は、バックエンドを設定して起動し、別のターミナルからMSWを無効にしてフロントエンドを起動してください。

起動・テストのコマンドは各ディレクトリのREADME、開発時のルールは [AGENTS.md](AGENTS.md) にあります。
