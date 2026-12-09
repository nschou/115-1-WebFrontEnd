#!/usr/bin/env node
/**
 * gen-weeks.mjs — 產生 00_CourseSite/weeks.html（每週流程：前測→教學→後測→作業）
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(root, "00_CourseSite");
const enc = (p) => encodeURIComponent(p);
const TECH = "../90_技術與架構/";
const DEMO = "../98_示範案例/雲端早餐店/";
const quiz = (id) => "quiz.html?set=" + enc(id);

const WEEKS = [
  { id: "W11", stage: "20", title: "SDD clarify：clarify.md & modify spec.md", pre: "U20pre", post: "U20post",
    folder: "13_SDD clarify", input: DEMO + "18_spec.md", output: DEMO + "clarify.md",
    note: "第 20 單元：安裝 Spec Kit、init、constitution、clarify，修改 spec；不寫 research。" },
  { id: "W12", stage: "21", title: "架構研究：research.md", pre: "U21pre", post: "U21post",
    folder: "14_SDD research", input: DEMO + "clarify.md", output: DEMO + "research.md",
    note: "第 21 單元：研究問題、候選方案、證據、取捨與決策門。" },
  { id: "W13", stage: "22", title: "整合方案：plan.md", pre: "U22pre", post: "U22post",
    folder: "15_SDD plan", input: DEMO + "research.md", output: DEMO + "plan.md",
    note: "第 22 單元：責任邊界、資料模型、契約、狀態與第一個垂直切片。" },
  { id: "W14", stage: "23", title: "工作切片：tasks.md", pre: "U23pre", post: "U23post",
    folder: "16_SDD tasks", input: DEMO + "plan.md", output: DEMO + "tasks.md",
    note: "第 23 單元：依賴順序、可驗收 task、受控 AI 實作與證據。" },
  { id: "W15", stage: "24", title: "整合與架構驗證", pre: "U24pre", post: "U24post",
    folder: "17_SDD verify", input: DEMO + "tasks.md", output: TECH + "17_SDD verify/00_驗證報告範本.md",
    note: "第 24 單元：契約、狀態、競爭、重連、降級、AC 與人工走查。" },
  { id: "W16", stage: "25", title: "T1、成果發表與反思", pre: "T3", preLabel: "T1（無 AI）",
    folder: "18_SDD reflection", input: DEMO + "validation/review-report.md", output: TECH + "18_SDD reflection/00_學生操作手冊.md",
    note: "第 25 單元：離開 AI 解釋需求、架構、取捨與驗證，完成反思。" }
];

const weekCard = (w) => `
      <article class="week-card">
        <div class="week-head"><b>${w.id}</b><span>${w.note}</span></div>
        <table class="map-table">
          <tr><th>時間</th><th>做什麼</th><th>入口</th></tr>
          <tr><td>0–15</td><td><b>${w.preLabel || "前測"}</b>（${w.pre === "T3" ? "不可使用 AI" : "依本週規則"}）</td><td><a class="primary" href="${quiz(w.pre)}">開始</a></td></tr>
          <tr><td>15–60</td><td>${w.title}</td><td><a class="secondary" href="reader.html?file=${enc(TECH + w.folder + "/00_講義.md")}">講義</a> <a class="ghost" href="reader.html?file=${enc(TECH + w.folder + "/00_學生操作手冊.md")}">手冊</a></td></tr>
          <tr><td>60–105</td><td>依輸入文件完成本週產出</td><td><a class="secondary" href="reader.html?file=${enc(w.input)}">輸入</a> <a class="ghost" href="reader.html?file=${enc(w.output)}">產出</a></td></tr>
          ${w.post ? `<tr><td>105–120</td><td><b>後測</b>（可使用 AI）</td><td><a class="primary" href="${quiz(w.post)}">開始後測</a></td></tr>` : ""}
          <tr><td>${w.post ? "120–180" : "105–180"}</td><td>整理證據、問答與下週交接</td><td><a class="secondary" href="index.html#stage-${w.stage}">階段導覽</a></td></tr>
        </table>
      </article>`;

const html = `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="SDD 每週流程：前測、教材、產出、後測與交接。">
  <title>SDD 每週流程｜從SD到SDD的AI協作軟體開發</title>
  <link rel="stylesheet" href="assets/site.css">
</head>
<body>
  <header class="topbar">
    <a class="brand" href="index.html" aria-label="回到學習導航">
      <span class="brand-mark">W</span>
      <span><b>從SD到SDD的AI協作軟體開發</b><small>Service Design & Spec-Driven Development</small></span>
    </a>
    <div class="top-actions">
      <a class="ghost" href="tech.html">技術架構</a>
      <a class="ghost" href="quiz.html">隨堂測驗</a>
      <a class="ghost" href="materials.html">教材索引</a>
      <a class="secondary" href="index.html">回學習導航</a>
    </div>
  </header>

  <main class="doc-shell">
    <section class="panel page-doc">
      <p class="eyebrow">WEEKLY FLOW</p>
      <h1>SDD 每週流程：前測 → 講義／手冊 → 產出 → 後測 → 交接</h1>
      <p class="lead">每週從前一階段的文件開始，依序完成前測、講義、操作手冊、實作產出、後測與交接。技術與架構十二講請先從 <a href="tech.html">第 19 階段</a>進入。</p>
      <p><a class="primary" href="quiz.html">測驗列表</a> <a class="secondary" href="tech.html">技術架構十二講</a> <a class="secondary" href="index.html#stage-20">SDD 階段導覽</a></p>
      <p class="note-line">第 20–24 單元前測不可使用 AI；後測依單元規則使用 AI。第 25 單元 T1 不使用 AI。</p>
      <div class="callout"><b>開課前先完成：第 19 階段技術與架構</b><br>先理解請求生命週期、渲染、狀態、資料、契約、權限、即時更新與一致性，再依 W11–W16 完成 SDD 文件鏈。</div>
    </section>
${WEEKS.map(weekCard).join("\n")}
    <footer class="site-footer">
      <span>本頁由 <code>gen-weeks.mjs</code> 產生，請勿手改。</span>
      <a href="index.html">← 回學習導航</a>
    </footer>
  </main>
</body>
</html>
`;
fs.writeFileSync(path.join(site, "weeks.html"), html, "utf8");
console.log("已產生 weeks.html（" + WEEKS.length + " 週）");
