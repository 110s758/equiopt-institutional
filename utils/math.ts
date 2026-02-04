import { OptionType, OptionParams, Greeks } from '../types';

// Standard Normal cumulative distribution function
function cdf(x: number): number {
  var t = 1 / (1 + 0.2316419 * Math.abs(x));
  var d = 0.3989423 * Math.exp(-x * x / 2);
  var prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  if (x > 0) prob = 1 - prob;
  return prob;
}

// Standard Normal probability density function
function pdf(x: number): number {
  return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-(x * x) / 2);
}

export const calculateBlackScholes = (params: OptionParams, type: OptionType): Greeks => {
  const { S, K, T, r, sigma } = params;

  // Avoid division by zero
  if (T <= 0 || sigma <= 0) {
    const intrinsic = type === OptionType.Call ? Math.max(0, S - K) : Math.max(0, K - S);
    return { price: intrinsic, delta: 0, gamma: 0, theta: 0, vega: 0, rho: 0 };
  }

  const d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * T) / (sigma * Math.sqrt(T));
  const d2 = d1 - sigma * Math.sqrt(T);

  let price = 0;
  let delta = 0;
  let theta = 0;
  let rho = 0;

  const N_d1 = cdf(d1);
  const N_d2 = cdf(d2);
  const N_neg_d1 = cdf(-d1);
  const N_neg_d2 = cdf(-d2);
  const n_d1 = pdf(d1);

  if (type === OptionType.Call) {
    price = S * N_d1 - K * Math.exp(-r * T) * N_d2;
    delta = N_d1;
    theta = (- (S * n_d1 * sigma) / (2 * Math.sqrt(T)) - r * K * Math.exp(-r * T) * N_d2) / 365;
    rho = (K * T * Math.exp(-r * T) * N_d2) / 100;
  } else {
    price = K * Math.exp(-r * T) * N_neg_d2 - S * N_neg_d1;
    delta = N_d1 - 1;
    theta = (- (S * n_d1 * sigma) / (2 * Math.sqrt(T)) + r * K * Math.exp(-r * T) * N_neg_d2) / 365;
    rho = (-K * T * Math.exp(-r * T) * N_neg_d2) / 100;
  }

  const gamma = n_d1 / (S * sigma * Math.sqrt(T));
  const vega = (S * Math.sqrt(T) * n_d1) / 100;

  return { price, delta, gamma, theta, vega, rho };
};

export const generatePayoffData = (params: OptionParams, type: OptionType, hedgeShares: number = 0, rangePercent = 0.4) => {
  const data = [];
  const start = params.S * (1 - rangePercent);
  const end = params.S * (1 + rangePercent);
  const step = (end - start) / 60;

  // Calculate initial price to determine P&L baseline
  const initialGreeks = calculateBlackScholes(params, type);
  const initialPrice = initialGreeks.price;
  const initialSpot = params.S;

  for (let s = start; s <= end; s += step) {
    const currentParams = { ...params, S: s };
    const greeks = calculateBlackScholes(currentParams, type);
    const intrinsic = type === OptionType.Call ? Math.max(0, s - params.K) : Math.max(0, params.K - s);
    
    // P&L Calculation
    // Option P&L: Current Option Value - Initial Option Cost
    const optionPnL = greeks.price - initialPrice;
    
    // Hedge P&L: Shares * (Current Spot - Initial Spot)
    // Note: If we are Short shares to hedge a Long Call, hedgeShares should be negative.
    const hedgePnL = hedgeShares * (s - initialSpot);

    data.push({
      spot: parseFloat(s.toFixed(2)),
      price: parseFloat(greeks.price.toFixed(2)),
      intrinsic: parseFloat(intrinsic.toFixed(2)),
      delta: parseFloat(greeks.delta.toFixed(3)),
      gamma: parseFloat(greeks.gamma.toFixed(4)),
      optionPnL: parseFloat(optionPnL.toFixed(2)),
      hedgedPnL: parseFloat((optionPnL + hedgePnL).toFixed(2))
    });
  }
  return data;
};