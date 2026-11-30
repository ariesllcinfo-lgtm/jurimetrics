# Jurimetrics.jp
Notionを正本とする記事CMS。デジタル法学会と同じCloudflare Workers + Notion API方式。
[記事CMS](https://app.notion.com/p/4285152239748126a563d43aaf103e07)
公開可がONの行のみ一覧・個別本文に掲載する。slugは小文字英数とハイフン、重複不可。公開チェックを外した記事は次回取得から除外。公開日と著者は任意。本文は公開用に限定し、内部メモや添付ファイルを置かない。
Cloudflare Worker jurimetricsのSecretにNOTION_TOKENを設定し、読み取り専用のNotion integrationをCMSにだけ接続する。キーはリポジトリに置かない。
API: GET /api/articles, GET /api/articles/:slug。キャッシュなし。Notion障害時はエラー表示。
Deploy: npm run deploy（cf + Vite）。正式公開前はnoindex。
