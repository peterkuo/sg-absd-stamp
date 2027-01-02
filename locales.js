'use strict';

// (A)-class Singapore-specific app: UI supports English (en) + Simplified Chinese (zh-CN).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "SG BSD & ABSD",
    "regionBadge": "SG Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & IRAS Rules",
    "close": "Close",
    "heroLabel": "Total Stamp Duty (BSD + ABSD)",
    "statusZero": "ABSD 0%",
    "statusMod": "ABSD {rate}%",
    "statusHigh": "ABSD {rate}%",
    "statusNonRes": "Non-Residential · No ABSD",
    "heroSub": "Effective rate {pct}% · Pay IRAS within 14 days",
    "bsdLabel": "BSD (1%–6% tiers)",
    "bsdNonResLabel": "BSD (1%–5% tiers)",
    "absdLabel": "ABSD ({rate}%)",
    "outlayLabel": "Price + Duty",
    "propTypeLabel": "Property type",
    "propResidential": "Residential",
    "propNonRes": "Non-Residential (Commercial / Industrial)",
    "profileLabel": "Buyer profile",
    "profileSc": "Citizen (SC)",
    "profilePr": "PR (SPR)",
    "profileForeigner": "Foreigner",
    "profileEntity": "Entity / Trust",
    "countLabel": "Residential property count (incl. this purchase)",
    "count1": "1st",
    "count2": "2nd",
    "count3": "3rd+",
    "countHintSc": "SC: 0% / 20% / 30%",
    "countHintPr": "PR: 5% / 30% / 35%",
    "countHintForeigner": "Foreigner: 60% flat",
    "countHintEntity": "Entity / Trust: 65% flat",
    "priceLabel": "Purchase price / Market value (SGD)",
    "priceNote": "IRAS computes duty on the higher of price or market value.",
    "breakdownTitle": "BSD Marginal Tiers & Profile Comparison",
    "legendBsd": "BSD",
    "legendAbsd": "ABSD",
    "tierColBracket": "Tier bracket",
    "tierColRate": "Rate",
    "tierColTaxable": "Slice",
    "tierColDuty": "BSD",
    "tierFirst180": "First S$180k",
    "tierNext180": "S$180k – S$360k",
    "tierNext640": "S$360k – S$1.0M",
    "tierNext500": "S$1.0M – S$1.5M",
    "tierNext1500": "S$1.5M – S$3.0M",
    "tierOver3000": "Above S$3.0M",
    "tierOver1500": "Above S$1.5M",
    "compareTitle": "Same price across buyer profiles",
    "compareNonResNote": "Non-residential properties (commercial / industrial) are exempt from ABSD across all buyer profiles.",
    "shareBtn": "Share result",
    "reset": "Reset",
    "shareTitle": "SG BSD & ABSD Stamp Duty",
    "shareCopied": "Stamp duty breakdown copied to clipboard.",
    "shareFailed": "Unable to share or copy. Please select text from screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (IRAS 2025–2026 BSD & ABSD rates, Singapore). Not official legal, tax, or financial advice.",
    "regionHeading": "Applicable Region & Disclaimer",
    "regionNotice": "Designed strictly for Singapore property purchases under IRAS rules (SG). Calculations run 100% locally on your device using IRAS 2025–2026 BSD tiers (effective 15 Feb 2023) and ABSD rates (effective 27 Apr 2023), rounded down to the nearest dollar. For local estimation reference only — not official legal, tax, or financial advice.",
    "rulesHeading": "Key IRAS Notes",
    "rulesNote": "• Payment deadline: Within 14 days of signing in Singapore (30 days if signed overseas).\n• Mixed-profile joint buyers: The highest ABSD rate among co-buyers applies (remission may apply for 1st matrimonial home with at least one SC spouse).\n• FTA Nationals: Citizens of the US, and Citizens/PRs of Iceland, Liechtenstein, Norway, and Switzerland receive SC ABSD treatment.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "SG BSD & ABSD Stamp Duty ({type})\nPrice: {price} · {profile} ({count})\nBSD: {bsd} · ABSD ({absdRate}%): {absd}\nTotal Stamp Duty: {total} ({pct}%)",
    "shareApp": "Share this app",
    "lawReviewBanner": "Verified IRAS rates cover 2023-04-27 to 2026-12-31 (review due 2027-01-15). Estimates stay open for reference; please confirm the latest rates with IRAS.",
    "priceInvalidHint": "Enter a whole SGD amount between S$10,000 and S$50,000,000.",
    "priceRestored": "Restored last valid price ({price}).",
    "shareAppCopied": "App link copied to clipboard."
  },
  "zh-CN": {
    "name": "简体中文",
    "appTitle": "新加坡 BSD 与 ABSD 印花税",
    "regionBadge": "新加坡专用",
    "language": "语言",
    "auto": "自动检测",
    "help": "说明与 IRAS 税率依据",
    "close": "关闭",
    "heroLabel": "应缴印花税合计（BSD + ABSD）",
    "statusZero": "ABSD 0%",
    "statusMod": "ABSD {rate}%",
    "statusHigh": "ABSD {rate}%",
    "statusNonRes": "非住宅 · 免 ABSD",
    "heroSub": "实际税率 {pct}% · 须于签约后 14 天内向 IRAS 缴清",
    "bsdLabel": "买方印花税 BSD（1%–6% 阶梯）",
    "bsdNonResLabel": "买方印花税 BSD（1%–5% 阶梯）",
    "absdLabel": "额外买方印花税 ABSD（{rate}%）",
    "outlayLabel": "房价 + 印花税合计",
    "propTypeLabel": "房产类型",
    "propResidential": "住宅（Residential）",
    "propNonRes": "非住宅（商业 / 工业）",
    "profileLabel": "买家身份",
    "profileSc": "新加坡公民 (SC)",
    "profilePr": "永久居民 (PR)",
    "profileForeigner": "外国人",
    "profileEntity": "公司 / 信托",
    "countLabel": "名下住宅套数（含本次购买）",
    "count1": "第 1 套",
    "count2": "第 2 套",
    "count3": "3 套及以上",
    "countHintSc": "公民：0% / 20% / 30%",
    "countHintPr": "PR：5% / 30% / 35%",
    "countHintForeigner": "外国人：统一 60%",
    "countHintEntity": "公司 / 信托：统一 65%",
    "priceLabel": "购房成交价 / 市场估值（新币 SGD）",
    "priceNote": "IRAS 以成交价或市场估值两者较高者计算印花税。",
    "breakdownTitle": "BSD 累进阶梯明细与身份对比",
    "legendBsd": "BSD",
    "legendAbsd": "ABSD",
    "tierColBracket": "价格区间",
    "tierColRate": "税率",
    "tierColTaxable": "应税金额",
    "tierColDuty": "BSD 税额",
    "tierFirst180": "首 S$180k",
    "tierNext180": "S$180k – S$360k",
    "tierNext640": "S$360k – S$1.0M",
    "tierNext500": "S$1.0M – S$1.5M",
    "tierNext1500": "S$1.5M – S$3.0M",
    "tierOver3000": "超过 S$3.0M",
    "tierOver1500": "超过 S$1.5M",
    "compareTitle": "同房价下各身份税额对比",
    "compareNonResNote": "非住宅房产（商业 / 工业）所有买家均免征 ABSD。",
    "shareBtn": "分享试算结果",
    "reset": "重置",
    "shareTitle": "新加坡 BSD 与 ABSD 印花税试算",
    "shareCopied": "已复制印花税试算明细。",
    "shareFailed": "无法分享或复制，请直接在屏幕上选取文字复制。",
    "resetDone": "已恢复默认值。",
    "undo": "撤销",
    "disclaimerShort": "仅供本机试算参考（依据新加坡 IRAS 2025–2026 现行 BSD/ABSD 税率），非正式法律、税务或财务意见。",
    "regionHeading": "适用地区与免责声明",
    "regionNotice": "本工具仅适用于新加坡（SG）IRAS 房地产印花税规则。所有计算 100% 在本机完成，依据 IRAS 2025–2026 年现行 BSD 阶梯（2023 年 2 月 15 日起生效）及 ABSD 税率（2023 年 4 月 27 日起生效），并按官方规则向下取整至新币整数元。仅供本机试算参考，非正式法律、税务或财务意见。",
    "rulesHeading": "IRAS 重要规则提示",
    "rulesNote": "• 缴税期限：在新加坡境内签署合同须于 14 天内缴清（境外签署为收到文件后 30 天内）。\n• 联名购房：不同身份联名购买时按最高身份的 ABSD 税率征收（含至少一位公民配偶的首套婚房可申请减免）。\n• 自贸协定（FTA）国民：美国公民及冰岛、列支敦士登、挪威、瑞士公民或 PR 享有与新加坡公民同等的 ABSD 待遇。",
    "pastTitle": "历史版本",
    "pastCurrent": "当前版本",
    "pastHint": "旧版会在新标签页中打开，版本固定，设置单独保存，不影响当前版本。也可下载单个 HTML 文件。",
    "openPast": "打开",
    "savePast": "下载",
    "pastAll": "显示全部版本",
    "pastLoading": "正在加载…",
    "pastEmpty": "暂无可用的旧版。",
    "pastUnavailable": "加载失败。请联网后重新展开历史版本。",
    "installApple": "在 Safari 中点“分享”→“添加到主屏幕”→“添加”。",
    "installAndroid": "在 Chrome 中点按“⋮”，选择“安装”或“添加到主屏幕”，再按提示操作。",
    "download": "下载离线版 HTML",
    "browserUpdates": "浏览器每次打开时自动检查并更新。",
    "updates": "主屏幕版仅在你点击“检查更新并安装”时更新，下次打开时生效。",
    "downloadHelp": "将当前版本另存为离线 HTML。下载不会更新已安装的应用。更新后请重新下载。",
    "fixedVersion": "离线 HTML 即使联网也不会自动更新。想用新版时，请重新下载。",
    "author": "TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。",
    "moreApps": "查看 TaiOne 的其他应用 ↗",
    "moreAppsAria": "查看 TaiOne 的其他应用（在新标签页打开）",
    "feedback": "反馈问题／建议／许愿",
    "checkUpdate": "检查更新并安装",
    "checking": "正在检查…",
    "latest": "已是最新版。",
    "updated": "新版已下载，下次打开时生效。",
    "updateFailed": "更新失败，请检查网络后重试。",
    "summaryTemplate": "新加坡 BSD 与 ABSD 印花税（{type}）\n房价：{price} · 身份：{profile}（{count}）\nBSD：{bsd} · ABSD（{absdRate}%）：{absd}\n印花税合计：{total}（实际税率 {pct}%）",
    "shareApp": "分享这个 App",
    "lawReviewBanner": "已核对的 IRAS 税率适用期为 2023-04-27 至 2026-12-31（复核日 2027-01-15）。试算仍可参考，请以 IRAS 最新公告为准。",
    "priceInvalidHint": "请输入 S$10,000 至 S$50,000,000 之间的新币整数金额。",
    "priceRestored": "已恢复上一个有效房价（{price}）。",
    "shareAppCopied": "已复制应用链接。"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const parts = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  const base = parts[0];
  if (base === 'en') return 'en';
  if (base === 'zh') {
    if (parts.includes('hant') || parts.includes('tw') || parts.includes('hk') || parts.includes('mo')) {
      return;
    }
    return 'zh-CN';
  }
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _t = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _t.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _t.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
