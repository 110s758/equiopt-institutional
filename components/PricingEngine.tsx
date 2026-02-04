import React, { useState, useEffect, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, ReferenceLine, Legend } from 'recharts';
import { OptionParams, OptionType } from '../types';
import { calculateBlackScholes, generatePayoffData } from '../utils/math';

const PricingEngine: React.FC = () => {
  const [params, setParams] = useState<OptionParams>({
    S: 100,
    K: 100,
    T: 1,
    r: 0.05,
    sigma: 0.2
  });
  const [type, setType] = useState<OptionType>(OptionType.Call);
  const [hedgeShares, setHedgeShares] = useState<number>(0);
  const [isAutoHedged, setIsAutoHedged] = useState<boolean>(false);

  const greeks = useMemo(() => calculateBlackScholes(params, type), [params, type]);
  
  // When Auto-Hedge is on, update hedgeShares automatically when Delta changes
  useEffect(() => {
    if (isAutoHedged) {
      // To hedge a Long Call (Positive Delta), we Short Stock (Negative Shares).
      // To hedge a Long Put (Negative Delta), we Long Stock (Positive Shares).
      // Standard Delta Hedge: Shares = -Delta * Contracts(1) * 100 (usually)
      // Here we assume 1 share per 1 option unit for simplicity of the "per unit" math
      setHedgeShares(parseFloat((-greeks.delta).toFixed(4)));
    }
  }, [greeks.delta, isAutoHedged]);

  const chartData = useMemo(() => generatePayoffData(params, type, hedgeShares), [params, type, hedgeShares]);

  const handleParamChange = (key: keyof OptionParams, value: number) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  const toggleAutoHedge = () => {
    if (!isAutoHedged) {
        // Turning ON: Set current delta immediately
        setHedgeShares(parseFloat((-greeks.delta).toFixed(4)));
    }
    setIsAutoHedged(!isAutoHedged);
  };

  return (
    <div className="p-4 md:p-8 space-y-10 w-full max-w-[1920px] mx-auto pb-40 overflow-y-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">Pricing & Risk Engine</h2>
          <p className="text-xl text-slate-400 mt-2">Real-time Black-Scholes Pricer with Dynamic Delta Hedging Simulation</p>
        </div>
        <div className="flex space-x-2 bg-slate-800 p-2 rounded-2xl border border-slate-700">
          <button
            onClick={() => setType(OptionType.Call)}
            className={`px-8 py-3 rounded-xl text-lg font-bold transition-all shadow-md ${type === OptionType.Call ? 'bg-blue-600 text-white shadow-blue-900/50' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
          >
            Call
          </button>
          <button
            onClick={() => setType(OptionType.Put)}
            className={`px-8 py-3 rounded-xl text-lg font-bold transition-all shadow-md ${type === OptionType.Put ? 'bg-blue-600 text-white shadow-blue-900/50' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
          >
            Put
          </button>
        </div>
      </div>

      {/* Top Section: Inputs & Hedge Control */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Inputs Panel (Left) */}
        <div className="xl:col-span-4 bg-slate-800/50 rounded-3xl p-8 border border-slate-700 backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-blue-400 mb-6 flex items-center">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
            Model Parameters
          </h3>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-slate-400 mb-2 font-semibold">Spot Price (S)</label>
                  <input 
                    type="number" 
                    value={params.S}
                    onChange={(e) => handleParamChange('S', parseFloat(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-4 text-2xl font-mono text-white focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2 font-semibold">Strike Price (K)</label>
                  <input 
                    type="number" 
                    value={params.K}
                    onChange={(e) => handleParamChange('K', parseFloat(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-4 text-2xl font-mono text-white focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
                <div className="col-span-1">
                  <label className="block text-xs text-slate-400 mb-2 font-semibold uppercase">Volatility (σ)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={params.sigma}
                    onChange={(e) => handleParamChange('sigma', parseFloat(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-3 text-xl font-mono text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs text-slate-400 mb-2 font-semibold uppercase">Time (Yrs)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={params.T}
                    onChange={(e) => handleParamChange('T', parseFloat(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-3 text-xl font-mono text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs text-slate-400 mb-2 font-semibold uppercase">Rate (r)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={params.r}
                    onChange={(e) => handleParamChange('r', parseFloat(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-3 text-xl font-mono text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
            </div>
            
            {/* Hedging Section */}
            <div className="bg-slate-700/50 p-6 rounded-2xl border border-slate-600 mt-4">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-bold text-emerald-400 flex items-center">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
                        Delta Hedge
                    </h4>
                    <button 
                        onClick={toggleAutoHedge}
                        className={`text-xs font-bold px-3 py-1 rounded-full border transition-all ${isAutoHedged ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500' : 'bg-slate-800 text-slate-400 border-slate-600 hover:border-slate-400'}`}
                    >
                        {isAutoHedged ? 'AUTO: ON' : 'AUTO: OFF'}
                    </button>
                </div>
                <div className="flex items-end gap-4">
                    <div className="flex-1">
                        <label className="block text-xs text-slate-400 mb-1 font-semibold">Stock Shares Held</label>
                        <input 
                            type="number" 
                            step="0.01"
                            value={hedgeShares}
                            disabled={isAutoHedged}
                            onChange={(e) => setHedgeShares(parseFloat(e.target.value))}
                            className={`w-full bg-slate-900 border rounded-xl px-3 py-3 text-xl font-mono text-white focus:border-emerald-500 focus:outline-none ${isAutoHedged ? 'border-emerald-500/50 text-emerald-400' : 'border-slate-600'}`}
                        />
                    </div>
                    {!isAutoHedged && (
                        <button 
                            onClick={() => setHedgeShares(parseFloat((-greeks.delta).toFixed(4)))}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors h-[54px]"
                        >
                            Set Neutral
                        </button>
                    )}
                </div>
                <p className="text-xs text-slate-400 mt-2">
                    Current Hedge Ratio: <span className="text-white font-mono">{hedgeShares}</span> shares per option.
                    {isAutoHedged && <span className="ml-2 text-emerald-400">(Dynamic)</span>}
                </p>
            </div>
          </div>
        </div>

        {/* Greeks Numeric Panel (Right) */}
        <div className="xl:col-span-8 bg-slate-800/50 rounded-3xl p-8 border border-slate-700 backdrop-blur-sm flex flex-col">
          <div className="flex-1 flex flex-col md:flex-row gap-8">
              {/* Main Price Display */}
              <div className="flex-1 bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700 text-center relative overflow-hidden group flex flex-col justify-center items-center shadow-xl">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  <p className="text-slate-400 text-sm uppercase tracking-widest font-bold mb-4">Theoretical Fair Value</p>
                  <p className="text-7xl lg:text-8xl font-mono font-bold text-white tracking-tighter z-10 drop-shadow-2xl">${greeks.price.toFixed(4)}</p>
                  
                  {/* Background decoration */}
                  <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
              </div>

              {/* Greeks Grid */}
              <div className="grid grid-cols-2 gap-4 w-full md:w-auto md:min-w-[360px]">
                  <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-700 hover:border-emerald-500/50 transition-colors group">
                    <p className="text-slate-500 text-xs uppercase font-bold mb-2 group-hover:text-emerald-400">Delta (Δ)</p>
                    <p className="text-3xl font-mono text-emerald-400 font-bold">{greeks.delta.toFixed(4)}</p>
                  </div>
                  <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-700 hover:border-emerald-500/50 transition-colors group">
                    <p className="text-slate-500 text-xs uppercase font-bold mb-2 group-hover:text-emerald-400">Gamma (Γ)</p>
                    <p className="text-3xl font-mono text-emerald-400 font-bold">{greeks.gamma.toFixed(4)}</p>
                  </div>
                  <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-700 hover:border-emerald-500/50 transition-colors group">
                    <p className="text-slate-500 text-xs uppercase font-bold mb-2 group-hover:text-emerald-400">Vega (ν)</p>
                    <p className="text-3xl font-mono text-emerald-400 font-bold">{greeks.vega.toFixed(4)}</p>
                  </div>
                  <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-700 hover:border-rose-500/50 transition-colors group">
                    <p className="text-slate-500 text-xs uppercase font-bold mb-2 group-hover:text-rose-400">Theta (Θ)</p>
                    <p className="text-3xl font-mono text-rose-400 font-bold">{greeks.theta.toFixed(4)}</p>
                  </div>
              </div>
          </div>
          
          {/* Dynamic Hedging Concept Visual */}
          <div className="mt-8 bg-slate-900/50 border border-slate-700/50 rounded-2xl p-6 relative overflow-hidden">
               <div className="flex justify-between items-center mb-4 relative z-10">
                   <h4 className="text-emerald-400 font-bold text-lg">Dynamic Delta Hedging Logic (Long Gamma)</h4>
                   <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded">Visual Concept</span>
               </div>
               
               <div className="grid grid-cols-3 gap-4 text-center relative z-10">
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                      <p className="text-slate-400 text-xs mb-1">Spot Price &uarr;</p>
                      <p className="text-blue-400 font-bold text-sm">Delta Increases</p>
                      <div className="my-2 h-px bg-slate-600"></div>
                      <p className="text-rose-400 font-bold text-sm animate-pulse">SELL STOCK</p>
                  </div>
                   <div className="bg-slate-800/80 p-3 rounded-xl border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)] flex flex-col justify-center">
                      <p className="text-emerald-400 font-bold text-lg">Re-Hedge</p>
                      <p className="text-slate-400 text-xs mt-1">"Buy Low, Sell High"</p>
                  </div>
                   <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                      <p className="text-slate-400 text-xs mb-1">Spot Price &darr;</p>
                      <p className="text-blue-400 font-bold text-sm">Delta Decreases</p>
                      <div className="my-2 h-px bg-slate-600"></div>
                      <p className="text-emerald-400 font-bold text-sm animate-pulse">BUY STOCK</p>
                  </div>
               </div>
               
               {/* Decorative flow lines */}
               <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* Main Chart Section - P&L View */}
      <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl">
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <h3 className="text-3xl font-bold text-white flex items-center mb-4 sm:mb-0">
              <span className="w-3 h-3 bg-emerald-500 rounded-full mr-4 shadow-[0_0_15px_rgba(16,185,129,0.8)]"></span>
              P&L Profile: Hedged vs Unhedged
            </h3>
            <div className="flex items-center space-x-6 text-sm bg-slate-900/50 px-6 py-3 rounded-xl border border-slate-700/50">
               <span className="flex items-center text-emerald-400 font-bold"><span className="w-4 h-1 bg-emerald-400 mr-2 rounded-full"></span>Hedged P&L (Smile)</span>
               <span className="flex items-center text-blue-400"><span className="w-4 h-1 bg-blue-500 mr-2 rounded-full"></span>Raw Option P&L</span>
            </div>
         </div>
         <div className="h-[600px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 20, right: 30, left: 40, bottom: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis 
                        dataKey="spot" 
                        stroke="#94a3b8" 
                        fontSize={14} 
                        tickLine={false} 
                        axisLine={false} 
                        label={{ value: 'Spot Price', position: 'insideBottom', offset: -20, fill: '#64748b' }}
                    />
                    <YAxis 
                        stroke="#94a3b8" 
                        fontSize={14} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(val) => `$${val}`} 
                        label={{ value: 'Profit / Loss', angle: -90, position: 'insideLeft', offset: -20, fill: '#64748b' }}
                    />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '1rem', padding: '1rem' }}
                        itemStyle={{ fontSize: '14px', fontWeight: 'bold' }}
                        formatter={(value: number) => [`$${value.toFixed(2)}`, '']}
                        labelStyle={{ color: '#94a3b8', marginBottom: '0.5rem' }}
                    />
                    <ReferenceLine y={0} stroke="#475569" strokeDasharray="3 3" />
                    <ReferenceLine x={params.S} stroke="#475569" strokeDasharray="3 3" label={{ value: 'Current Spot', fill: '#64748b', fontSize: 12, position: 'insideTopLeft' }} />
                    
                    {/* Raw Option P&L */}
                    <Line type="monotone" dataKey="optionPnL" stroke="#3b82f6" strokeWidth={3} dot={false} strokeOpacity={0.7} />
                    
                    {/* Hedged P&L (The Smile) */}
                    <Line type="monotone" dataKey="hedgedPnL" stroke="#10b981" strokeWidth={5} dot={false} shadow="0px 0px 15px rgba(16,185,129,0.6)" />
                </LineChart>
            </ResponsiveContainer>
         </div>
         <p className="text-center text-slate-400 text-sm mt-4">
             The <span className="text-emerald-400 font-bold">Green Curve</span> shows the P&L of the portfolio (Option + {hedgeShares} Shares). 
             {Math.abs(hedgeShares) > 0 ? " Notice the 'Smile' shape locally around the spot price—this is the benefit of Long Gamma (you make money if the market moves significantly in either direction)." : " Enter a hedge quantity to see the Long Gamma curve."}
         </p>
      </div>

      {/* Secondary Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 h-[500px]">
           <h3 className="text-lg font-bold text-emerald-400 uppercase tracking-wider mb-6 flex items-center">
             <span className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></span>
             Delta (Exposure)
           </h3>
           <ResponsiveContainer width="100%" height="100%">
             <LineChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
               <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
               <XAxis dataKey="spot" hide />
               <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 1]} tickLine={false} axisLine={false} />
               <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '0.5rem' }} itemStyle={{ color: '#10b981' }} />
               <Line type="monotone" dataKey="delta" stroke="#10b981" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: '#10b981' }} />
             </LineChart>
           </ResponsiveContainer>
        </div>
        <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 h-[500px]">
           <h3 className="text-lg font-bold text-purple-400 uppercase tracking-wider mb-6 flex items-center">
             <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
             Gamma (Convexity)
           </h3>
           <ResponsiveContainer width="100%" height="100%">
             <LineChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
               <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
               <XAxis dataKey="spot" hide />
               <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
               <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '0.5rem' }} itemStyle={{ color: '#c084fc' }} />
               <Line type="monotone" dataKey="gamma" stroke="#c084fc" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: '#c084fc' }} />
             </LineChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PricingEngine;