import { ImageResponse } from 'next/og';
import { supabaseAdmin } from '@/lib/supabase';

export const runtime = 'edge';

export default async function Image({ params }: { params: { id: string } }) {
  const { data: audit } = await supabaseAdmin
    .from('audits')
    .select('results, savings_tier')
    .eq('id', params.id)
    .single();

  if (!audit) {
    return new Response('Not Found', { status: 404 });
  }

  const totalSavings = audit.results.reduce((acc: number, curr: any) => acc + curr.savings, 0);
  const toolNames = audit.results.map((r: any) => r.toolName).join(', ');

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#09090b',
          backgroundImage: 'radial-gradient(circle at 50% 0%, #064e3b 0%, #09090b 100%)',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            fontWeight: 900,
            color: '#22c55e',
            letterSpacing: '-0.05em',
            marginBottom: '40px',
          }}
        >
          SPENDLOGIC AUDIT
        </div>
        
        <div
          style={{
            display: 'flex',
            fontSize: 100,
            fontWeight: 900,
            color: 'white',
            letterSpacing: '-0.05em',
            lineHeight: 1,
            textAlign: 'center',
            marginBottom: '20px',
          }}
        >
          ${(totalSavings * 12).toLocaleString()}
        </div>
        
        <div
          style={{
            display: 'flex',
            fontSize: 40,
            fontWeight: 700,
            color: '#22c55e',
            marginBottom: '60px',
          }}
        >
          POTENTIAL ANNUAL SAVINGS
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 20,
            color: '#71717a',
            textAlign: 'center',
            maxWidth: '800px',
          }}
        >
          Audit complete for: {toolNames}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
