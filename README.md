# レピちゃん集会サイト — 本番引き渡し版

Vite、React、TypeScript、Tailwind CSSで構成された、集会ページ本体のみの本番引き渡し版です。公開方法と写真の追加方法は `公開手順.md` を参照してください。

- 開発用パスワードはありません。
- スタッフ専用ページと審査ページは含みません。Cloudflare Accessで認証する別パッケージで運用します。
- `src/photos/header/` に写真を配置すると、ヘッダーがスライドショーになります。写真は3840×2160ピクセル（16:9）を推奨します。
- 集会での思い出には第一回・第二回のGoogle Driveリンクを登録しています。
- 次回開催日は `src/config.ts` の `NEXT_GATHERING` の1か所で設定します。
- `main` ブランチへ変更を反映すると、`.github/workflows/deploy.yml` によりGitHub Pagesへ自動で公開されます。
