# React + Vite + TypeScript Bootstrap

React 19 + Vite 6 + TypeScriptのbootstrapプロジェクトです。

## 要件

- Node.js v24
- React 19
- Vite 6
- TypeScript（厳密モード）
- Biome（linter/formatter）
- Vitest（テスト）

## セットアップ

```bash
# Node.jsのバージョンを確認
nvm use

# 依存パッケージをインストール
npm install
```

## npm scripts

- `npm run dev` - 開発サーバーを起動
- `npm run build` - プロダクションビルド
- `npm run typecheck` - TypeScriptの型チェック
- `npm run lint` - コード品質チェック
- `npm run lint:fix` - コード自動修正
- `npm run test` - テスト実行
- `npm run test:coverage` - テストカバレッジ報告
- `npm run preview` - ビルド結果のプレビュー

## ファイル構成

```
src/
├── App.tsx          # メインコンポーネント
├── App.css          # Appのスタイル
├── App.test.tsx     # テスト
├── main.tsx         # エントリーポイント
└── index.css        # グローバルスタイル
```

## 設定ファイル

- `tsconfig.json` - TypeScript厳密モード設定
- `vite.config.ts` - Viteの設定
- `vitest.config.ts` - Vitestの設定
- `biome.json` - Biomeのlinter/formatter設定
- `.nvmrc` - Node.jsバージョン指定
