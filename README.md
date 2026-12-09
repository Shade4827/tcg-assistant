# tcg-assistant

TCG(MtG、遊戯王)で使うことを想定し、ツールをまとめたWebアプリケーションです

## Features

- ルアゴイフカウンター
- マナカウンター
- 紋章管理
- 呪文を唱えた回数カウント
- 権利行使チェック
- ダイス
- コイントス

## Setup

```
git clone git@github.com:Shade4827/tcg-assistant.git
cd tcg-assistant
pnpm install
pnpm dev
```

## Build

```
pnpm build
```

## Deploy

初回のみ、デプロイするマシンで Cloudflare CLI にログインします。

```
pnpm exec cf auth login
```

手動でデプロイする場合は下記のコマンドを使用します。`cf deploy` が Vite+ のビルドと Workers へのデプロイを行います。

```
pnpm deploy
```

複数の Cloudflare アカウントにアクセスできるトークンを使う場合は、`CLOUDFLARE_ACCOUNT_ID` を設定してください。CI はリポジトリシークレット `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` を使います。

## License

[MIT License](https://choosealicense.com/licenses/mit/)
