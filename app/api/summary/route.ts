import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { auditId } = await req.json();

    // 1. Check if summary already exists
    const { data: audit, error: fetchError } = await supabaseAdmin
      .from('audits')
      .select('results, ai_summary')
      .eq('id', auditId)
      .single();

    if (fetchError || !audit) throw new Error('Audit not found');
    if (audit.ai_summary) return NextResponse.json({ summary: audit.ai_summary });

    // 2. Generate summary with Anthropic
    const prompt = `
      You are a senior AI operations auditor. Analyze these tool recommendations for a company:
      ${JSON.stringify(audit.results, null, 2)}
      
      Write a concise (~100 words) strategic summary. 
      Focus on the total ROI, the most impactful change, and a professional "next step".
      Keep the tone sharp, executive, and encouraging.
      Don't use markdown headers. Use plain text with paragraphs.
    `;

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20240620', // VERIFY: Ensure model availability
      max_tokens: 300,
      messages: [{ role: 'user', content: prompt }],
    });

    const summary = message.content[0].type === 'text' ? message.content[0].text : 'Audit complete. Review your tool-specific savings below.';

    // 3. Cache in Supabase
    await supabaseAdmin
      .from('audits')
      .update({ ai_summary: summary })
      .eq('id', auditId);

    return NextResponse.json({ summary });
  } catch (error: any) {
    console.error('Summary Error:', error);
    // Graceful fallback
    return NextResponse.json({ 
      summary: "Based on our analysis, your current AI stack has significant optimization potential. By implementing the tool-specific changes below, you can reduce waste and consolidate your workflows for better ROI." 
    });
  }
}
