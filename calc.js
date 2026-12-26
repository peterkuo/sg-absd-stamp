'use strict';

// IRAS Singapore Buyer's Stamp Duty (BSD) & Additional Buyer's Stamp Duty (ABSD)
// Effective 15 Feb 2023 (BSD) & 27 Apr 2023 (ABSD), verified current for 2025-2026.

const MIN_PRICE = 10000;
const MAX_PRICE = 50000000;
const DEFAULT_PRICE = 1500000;

const RESIDENTIAL_BSD_TIERS = Object.freeze([
  Object.freeze({ id: 't1', from: 0, to: 180000, rate: 0.01 }),
  Object.freeze({ id: 't2', from: 180000, to: 360000, rate: 0.02 }),
  Object.freeze({ id: 't3', from: 360000, to: 1000000, rate: 0.03 }),
  Object.freeze({ id: 't4', from: 1000000, to: 1500000, rate: 0.04 }),
  Object.freeze({ id: 't5', from: 1500000, to: 3000000, rate: 0.05 }),
  Object.freeze({ id: 't6', from: 3000000, to: Infinity, rate: 0.06 })
]);

const NON_RESIDENTIAL_BSD_TIERS = Object.freeze([
  Object.freeze({ id: 't1', from: 0, to: 180000, rate: 0.01 }),
  Object.freeze({ id: 't2', from: 180000, to: 360000, rate: 0.02 }),
  Object.freeze({ id: 't3', from: 360000, to: 1000000, rate: 0.03 }),
  Object.freeze({ id: 't4', from: 1000000, to: 1500000, rate: 0.04 }),
  Object.freeze({ id: 't5', from: 1500000, to: Infinity, rate: 0.05 })
]);

const ABSD_RATES = Object.freeze({
  sc: Object.freeze({ 1: 0.00, 2: 0.20, 3: 0.30 }),
  pr: Object.freeze({ 1: 0.05, 2: 0.30, 3: 0.35 }),
  foreigner: Object.freeze({ 1: 0.60, 2: 0.60, 3: 0.60 }),
  entity: Object.freeze({ 1: 0.65, 2: 0.65, 3: 0.65 })
});

const PROFILE_ORDER = Object.freeze(['sc', 'pr', 'foreigner', 'entity']);

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function cleanFloat(n) {
  return Math.round(n * 1e6) / 1e6;
}

function normalizeConfig(raw = {}) {
  const rawPrice = Number(raw.price);
  const price = Number.isFinite(rawPrice)
    ? Math.round(clamp(rawPrice, MIN_PRICE, MAX_PRICE))
    : DEFAULT_PRICE;

  const propertyType = raw.propertyType === 'non-residential' ? 'non-residential' : 'residential';
  const profile = Object.hasOwn(ABSD_RATES, raw.profile) ? raw.profile : 'sc';
  const rawCount = Number(raw.propertyCount);
  const propertyCount = rawCount === 2 ? 2 : rawCount === 3 ? 3 : 1;

  return {
    schemaVersion: 1,
    price,
    propertyType,
    profile,
    propertyCount
  };
}

function computeBSD(price, propertyType = 'residential') {
  const tiers = propertyType === 'non-residential' ? NON_RESIDENTIAL_BSD_TIERS : RESIDENTIAL_BSD_TIERS;
  const rows = [];
  let exactTotal = 0;

  for (const tier of tiers) {
    const taxable = Math.max(0, Math.min(price, tier.to) - tier.from);
    const exactDuty = cleanFloat(taxable * tier.rate);
    exactTotal = cleanFloat(exactTotal + exactDuty);
    rows.push({
      id: tier.id,
      from: tier.from,
      to: tier.to,
      rate: tier.rate,
      taxable,
      exactDuty
    });
  }

  // IRAS rounds down BSD to the nearest dollar, subject to a minimum duty of S$1 when dutiable value > 0.
  const bsd = price > 0 ? Math.max(1, Math.floor(exactTotal)) : 0;
  return { bsd, exactTotal, tiers: rows };
}

function getAbsdRate(profile, propertyCount, propertyType = 'residential') {
  if (propertyType === 'non-residential') return 0;
  const p = Object.hasOwn(ABSD_RATES, profile) ? profile : 'sc';
  const c = propertyCount === 2 ? 2 : propertyCount === 3 ? 3 : 1;
  return ABSD_RATES[p][c];
}

function computeABSD(price, config) {
  const rate = getAbsdRate(config.profile, config.propertyCount, config.propertyType);
  if (rate <= 0 || price <= 0) return { rate: 0, absd: 0 };
  const exact = cleanFloat(price * rate);
  return {
    rate,
    absd: Math.max(1, Math.floor(exact))
  };
}

function computeStampDuty(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const bsdInfo = computeBSD(config.price, config.propertyType);
  const absdInfo = computeABSD(config.price, config);
  const totalDuty = bsdInfo.bsd + absdInfo.absd;
  const effectiveRatePct = config.price > 0 ? (totalDuty / config.price) * 100 : 0;
  const totalOutlay = config.price + totalDuty;

  const comparison = PROFILE_ORDER.map(p => {
    const compAbsd = computeABSD(config.price, { ...config, profile: p });
    return {
      profile: p,
      absdRate: compAbsd.rate,
      absd: compAbsd.absd,
      bsd: bsdInfo.bsd,
      totalDuty: bsdInfo.bsd + compAbsd.absd
    };
  });

  return {
    config,
    bsd: bsdInfo.bsd,
    bsdExact: bsdInfo.exactTotal,
    bsdTiers: bsdInfo.tiers,
    absdRate: absdInfo.rate,
    absd: absdInfo.absd,
    totalDuty,
    effectiveRatePct,
    totalOutlay,
    comparison
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    MIN_PRICE,
    MAX_PRICE,
    DEFAULT_PRICE,
    RESIDENTIAL_BSD_TIERS,
    NON_RESIDENTIAL_BSD_TIERS,
    ABSD_RATES,
    PROFILE_ORDER,
    normalizeConfig,
    computeBSD,
    getAbsdRate,
    computeABSD,
    computeStampDuty
  };
}
