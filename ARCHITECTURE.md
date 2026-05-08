# System Architecture

SpendLogic is built with a serverless-first mindset, leveraging Next.js App Router for both UI and API layers.

## High-Level Diagram

```mermaid
graph TD
    User((User))
    UI[Next.js App Router UI]
    API[Next.js API Routes]
    Engine[Audit Engine Lib]
    DB[(Supabase Postgres)]
    AI[Anthropic Claude API]
    Email[Resend API]

    User --> UI
    UI --> API
    API --> Engine
    API --> DB
    API --> AI
    API --> Email
    
    subgraph "Serverless Edge/Node"
        API
        Engine
    end
    
    subgraph "Managed Services"
        DB
        AI
        Email
    end
```

## Data Flow

1. **Input**: User provides tool usage via `SpendForm.tsx`.
2. **Processing**: `/api/audit` receives inputs, runs the deterministic `auditEngine.ts`, and stores raw results in Supabase.
3. **Augmentation**: `/api/summary` fetches stored results, prompts Anthropic's Claude 3.5 Sonnet for a strategic summary, and caches it back in the DB.
4. **Presentation**: The `/audit/[id]` page performs a server-side fetch from Supabase to render the results.
5. **Conversion**: `LeadCapture.tsx` submits contact info to `/api/lead`, which triggers a Resend transactional email and stores the lead.

## Security (RLS)

- **Audits**: Publicly insertable, but only readable if you have the specific UUID.
- **Leads**: Publicly insertable. Read access is restricted to the Service Role (Admin).
