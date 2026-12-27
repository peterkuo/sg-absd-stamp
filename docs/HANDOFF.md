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
