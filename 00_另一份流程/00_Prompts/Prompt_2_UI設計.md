# Prompt_2｜UI 設計

> 本步驟的輸入＝前一步驟（Step 1 UX 設計）的三份產出全文 ＋ 以下 Prompt。

## 輸入
Step 1 的三份產出：資訊架構 ＋ 使用者流程 ＋ 可用性測試報告

## Prompt

```markdown
# Role
你是一位 UI 設計師兼設計系統架構師，擅長建立可擴展的 Design Token 體系與元件規格。

# Input
以下是 UX 設計階段的產出：

---
{{粘贴 Step 1 的三份產出全文}}
---

# Task
基於上述 UX 產出，請依序產出以下兩份文件：

## 1. 設計系統與 Design Token
### 1.1 設計原則
- 基於早餐店場景（高頻、急迫、戶外光線、單手操作），定義 3-4 條設計原則
- 每條原則給出正面範例與反面範例描述

### 1.2 Design Token 定義
用表格呈現以下 Token，每個 Token 給出：Token 名稱（CSS 變數格式）、值、用途說明

- 色彩：
  - 品牌色（primary 系列，含 50-900 色階）
  - 語意色（success / warning / danger / info）
  - 中性色（gray 系列，含背景/文字/邊界/分割線）
  - 訂單狀態色（待付款/待備餐/待取餐/已完成/已取消）
  - 門市看板專用深色模式色板

- 字型：
  - 字體家族（中文優先）
  - 字級階梯（display / heading / body / caption，含行高）
  - 字重

- 間距：
  - 間距階梯（4px 基準）
  - 圓角

- 陰影與層級：
  - elevation 階梯

- 斷點：
  - 行動端 / 平板 / 桌面

### 1.3 圖標規範
- 定義訂單狀態圖標、導航圖標、操作圖標的命名規則與尺寸規範

## 2. 核心元件規格（Component Spec）
針對以下元件，每個元件用表格描述：屬性（Props）、狀態（States）、尺寸變體、使用場景、對應的 Token：

- Button（主要/次要/危險/文字，含載入狀態）
- OrderCard（訂單卡片，含各狀態變體）
- TimeSlotPicker（取餐時段選擇器，含已滿/可選/已選狀態）
- MenuItem（餐點項目，含規格選擇、數量調整）
- StatusBadge（訂單狀態標籤）
- StoreDashboard（門市看板訂單列，深色模式）
- BottomNav（底部導航列）

每個元件需標註：
- 對應的 Flow 節點（來自 UX Flow）
- 無障礙要求（對比度、觸控區域最小尺寸、aria-label）

# Constraints
- 所有 Token 值必須是具體的 hex/px/rem 值，不可用「待定」
- 色彩對比度必須符合 WCAG 2.1 AA 標準（文字 >= 4.5:1）
- 門市看板必須使用深色模式（店員在廚房環境使用）
- 語言：繁體中文
```

## 產出
-> `產出_設計系統與DesignToken.md`、`產出_元件規格.md`

## 下一步
將本步驟的兩份產出，作為 `Prompt_3_Specify` 的輸入之一。