'use strict';

// Single-engine adapter for sg-absd-stamp backed by CalculatorKit + CalculatorDescriptor.
// Zero duplicated statutory formulas: all BSD/ABSD calculations route through calc-kit.js.
// Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js.

const _CK = (typeof module !== 'undefined' && module.exports)
  ? require('./calc-kit.js')
  : globalThis.CalculatorKit;
const _DESC = (typeof module !== 'undefined' && module.exports)
  ? require('./calc-descriptor.js')
  : globalThis.CalculatorDescriptor;

if (!_CK || !_DESC) {
  throw new Error('sg-absd-stamp: calc-kit.js and calc-descriptor.js must load before calc.js');
}

const _engine = _CK.createCalculatorEngine(_DESC);
const _sgParams = _DESC.params.sg2026;
const _primaryRuleSet = _DESC.ruleSets[0];

const LAW_META = Object.freeze({
  ruleSetId: _primaryRuleSet.id,
  region: _DESC.LAW_META.region,
  jurisdiction: _DESC.LAW_META.jurisdiction,
  taxYear: _DESC.LAW_META.taxYear,
  effectiveFrom: _DESC.LAW_META.effectiveFrom,
  effectiveTo: _DESC.LAW_META.effectiveTo,
  reviewDue: _DESC.LAW_META.reviewDue,
  authority: _DESC.LAW_META.authority,
  officialUrl: _DESC.LAW_META.officialUrl,
  checkedAt: _DESC.LAW_META.checkedAt,
  currency: _DESC.format.currency,
  timeZone: _DESC.LAW_META.timeZone
});

const STORAGE_KEYS = Object.freeze({
  language: 'sg-absd-stamp.language',
  stateV1: 'sg-absd-stamp.state.v1',
  stateV2: 'sg-absd-stamp.state.v2'
});

const MIN_PRICE = Number(_sgParams.minPriceSgd);
const MAX_PRICE = Number(_sgParams.maxPriceSgd);
const DEFAULT_PRICE = 1500000;
const DEFAULT_EVAL_DATE = '2026-06-01';
const PROFILE_ORDER = Object.freeze(['sc', 'pr', 'foreigner', 'entity']);

function _tiersFromParams(rawTiers) {
  let from = 0;
  return Object.freeze(rawTiers.map((t, i) => {
    const to = t.upTo === null ? Infinity : Number(t.upTo);
    const entry = Object.freeze({
      id: 't' + (i + 1),
      from,
      to,
      rate: Number(t.rateNum) / Number(_sgParams.rateDenomBps)
    });
    from = to;
    return entry;
  }));
}

const RESIDENTIAL_BSD_TIERS = _tiersFromParams(_sgParams.residentialBsdTiers);
const NON_RESIDENTIAL_BSD_TIERS = _tiersFromParams(_sgParams.nonResidentialBsdTiers);

const _bpsToRate = bps => Number(bps) / Number(_sgParams.rateDenomBps);
const ABSD_RATES = Object.freeze({
  sc: Object.freeze({
    1: _bpsToRate(_sgParams.absdScFirstBps),
    2: _bpsToRate(_sgParams.absdScSecondBps),
    3: _bpsToRate(_sgParams.absdScThirdPlusBps)
  }),
  pr: Object.freeze({
    1: _bpsToRate(_sgParams.absdPrFirstBps),
    2: _bpsToRate(_sgParams.absdPrSecondBps),
    3: _bpsToRate(_sgParams.absdPrThirdPlusBps)
  }),
  foreigner: Object.freeze({
    1: _bpsToRate(_sgParams.absdForeignerBps),
    2: _bpsToRate(_sgParams.absdForeignerBps),
    3: _bpsToRate(_sgParams.absdForeignerBps)
  }),
  entity: Object.freeze({
    1: _bpsToRate(_sgParams.absdEntityBps),
    2: _bpsToRate(_sgParams.absdEntityBps),
    3: _bpsToRate(_sgParams.absdEntityBps)
  })
});

function checkReviewDue(now = new Date()) {
  return _CK.checkLawReviewDue(LAW_META, now);
}

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function propertyCountToExisting(count) {
  const c = Number(count);
  if (c === 2) return 1;
  if (c >= 3) return 2;
  return 0;
}

function normalizeConfig(raw = {}) {
  const rawPrice = Number(raw.price);
  const price = Number.isFinite(rawPrice)
    ? Math.round(clamp(rawPrice, MIN_PRICE, MAX_PRICE))
    : DEFAULT_PRICE;

  const propertyType = raw.propertyType === 'non-residential' ? 'non-residential' : 'residential';
  const profile = Object.hasOwn(ABSD_RATES, raw.profile) ? raw.profile : 'sc';
  const rawCount = Number(raw.propertyCount);
  const propertyCount = rawCount === 2 ? 2 : rawCount >= 3 ? 3 : 1;

  return {
    schemaVersion: 1,
    price,
    propertyType,
    profile,
    propertyCount
  };
}

function _toNum(v) {
  return typeof v === 'bigint' ? _CK.toSafeIntegerOrThrow(v) : Number(v);
}

// Strict engine evaluation (returns { ok: false } on any invalid/out-of-range input or cross-period date).
function evaluate(input, options) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, status: 'invalid', reason: 'invalid-input', errorField: null };
  }
  const evalDate = (options && Object.hasOwn(options, 'evaluationDate') && options.evaluationDate !== undefined)
    ? options.evaluationDate
    : DEFAULT_EVAL_DATE;
  const res = _engine.evaluate(input, { evaluationDate: evalDate });
  if (!res || !res.actionsAllowed) {
    return {
      ok: false,
      status: res?.status || 'invalid',
      reason: res?.reason || 'validation-error',
      errorField: res?.errorField || null
    };
  }
  const o = res.snapshot.outputs;
  return {
    ok: true,
    ruleSetId: res.snapshot.ruleSetId,
    evaluationDate: res.snapshot.evaluationDate,
    reviewNotice: res.snapshot.reviewNotice,
    bsdSgd: _toNum(o.bsdSgd),
    absdRateBps: _toNum(o.absdRateBps),
    absdSgd: _toNum(o.absdSgd),
    totalStampDutySgd: _toNum(o.totalStampDutySgd),
    totalOutlaySgd: _toNum(o.totalOutlaySgd),
    effectiveRateBps: _toNum(o.effectiveRateBps),
    bsdMarginalRateBps: _toNum(o.bsdMarginalRateBps),
    bsdBreakdown: o.bsdBreakdown,
    scAbsdRateBps: _toNum(o.scAbsdRateBps),
    prAbsdRateBps: _toNum(o.prAbsdRateBps),
    foreignerAbsdRateBps: _toNum(o.foreignerAbsdRateBps),
    entityAbsdRateBps: _toNum(o.entityAbsdRateBps),
    scAbsdSgd: _toNum(o.scAbsdSgd),
    prAbsdSgd: _toNum(o.prAbsdSgd),
    foreignerAbsdSgd: _toNum(o.foreignerAbsdSgd),
    entityAbsdSgd: _toNum(o.entityAbsdSgd),
    scTotalDutySgd: _toNum(o.scTotalDutySgd),
    prTotalDutySgd: _toNum(o.prTotalDutySgd),
    foreignerTotalDutySgd: _toNum(o.foreignerTotalDutySgd),
    entityTotalDutySgd: _toNum(o.entityTotalDutySgd)
  };
}

function parsePriceInput(raw) {
  const p = _CK.parseStrictInputNumber(String(raw ?? ''), {
    digits: 0,
    decimal: '.',
    group: ',',
    allowGrouping: true,
    signed: false,
    min: BigInt(MIN_PRICE),
    max: BigInt(MAX_PRICE)
  });
  if (p.status !== 'ok') return { ok: false, status: p.status, reason: p.reason, value: null };
  return { ok: true, status: 'ok', reason: null, value: _CK.toSafeIntegerOrThrow(p.value) };
}

function _mapBreakdownToTiers(breakdown) {
  const denom = Number(_sgParams.rateDenomBps);
  return breakdown.map((item, idx) => ({
    id: 't' + (idx + 1),
    from: _toNum(item.from),
    to: item.upTo === null ? Infinity : _toNum(item.upTo),
    rate: _toNum(item.rateNum) / denom,
    taxable: _toNum(item.taxable),
    exactDuty: item.unroundedNum !== undefined ? (_toNum(item.unroundedNum) / denom) : _toNum(item.charge),
    charge: _toNum(item.charge)
  }));
}

function computeStampDuty(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const res = evaluate({
    propertyPriceSgd: String(config.price),
    propertyType: config.propertyType,
    buyerProfile: config.profile,
    existingPropertiesCount: String(propertyCountToExisting(config.propertyCount))
  });
  if (!res.ok) {
    throw new Error('Stamp duty evaluation failed: ' + res.reason);
  }
  const bsdTiers = _mapBreakdownToTiers(res.bsdBreakdown);
  const bsdExact = bsdTiers.reduce((acc, row) => acc + row.exactDuty, 0);
  const denom = Number(_sgParams.rateDenomBps);
  const effectiveRatePct = config.price > 0 ? (res.totalStampDutySgd / config.price) * 100 : 0;

  const comparison = [
    { profile: 'sc', absdRate: res.scAbsdRateBps / denom, absd: res.scAbsdSgd, bsd: res.bsdSgd, totalDuty: res.scTotalDutySgd },
    { profile: 'pr', absdRate: res.prAbsdRateBps / denom, absd: res.prAbsdSgd, bsd: res.bsdSgd, totalDuty: res.prTotalDutySgd },
    { profile: 'foreigner', absdRate: res.foreignerAbsdRateBps / denom, absd: res.foreignerAbsdSgd, bsd: res.bsdSgd, totalDuty: res.foreignerTotalDutySgd },
    { profile: 'entity', absdRate: res.entityAbsdRateBps / denom, absd: res.entityAbsdSgd, bsd: res.bsdSgd, totalDuty: res.entityTotalDutySgd }
  ];

  return {
    config,
    bsd: res.bsdSgd,
    bsdExact,
    bsdTiers,
    absdRate: res.absdRateBps / denom,
    absd: res.absdSgd,
    totalDuty: res.totalStampDutySgd,
    effectiveRatePct,
    totalOutlay: res.totalOutlaySgd,
    comparison,
    ruleSetId: res.ruleSetId,
    reviewNotice: res.reviewNotice
  };
}

function computeBSD(price, propertyType = 'residential') {
  const res = computeStampDuty({ price, propertyType, profile: 'sc', propertyCount: 1 });
  return { bsd: res.bsd, exactTotal: res.bsdExact, tiers: res.bsdTiers };
}

function getAbsdRate(profile, propertyCount, propertyType = 'residential') {
  const res = computeStampDuty({ price: DEFAULT_PRICE, propertyType, profile, propertyCount });
  return res.absdRate;
}

function computeABSD(price, config = {}) {
  const res = computeStampDuty({ ...config, price });
  return { rate: res.absdRate, absd: res.absd };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LAW_META,
    STORAGE_KEYS,
    DEFAULT_EVAL_DATE,
    MIN_PRICE,
    MAX_PRICE,
    DEFAULT_PRICE,
    RESIDENTIAL_BSD_TIERS,
    NON_RESIDENTIAL_BSD_TIERS,
    ABSD_RATES,
    PROFILE_ORDER,
    checkReviewDue,
    parsePriceInput,
    evaluate,
    compute: evaluate,
    computeSgAbsdStamp: evaluate,
    normalizeConfig,
    computeBSD,
    getAbsdRate,
    computeABSD,
    computeStampDuty
  };
}
