# sg-absd-stamp 專案知識庫

> 最後壓縮日期：2026-12-27
> 本檔為 `sg-absd-stamp` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓在新加坡購屋（公民 SC、永久居民 PR、外國人或公司法人）的使用者，1 秒算出 IRAS 累進買方印花稅（BSD 1%–6% 階梯）與額外買方印花稅（ABSD 0%–65%）合計金額與同價各身份對比，方便在現場看房或資金試算時即時評估與分享。

### 🏛️ 不可動憲法原則
- **(A) 類硬地區限定 (`SG`)**：綁定新加坡 IRAS 印花稅法規與 SGD 計價，公開清單標記 `data-region="SG"`。
- **語系規則**：產品內文 UI 支援 `[en, zh-CN]`（`zh-SG` 對應 `zh-CN`，其餘語系回退 `en`）；公開清單 `tools/directory-names.json` 維持全 18 語系簡短名稱並註明適用新加坡。
- **雙導流按鈕**：`#moreApps` 固定指向 `https://peterkuo.github.io/webApps/` 並只放「？」彈窗底部（`#feedback` 旁）；主頁結果區置放高動機 `#shareBtn`（R053）。
- **100% 本機試算＋明確免責**：所有金額與設定只存本機 `localStorage`，零上傳、零外部 CDN，並在結果區與「？」頁面明示「僅供本機試算參考，非正式法律／稅務／財務意見」與 2025–2026 官方常數來源。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-27`：「IRAS Buyer's Stamp Duty (BSD 1%-6% tiers) + Additional Buyer's Stamp Duty (ABSD for SC/PR/Foreigner, 1st/2nd/3rd+ property)」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-27`｜IRAS 取整與浮點數精度防護｜IRAS 官方對 BSD 與 ABSD 均規定「向下取整至最接近的整數新幣（最低 S$1）」。JavaScript 二進位浮點數乘以 `0.03` 或 `0.06` 可能出現 `.999999999` 誤差，因此 `calc.js` 先以 `Math.round(n * 1e6) / 1e6` 消除浮點噪訊再 `Math.floor()`。
- `2026-12-27`｜`zh-SG` 與 `zh-TW` 的語系匹配分流｜新加坡華語採簡體中文（`zh-SG` / `zh-CN` / `zh-Hans`），故 `locales.js` 將其對應至 `zh-CN`；而 `zh-TW` / `zh-HK` / `zh-Hant` 依 `languages.md`「首選不支援一律回退英文」原則回退至 `en`。
- `2026-12-27`｜離線歸檔與 `localStorage` 隔離｜`tools/history.mjs` 的 `fixedHTML` 僅允許 `localStorage.getItem/setItem/removeItem`（不可呼叫 `clear()` 或 `Object.keys(localStorage)`），且不可含 `#moreApps` 與 `#feedback` 以外之外部 `href`/`src`；SVG 圖表全數內聯繪製。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-27`｜同時提供「住宅 / 非住宅」切換｜非住宅（商業／工業）BSD 超過 S$1.5M 封頂 5%（住宅超過 S$3M 為 6%）且完全免徵 ABSD，以 2 顆切換鈕即可完整覆蓋 IRAS 買方印花稅規則，切換至非住宅時自動收合住宅專屬的買家身份與套數控制區。
- `2026-12-27`｜同價各身份 4 欄對比卡＋一鍵分享｜在主頁結果區呈現 SC / PR / Foreigner / Entity 總稅額對比，並放置 `#shareBtn`（優先呼叫 `navigator.share`、不支援時自動降級複製摘要到剪貼簿）。

### 🚫 故意不做／已否決方案
- 不內建特定銀行貸款成數（LTV）或賣方印花稅（SSD）試算：聚焦買方簽約即須在 14 天內準備現金／CPF 繳納的 BSD + ABSD 核心痛點，守住 80/20 主頁克制。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
