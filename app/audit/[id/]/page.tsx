import { supabaseAdmin } from '@/lib/supabase';
import { AuditResults } from '@/components/AuditResults';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

interface AuditPageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: AuditPageProps): Promise<Metadata> {
  const { data } = await supabaseAdmin
    .from('audits')
    .select('savings_tier')
    .eq('id', params.id)
    .single();

  return {
    title: `AI Audit Results | SpendLogic`,
    description: `Analysis complete. Found ${data?.savings_tier || 'significant'} savings opportunity.`,
  };
}

export default async function AuditPage({ params }: AuditPageProps) {
  const { data: audit, error } = await supabaseAdmin
    .from('audits')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !audit) {
    notFound();
  }

  // Map database structure back to AuditResult type
  const result = {
    id: audit.id,
    recommendations: audit.results,
    aiSummary: audit.ai_summary,
    savingsTier: audit.savings_tier,
    totalCurrentSpend: audit.results.reduce((acc: number, curr: any) => acc + curr.currentCost, 0),
    totalRecommendedSpend: audit.results.reduce((acc: number, curr: any) => acc + curr.recommendedCost, 0),
    totalSavings: audit.results.reduce((acc: number, curr: any) => acc + curr.savings, 0),
    createdAt: audit.created_at
  };

  return (
    <main className="container mx-auto px-4 pt-12">
      <div className="flex justify-between items-center mb-12">
        <div className="text-2xl font-black tracking-tighter text-white">
          SPEND<span className="text-primary">LOGIC</span>
        </div>
        <div className="text-sm text-muted-foreground">
          Audit ID: {audit.id.slice(0, 8)}...
        </div>
      </div>
      
      <AuditResults result={result} />
    </main>
  );
}
