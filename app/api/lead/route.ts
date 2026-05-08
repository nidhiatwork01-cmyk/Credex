import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

const leadSchema = z.object({
  email: z.string().email(),
  companyName: z.string(),
  role: z.string(),
  teamSize: z.string().optional(),
  auditId: z.string().uuid(),
  savingsTier: z.enum(['Low', 'Medium', 'High'])
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = leadSchema.parse(body);

    // 1. Save to Supabase
    const { error: dbError } = await supabaseAdmin
      .from('leads')
      .insert({
        email: validated.email,
        company_name: validated.companyName,
        role: validated.role,
        team_size: validated.teamSize,
        audit_id: validated.auditId,
        savings_tier: validated.savingsTier
      });

    if (dbError) throw dbError;

    // 2. Send Email via Resend
    const { error: emailError } = await resend.emails.send({
      from: 'SpendLogic <audits@spendlogic.ai>', // VERIFY: Ensure domain is verified in Resend
      to: validated.email,
      subject: `Your AI Spend Audit for ${validated.companyName}`,
      html: `
        <div style="font-family: sans-serif; color: #333;">
          <h2>Hello from SpendLogic!</h2>
          <p>Thank you for auditing your AI stack with us. You've identified significant potential savings.</p>
          <p><strong>Savings Tier:</strong> ${validated.savingsTier}</p>
          <p>You can view your full report anytime here: <a href="${process.env.NEXT_PUBLIC_BASE_URL}/audit/${validated.auditId}">${process.env.NEXT_PUBLIC_BASE_URL}/audit/${validated.auditId}</a></p>
          ${validated.savingsTier === 'High' ? `
            <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; border: 1px solid #bbf7d0;">
              <h3 style="color: #166534; margin-top: 0;">High Savings Alert</h3>
              <p>Based on your profile, you are an ideal candidate for <strong>Credex AI Credits</strong>. You could save an additional $500+/mo through consolidated billing.</p>
              <p>Our team will reach out shortly to discuss your custom migration plan.</p>
            </div>
          ` : ''}
          <p style="color: #666; font-size: 12px; margin-top: 40px;">© 2026 SpendLogic. All rights reserved.</p>
        </div>
      `
    });

    // We don't block on email failure in this assignment, but we'll log it
    if (emailError) console.error('Email Error:', emailError);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Lead Error:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
