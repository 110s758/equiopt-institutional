import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';

const workflowSteps = [
  {
    id: 1,
    stage: "Strategy",
    title: "Capital Structure Analysis",
    actor: "CFO & Treasury",
    description: "Before origination, the company analyzes the benefits of a Convertible Bond (CB) versus a Vanilla Corporate Bond. The CB allows the issuer to monetize stock volatility to lower their cost of debt.",
    detail: (
      <div className="space-y-2">
        <p><strong className="text-blue-400">P&L Impact:</strong> Issuing a CB significantly <strong>increases Net Income</strong> and Operating Cash Flow compared to straight debt because the cash coupon is lower (e.g., 3% vs 8%).</p>
        <p><strong className="text-blue-400">EBITDA Impact:</strong> Neutral. Since interest is an 'below-the-line' item, EBITDA remains unchanged regardless of debt type.</p>
        <p><strong className="text-blue-400">Balance Sheet:</strong> Cash increases (Assets). Liabilities increase by the debt portion. The equity option value is often separated (economic view), reducing the initial debt load compared to the face value.</p>
      </div>
    ),
    visual: (
      <div className="w-full flex flex-col gap-4 h-[400px]">
        {/* Top: Comparison Charts */}
        <div className="flex-1 grid grid-cols-2 gap-4 min-h-[180px]">
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 relative flex flex-col">
               <h5 className="text-[10px] uppercase text-slate-500 font-bold mb-2 text-center">Cash Interest Expense ($M)</h5>
               <div className="flex-1 w-full min-h-0">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={[
                     { name: 'Vanilla', value: 85, color: '#ef4444' }, // High interest
                     { name: 'Convertible', value: 30, color: '#10b981' } // Low interest
                   ]} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" width={70} tick={{fontSize: 10, fill: '#94a3b8'}} />
                      <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: '#1e293b', borderColor: '#334155', fontSize: '12px'}} />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                        {
                          [{ color: '#ef4444' }, { color: '#10b981' }].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))
                        }
                      </Bar>
                   </BarChart>
                 </ResponsiveContainer>
               </div>
               <div className="absolute top-1/2 right-4 transform -translate-y-1/2 text-xs font-bold text-emerald-400 hidden sm:block">
                  Savings: $55M/yr
               </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 flex flex-col items-center justify-center">
               <h5 className="text-[10px] uppercase text-slate-500 font-bold mb-4">Net Income Impact</h5>
               <div className="flex items-end space-x-8">
                  <div className="text-center">
                    <div className="h-16 w-10 bg-slate-600 rounded-t mx-auto opacity-50"></div>
                    <span className="text-[10px] text-slate-400 mt-2 block">Vanilla</span>
                  </div>
                  <div className="text-center">
                    <div className="h-24 w-10 bg-blue-500 rounded-t mx-auto relative group">
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-[10px] text-blue-300 bg-slate-900 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700">
                            Higher EPS
                        </div>
                    </div>
                    <span className="text-[10px] text-blue-400 font-bold mt-2 block">Convertible</span>
                  </div>
               </div>
            </div>
        </div>
        
        {/* Bottom: Balance Sheet T-Account */}
        <div className="h-32 bg-slate-800/50 rounded-lg border border-slate-700 relative p-2 overflow-hidden flex flex-col">
            <div className="text-[10px] uppercase text-slate-500 font-bold mb-1 text-center">Post-Issuance Balance Sheet Change</div>
            <div className="flex-1 flex items-center justify-center pb-2">
                {/* Assets Side */}
                <div className="w-1/3 h-full border-2 border-emerald-500/30 bg-emerald-500/10 rounded flex flex-col items-center justify-center mr-4 relative">
                    <span className="text-emerald-400 font-bold text-lg">+ Cash</span>
                    <span className="text-[10px] text-emerald-300/70">Proceeds from Raise</span>
                </div>
                
                <div className="text-slate-600 font-bold text-xl">=</div>

                {/* Liabilities & Equity Side */}
                <div className="w-1/3 h-full flex flex-col gap-1 ml-4">
                     <div className="h-[70%] border-2 border-red-500/30 bg-red-500/10 rounded flex items-center justify-center">
                        <span className="text-red-400 font-bold text-sm">+ Debt</span>
                     </div>
                     <div className="h-[30%] border-2 border-blue-500/30 bg-blue-500/10 rounded flex items-center justify-center relative group cursor-help">
                        <span className="text-blue-400 font-bold text-[10px]">+ Equity (Option)</span>
                        <div className="absolute bottom-full mb-1 left-1/2 transform -translate-x-1/2 text-[9px] bg-slate-900 border border-slate-600 p-1 rounded w-32 text-center hidden group-hover:block z-10">
                            The value of the embedded option is often recorded as equity.
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    stage: "Origination",
    title: "Convertible Bond Issuance",
    actor: "ECM & Client",
    description: "A corporate client needs financing. The Equity Capital Markets (ECM) team helps them issue a Convertible Bond. This raises capital cheaper than straight debt due to the equity upside.",
    detail: "The client sells the option (in the bond) to investors. To prevent dilution, they often simultaneously buy a 'Call Spread' from the bank.",
    visual: (
      <svg className="w-full h-full max-h-64" viewBox="0 0 500 220">
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Corporate Node */}
        <g transform="translate(50, 80)">
           <rect width="100" height="60" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" filter="url(#glow)" />
           <text x="50" y="35" textAnchor="middle" className="fill-white text-sm font-bold">Corporate</text>
           <text x="50" y="52" textAnchor="middle" className="fill-blue-400 text-[10px]">Issuer</text>
        </g>

        {/* Investors Node */}
        <g transform="translate(350, 80)">
           <rect width="100" height="60" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="2" filter="url(#glow)" />
           <text x="50" y="35" textAnchor="middle" className="fill-white text-sm font-bold">Investors</text>
           <text x="50" y="52" textAnchor="middle" className="fill-emerald-400 text-[10px]">Hedge Funds</text>
        </g>

        {/* Bond Flow (Top Arc) */}
        <path d="M 150 80 Q 250 20 350 80" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
        <text x="250" y="45" textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="bold">Convertible Bond</text>
        <circle r="6" fill="#60a5fa">
           <animateMotion dur="2.5s" repeatCount="indefinite" path="M 150 80 Q 250 20 350 80" rotate="auto" />
        </circle>

        {/* Cash Flow (Bottom Arc) */}
        <path d="M 350 140 Q 250 200 150 140" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
        <text x="250" y="185" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">$ Cash Proceeds</text>
        <circle r="6" fill="#34d399">
           <animateMotion dur="2.5s" repeatCount="indefinite" path="M 350 140 Q 250 200 150 140" rotate="auto" />
        </circle>
      </svg>
    )
  },
  {
    id: 3,
    stage: "Structuring",
    title: "Call Spread Purchase",
    actor: "Client vs Bank Flow Desk",
    description: "The Corporate Client buys a Call Spread (Long Lower Strike Call, Short Higher Strike Call) from the Bank to offset the dilution risk from the convertible bond conversion.",
    detail: "Result: The Bank is now SHORT the Call Spread (Short Lower Call, Long Higher Call). This creates a massive risk position for the bank.",
    visual: (
       <svg className="w-full h-full max-h-64" viewBox="0 0 500 220">
        <defs>
          <marker id="arrowHeadGreen" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
          </marker>
        </defs>

        {/* Corporate Node */}
        <g transform="translate(50, 80)">
           <rect width="100" height="60" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
           <text x="50" y="35" textAnchor="middle" className="fill-white text-sm font-bold">Corporate</text>
        </g>

        {/* Bank Desk Node */}
        <g transform="translate(350, 80)">
           <rect width="100" height="60" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
           <text x="50" y="35" textAnchor="middle" className="fill-white text-sm font-bold">RBC Desk</text>
           <text x="50" y="52" textAnchor="middle" className="fill-purple-400 text-[10px]">Structurer</text>
        </g>

        {/* Premium Flow (Bottom straight) */}
        <line x1="150" y1="120" x2="350" y2="120" stroke="#10b981" strokeWidth="2" />
        <text x="250" y="140" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">Premium $$$</text>
        <circle r="4" fill="#10b981">
           <animateMotion dur="1.5s" repeatCount="indefinite" path="M 150 120 L 350 120" />
        </circle>

        {/* Option Flow (Top Curve) */}
        <path d="M 350 100 Q 250 50 150 100" fill="none" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" />
        <text x="250" y="65" textAnchor="middle" fill="#a78bfa" fontSize="12" fontWeight="bold">Call Spread (Option)</text>
        <circle r="6" fill="#fff">
           <animateMotion dur="2s" repeatCount="indefinite" path="M 350 100 Q 250 50 150 100" />
        </circle>
      </svg>
    )
  },
  {
    id: 4,
    stage: "Risk Management",
    title: "Hedging via Flex/Interbank",
    actor: "Floor Desk / External",
    description: "The bank needs to offload this volatility risk. They can trade 'Flex Options' with the floor desk or find an external counterparty (Hedge Fund or another Bank) to take the other side.",
    detail: "The goal is to flatten the Vega (volatility) and Gamma exposure. However, Delta (directional risk) often remains.",
    visual: (
       <svg className="w-full h-full max-h-64" viewBox="0 0 500 220">
        <g transform="translate(50, 80)">
          <rect width="100" height="60" rx="8" fill="#4c1d95" stroke="#8b5cf6" strokeWidth="2" />
          <text x="50" y="35" textAnchor="middle" className="fill-white text-sm font-bold">Vol Desk</text>
          <text x="50" y="55" textAnchor="middle" className="fill-red-300 text-[10px] animate-pulse">High Risk</text>
        </g>
        
        <g transform="translate(350, 80)">
          <rect width="100" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
          <text x="50" y="35" textAnchor="middle" className="fill-white text-sm font-bold">Market</text>
          <text x="50" y="55" textAnchor="middle" className="fill-amber-400 text-[10px]">Liquidity</text>
        </g>

        {/* Risk Transfer Animation */}
        <path d="M 150 110 L 350 110" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5,5" />
        <text x="250" y="100" textAnchor="middle" fill="#f59e0b" fontSize="12">Offloading Vega/Gamma</text>
        
        {/* Animated Packets */}
        <rect width="10" height="10" fill="#f87171" rx="2">
            <animateMotion dur="1s" repeatCount="indefinite" path="M 150 110 L 350 110" />
            <animate attributeName="opacity" values="1;0" dur="1s" repeatCount="indefinite" />
        </rect>
        <rect width="10" height="10" fill="#f87171" rx="2">
            <animateMotion dur="1s" begin="0.5s" repeatCount="indefinite" path="M 150 110 L 350 110" />
            <animate attributeName="opacity" values="1;0" dur="1s" begin="0.5s" repeatCount="indefinite" />
        </rect>
      </svg>
    )
  },
  {
    id: 5,
    stage: "Execution",
    title: "Delta Placement (Cash/Swap)",
    actor: "Cash Desk / Swap Desk",
    description: "The options position creates 'Delta' (exposure to stock price moves). The derivative desk must buy/sell the underlying stock to hedge.",
    detail: "For market size (large blocks), the Derivatives desk doesn't just click 'buy' on an exchange. They use the internal Cash Desk or Swap Desk to source liquidity efficiently without spiking the price.",
    visual: (
      <svg className="w-full h-full max-h-64" viewBox="0 0 600 250">
         <defs>
             <marker id="arrowGrey" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
             </marker>
         </defs>

         {/* Layout: Deriv Desk -> Cash Desk -> Exchange */}
         
         {/* Deriv Desk */}
         <g transform="translate(20, 100)">
            <rect width="100" height="50" rx="4" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
            <text x="50" y="30" textAnchor="middle" className="fill-white text-xs font-bold">Deriv Desk</text>
         </g>

         {/* Cash Desk */}
         <g transform="translate(220, 100)">
            <rect width="100" height="50" rx="4" fill="#1e293b" stroke="#ec4899" strokeWidth="2" />
            <text x="50" y="30" textAnchor="middle" className="fill-white text-xs font-bold">Cash Desk</text>
         </g>

         {/* Exchange */}
         <g transform="translate(450, 80)">
             <rect width="120" height="90" rx="4" fill="#0f172a" stroke="#fff" strokeWidth="1" strokeDasharray="4,4" />
             <text x="60" y="30" textAnchor="middle" className="fill-slate-400 text-xs font-bold">Exchange / Dark Pool</text>
             {/* Order Book Lines */}
             <line x1="20" y1="50" x2="100" y2="50" stroke="#10b981" strokeWidth="2" />
             <line x1="20" y1="60" x2="100" y2="60" stroke="#ef4444" strokeWidth="2" />
         </g>

         {/* Connections */}
         <line x1="120" y1="125" x2="220" y2="125" stroke="#94a3b8" strokeWidth="2" />
         <line x1="320" y1="125" x2="450" y2="125" stroke="#ec4899" strokeWidth="2" />

         {/* Animation: Delta Order */}
         <text x="170" y="115" textAnchor="middle" className="fill-slate-400 text-[10px]">Delta Order</text>
         <circle r="4" fill="#8b5cf6">
             <animateMotion dur="1s" repeatCount="indefinite" path="M 120 125 L 220 125" />
         </circle>

         {/* Animation: Block Execution */}
         <text x="385" y="115" textAnchor="middle" className="fill-pink-400 text-[10px] font-bold">BLOCK TRADE</text>
         <rect width="20" height="12" fill="#ec4899" rx="2">
             <animateMotion dur="1.5s" repeatCount="indefinite" path="M 320 125 L 450 125" />
         </rect>
      </svg>
    )
  }
];

const Workflow: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="p-8 max-w-[1600px] mx-auto h-full overflow-y-auto pb-32">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Institutional Deal Lifecycle</h2>
        <p className="text-slate-400">
          From Client Origination (ECM) to Risk Management and Execution. 
          This illustrates how a bank manages the risk of a corporate convertible bond issuance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Stepper */}
        <div className="lg:col-span-4 space-y-4">
          {workflowSteps.map((step) => (
            <div 
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`cursor-pointer p-4 rounded-xl border transition-all duration-200 relative overflow-hidden ${
                activeStep === step.id 
                  ? 'bg-slate-800 border-blue-500 shadow-lg shadow-blue-900/20' 
                  : 'bg-slate-900/50 border-slate-700 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-bold uppercase tracking-wider ${activeStep === step.id ? 'text-blue-400' : 'text-slate-500'}`}>
                  Step 0{step.id}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${activeStep === step.id ? 'bg-blue-900/50 text-blue-200' : 'bg-slate-800 text-slate-400'}`}>
                  {step.stage}
                </span>
              </div>
              <h3 className={`font-semibold ${activeStep === step.id ? 'text-white' : 'text-slate-300'}`}>{step.title}</h3>
              {activeStep === step.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
              )}
            </div>
          ))}
        </div>

        {/* Right: Visualization & Details */}
        <div className="lg:col-span-8">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-8 min-h-[500px] flex flex-col shadow-2xl">
            <div className="mb-6 pb-6 border-b border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-2">
                {workflowSteps[activeStep - 1].title}
              </h3>
              <p className="text-slate-400 text-lg">
                {workflowSteps[activeStep - 1].description}
              </p>
            </div>

            {/* Interactive Visual Container */}
            <div className="flex-1 bg-slate-900/80 rounded-xl p-8 flex items-center justify-center border border-slate-800 mb-6 relative overflow-hidden">
               {/* Background Grid for context */}
               <div className="absolute inset-0 opacity-5 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
               </div>
               
               {workflowSteps[activeStep - 1].visual}
            </div>

            <div className="bg-blue-900/20 border border-blue-900/50 rounded-lg p-4 backdrop-blur-sm">
              <h4 className="text-blue-400 font-semibold mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Trader's View & Fundamental Analysis
              </h4>
              <div className="text-slate-300 text-sm">
                {workflowSteps[activeStep - 1].detail}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workflow;