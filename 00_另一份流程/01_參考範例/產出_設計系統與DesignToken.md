# UI 設計 — 產出：設計系統與 Design Token

> 此檔是前端 / AI 生成的單一事實來源，所有頁面與元件僅引用下列 Token，不得自造色值。

## Color

| Token | 值 | 用途 |
|---|---|---|
| color.brand.primary | #E8912D | 主品牌橘（主按鈕、強調） |
| color.brand.ink | #3A2A1A | 深咖啡文字/標題 |
| color.bg.base | #FBF6EC | 米白背景 |
| color.bg.elevated | #FFFFFF | 卡片背景 |
| color.text.primary | #2B2118 | 主要文字 |
| color.text.muted | #8A7A6A | 次要文字 |
| color.success | #2E9E5B | 付款成功/可取餐 |
| color.warning | #D98324 | 時段將滿/提醒 |
| color.danger | #C0392B | 缺料/失敗 |
| color.board.bg | #12100E | 門市看板深色底 |
| color.board.text | #FFFFFF | 看板大字 |

## Typography（字級/字重/行高）

| Token | 值 |
|---|---|
| font.size.xs | 12 / 400 / 16 |
| font.size.sm | 14 / 400 / 20 |
| font.size.base | 16 / 400 / 24 |
| font.size.lg | 20 / 600 / 28 |
| font.size.xl | 28 / 700 / 36 |
| font.size.pickup | 48 / 800 / 56（取餐碼大字） |

## Spacing / Radius / Elevation

| Token | 值 |
|---|---|
| space.1 | 4 |
| space.2 | 8 |
| space.3 | 16 |
| space.4 | 24 |
| radius.sm | 8 |
| radius.md | 12 |
| radius.lg | 20 |
| shadow.card | 0 2 8 rgba(58,42,26,0.08) |

## 使用規則

- 文字最低 12pt；門市看板最小字級 20，取餐碼用 font.size.pickup。
- 僅允許 brand.primary 作為 CTA；成功/警告/危險不得用作裝飾。
- Token 更動需同步更新元件規格檔並通知前端。

---

内容由 AI 生成
