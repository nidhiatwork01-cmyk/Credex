import { UserToolInput, AuditResult, AuditRecommendation, ToolName, PlanLevel } from './types';
import { PRICING_DATA } from './pricingData';

const TOOL_CATEGORIES: Record<ToolName, 'coding' | 'writing' | 'data' | 'api'> = {
  'Cursor': 'coding',
  'GitHub Copilot': 'coding',
  'Windsurf': 'coding',
  'Claude': 'writing',
  'ChatGPT': 'writing',
  'Gemini': 'data',
  'Anthropic API': 'api',
  'OpenAI API': 'api'
};

export function runAudit(inputs: UserToolInput[]): AuditResult {
  const recommendations: AuditRecommendation[] = [];
  let totalCurrentSpend = 0;
  let totalRecommendedSpend = 0;

  for (const input of inputs) {
    const currentPricing = PRICING_DATA.find(
      (p) => p.name === input.toolName && p.plan === input.currentPlan
    );

    if (!currentPricing) continue;

    const actualSeats = Math.max(input.seatCount, currentPricing.minSeats);
    const currentCost = input.monthlySpend ?? (currentPricing.pricePerSeat * actualSeats);
    totalCurrentSpend += currentCost;

    let recommendation: AuditRecommendation = {
      toolName: input.toolName,
      currentPlan: input.currentPlan,
      recommendedPlan: input.currentPlan,
      currentCost,
      recommendedCost: currentCost,
      savings: 0,
      reason: 'Your current spending looks optimal for this tool.'
    };

    // 1. Plan-team-size fit check
    if (input.currentPlan === 'Team' || input.currentPlan === 'Business') {
      const minSeats = currentPricing.minSeats;
      if (input.seatCount < minSeats && input.seatCount > 0) {
        const individualPlan = PRICING_DATA.find(p => p.name === input.toolName && (p.plan === 'Pro' || p.plan === 'Plus' || p.plan === 'Individual'));
        if (individualPlan) {
          const recCost = individualPlan.pricePerSeat * input.seatCount;
          if (recCost < currentCost) {
            recommendation = {
              ...recommendation,
              recommendedPlan: individualPlan.plan,
              recommendedCost: recCost,
              savings: currentCost - recCost,
              reason: `You have ${input.seatCount} seats but are paying for a ${input.currentPlan} plan with a ${minSeats}-seat minimum. Switching to ${individualPlan.plan} saves you $${currentCost - recCost}/mo.`
            };
          }
        }
      }
    }

    // 2. Cross-tool optimization
    const category = TOOL_CATEGORIES[input.toolName];
    if (category === 'coding') {
      // Cursor vs Copilot vs Windsurf
      const alternatives = PRICING_DATA.filter(p => {
        const isCoding = TOOL_CATEGORIES[p.name] === 'coding';
        const isDifferent = p.name !== input.toolName;
        // Only recommend free/hobby plans if usage is Low
        const isFree = p.plan === 'Free' || p.plan === 'Hobby';
        const isAppropriate = isFree ? (input.usageFrequency === 'Low') : true;
        return isCoding && isDifferent && isAppropriate;
      });
      for (const alt of alternatives) {
        // Simple heuristic: if Windsurf Pro is cheaper than Cursor Pro
        const altCost = alt.pricePerSeat * input.seatCount;
        if (altCost < recommendation.recommendedCost) {
          recommendation = {
            ...recommendation,
            alternativeTool: alt.name,
            recommendedPlan: alt.plan,
            recommendedCost: altCost,
            savings: currentCost - altCost,
            reason: `Switching from ${input.toolName} to ${alt.name} (${alt.plan}) offers similar coding capabilities at a lower price point.`,
            isCrossTool: true
          };
        }
      }
    }

    // 3. API crossover point (Simplified)
    if (input.currentPlan === 'Max' || input.currentPlan === 'Enterprise') {
      if (input.usageFrequency === 'Low') {
        const apiName = input.toolName === 'Claude' ? 'Anthropic API' : 'OpenAI API';
        const estimatedUsageCost = 15 * input.seatCount; // Arbitrary estimate for "Low" usage
        if (estimatedUsageCost < currentCost * 0.5) {
          recommendation = {
            ...recommendation,
            alternativeTool: apiName as ToolName,
            recommendedPlan: 'API',
            recommendedCost: estimatedUsageCost,
            savings: currentCost - estimatedUsageCost,
            reason: `Your usage is "Low". You could save significantly by switching to direct API usage instead of a high-tier flat-rate plan.`,
            isCrossTool: true
          };
        }
      }
    }

    recommendations.push(recommendation);
    totalRecommendedSpend += recommendation.recommendedCost;
  }

  const totalSavings = totalCurrentSpend - totalRecommendedSpend;
  const savingsTier = totalSavings > 500 ? 'High' : totalSavings > 100 ? 'Medium' : 'Low';

  return {
    id: crypto.randomUUID(),
    totalCurrentSpend,
    totalRecommendedSpend,
    totalSavings,
    recommendations,
    createdAt: new Date().toISOString(),
    savingsTier
  };
}
