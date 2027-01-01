# sg-absd-stamp 接手紀錄

## 專案定位與地區標記
- **產品名稱**：SG BSD & ABSD Stamp Duty（中文：新加坡 BSD 與 ABSD 印花稅）
- **Slug / Repo**：`sg-absd-stamp` / `peterkuo/sg-absd-stamp`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`SG`**（公開清單 `webApps` 投遞標記 `data-region="SG"`）。
- **語系政策**：依 `webapp-kit/languages.md` 與產線規格，產品內文 UI 支援 `en` + `zh-CN`（`zh-SG` / `zh-CN` / `zh-Hans` 對應簡體中文，其餘語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附新加坡地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，僅保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback` 精確白名單連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs sg-absd-stamp --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs sg-absd-stamp
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：**本機開發與驗收已完成並乾淨 commit（分支 `main`），已登記 Local 清單並釋放鎖；待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**。
- **目標儲存庫與正式網址**：`https://github.com/peterkuo/sg-absd-stamp`（Public，分支 `main` `/` 根目錄）→ `https://peterkuo.github.io/sg-absd-stamp/`。
- **Local 測試清單**：已透過 `catalog.mjs --add sg-absd-stamp "SG BSD & ABSD Stamp Duty"` 登記。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` IRAS 住宅 1%–6% / 非住宅 1%–5% BSD 邊界與向下取整、SC/PR/Foreigner/Entity ABSD 矩陣、`en`+`zh-CN` 語系回退、18 語系 `directory-names.json`、雙導流白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs sg-absd-stamp --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs sg-absd-stamp`：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`390x844` 手機端切換 S$2.0M / Foreigner / 2nd / 非住宅 / Reset+Undo / `zh-CN` 切換 / `?` 彈窗 `#moreApps` & `#feedback` 驗證、`file://offline.html` 互動）：ALL PASS（0 錯誤、0 溢位、0 遮擋、全按鈕 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據 IRAS 2025–2026 年度現行有效常數：
  - **BSD（2023-02-15 起生效）**：住宅 1%（首 S$180k）／2%（次 S$180k）／3%（次 S$640k）／4%（次 S$500k）／5%（次 S$1.5M）／6%（超過 S$3M）；非住宅 1%–4% 同上，超過 S$1.5M 封頂 5%；按 IRAS 規定向下取整至整數新幣（最低 S$1）。
  - **ABSD（2023-04-27 起生效）**：SC 0%/20%/30%、PR 5%/30%/35%、Foreigner 60%/60%/60%、Entity/Trust 65%/65%/65%；非住宅免徵 ABSD。

## 已知限制與下一步
- 聯名購屋（不同身份按最高稅率計收或婚房減免）與 FTA 豁免國籍（美國公民及冰島、列支敦士登、挪威、瑞士公民或 PR）於「？」說明頁清楚提示，主畫面維持單一身份極簡輸入。
- 由 **GH 發布員**單線建立 GitHub Repo、推送 `main`、啟用 Pages 並投遞 `directory-queue`（帶 `data-region="SG"` 與 `Beta` 標記）。
- 未來轉正（移除 `Beta`）前需補充完整 18 語系（或依核准決策）與 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T19:38:10.646Z
- **GitHub 儲存庫**：https://github.com/peterkuo/sg-absd-stamp（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/sg-absd-stamp/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs sg-absd-stamp --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

- 2026-12-29 v003 本機候選 SG-ABSD-STAMP-P1-001。依原數值欄有效範圍與原步距對齊滑桿，驗原例、端點、相鄰、反向、恢復與離線。未提交、未發布，待獨立複驗。

- T3 phase9 v003，本機靜態修正 css-grid-unbounded-single-col、css-top-gap-double-safe-area、header-language-select、clipboard-missing-execcommand、missing-data-region。網頁與離線測試見 phase9/T3/sg-absd-stamp.json。LAW_META 與複核提示待查證，未找到原有 reviewDue，未推定日期或更動公式。未提交或發布，待獨立複驗。

## A 軌 `calculator-kit` 同位取代紀錄（`v004`，2027-01-01）
- **三方基準合併**：已無衝突合併 `origin/main` (`beae22e`: `v003` `#helpShareApp` 與 `history/v002.html`)、本機 `e03d42c` (`docs/LAW-SPEC.md` R0-VERIFIED) 與未提交工作樹 (`SG-ABSD-STAMP-P1-001` `syncAmountRange`、T3 phase9、`docs/REVIEW.md`)。
- **單一引擎換代**：依 `docs/LAW-SPEC.md` 建立 `tools/calculator-kit/descriptor.json`（BigInt 精確計算、`roundAt: "total"` + `FLOOR`、住宅 1%–6%／非住宅 1%–5% BSD、ABSD SC/PR/Foreigner/Entity、四身分比較、`sg-iras-stamp-2023-2026` 窗口 `2023-04-27`–`2026-12-31`、`reviewDue: 2027-01-15`）與獨立 `tools/oracles/index.json`（10 筆 Oracle + 7 組 R230 probe），編譯產出 `calc-kit.js`、`calc-descriptor.js`、`tools/calculator-kit/runtime/*`、`tools/calculator-kit/calculator-kit.lock.json`、`tools/batch-profile.json`、`tools/batch-probes.mjs`。`calc.js` 改為單一引擎薄轉接層（零重複公式），導出 `LAW_META`、`STORAGE_KEYS`、`checkReviewDue`、`evaluate` 及向後相容 API。
- **Parity Matrix（零功能閹割）**：
  - `preserved`：住宅 1%–6% BSD、非住宅 1%–5% BSD 與免 ABSD、SC/PR/Foreigner/Entity ABSD 矩陣、預設 `S$1.5M`、快捷價與 `±50k`、動態錨定滑桿（`SG-ABSD-STAMP-P1-001` 8.5M 往返通過）、Hero 與三欄明細、內聯 SVG 比例條、階梯表、同價四身分對比、`#shareBtn`（含 `execCommand` 備援）、`#resetBtn`+`#undoBtn`（`popover="manual"`）、`#helpShareApp`（移除 `window.prompt` 改用 `copyTextWithFallback` + Toast 通過 R099/R143）、`en`+`zh-CN` 語系與 `#language` 收進 `?` 彈窗、`<html data-region="SG">`、既有 `sg-absd-stamp.state.v1` 與 `sg-absd-stamp.language` 儲存鍵、`history/v001.html`–`v002.html`。
  - `improved`：補齊標準 `LAW_META` 與跨 `reviewDue` 非阻擋黃條 `#lawReviewBanner`（R130/R196）；無效房價輸入顯示 `#priceError` 並於離焦恢復＋Toast；桌機 `1280×800` 雙欄一屏零捲動（`scrollHeight: 800px`）；`zh-CN` `count3` 調整為「3 套及以上」防孤字；`sw.js` 納入 `./calc-kit.js` 與 `./calc-descriptor.js`；重建 `offline.html`（`v004`）。
- **驗收結果（全綠）**：
  - `node tools/check-law-spec.mjs sg-absd-stamp --require-r0-verified`：PASS（`R0-VERIFIED`）
  - 三方對拍（舊 `calc.js` × 新 `calc.js` 單一引擎 × 10 筆獨立 Oracle）：**1,200 / 1,200 PASS**（0 回歸、0 未決、0 性質失敗），另跑 **7 / 7 故意破壞突變**（稅率、`FLOOR→HALF_UP`、外國人/法人 ABSD、非住宅豁免、跨窗口防漏、套數邊界）100% 攔截，以及雙向遷移／回退演練（`v1 → v2 → edit → rollback v1 → v1 edit → re-upgrade v2` + 毀損 `v2` 保護）PASS。
  - `node --test tools/verify.mjs`：**19 / 19 PASS**
  - `node tools/verify-calc-app.mjs sg-absd-stamp --require-law-spec --smoke`：**PASS**（`oracleCount: 10`, `r230Checks: 7`, `stability-lint --strict`: **0 error / 0 warn**, `stability-smoke`: **8 / 8 gates**）
  - 無頭 Chrome 實機 QA（`check-browser-policy.mjs` PASS）：桌機 `1280×800`（`headerH: 44px`, `scrollHeight: 800px`, 零溢位）、手機 `390×844`（`headerH: 44px`, 零溢位, 全按鈕 ≥ 44×44px）、`SG-ABSD-STAMP-P1-001` `8.5M ↔ 8.45M` 往返、無效輸入提示恢復、非住宅切換、`Reset+Undo`、`zh-CN` 與 `?` 彈窗連結、`file://offline.html` 與舊版 `state.v1` 無損續用全 PASS。
  - 評審團 2.1 自評（實看桌機／手機最終截圖）：**94 / 100（0 P0 / 0 P1）**。
