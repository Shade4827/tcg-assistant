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

Node.js 26.15.1 と pnpm 12.31.0 を使います。Node.js のバージョンは `.node-version`、pnpm のバージョンは `package.json` の `packageManager` で固定しています。Cloudflare Workers Builds もこれらのファイルを読みます。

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

`main` への自動デプロイは Cloudflare Workers Builds が行います。手動でデプロイする場合は下記のコマンドを使用します。`cf deploy` が Vite+ のビルドと Workers へのデプロイを行います。

```
pnpm deploy
```

複数の Cloudflare アカウントにアクセスできるトークンを使う場合は、`CLOUDFLARE_ACCOUNT_ID` を設定してください。

## License

[MIT License](https://choosealicense.com/licenses/mit/)
