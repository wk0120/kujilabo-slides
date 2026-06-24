# レイアウトレシピ & pptxgenjs 注意点

`scripts/kujilabo.js` を require した前提のコピペ用スニペット集。座標は LAYOUT_WIDE（13.333 × 7.5 inch）。
本文の縦位置の目安：帯=0〜0.82 / リード=1.3 / コンテンツ上端≈1.5〜2.0 / コールアウト=6.1。

共通の冒頭：
```js
const k = require("<このスキル>/scripts/kujilabo");
const { T, W, MARGIN } = k;
const pres = k.createPres();
```

## カラー規律（最重要）
- **メイン `T.BLUE` を主役**に。丸数字・カード・アクセントバーは基本ブルー。
- **サブ `T.MINT` は“ポイント”だけ**：①コールアウト（`callout` が自動でミント）②対比したい箇所（Before/After の After 側など）③まとめスライドの矢印。
- メインとサブを交互（alternate）に使わない。`T.NEUTRAL` を「以前/控えめ」側に使うと対比が締まる。

## 文字サイズ
標準16pt、文字数に応じて12〜24ptで調整。タイトル（帯内）22pt、リード16pt、カード見出し17〜18pt、カード本文13〜14pt、大きな数字は60〜78pt。

---

## レシピA：3カード横並び（+コールアウト）
```js
const s = pres.addSlide(); s.background = { color: T.WHITE };
k.header(pres, s, 1, "セクションタイトル");
k.lead(s, "リード文。");
const items = [["見出し1","本文1"],["見出し2","本文2"],["見出し3","本文3"]];
const cw = (W - MARGIN * 2 - 0.5 * 2) / 3;
items.forEach(([h, b], i) => {
  const x = MARGIN + i * (cw + 0.5);
  k.card(pres, s, x, 1.95, cw, 3.85, T.BLUE_TINT);
  s.addShape(pres.shapes.RECTANGLE, { x: x + 0.3, y: 2.25, w: 0.42, h: 0.08, fill: { color: T.BLUE } });
  s.addText(h, { x: x + 0.3, y: 2.41, w: cw - 0.6, h: 0.5, fontFace: T.FONT, fontSize: 18, color: T.INK, bold: true, margin: 0 });
  s.addText(b, { x: x + 0.3, y: 3.0, w: cw - 0.6, h: 2.6, fontFace: T.FONT, fontSize: 14, color: "3C4754", bold: true, lineSpacingMultiple: 1.3, margin: 0, valign: "top" });
});
k.callout(pres, s, "通底する問い", "ここに気づき・まとめ。");
k.footer(s, 2);
```

## レシピB：左に大きな数字パネル + 右に箇条カード
```js
const s = pres.addSlide(); s.background = { color: T.WHITE };
k.header(pres, s, 3, "成果のタイトル");
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MARGIN, y: 1.5, w: 4.1, h: 4.35, fill: { color: T.BLUE }, rectRadius: 0.1 });
s.addText("ラベル", { x: MARGIN + 0.35, y: 1.9, w: 3.4, h: 0.5, fontFace: T.FONT, fontSize: 15, color: "DCEBFF", bold: true, margin: 0 });
s.addText([{ text: "20", options: { fontSize: 78 } }, { text: " 件", options: { fontSize: 26 } }], { x: MARGIN + 0.3, y: 2.55, w: 3.5, h: 1.5, fontFace: T.FONT, color: T.WHITE, bold: true, valign: "middle", margin: 0 });
const pts = [["見出し","本文"],["見出し","本文"],["見出し","本文"]];
const rx = MARGIN + 4.45, rw = W - MARGIN - rx; let py = 1.5;
pts.forEach(([h, b]) => {
  k.card(pres, s, rx, py, rw, 1.3, T.BLUE_TINT);
  s.addText(h, { x: rx + 0.35, y: py + 0.22, w: rw - 0.7, h: 0.42, fontFace: T.FONT, fontSize: 17, color: T.INK, bold: true, margin: 0 });
  s.addText(b, { x: rx + 0.35, y: py + 0.64, w: rw - 0.7, h: 0.55, fontFace: T.FONT, fontSize: 13.5, color: "3C4754", bold: true, lineSpacingMultiple: 1.2, margin: 0, valign: "top" });
  py += 1.45;
});
k.callout(pres, s, "フェーズ移行", "まとめ。");
k.footer(s, 3);
```

## レシピC：2×2グリッド
```js
const s = pres.addSlide(); s.background = { color: T.WHITE };
k.header(pres, s, 4, "4点のタイトル");
k.lead(s, "リード文。");
const g = [["見出し","本文"],["見出し","本文"],["見出し","本文"],["見出し","本文"]];
const gw = (W - MARGIN * 2 - 0.5) / 2, gh = 1.62;
g.forEach(([h, b], i) => {
  const x = MARGIN + (i % 2) * (gw + 0.5), y = 1.95 + Math.floor(i / 2) * (gh + 0.32);
  k.card(pres, s, x, y, gw, gh, T.BLUE_TINT);
  s.addText(h, { x: x + 0.35, y: y + 0.26, w: gw - 0.7, h: 0.45, fontFace: T.FONT, fontSize: 17.5, color: T.INK, bold: true, margin: 0 });
  s.addText(b, { x: x + 0.35, y: y + 0.74, w: gw - 0.7, h: 0.6, fontFace: T.FONT, fontSize: 14, color: "3C4754", bold: true, lineSpacingMultiple: 1.25, margin: 0, valign: "top" });
});
k.callout(pres, s, "フェーズ移行", "まとめ。");
k.footer(s, 4);
```

## レシピD：Before → After 対比（ここで MINT を“対比”に使う）
```js
const s = pres.addSlide(); s.background = { color: T.WHITE };
k.header(pres, s, 6, "対比のタイトル");
k.lead(s, "リード文。");
const colW = (W - MARGIN * 2 - 0.5) / 2;
k.card(pres, s, MARGIN, 2.0, colW, 2.9, T.NEUTRAL);          // 以前=ニュートラル
s.addText("これまで", { x: MARGIN + 0.4, y: 2.3, w: colW - 0.8, h: 0.4, fontFace: T.FONT, fontSize: 15, color: T.GRAY, bold: true, margin: 0 });
s.addText("やや保守 × 必達", { x: MARGIN + 0.4, y: 2.95, w: colW - 0.8, h: 0.6, fontFace: T.FONT, fontSize: 24, color: T.INK, bold: true, margin: 0 });
k.card(pres, s, MARGIN + colW + 0.5, 2.0, colW, 2.9, T.MINT_TINT); // これから=ミント（対比）
s.addText("これから", { x: MARGIN + colW + 0.9, y: 2.3, w: colW - 0.8, h: 0.4, fontFace: T.FONT, fontSize: 15, color: "159B8E", bold: true, margin: 0 });
s.addText("ストレッチ × 必達", { x: MARGIN + colW + 0.9, y: 2.95, w: colW - 0.8, h: 0.6, fontFace: T.FONT, fontSize: 24, color: "12998C", bold: true, margin: 0 });
k.callout(pres, s, "ポイント", "まとめ。");
k.footer(s, 6);
```
矢印つき左右対比にしたい場合は中央に `s.addText("→", { ..., color: T.BLUE, fontSize: 36 })` を置く（レシピは前バージョンの slide7 参照）。

## レシピE：引用・問いを濃色パネルで強調
```js
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: MARGIN, y: 1.5, w: 5.2, h: 4.35, fill: { color: T.NAVY }, rectRadius: 0.1 });
s.addText("ラベル", { x: MARGIN + 0.4, y: 1.85, w: 4.4, h: 0.4, fontFace: T.FONT, fontSize: 14, color: T.MINT, bold: true, margin: 0 });
s.addText("“ここに問い・引用”", { x: MARGIN + 0.4, y: 2.4, w: 4.45, h: 2.6, fontFace: T.FONT, fontSize: 23, color: T.WHITE, bold: true, lineSpacingMultiple: 1.3, margin: 0, valign: "top" });
```

## 全体像/アジェンダ（番号リスト + 説明カード）
タイトルは番号なしにする → `k.header(pres, s, "list", "このノートの全体像")`。
右に番号丸＋テーマ名のリスト、左に `T.BLUE_TINT` の説明カード。

## 表紙・まとめ
```js
k.cover(pres, { eyebrow: "2026年6月の思考メモ", title: "最近考えていること", sub: "サブ説明", footerText: "クジラボ ｜ マーケティング" });
k.closing(pres, { title: "通底するテーマ", sub: "ひとことメッセージ", rows: [["A","Bへ"],["C","Dへ"]] });
```

---

## pptxgenjs の落とし穴（ファイル破損・崩れの原因）
- 色は `"1487FF"` の形式。**`#` を付けない**（破損する）。
- 透明度を色に8桁で埋め込まない（`"00000020"` はNG）。`opacity`/`transparency` を使う。
- 箇条書きは `bullet: true`。`"・"` などの記号を手書きしない（二重になる）。
- shadow など**オプションオブジェクトを使い回さない**（pptxgenjsが破壊的に書き換える）。`kujilabo.js` の `shadow()` のように毎回新規生成する。
- `ROUNDED_RECTANGLE` に長方形のアクセントバーを重ねても角丸を覆えない。バーが要るなら `RECTANGLE` を使う。
- テキストを図形と揃えるときは `margin: 0`。
- 改行は配列要素に `breakLine: true`。ただし日本語の長文は手動改行せず幅で自動折返しさせると禁則がきれいに効く。

## 日本語の禁則について
PowerPoint COM のPNG書き出しは禁則処理をしないため、行頭に「、」が来て見えることがあるが、**Googleスライド/PowerPoint実機では禁則が効く**ので納品物では問題ない。QAではそこは無視してよい。
