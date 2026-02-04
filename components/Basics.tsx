import React from 'react';

const Basics: React.FC = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 overflow-y-auto h-full pb-20">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-white">Option Basics & Structure</h1>
        <p className="text-xl text-slate-400">Understanding the fundamental building blocks of equity derivatives.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-xl font-semibold text-blue-400 mb-3">What is an Option?</h3>
          <p className="text-slate-300 leading-relaxed">
            An option is a financial contract that gives the buyer the right, but not the obligation, to buy (Call) or sell (Put) an underlying asset at a specific price (Strike) on or before a certain date (Expiration).
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="bg-slate-900 p-3 rounded">
              <span className="block text-emerald-400 font-bold">Call Option</span>
              <span className="text-xs text-slate-500">Profit if price goes UP</span>
            </div>
            <div className="bg-slate-900 p-3 rounded">
              <span className="block text-rose-400 font-bold">Put Option</span>
              <span className="text-xs text-slate-500">Profit if price goes DOWN</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-xl font-semibold text-blue-400 mb-3">Fair Value Composition</h3>
          <p className="text-slate-300 leading-relaxed mb-4">
            The price of an option is not arbitrary. It is the sum of two distinct components:
          </p>
          <ul className="space-y-3">
            <li className="flex items-start">
              <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full mr-3"></div>
              <div>
                <span className="text-white font-medium">Intrinsic Value</span>
                <p className="text-sm text-slate-400">The immediate profit if exercised now. (e.g., Stock at 110, Call Strike 100 -> Intrinsic is 10).</p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 mt-2 bg-purple-500 rounded-full mr-3"></div>
              <div>
                <span className="text-white font-medium">Extrinsic (Time) Value</span>
                <p className="text-sm text-slate-400">The value of uncertainty. Derived from Time to Expiration and Volatility.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h3 className="text-xl font-semibold text-blue-400 mb-4">Structured Products</h3>
        <p className="text-slate-300 mb-4">
          Institutions rarely trade raw vanilla options in isolation. They package them into strategies or "Structured Products" to shape specific risk/reward profiles.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
           <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h4 className="font-bold text-white mb-2">Call Spread</h4>
              <p className="text-sm text-slate-400">Buy Low Strike Call + Sell High Strike Call. Reduces cost, but caps upside. Used heavily in corporate hedging.</p>
           </div>
           <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h4 className="font-bold text-white mb-2">Convertible Bond</h4>
              <p className="text-sm text-slate-400">Corporate Debt + Call Option. The investor gets yield and equity upside. The issuer gets lower interest rates.</p>
           </div>
           <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
              <h4 className="font-bold text-white mb-2">Variance Swap</h4>
              <p className="text-sm text-slate-400">Pure bet on realized volatility vs implied volatility, without directional exposure (delta hedged).</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Basics;
