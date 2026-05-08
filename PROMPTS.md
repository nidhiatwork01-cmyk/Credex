# AI Prompt Engineering

SpendLogic utilizes Claude 3.5 Sonnet to transform raw audit data into strategic executive summaries.

## Strategic Summary Prompt

**Location**: `/app/api/summary/route.ts`

### The Prompt
```text
You are a senior AI operations auditor. Analyze these tool recommendations for a company:
{{AUDIT_JSON_RESULTS}}

Write a concise (~100 words) strategic summary. 
Focus on the total ROI, the most impactful change, and a professional "next step".
Keep the tone sharp, executive, and encouraging.
Don't use markdown headers. Use plain text with paragraphs.
```

### Reasoning
1. **Persona Setting**: By assigning the role of "Senior AI Operations Auditor," we ensure the model uses professional terminology (ROI, strategic, implementation) rather than generic "AI assistant" talk.
2. **Constrained Output**: The ~100-word limit is crucial for the UI. It prevents the summary from overwhelming the ToolCards and ensures it fits within the `SummaryBlock` container without excessive scrolling.
3. **Synthesis vs. Repetition**: The instruction to focus on "ROI" and "impactful change" forces the model to synthesize the multiple tool cards into a single cohesive narrative, rather than just listing them.
4. **Markdown Exclusion**: We manually handle headers and icons in the UI to ensure consistent branding and spacing; allowing the LLM to generate its own markdown headers would break the layout hierarchy.

## Future Iterations
- **Persona Toggling**: Allowing users to toggle between "Financial Auditor" (aggressive savings) and "CTO" (performance/velocity focus).
- **Tool-Specific Deep Dives**: Expanding the prompt to include migration path advice for specific tool swaps (e.g., Cursor to Windsurf).
