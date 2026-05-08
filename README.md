# SpendLogic: AI Tech Stack Audit

SpendLogic is a production-grade tool designed to help engineering teams and businesses rationalize their AI spending. In an era where "tool bloat" is common, SpendLogic provides a deterministic, data-driven approach to identifying redundant plans, cheaper alternatives, and API crossover opportunities.

## Key Features

- **Multi-Step Audit Form**: Seamless input for various AI tools and seat counts.
- **Deterministic Audit Engine**: Logic-based recommendations for plan optimization.
- **AI Strategy Insights**: Personalized summaries powered by Claude 3.5 Sonnet.
- **Lead Capture & Growth**: Tiered lead magnets with transactional email follow-ups.
- **Dynamic Shareables**: Unique audit URLs with server-side OG image generation.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Supabase (Postgres + RLS)
- **AI**: Anthropic SDK (@anthropic-ai/sdk)
- **Email**: Resend
- **Validation**: Zod
- **Testing**: Vitest

## Getting Started

1. **Clone the repository**
2. **Install dependencies**: `npm install`
3. **Setup environment variables**: Copy `.env.example` to `.env.local` and fill in your keys.
4. **Run migrations**: Apply `supabase/migrations/001_init.sql` to your Supabase project.
5. **Start developing**: `npm run dev`

## Deployment

The application is optimized for deployment on Vercel. Ensure all environment variables are configured in your Vercel project settings.

---

*This project was built as part of a 7-day internship assignment.*
