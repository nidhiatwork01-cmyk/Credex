import { AuditResult } from '@/lib/types';
import { HeroSavings } from './HeroSavings';
import { ToolCard } from './ToolCard';
import { SummaryBlock } from './SummaryBlock';
import { LeadCapture } from './LeadCapture';
import { ShareButton } from './ShareButton';

interface AuditResultsProps {
  result: AuditResult;
  isPublic?: boolean;
}

export function AuditResults({ result, isPublic = false }: AuditResultsProps) {
  return (
    <div className="space-y-12 pb-20">
      <HeroSavings savings={result.totalSavings} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {result.recommendations.map((rec, i) => (
          <ToolCard key={i} recommendation={rec} />
        ))}
      </div>

      <SummaryBlock auditId={result.id} existingSummary={result.aiSummary} />

      {!isPublic && (
        <div className="flex flex-col items-center gap-8">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <LeadCapture auditId={result.id} savingsTier={result.savingsTier} />
        </div>
      )}

      <div className="fixed bottom-8 right-8">
        <ShareButton auditId={result.id} savings={result.totalSavings} />
      </div>
    </div>
  );
}
