export type ToolName =
  | 'Cursor'
  | 'GitHub Copilot'
  | 'Claude'
  | 'ChatGPT'
  | 'Anthropic API'
  | 'OpenAI API'
  | 'Gemini'
  | 'Windsurf';

export type PlanLevel = 'Free' | 'Pro' | 'Business' | 'Enterprise' | 'API' | 'Plus' | 'Team' | 'Max' | 'Individual' | 'Hobby' | 'Ultra';

export interface ToolPricing {
  name: ToolName;
  plan: PlanLevel;
  pricePerSeat: number;
  minSeats: number;
  billing: 'monthly' | 'usage';
  features: string[];
  url: string;
}

export interface UserToolInput {
  toolName: ToolName;
  currentPlan: PlanLevel;
  seatCount: number;
  monthlySpend?: number; // For API users
  usageFrequency: 'Low' | 'Medium' | 'High';
}

export interface AuditRecommendation {
  toolName: ToolName;
  currentPlan: PlanLevel;
  recommendedPlan: PlanLevel;
  currentCost: number;
  recommendedCost: number;
  savings: number;
  reason: string;
  isCrossTool?: boolean;
  alternativeTool?: ToolName;
}

export interface AuditResult {
  id: string;
  totalCurrentSpend: number;
  totalRecommendedSpend: number;
  totalSavings: number;
  recommendations: AuditRecommendation[];
  createdAt: string;
  aiSummary?: string;
  savingsTier: 'Low' | 'Medium' | 'High';
}

export interface Lead {
  email: string;
  companyName: string;
  role: string;
  teamSize?: string;
  auditId: string;
  savingsTier: 'Low' | 'Medium' | 'High';
}
