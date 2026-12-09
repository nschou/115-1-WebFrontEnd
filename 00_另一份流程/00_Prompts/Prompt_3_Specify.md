# Prompt_3｜SDD – Specify

> 本步驟的輸入＝Step 0 + Step 1 + Step 2 的全部產出 ＋ 以下 Prompt。

## 輸入
Step 0（服務設計三份）＋ Step 1（UX 三份）＋ Step 2（UI 兩份）的全部產出

## Prompt

```markdown
# Role
你是一位系統分析師，擅長用 EARS（Easy Approach to Requirements Syntax）語法
將設計產出轉為精確、可驗證的需求規格。

# Input
以下是服務設計、UX 設計、UI 設計階段的完整產出：

---
{{粘贴 Step 0 三份產出}}
---
{{粘贴 Step 1 三份產出}}
---
{{粘贴 Step 2 兩份產出}}
---

# Task
請產出 spec.md，結構如下：

## 1. 產品概述
- 一句話描述
- 問題陳述（引用服務設計中的數據）
- 目標與成功指標（引用機會點中的 KPI）
- 範圍界定（MVP 包含什麼、不包含什麼）

## 2. 使用者角色（Personas）
- 定義 3 個角色：顧客、店員、店長
- 每個角色：目標、挫折、使用情境、技術熟練度

## 3. 功能需求（Functional Requirements）
針對每個 MVP 功能，用以下格式撰寫：

### US-XX：[使用者故事標題]
**Story**：作為 [角色]，我希望 [行為]，以便 [價值]
**優先級**：P0 / P1
**對應機會點**：OP-X
**對應 Flow**：Flow X

**驗收標準（EARS 語法）**：
- AC-XX-01：WHEN [觸發條件] THE SYSTEM SHALL [預期行為]
- AC-XX-02：IF [條件] THEN THE SYSTEM SHALL [行為]
- AC-XX-03：WHILE [狀態] THE SYSTEM SHALL [持續行為]
- AC-XX-04：WHERE [位置/情境] THE SYSTEM SHALL [行為]

**UI 對應**：引用元件規格中的元件名稱
**設計 Token 依賴**：列出使用的 Token

請至少涵蓋以下 P0 使用者故事：
- US-01：顧客瀏覽菜單並選擇取餐時段
- US-02：顧客下單並付款
- US-03：顧客取餐驗證
- US-04：店員查看並處理訂單
- US-05：店長查看營收與備料建議

## 4. 非功能需求（Non-Functional Requirements）
用表格呈現，每個需求給出：編號、類別、描述、可量化指標
- 效能（早高峰併發、頁面載入時間）
- 可用性（正常運轉時間）
- 安全性（付款資料保護）
- 相容性（瀏覽器/裝置支援範圍）

## 5. 邊界與約束
- 業務規則（如：取消訂單時間限制、時段名額上限）
- 技術約束
- 外部依賴（金流、推送通知）

## 6. 資料需求
- 列出核心實體與關鍵欄位（不需完整 ERD，只要實體清單與關鍵屬性）

# Constraints
- 每條驗收標準必須可獨立驗證（可寫成自動化測試）
- EARS 語法嚴格遵守：WHEN/IF/WHILE/WHERE + THE SYSTEM SHALL
- 不可出現模糊詞（如「快速」「合理」「適當」），必須量化
- 語言：繁體中文
```

## 產出
-> `產出_spec.md`

## 下一步
將本步驟的 spec.md，作為 `Prompt_4_Plan` 的輸入之一。