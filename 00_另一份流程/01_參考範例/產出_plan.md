# SDD — Plan 產出：plan.md（技術方案）

> 承接 spec.md，回答「怎麼實現」。本檔是技術設計單一事實來源。

## 1. 技術選型

| 層 | 选型 | 理由 |
|---|---|---|
| 顧客端 | 小程式（uni-app） | 免安裝、符合早餐低決策門檻 |
| 門市端 | Web（Vue3）看板 | 內場平板/大螢幕、弱光深色 |
| 後端 | Node(NestJS) + REST | 團隊熟悉、生態成熟 |
| 資料庫 | PostgreSQL | 訂單/庫存需交易一致性 |
| 快取/時段名額 | Redis | 時段名額扣減需原子操作 |
| 即時推送 | WebSocket（看板/取餐屏） | 狀態變更秒級同步 |
| 金流 | 第三方金流 Webhook | 不自建支付 |

## 2. 架構圖（文字）

```
小程式 / 門市Web  ->  API Gateway  ->  訂單服務 | 庫存服務 | 門市服務 | 會員服務(backlog)
                                   |            |
                              PostgreSQL      Redis(時段名額)
                                   |
                              金流Webhook回调 -> 訂單服務
                                   |
                         WebSocket Hub -> 內場看板 / 取餐屏
```

## 3. 核心 API 契約（節選）

| Method | Path | 說明 | 關鍵欄位 |
|---|---|---|---|
| POST | /orders | 建立待付款訂單 | storeId, items[], pickupSlot |
| POST | /orders/{id}/pay | 发起支付 | idempotencyKey |
| POST | /webhooks/pay | 支付回调(冪等) | orderNo, status, sign |
| GET | /stores/{id}/slots | 可選時段+預估等候 | date |
| POST | /orders/{id}/pickup-code | 生成/查取餐碼 | - |
| POST | /board/{store}/start | 開始製作 | groupKey |
| POST | /board/{store}/done | 完成入取餐屏 | groupKey |
| POST | /pickup/verify | 核銷取餐 | code |

冪等：支付回调用 idempotencyKey 去重；核銷用取餐碼唯一約束。

## 4. 資料模型（節選）

- orders(id, store_id, status, pickup_slot, pickup_code, total, created_at)
- order_items(order_id, product_id, spec, qty)
- pickup_slots(store_id, slot_time, capacity, used)  // used 走 Redis 原子扣，DB 對帳
- products(store_id, name, spec, status: on/off/paused)
- board_groups(store_id, slot_time, product_id, qty, stage)

## 5. 關鍵技術決策

- **時段名額扣減**：Redis `DECR` 原子扣 + 逾時歸還；DB 為最終對帳來源，避免超賣。
- **訂單狀態機**：以狀態機集中管理流轉，非法流轉回 409。
- **取餐碼唯一性**：產生時 DB unique 約束，衝突重試。

## 6. 非功能需求

- 尖峰 TPS：≥ 50 下單/秒。下單 P95 < 500ms。
- 看板同步延遲 < 2s（WebSocket）。
- 支付回调冪等、可对帳、可重放。

## 7. 風險

- 內場弱網：看板需離線緩存 + 断线重連補單。
- 金流回调亂序/重試：以冪等鍵與狀態機雙重防護。

---

内容由 AI 生成
