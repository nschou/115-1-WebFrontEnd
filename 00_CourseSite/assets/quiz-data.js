/**
 * quiz-data.js — 每週前測（無 AI）／後測（可用 AI）
 * 規則：題目與選項不得只寫縮寫；第一次出現要附中文說明。
 */
window.QUIZ_DATA = {
  sets: [
    { id: "T0", kind: "pre", aiAllowed: false, minutes: 15,
      title: "W11 前測（全範圍基線）",
      note: "本份不可使用 AI。題目中的名詞都有說明；不會寫的寫下你會怎麼查。",
      questions: [
        { id:"T0-1", type:"single", text:"一次網頁請求中，哪一層負責「檢查輸入與執行業務規則」？", options:["用戶端（使用者的瀏覽器）","邊緣（CDN，內容傳遞網路）","伺服器（執行應用程式的那台機器）","資料層（資料庫）"] },
        { id:"T0-2", type:"single", text:"哪個 HTTP 狀態碼代表「用戶端送出的參數有錯，不應該重試」？", options:["200（成功）","400（請求錯誤）","500（伺服器錯誤）","503（服務暫時不可用）"] },
        { id:"T0-3", type:"short", text:"說明「訂單狀態 S5（製作完成，待店員確認）之前不得顯示取餐號碼」的理由。" },
        { id:"T0-4", type:"short", text:"付款請求因為網路逾時被重送兩次時，要怎麼避免扣兩次款？寫出做法名稱。" },
        { id:"T0-5", type:"single", text:"「顧客看不到別人的訂單」屬於下列哪一項？", options:["身分驗證（確認你是誰）","授權（確認你能做什麼）","快取（把資料暫存起來）","渲染（把資料畫成畫面）"] },
        { id:"T0-6", type:"short", text:"列出一次網頁請求八個步驟中的任三個。" },
        { id:"T0-7", type:"single", text:"要讓資料「可以舊幾秒」，主要靠什麼設定？", options:["快取有效期（Cache-Control 標頭）","資料庫索引","增加伺服器數量","改狀態碼"] },
        { id:"T0-8", type:"short", text:"你的系統中，哪一項資料最需要「強一致（consistency，讀到的一定是最新版本）」？為什麼？" },
        { id:"T0-9", type:"single", text:"Bun（JavaScript 的執行環境）在這門課主要用來做什麼？", options:["執行專案與安裝套件","設計資料庫","畫介面","傳送電子郵件"] },
        { id:"T0-10", type:"single", text:"Tailwind CSS（工具優先的樣式框架）的樣式主要寫在哪裡？", options:["HTML 的 class","資料庫","JavaScript 變數","伺服器設定檔"] }
      ] },
    { id: "W11post", kind: "post", aiAllowed: true, minutes: 15,
      title: "W11 後測：全端地圖與渲染",
      note: "本份可用 AI。第 4 題不可使用 AI；交卷前請準備 token（AI 用量）截圖。",
      questions: [
        { id:"W11p-1", type:"short", text:"畫出你的四層架構（用戶端／邊緣／伺服器／資料層），並標出請求與回應的方向。" },
        { id:"W11p-2", type:"single", text:"哪一種腳本載入屬性代表「HTML 解析完才依序執行」？", options:["一般 script（下載並執行，會阻塞解析）","async（下載完就執行，順序不保證）","defer（解析完才依序執行）","module（以模組方式載入）"] },
        { id:"W11p-3", type:"short", text:"說明你的系統中，哪一步最可能超過 1 秒，怎麼量？" },
        { id:"W11p-4", type:"short", text:"（不可使用 AI）寫出瀏覽器渲染路徑六步中的任三步。", noAI:true },
        { id:"W11p-5", type:"single", text:"Next.js（React 的應用框架）主要負責什麼？", options:["路由與渲染","資料庫","樣式","版本控制"] }
      ] },
    { id: "U20pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "第 20 單元前測：Spec Kit 與 clarify",
      note: "本份不可使用 AI。先依目前理解作答，不查資料；不會的題目寫下你會如何確認。",
      questions: [
        { id:"U20pre-1", type:"single", text:"在既有專案中，`specify init` 的主要作用是什麼？", options:["建立 Spec Kit 工作區與 agent 命令","直接選定資料庫與應用程式介面","自動完成所有需求澄清","把研究結論寫入 research.md"] },
        { id:"U20pre-2", type:"short", text:"constitution（專案憲章）與 spec（需求規格）各自負責什麼？請各寫一句。" },
        { id:"U20pre-3", type:"single", text:"哪個順序符合本單元的 Spec Kit 操作流程？", options:["clarify → init → constitution → 安裝","安裝 → init → constitution → clarify","constitution → research → init → clarify","init → plan → clarify → 安裝"] },
        { id:"U20pre-4", type:"short", text:"clarify 找到需求歧義後，除了留下問題紀錄，還應該修改哪一份文件？" },
        { id:"U20pre-5", type:"short", text:"為什麼本單元完成 clarify 後，還不能直接宣稱 research.md 已完成？" }
      ] },
    { id: "U20post", kind: "post", aiAllowed: true, minutes: 15,
      title: "第 20 單元後測：clarify.md & modify spec.md",
      note: "本份可使用 AI；第 4 題不可使用 AI。交卷前請準備 Spec Kit 版本與 token 截圖。",
      questions: [
        { id:"U20post-1", type:"short", text:"請依序寫出既有專案第一次操作 Spec Kit 的四個步驟：安裝、init、constitution、clarify。" },
        { id:"U20post-2", type:"single", text:"在非空專案執行 `specify init --here --force` 前，最重要的動作是什麼？", options:["先建立可審查的 Git baseline 並準備檢視 diff","先刪除所有既有 Markdown","先選定 React 與資料庫","先直接執行 research.md"] },
        { id:"U20post-3", type:"short", text:"一個 clarify 答案至少要留下哪三類證據，才能讓教師檢查它真的改變了 spec？" },
        { id:"U20post-4", type:"short", text:"（不可使用 AI）說明 `clarify.md`、`spec.md` 與 `research.md` 在第 20 與第 21 單元的先後關係。", noAI:true },
        { id:"U20post-5", type:"single", text:"若 Spec Kit 找不到要檢查的文件，首先應檢查哪一項？", options:["active feature directory 是否包含 `spec.md`","是否已經選好 WebSocket","是否已經完成 tasks.md","是否已經部署到 GitHub Pages"] }
      ] },
    { id: "U21pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "第 21 單元前測：research.md 與架構取捨",
      note: "本份不可使用 AI。先依目前理解作答；不會的題目寫下需要查證的證據。",
      questions: [
        { id:"U21pre-1", type:"single", text:"第 21 單元的 research.md 主要要回答什麼？", options:["如何可靠實現已確認的需求並比較取捨","直接把畫面切成檔案","替學生完成所有程式","重新決定市場與角色"] },
        { id:"U21pre-2", type:"short", text:"一個好的 research question（研究問題）至少要回指哪些上游資料？" },
        { id:"U21pre-3", type:"single", text:"比較兩個架構方案時，除了優點，還必須寫什麼？", options:["代價、風險、適用條件與證據","作者喜歡的顏色","檔案數量","AI 使用次數"] },
        { id:"U21pre-4", type:"short", text:"（不可使用 AI）為什麼第 20 單元完成 clarify 後，不能直接把技術偏好寫成研究結論？", noAI:true },
        { id:"U21pre-5", type:"short", text:"research.md 完成後，下一個階段要把哪些內容整合進 plan.md？" }
      ] },
    { id: "U21post", kind: "post", aiAllowed: true, minutes: 15,
      title: "第 21 單元後測：研究問題、證據與取捨",
      note: "本份可使用 AI；第 4 題不可使用 AI。答案必須回指研究條件與來源。",
      questions: [
        { id:"U21post-1", type:"short", text:"請把「四端要在 1 秒內看到一致狀態」改寫成一個可研究的 RQ，並列出兩個候選方案。" },
        { id:"U21post-2", type:"single", text:"下列哪一項最能支持「採用某方案」的結論？", options:["需求條件、來源證據、替代方案、代價與驗證影響","團隊都聽過這個工具","套件下載量最高","AI 說這是最佳方案"] },
        { id:"U21post-3", type:"short", text:"研究結論要如何影響下一單元的資料模型、契約或測試？請舉一例。" },
        { id:"U21post-4", type:"short", text:"（不可使用 AI）說明 research.md 與 plan.md 的責任差異。", noAI:true },
        { id:"U21post-5", type:"short", text:"若正式多實例事件廣播尚未有足夠證據，research.md 應如何記錄，而不是假裝已完成？" }
      ] },
    { id: "U22pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "第 22 單元前測：plan.md 與共同架構",
      note: "本份不可使用 AI。第 4 題是上週 research 與本週 plan 的銜接題。",
      questions: [
        { id:"U22pre-1", type:"single", text:"plan.md 的主要責任是什麼？", options:["把 spec 與 research 整合成可實作、可驗證的共同架構","列出所有尚未研究的工具","只描述頁面外觀","取代原本的需求規格"] },
        { id:"U22pre-2", type:"short", text:"為什麼 plan.md 必須同時寫出元件負責什麼與不負責什麼？" },
        { id:"U22pre-3", type:"single", text:"一份完整的 API（應用程式介面）契約至少應包含什麼？", options:["輸入、輸出、錯誤、權限與重試語意","只有 URL","只有資料表名稱","只有畫面截圖"] },
        { id:"U22pre-4", type:"short", text:"（不可使用 AI）什麼是第一個垂直切片？為什麼不能只做一個畫面？", noAI:true },
        { id:"U22pre-5", type:"short", text:"research.md 的哪一類內容會直接成為 plan.md 的輸入？" }
      ] },
    { id: "U22post", kind: "post", aiAllowed: true, minutes: 15,
      title: "第 22 單元後測：邊界、契約與垂直切片",
      note: "本份可使用 AI；第 4 題不可使用 AI。請以雲端早餐店的狀態與 AC 作答。",
      questions: [
        { id:"U22post-1", type:"short", text:"請描述「S5（製作完成，待店員確認）入櫃成為 S6（可取餐）」從 UI（使用者介面）命令、服務檢查、交易、事件到畫面更新的責任分工。" },
        { id:"U22post-2", type:"single", text:"哪一項不應由 UI（使用者介面）自行決定？", options:["訂單狀態是否合法轉換","顯示 loading","顯示欄位錯誤","提供重試按鈕"] },
        { id:"U22post-3", type:"short", text:"為什麼 plan.md 要同時定義唯一性、交易、版本或冪等規則？" },
        { id:"U22post-4", type:"short", text:"（不可使用 AI）說明 plan.md 與 tasks.md 的差別。", noAI:true },
        { id:"U22post-5", type:"short", text:"請寫出一個可觀察的第一垂直切片完成條件，不要只寫檔名或元件名稱。" }
      ] },
    { id: "U23pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "第 23 單元前測：tasks.md 與受控 AI 實作",
      note: "本份不可使用 AI。第 4 題要說明你會留下什麼證據。",
      questions: [
        { id:"U23pre-1", type:"single", text:"一張可驗收的 task 卡最重要的內容是什麼？", options:["來源、依賴、可觀察完成條件與驗證方式","檔案名稱越多越好","AI 產出的程式碼行數","畫面顏色"] },
        { id:"U23pre-2", type:"short", text:"為什麼應先完成契約、資料與狀態核心，再做完整畫面？" },
        { id:"U23pre-3", type:"single", text:"讓 AI 修改程式前，最安全的第一步是什麼？", options:["先提供 task 邊界並要求列出檔案、假設與驗證方式","直接要求一次完成整個系統","只貼錯誤訊息不給來源","接受所有自動修改"] },
        { id:"U23pre-4", type:"short", text:"（不可使用 AI）如果一張 task 沒有測試或人工走查證據，可以直接標示完成嗎？為什麼？", noAI:true },
        { id:"U23pre-5", type:"short", text:"tasks.md 如何表達工作之間的依賴？" }
      ] },
    { id: "U23post", kind: "post", aiAllowed: true, minutes: 15,
      title: "第 23 單元後測：可追溯工作與 AI 協作",
      note: "本份可使用 AI；第 4 題不可使用 AI。請區分程式產出與驗證證據。",
      questions: [
        { id:"U23post-1", type:"short", text:"請把「完成付款」拆成一張可驗收 task，至少寫來源、依賴、完成條件與驗證方式。" },
        { id:"U23post-2", type:"single", text:"哪一項是可觀察的完成條件？", options:["同一冪等鍵重送只產生一個付款結果","建立 PaymentService 檔案","AI 說程式合理","按鈕看起來完成"] },
        { id:"U23post-3", type:"short", text:"請列出 AI 協作的一個人工檢查點，以及不通過時要留下什麼紀錄。" },
        { id:"U23post-4", type:"short", text:"（不可使用 AI）沒有實際輸出時，task 應標示什麼狀態，而不是 PASS？", noAI:true },
        { id:"U23post-5", type:"short", text:"為什麼 tasks.md 的順序要依依賴，而不是依畫面清單排列？" }
      ] },
    { id: "U24pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "第 24 單元前測：整合與架構驗證",
      note: "本份不可使用 AI。請依證據判斷，不用「應該可以」作答。",
      questions: [
        { id:"U24pre-1", type:"single", text:"什麼情況才可以把一項驗證標示 PASS？", options:["有實際輸出或人工觀察，且符合明確完成條件","程式碼看起來合理","測試還沒跑但沒有錯誤","AI 說已完成"] },
        { id:"U24pre-2", type:"short", text:"FAIL、N/A 與未驗證三者有什麼差別？" },
        { id:"U24pre-3", type:"short", text:"驗證矩陣要把哪些項目連在一起？" },
        { id:"U24pre-4", type:"short", text:"（不可使用 AI）為什麼只跑成功流程，不能證明付款重送、非法狀態與斷線都安全？", noAI:true },
        { id:"U24pre-5", type:"single", text:"發現程式與 spec 矛盾時，首先應該做什麼？", options:["回指來源並判斷應修程式、plan 或 spec","直接把 spec 刪掉","把測試改成通過","先宣稱 N/A"] }
      ] },
    { id: "U24post", kind: "post", aiAllowed: true, minutes: 15,
      title: "第 24 單元後測：證據、失敗與交接",
      note: "本份可使用 AI；第 4 題不可使用 AI。沒有證據的項目必須保留未驗證。",
      questions: [
        { id:"U24post-1", type:"short", text:"請為 AC-12 建立一列驗證矩陣，包含來源、task、測試／人工證據與結果。" },
        { id:"U24post-2", type:"single", text:"若測試證明廚師可以直接把 S5（製作完成，待店員確認）改成 S6（可取餐），最正確的處理是什麼？", options:["記錄 FAIL、指出狀態邊界並修正後重跑","把 AC-12 改掉","標示 N/A","只把按鈕藏起來"] },
        { id:"U24post-3", type:"short", text:"人工走查能發現哪些自動測試可能漏掉的問題？請舉兩項。" },
        { id:"U24post-4", type:"short", text:"（不可使用 AI）請用一句話區分 PASS、FAIL、N/A 與未驗證。", noAI:true },
        { id:"U24post-5", type:"short", text:"第 24 單元要交給第 25 單元的，不只是什麼結果，還包括哪些限制與證據？" }
      ] },
    { id: "W12pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "W12 前測：樣式策略與前端狀態",
      note: "本份不可使用 AI。第 4 題是上週（W11）的保留題。",
      questions: [
        { id:"W12r-1", type:"single", text:"「元件庫（component library）」與「設計系統（design system）」的主要差別是什麼？", options:["免費與付費的差別","元件庫給你可修改的元件原始碼；設計系統給整套世界觀、規範與元件","一個只能用在 React","兩者沒有差別"] },
        { id:"W12r-2", type:"short", text:"為什麼顏色要集中在設計變數（design tokens，例如 --color-primary）而不是寫死在元件裡？" },
        { id:"W12r-3", type:"single", text:"「展開／收合」屬於哪一種狀態？", options:["伺服器端狀態（真相在伺服器）","用戶端狀態（只存在畫面）","資料庫狀態","網路狀態"] },
        { id:"W12r-4", type:"short", text:"（上週保留）四層架構中，哪一層負責把檔案送到離使用者最近的節點？", noAI:true },
        { id:"W12r-5", type:"short", text:"Tailwind 的 class 與設計變數（design tokens）怎麼搭配？" }
      ] },
    { id: "W12post", kind: "post", aiAllowed: true, minutes: 15,
      title: "W12 後測：樣式策略與前端狀態",
      note: "本份可用 AI。第 4 題不可使用 AI。",
      questions: [
        { id:"W12p-1", type:"short", text:"為你的專案選一條樣式策略（工具優先／元件庫／設計系統），寫出理由與一個代價。" },
        { id:"W12p-2", type:"single", text:"下列哪一項是「伺服器端狀態（真相在伺服器）」？", options:["輸入框裡正在打的字","展開或收合的選單","訂單目前的狀態","滑鼠游標的位置"] },
        { id:"W12p-3", type:"short", text:"畫出你某一頁的三條資料線：讀取（伺服器到畫面）、寫入（畫面到伺服器）、通知（伺服器到其他端）。" },
        { id:"W12p-4", type:"short", text:"（不可使用 AI）說明 CSR（用戶端渲染）與 SSR（伺服器端渲染）的差別，各舉一個適用場景。", noAI:true }
      ] },
    { id: "W13pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "W13 前測：型別、ORM 與資料庫",
      note: "本份不可使用 AI。第 4 題是 W12 的保留題。",
      questions: [
        { id:"W13r-1", type:"single", text:"TypeScript（加上型別檢查的 JavaScript）的型別檢查主要發生在什麼時候？", options:["編譯期（寫完編譯時）","執行期（程式跑起來時）","部署後","資料庫"] },
        { id:"W13r-2", type:"short", text:"什麼是「一份 schema（資料欄位與型別的約定）三種用途」？寫出任兩種。" },
        { id:"W13r-3", type:"single", text:"先查 10 張訂單，再逐張查明細，總共幾次查詢？", options:["1 次","2 次","10 次","11 次"] },
        { id:"W13r-4", type:"short", text:"（上週保留）伺服器端狀態與用戶端狀態差在哪？", noAI:true }
      ] },
    { id: "W13post", kind: "post", aiAllowed: true, minutes: 15,
      title: "W13 後測：型別、ORM 與資料庫",
      note: "本份可用 AI。第 4 題不可使用 AI。",
      questions: [
        { id:"W13p-1", type:"short", text:"為一個 API（應用程式介面）寫出錯誤結構的四個欄位，並說明 retryable（可否重試）的用途。" },
        { id:"W13p-2", type:"single", text:"哪一項不該放在交易（transaction，一組操作要嘛全成功、要嘛全失敗）裡？", options:["建立訂單","扣庫存","發送通知","寫入訂單明細"] },
        { id:"W13p-3", type:"short", text:"說明你專案中一處可能 N+1（先查清單、再逐筆查明細）的查詢與改法。" },
        { id:"W13p-4", type:"short", text:"（不可使用 AI）說明編譯期檢查與執行期檢查各擋什麼。", noAI:true }
      ] },
    { id: "W14pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "W14 前測：資料庫與 REST 契約",
      note: "本份不可使用 AI。第 4 題是 W13 的保留題。",
      questions: [
        { id:"W14r-1", type:"single", text:"serverless（無伺服器，用多少算多少）環境最常見的資料庫問題是什麼？", options:["連線數用完","磁碟太慢","沒有 SQL（結構化查詢語言）","不能備份"] },
        { id:"W14r-2", type:"short", text:"什麼是冷啟動（cold start）？" },
        { id:"W14r-3", type:"single", text:"「只更新一張訂單的部分欄位」應該用哪個 HTTP 方法？", options:["GET（讀取）","POST（建立）","PATCH（部分更新）","DELETE（刪除）"] },
        { id:"W14r-4", type:"short", text:"（上週保留）什麼是 N+1（先查清單、再逐筆查明細）查詢？", noAI:true }
      ] },
    { id: "W14post", kind: "post", aiAllowed: true, minutes: 15,
      title: "W14 後測：資料庫與 REST 契約",
      note: "本份可用 AI。第 4 題不可使用 AI。",
      questions: [
        { id:"W14p-1", type:"short", text:"為「查詢取餐號碼」寫一個 REST（以資源為中心的介面風格）端點：方法、路徑、輸入、輸出。" },
        { id:"W14p-2", type:"single", text:"新增一個欄位到 API（應用程式介面）回應，通常屬於哪一種變更？", options:["破壞性變更（舊用戶端會壞）","非破壞性變更（舊用戶端仍可用）","版本升級","錯誤"] },
        { id:"W14p-3", type:"short", text:"說明你的資料庫連線策略，為什麼不會把連線用完。" },
        { id:"W14p-4", type:"short", text:"（不可使用 AI）寫出一個 4xx（用戶端錯誤）與一個 5xx（伺服器錯誤）的例子，並說明該不該重試。", noAI:true },
        { id:"W14p-5", type:"single", text:"哪一種情況最適合 gRPC（遠端程序呼叫框架）而不是 REST（以資源為中心的介面風格）？", options:["服務與服務之間的高頻呼叫","瀏覽器直接呼叫","需要 HTTP 快取","公開 API（應用程式介面）"] }
      ] },
    { id: "W15pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "W15 前測：驗證授權與即時更新",
      note: "本份不可使用 AI。第 4 題是 W14 的保留題。",
      questions: [
        { id:"W15r-1", type:"single", text:"HTTP 401（未通過身分驗證）與 403（已驗證但沒有權限）的差別是什麼？", options:["401 是未驗證、403 是已驗證但無權限","401 是禁止、403 是未驗證","兩者相同","401 是伺服器錯誤"] },
        { id:"W15r-2", type:"short", text:"為什麼「前端把按鈕藏起來」不能當成權限控管？" },
        { id:"W15r-3", type:"single", text:"需要伺服器主動推送、單向的狀態更新，適合用哪一種方式？", options:["輪詢（用戶端定時問）","SSE（伺服器推送事件，單向長連線）","WebSocket（雙向長連線）","FTP（檔案傳輸）"] },
        { id:"W15r-4", type:"short", text:"（上週保留）寫出一個 4xx 與一個 5xx 的例子。", noAI:true }
      ] },
    { id: "W15post", kind: "post", aiAllowed: true, minutes: 15,
      title: "W15 後測：驗證授權與即時更新",
      note: "本份可用 AI。第 4 題不可使用 AI。",
      questions: [
        { id:"W15p-1", type:"short", text:"做一張權限矩陣（角色 × 動作），並寫一條「誰絕對不能做什麼」的規則。" },
        { id:"W15p-2", type:"single", text:"事件序號（sequence，每一筆事件遞增的編號）的主要用途是什麼？", options:["加密","判斷事件的新舊","壓縮","計費"] },
        { id:"W15p-3", type:"short", text:"為你的 1 秒需求選一種即時方式（輪詢／SSE（伺服器推送事件）／WebSocket（雙向長連線）），寫理由與代價。" },
        { id:"W15p-4", type:"short", text:"（不可使用 AI）說明通知失敗時的三步復原流程。", noAI:true }
      ] },
    { id: "W16pre", kind: "pre", aiAllowed: false, minutes: 15,
      title: "W16 前測：一致性與選型",
      note: "本份不可使用 AI。第 4 題是 W15 的保留題。",
      questions: [
        { id:"W16r-1", type:"single", text:"「一組操作要嘛全成功、要嘛全失敗」稱為什麼？", options:["交易（transaction）","快取","降級","遷移"] },
        { id:"W16r-2", type:"short", text:"取餐號碼要怎麼避免兩個店員同時拿到同一個號碼？" },
        { id:"W16r-3", type:"single", text:"冪等（idempotent，同一個操作重送多次只生效一次）的意思是？", options:["重送多次只生效一次","速度很快","一定有交易","不需要驗證"] },
        { id:"W16r-4", type:"short", text:"（上週保留）SSE（伺服器推送事件）與 WebSocket（雙向長連線）的差別是什麼？", noAI:true }
      ] },
    { id: "W16post", kind: "post", aiAllowed: true, minutes: 15,
      title: "W16 後測：一致性與選型",
      note: "本份可用 AI。第 4 題不可使用 AI。",
      questions: [
        { id:"W16p-1", type:"short", text:"寫出付款的冪等（idempotent）規則：同一個付款請求重送兩次，怎麼只扣一次？" },
        { id:"W16p-2", type:"single", text:"決策矩陣（decision matrix，用準則與權重比較選項）至少要有哪三樣？", options:["準則、權重、評分","標題、作者、日期","版本、價格、授權","前端、後端、資料庫"] },
        { id:"W16p-3", type:"short", text:"用一個決策寫 ADR（架構決策紀錄）的六個欄位（可簡寫）。" },
        { id:"W16p-4", type:"short", text:"（不可使用 AI）說明你系統中哪一項資料可以「最終一致（eventual consistency，短暫落後但最後相同）」，為什麼。", noAI:true },
        { id:"W16p-5", type:"single", text:"前端要直接呼叫、且需要瀏覽器原生支援，應選哪一種介面風格？", options:["REST（以資源為中心）","gRPC（遠端程序呼叫）","FTP","SMTP"] }
      ] },
    { id: "T3", kind: "post", aiAllowed: false, minutes: 15,
      title: "W16 全範圍後測（無 AI）",
      note: "本份不可使用 AI。與 W11 前測同題型、不同情境，用來比較進步。",
      questions: [
        { id:"T3-1", type:"single", text:"一次網頁請求中，哪一層負責把檔案送到離使用者最近的節點？", options:["用戶端","邊緣（CDN，內容傳遞網路）","伺服器","資料層"] },
        { id:"T3-2", type:"single", text:"哪個狀態碼代表「已通過身分驗證，但沒有權限」？", options:["400","401","403","404"] },
        { id:"T3-3", type:"short", text:"飲料店情境：「做完但還沒封膜」不得顯示取餐號碼，理由是什麼？" },
        { id:"T3-4", type:"short", text:"取消訂單時使用者重送兩次，要怎麼保證只取消一次？" },
        { id:"T3-5", type:"single", text:"「店員不能替顧客按下『已取餐』」屬於哪一項？", options:["身分驗證","授權","快取","渲染"] },
        { id:"T3-6", type:"short", text:"列出瀏覽器渲染路徑六步中的任三步。" },
        { id:"T3-7", type:"single", text:"事件序號（sequence）的用途是什麼？", options:["判斷事件的新舊","加密","壓縮","計費"] },
        { id:"T3-8", type:"short", text:"你的系統中，哪一項資料可以容許「最終一致」？為什麼？" },
        { id:"T3-9", type:"single", text:"Prisma（ORM，物件關聯對映）的角色是什麼？", options:["把資料表變成程式物件","CSS 框架","測試工具","部署平台"] },
        { id:"T3-10", type:"single", text:"shadcn/ui 是什麼？", options:["以 Tailwind 為基礎、把元件原始碼放進專案的集合","資料庫","瀏覽器","部署平台"] }
      ] }
  ]
};
