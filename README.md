# RE MBA Learning 🏢

remba.top のナレッジファイル（TXTリンク）を楽しく学習できるWebアプリです。
ビジネス基礎知識を「読む・クイズ・フラッシュカード」の3モードでゲーム感覚で習得できます。

## ✨ 機能

- **📖 読むモード**: remba.top のナレッジHTMLを構造化して表示（セクション展開・進捗バー付き）
- **🧠 クイズモード**: コンテンツから自動生成される理解度チェック（選択式・解説付き）
- **🎴 フラッシュカード**: キーワード暗記用カード（裏返し・シャッフル対応）
- **🎮 ゲーミフィケーション**: XP・レベル・連続学習ストリーク・バッジ報酬
- **📊 進捗管理**: 修了済み科目・クイズスコアをブラウザに保存
- **📱 レスポンシブ**: スマホ・タブレット対応

## 🚀 開発

```bash
npm install
npm run dev
```

## 🌐 デプロイ

### Netlify
1. GitHubにリポジトリをプッシュ
2. Netlifyで「New site from Git」→ リポジトリ選択
3. Build command: `npm run build`、Publish directory: `dist`
4. `netlify.toml` は自動適用されます

### Vercel
1. GitHubにリポジトリをプッシュ
2. Vercelで「New Project」→ リポジトリ選択
3. `vercel.json` は自動適用されます

### GitHub Pages
```bash
npm run build
# dist/ フォルダの内容を gh-pages ブランチにプッシュ
```

## 📁 構成

```
src/
├── data/courses.js          # コース一覧（remba.topのTXTリンク）
├── services/contentParser.js # HTML取得・パース・クイズ生成
├── context/AppContext.jsx    # 状態管理（XP・進捗・バッジ）
├── components/
│   ├── CourseCard.jsx        # コース一覧カード
│   ├── ContentViewer.jsx     # 読むモード
│   ├── QuizMode.jsx          # クイズモード
│   ├── FlashcardMode.jsx     # フラッシュカードモード
│   ├── Header.jsx / ProgressBar.jsx / Celebration.jsx
├── App.jsx / App.css
```

## 📝 注意

- コンテンツは remba.top から CORS プロキシ経由で取得します
- 取得失敗時はオフライン用サンプルを表示します
- 進捗データはブラウザの localStorage に保存されます
