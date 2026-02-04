export enum OptionType {
  Call = 'Call',
  Put = 'Put'
}

export interface OptionParams {
  S: number; // Spot Price
  K: number; // Strike Price
  T: number; // Time to Maturity (years)
  r: number; // Risk-free rate
  sigma: number; // Volatility
}

export interface Greeks {
  price: number;
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
  rho: number;
}

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  actors: string[];
  action: string;
}

export enum PageView {
  BASICS = 'BASICS',
  PRICING = 'PRICING',
  WORKFLOW = 'WORKFLOW'
}