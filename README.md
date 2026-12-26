# SG BSD & ABSD Stamp Duty (`sg-absd-stamp`)

**Live App**: https://peterkuo.github.io/sg-absd-stamp/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable calculator for Singapore property purchases (`SG` region only). Computes **IRAS Buyer's Stamp Duty (BSD)** across the marginal 1%–6% residential tiers (and 1%–5% non-residential tiers) plus **Additional Buyer's Stamp Duty (ABSD)** for Singapore Citizens (SC), Permanent Residents (PR), Foreigners, and Entities/Trusts across 1st, 2nd, and 3rd+ residential properties.

> **Disclaimer**: For local estimation reference only — not official legal, tax, or financial advice. Calculations use IRAS 2025–2026 current BSD rates (effective 15 Feb 2023) and ABSD rates (effective 27 Apr 2023), rounded down to the nearest Singapore Dollar.

## Features

- **Instant Total Duty & Outlay**: Enter or adjust property purchase price / market value (`S$10k–S$50M`) via presets, `±50k` steppers, or slider to see total stamp duty, effective rate, BSD, ABSD, and total price + duty outlay.
- **Marginal BSD Tier Breakdown & Visual Bar**: Displays each marginal bracket slice (`1% / 2% / 3% / 4% / 5% / 6%`) and a pure inline SVG BSD vs. ABSD composition bar.
- **Same-Price Profile Comparison**: Side-by-side comparison of total stamp duty across SC, PR, Foreigner, and Entity at the selected price and property count, plus one-tap Share / Copy summary.
- **Residential & Non-Residential Support**: Toggle between Residential (with ABSD) and Non-Residential commercial/industrial properties (BSD capped at 5% above S$1.5M, 0% ABSD).
- **100% Local & Offline**: All inputs and language preferences stay in browser `localStorage` on your device. Zero runtime CDN dependencies, zero uploads.
- **Languages**: Supports English (`en`) and Simplified Chinese (`zh-CN`, including `zh-SG`) UI per `(A)`-class Beta region-specific rules (`SG`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/sg-absd-stamp/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
