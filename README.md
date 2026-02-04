# EquiOpt Institutional

A comprehensive React/TypeScript web application for equity options analysis, pricing theory, and institutional deal workflow visualization.

## Features

### Option Basics
- Educational content covering option fundamentals (Calls and Puts)
- Fair value composition (Intrinsic vs Extrinsic value)
- Structured products (Call Spreads, Convertible Bonds, Variance Swaps)

### Pricing & Greeks
- Interactive Black-Scholes option pricing engine
- Greeks calculation (Delta, Gamma, Theta, Vega, Rho)
- Payoff diagrams with visualization
- Delta hedging analysis

### Institutional Workflow
- Convertible Bond issuance workflows
- ECM (Equity Capital Markets) processes
- Delta hedging mechanisms
- Multi-actor institutional deal flows

### AI Assistant
- Powered by Google Gemini API
- Expert analysis as a Senior Quantitative Analyst
- Knowledge of options pricing, structured products, and institutional workflows

## Tech Stack

- **Framework**: React 19.x with TypeScript
- **Build Tool**: Vite 6.x
- **Styling**: Tailwind CSS
- **Charting**: Recharts
- **AI Integration**: Google Gemini API

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager
- Google Gemini API key (for AI assistant feature)

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/equiopt-institutional.git
   cd equiopt-institutional
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   - Open `.env.local` file
   - Replace `PLACEHOLDER_API_KEY` with your actual Google Gemini API key
   - Get a free API key from: https://aistudio.google.com/apikey

## Running Locally

### Development Server
```bash
npm run dev
```
The application will start at `http://localhost:3000`

### Production Build
```bash
npm run build
```
Creates an optimized build in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally for testing.

## Project Structure

```
equiopt-institutional/
├── App.tsx                 # Main application component with routing
├── index.tsx               # React root mount point
├── index.html              # HTML entry point
├── types.ts                # TypeScript interfaces and enums
├── components/
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── Basics.tsx          # Educational content
│   ├── PricingEngine.tsx   # Options pricing calculator
│   ├── Workflow.tsx        # Institutional workflow visualization
│   └── Assistant.tsx       # AI-powered assistant
├── services/
│   └── geminiService.ts    # Google Gemini API integration
└── utils/
    └── math.ts             # Black-Scholes calculations
```

## Notes

- The pricing engine and educational components work offline
- Only the AI assistant requires internet connectivity
- Modern dark theme UI with responsive design

## License

MIT
