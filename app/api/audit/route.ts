import { NextRequest, NextResponse } from 'next/server';
import { runAudit } from '@/lib/auditEngine';
import { supabaseAdmin } from '@/lib/supabase';
import { UserToolInput } from '@/lib/types';
import { z } from 'zod';

const auditSchema = z.object({
  tools: z.array(z.object({
    toolName: z.string(),
    currentPlan: z.string(),
    seatCount: z.number().int().positive(),
    usageFrequency: z.enum(['Low', 'Medium', 'High']),
    monthlySpend: z.number().optional()
  }))
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = auditSchema.parse(body);
    
    // Run the engine
    const result = runAudit(validated.tools as UserToolInput[]);
    
    // Save to Supabase
    const { data, error } = await supabaseAdmin
      .from('audits')
      .insert({
        id: result.id,
        results: result.recommendations,
        savings_tier: result.savingsTier
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ id: data.id });
  } catch (error: any) {
    console.error('Audit Error:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
