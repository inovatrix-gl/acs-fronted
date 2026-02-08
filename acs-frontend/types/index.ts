// User & Auth Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: User;
  message?: string;
}

// Constraint Types
export interface Constraints {
  budget?: number;
  squareFootage?: number;
  slope?: number;
  zoning?: string;
  historicRules?: boolean;
  aduRequired?: boolean;
  passiveSolar?: boolean;
  materialPreferences?: string[];
  location?: {
    city: string;
    state: string;
    country: string;
    latitude?: number;
    longitude?: number;
  };
}

// Analysis Result Types
export interface Conflict {
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: string;
  description: string;
  affectedConstraints: string[];
  suggestion?: string;
}

export interface Strategy {
  name: string;
  reasoning: string;
  costEstimate: number;
  feasibilityScore: number;
  tradeOffs: string[];
  advantages?: string[];
  timeline?: string;
  materialRecommendations?: string[];
}

export interface RiskReport {
  overall: number;
  categories: {
    structural: number;
    compliance: number;
    climate: number;
    financial: number;
  };
  details: string[];
}

export interface ComplianceReport {
  zoning: ComplianceItem;
  historic: ComplianceItem;
  building: ComplianceItem;
  environmental: ComplianceItem;
}

export interface ComplianceItem {
  compliant: boolean;
  risk: number;
  details: string;
}

export interface GraphData {
  disasterRiskTrend: DisasterRiskPoint[];
  budgetComparison: BudgetComparison;
  feasibilityScores: FeasibilityScore[];
  riskBreakdown: RiskBreakdownItem[];
}

export interface DisasterRiskPoint {
  year: number;
  floodRisk: number;
  windRisk: number;
  earthquakeRisk: number;
  fireRisk: number;
}

export interface BudgetComparison {
  budget: number;
  estimatedCost: number;
  contingency: number;
}

export interface FeasibilityScore {
  strategy: string;
  score: number;
}

export interface RiskBreakdownItem {
  category: string;
  score: number;
}

// Project Types
export interface Project {
  _id: string;
  userId: string;
  name: string;
  description?: string;
  constraints: Constraints;
  conflicts?: Conflict[];
  strategies?: Strategy[];
  riskReport?: RiskReport;
  complianceReport?: ComplianceReport;
  graphData?: GraphData;
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  count?: number;
  message?: string;
  errors?: any[];
}

export interface AnalysisResult {
  conflicts: Conflict[];
  strategies: Strategy[];
  riskReport: RiskReport;
  complianceReport: ComplianceReport;
  graphData: GraphData;
  projectId?: string;
}

export interface AnalysisRequest {
  constraints: Constraints;
  saveProject: boolean;
  projectName: string;
  projectDescription?: string;
}
