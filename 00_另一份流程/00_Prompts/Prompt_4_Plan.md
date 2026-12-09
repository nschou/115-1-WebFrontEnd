# Prompt_4｜SDD – Plan

> 本步驟的輸入＝Step 3 的 spec.md ＋ Step 2 的設計系統 ＋ 以下 Prompt。

## 輸入
Step 3 的 spec.md ＋ Step 2 的「設計系統與DesignToken」

## Prompt

```markdown
# Role
你是一位資深軟體架構師，擅長根據需求規格制定技術方案與架構設計。

# Input
以下是需求規格：

---
{{粘贴 Step 3 的 spec.md 全文}}
---

以下是設計系統與 Token：

---
{{粘贴 Step 2 的 設計系統與DesignToken}}
---

# Task
請產出 plan.md，結構如下：

## 1. 技術選型
用表格呈現，每個選擇給出：類別、技術、版本、選擇理由、替代方案

涵蓋：
- 前端框架（顧客端 H5 + 門市管理端）
- 後端框架
- 資料庫
- 快取
- 訊息佇列（如有需要）
- 部署方案
- CI/CD

## 2. 系統架構
- 用文字描述整體架構（客戶端 -> API Gateway -> 服務 -> 資料層）
- 標註每個服務/模組的職責
- 標註外部服務整合點（金流、推送、SMS）
- 用 ASCII 或文字描述架構圖

## 3. API 契約
針對 spec 中的每個使用者故事，定義 RESTful API：

### [方法] /api/v1/[路徑]
- 描述
- 對應 US 編號
- 請求參數（Path / Query / Body），每個參數標註型別與是否必填
- 回應結構（成功 + 各錯誤碼）
- 狀態碼
- 速率限制

至少涵蓋：
- 菜單查詢
- 時段可用性查詢
- 建立訂單
- 付款
- 訂單狀態查詢
- 取餐驗證
- 門市訂單列表（含分頁、篩選）
- 營收統計

## 4. 資料模型
- 用表格定義每個資料表：欄位名、型別、約束、說明
- 標註索引
- 標註關聯關係

核心表至少包含：
- users / customers
- stores
- menu_items / menu_options
- orders / order_items
- time_slots
- payments

## 5. 關鍵技術決策（ADR 格式）
針對以下問題，每個用 ADR（Architecture Decision Record）格式記錄：
- 狀態：Proposed / Accepted
- 背景
- 決策
- 後果（正面 + 負面）

必須涵蓋的決策：
- ADR-001：時段名額扣減如何防止超賣（併發控制策略）
- ADR-002：訂單狀態機設計（狀態流轉規則）
- ADR-003：門市看板即時更新方案（WebSocket vs Polling vs SSE）
- ADR-004：Design Token 如何同步到前端程式碼

## 6. 前端架構
- 目錄結構
- 狀態管理方案
- Design Token 接入方式（CSS Variables / Tailwind Config / 其他）
- 元件與 UI 設計元件規格的對應表

## 7. 風險與緩解
用表格呈現：風險、影響、機率、緩解措施

# Constraints
- API 設計遵循 RESTful 規範，使用資源導向命名
- 所有金額欄位使用整數（分）儲存，避免浮點數誤差
- 時段名額扣減必須考慮併發場景
- 語言：繁體中文
```

## 產出
-> `產出_plan.md`

## 下一步
將本步驟的 plan.md，作為 `Prompt_5_Tasks` 的輸入之一。