# Success Metrics & Instrumentation

## North Star Metric
**Total Identified Annual Savings**: The sum of all `total_savings * 12` across all unique audits generated.

## Key Inputs (L1 Metrics)
1. **Audit Completion Rate**: `Audits Completed / SpendForm Started`. Target: > 70%.
2. **Viral Coefficient (K-factor)**: `New Audits from Share Links / Total Audits`. Target: > 0.2.
3. **Lead Conversion Rate**: `Lead Form Submissions / Audit Results Viewed`. Target: > 10%.

## Instrumentation Plan

| Event | Tool | Trigger |
|-------|------|---------|
| `audit_started` | PostHog/Vercel | First interaction with SpendForm |
| `audit_completed` | PostHog/Vercel | Successful redirect to `/audit/[id]` |
| `summary_generated` | Custom Log | AI API call success |
| `lead_submitted` | PostHog/Supabase | Successful POST to `/api/lead` |
| `result_shared` | Custom Log | Interaction with ShareButton |

## The Pivot Trigger
If the **Audit Completion Rate** drops below 40%, it indicates that the multi-step form is too high-friction.
**Action**: Pivot to a single-field "Paste your billing CSV" model or a simplified 3-question "Quick Audit" to reduce time-to-value.
