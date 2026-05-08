import { AuditRecommendation } from '@/lib/types';
import { ArrowRight, CheckCircle2, TrendingDown } from 'lucide-react';

interface ToolCardProps {
  recommendation: AuditRecommendation;
}

export function ToolCard({ recommendation }: ToolCardProps) {
  const { toolName, currentPlan, recommendedPlan, currentCost, recommendedCost, savings, reason, alternativeTool } = recommendation;

  return (
    <div className="glass rounded-2xl p-6 transition-all hover:scale-[1.02] hover:bg-white/10">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white">{toolName}</h3>
          <p className="text-sm text-muted-foreground">Current: {currentPlan}</p>
        </div>
        {savings > 0 && (
          <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <TrendingDown size={14} />
            SAVE ${savings}/mo
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 p-3 rounded-xl bg-white/5 border border-white/5">
          <div className="text-[10px] uppercase text-muted-foreground mb-1">From</div>
          <div className="text-lg font-mono text-white/50 line-through">${currentCost}</div>
        </div>
        <ArrowRight className="text-muted-foreground" size={20} />
        <div className="flex-1 p-3 rounded-xl bg-primary/10 border border-primary/20">
          <div className="text-[10px] uppercase text-primary/70 mb-1">To {alternativeTool && alternativeTool}</div>
          <div className="text-lg font-mono font-bold text-primary">${recommendedCost}</div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex gap-2 text-sm">
          <CheckCircle2 className="text-primary shrink-0" size={18} />
          <p className="text-white/80">{reason}</p>
        </div>
        <div className="text-xs text-muted-foreground italic mt-4">
          Recommended: {alternativeTool ? `${alternativeTool} (${recommendedPlan})` : recommendedPlan}
        </div>
      </div>
    </div>
  );
}
