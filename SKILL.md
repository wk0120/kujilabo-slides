---
name: kujilabo-slides
description: クジラボ（Kujilabo）のブランドトンマナでスライド資料（PPTX／Googleスライド向け）を作成するスキル。グラデーションのヘッダー帯（右下角を斜めカット）＋右上ロゴ、フォントはZen Kaku Gothic New太字、メイン#1487FF・サブ#5FD2C8（サブはポイント使い）、タイトルは帯の中に白文字＋丸数字、というクジラボ固有の体裁を自動適用する。ユーザーが「スライド作って」「資料作って」「パワポ作って」「プレゼン資料」「○○をスライドにまとめて」などスライド/プレゼンの作成を求めたら、クジラボ関連の業務である限り（明示的にクジラボと言わなくても）必ずこのスキルを使うこと。Marpや他社テンプレが明示指定された場合は除く。
---

# クジラボ スライド作成スキル

クジラボのマーケ業務で使うスライドを、毎回同じブランド体裁で作るためのスキル。`scripts/kujilabo.js`（pptxgenjs用の再利用モジュール）でブランド体裁を組み込み済みなので、**中身（メッセージと構成）に集中**すればよい。出力は `.pptx`。基本運用はユーザーが**Googleスライドに取り込んで**使う（Zen Kaku Gothic New はGoogleフォントにあるので崩れない）。

## トンマナ要点（必ず守る）
- **フォント**: Zen Kaku Gothic New 太字。標準16pt（文字数に応じ12〜24で調整）。
- **カラー**: メイン `#1487FF` を主役。サブ `#5FD2C8` は“ポイント”だけ（コールアウト／対比したい箇所／まとめの矢印）。メインとサブを交互に使わない。ベースは白、表紙・まとめは濃紺。
- **ヘッダー帯**: グラデーション `#0062BD → #00ABE9`、形は**長方形の右下角だけを三角に斜めカット**（snip1Rect。右端まるごと斜めの台形ではない）。`assets/band.png` に焼き込み済み。
- **ロゴ**: 社名入り横ロゴを**右上に**。濃色スライドは白ロゴ。`assets/` に同梱。
- **タイトル**: 各スライドのタイトルは**帯の中に白文字＋丸数字（①②③…）**で入れる。
- **レイアウト**: 1スライド1メッセージ、余白広め、角丸カード。

関連メモリ: 文体は [[kujilabo-copy-style]]、ブランド基準は [[kujilabo-brand-equity]]、ウェビナー構成は [[kujilabo-webinar-design]] に従う。

## 作成手順

### 1. ビルド環境を用意
作業フォルダ（例 `Desktop/slide_build`）で pptxgenjs を用意。初回のみ:
```bash
cd <work-dir> && npm init -y >/dev/null 2>&1; npm install pptxgenjs
```
`assets/band.png` は同梱済み。色を変える必要がある時だけ `npm install sharp` して `node scripts/gen-band.js <開始hex> <終了hex>` で再生成する（通常は不要）。

### 2. デッキ構成を決める
ノート/日報/依頼内容から「1スライド1メッセージ」で構成を立てる。定番の流れ：**表紙 → 全体像/アジェンダ → 本文（テーマごと）→ まとめ**。各本文スライドはレイアウトを変えて単調さを避ける（3カード/数字パネル/2×2/対比/引用パネル）。

### 3. デッキスクリプトを書く
`scripts/kujilabo.js` を require して組み立てる。最小例：
```js
const k = require("<このスキルの絶対パス>/scripts/kujilabo");
const pres = k.createPres();
k.cover(pres, { eyebrow: "サブ", title: "メインタイトル", sub: "説明", footerText: "クジラボ ｜ マーケティング" });

const s = pres.addSlide(); s.background = { color: k.T.WHITE };
k.header(pres, s, 1, "セクションタイトル");
k.lead(s, "リード文。");
// ... カード等を配置（references/layout-recipes.md のレシピをコピペ）...
k.callout(pres, s, "気づき", "ここにポイント。");
k.footer(s, 2);

k.section(pres, { title: "Agenda", items: ["教員のお悩みあるある", "キャリア設計", "事例"], page: 2 });
k.closing(pres, { title: "まとめ", sub: "ひとこと", rows: [["A","Bへ"]] });
pres.writeFile({ fileName: "<出力名>.pptx" }).then(f => console.log("WROTE", f));
```
本文スライドの具体的なカード配置・座標・色の使い分けは **`references/layout-recipes.md`** を読んでコピペ・調整する（カラー規律と座標の目安もそこに記載）。

### 4. ビルド
```bash
node <deck-script>.js
```

### 5. QA（必須・自分で目視）
Windowsには通常 LibreOffice が無いので、**PowerPoint COM** でPNG化して必ず目視確認する：
```bash
powershell -File "<このスキルの絶対パス>/scripts/render-qa.ps1" -Pptx "<出力pptxの絶対パス>" -OutDir "<work-dir>/render"
```
書き出した `render/slide-*.png` を読んで、はみ出し・重なり・余白・カラー規律（ミント使いすぎていないか）・帯とロゴの位置をチェックし、問題があれば直して再ビルド→再QA。最低1回は修正サイクルを回す。
※ 行頭の「、」等はCOM書き出しの仕様で、Googleスライド実機では禁則が効くので無視してよい。

### 6. 納品
完成 `.pptx` を渡し、Googleスライドへの取り込み方（ドライブにアップ→Googleスライドで開く→必要なら全体に Zen Kaku Gothic New を指定）を添える。

## 同梱物
- `scripts/kujilabo.js` — ブランド体裁の再利用モジュール（createPres / cover / header / lead / card / callout / footer / closing / トークン T）
- `scripts/gen-band.js` — グラデ帯PNG生成（色変更時のみ）
- `scripts/render-qa.ps1` — PowerPoint COMでPNG書き出し（QA用）
- `assets/` — ロゴ各種＋ `band.png`
- `references/layout-recipes.md` — 本文スライドのレイアウトレシピ集＋pptxgenjs注意点＋カラー規律
