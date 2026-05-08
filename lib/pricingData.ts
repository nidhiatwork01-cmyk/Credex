import { ToolPricing } from './types';

export const PRICING_DATA: ToolPricing[] = [
  // Cursor
  {
    name: 'Cursor',
    plan: 'Hobby',
    pricePerSeat: 0,
    minSeats: 1,
    billing: 'monthly',
    features: ['2000 completions', '50 slow premium requests'],
    url: 'https://cursor.sh/pricing' // VERIFY: check https://cursor.sh/pricing
  },
  {
    name: 'Cursor',
    plan: 'Pro',
    pricePerSeat: 20,
    minSeats: 1,
    billing: 'monthly',
    features: ['Unlimited completions', '500 fast premium requests'],
    url: 'https://cursor.sh/pricing' // VERIFY: check https://cursor.sh/pricing
  },
  {
    name: 'Cursor',
    plan: 'Business',
    pricePerSeat: 40,
    minSeats: 1,
    billing: 'monthly',
    features: ['Enforced privacy mode', 'Centralized billing'],
    url: 'https://cursor.sh/pricing' // VERIFY: check https://cursor.sh/pricing
  },
  // GitHub Copilot
  {
    name: 'GitHub Copilot',
    plan: 'Individual',
    pricePerSeat: 10,
    minSeats: 1,
    billing: 'monthly',
    features: ['IDE integration', 'CLI access'],
    url: 'https://github.com/features/copilot/plans' // VERIFY: check https://github.com/features/copilot/plans
  },
  {
    name: 'GitHub Copilot',
    plan: 'Business',
    pricePerSeat: 19,
    minSeats: 1,
    billing: 'monthly',
    features: ['Organization management', 'Policy management'],
    url: 'https://github.com/features/copilot/plans' // VERIFY: check https://github.com/features/copilot/plans
  },
  {
    name: 'GitHub Copilot',
    plan: 'Enterprise',
    pricePerSeat: 39,
    minSeats: 1,
    billing: 'monthly',
    features: ['Custom models', 'Knowledge base indexing'],
    url: 'https://github.com/features/copilot/plans' // VERIFY: check https://github.com/features/copilot/plans
  },
  // Claude
  {
    name: 'Claude',
    plan: 'Free',
    pricePerSeat: 0,
    minSeats: 1,
    billing: 'monthly',
    features: ['Limited usage of Claude 3.5 Sonnet'],
    url: 'https://claude.ai/pricing' // VERIFY: check https://claude.ai/pricing
  },
  {
    name: 'Claude',
    plan: 'Pro',
    pricePerSeat: 20,
    minSeats: 1,
    billing: 'monthly',
    features: ['5x more usage', 'Early access to new features'],
    url: 'https://claude.ai/pricing' // VERIFY: check https://claude.ai/pricing
  },
  {
    name: 'Claude',
    plan: 'Max',
    pricePerSeat: 100,
    minSeats: 1,
    billing: 'monthly',
    features: ['Highest usage limits', 'Priority support'],
    url: 'https://claude.ai/pricing' // VERIFY: check https://claude.ai/pricing
  },
  {
    name: 'Claude',
    plan: 'Team',
    pricePerSeat: 25,
    minSeats: 5,
    billing: 'monthly',
    features: ['Increased usage limits', 'Admin tools'],
    url: 'https://claude.ai/pricing' // VERIFY: check https://claude.ai/pricing
  },
  // ChatGPT
  {
    name: 'ChatGPT',
    plan: 'Plus',
    pricePerSeat: 20,
    minSeats: 1,
    billing: 'monthly',
    features: ['Access to GPT-4o', 'DALL-E, Browsing, Data Analysis'],
    url: 'https://openai.com/chatgpt/pricing' // VERIFY: check https://openai.com/chatgpt/pricing
  },
  {
    name: 'ChatGPT',
    plan: 'Team',
    pricePerSeat: 30,
    minSeats: 2,
    billing: 'monthly',
    features: ['Higher message caps', 'Admin console'],
    url: 'https://openai.com/chatgpt/pricing' // VERIFY: check https://openai.com/chatgpt/pricing
  },
  // Gemini
  {
    name: 'Gemini',
    plan: 'Pro',
    pricePerSeat: 0,
    minSeats: 1,
    billing: 'monthly',
    features: ['Free access to Gemini Pro'],
    url: 'https://gemini.google.com/pricing' // VERIFY: check https://gemini.google.com/pricing
  },
  {
    name: 'Gemini',
    plan: 'Ultra',
    pricePerSeat: 20,
    minSeats: 1,
    billing: 'monthly',
    features: ['Access to Gemini 1.5 Ultra', '2TB Google One storage'],
    url: 'https://gemini.google.com/pricing' // VERIFY: check https://gemini.google.com/pricing
  },
  // Windsurf
  {
    name: 'Windsurf',
    plan: 'Free',
    pricePerSeat: 0,
    minSeats: 1,
    billing: 'monthly',
    features: ['Standard features'],
    url: 'https://codeium.com/windsurf/pricing' // VERIFY: check https://codeium.com/windsurf/pricing
  },
  {
    name: 'Windsurf',
    plan: 'Pro',
    pricePerSeat: 15,
    minSeats: 1,
    billing: 'monthly',
    features: ['Advanced features', 'Priority support'],
    url: 'https://codeium.com/windsurf/pricing' // VERIFY: check https://codeium.com/windsurf/pricing
  },
  {
    name: 'Windsurf',
    plan: 'Team',
    pricePerSeat: 35,
    minSeats: 1,
    billing: 'monthly',
    features: ['Enterprise-grade features'],
    url: 'https://codeium.com/windsurf/pricing' // VERIFY: check https://codeium.com/windsurf/pricing
  },
  // API Direct (Placeholders for logic)
  {
    name: 'Anthropic API',
    plan: 'API',
    pricePerSeat: 0,
    minSeats: 1,
    billing: 'usage',
    features: ['Pay as you go'],
    url: 'https://www.anthropic.com/api' // VERIFY: check https://www.anthropic.com/api
  },
  {
    name: 'OpenAI API',
    plan: 'API',
    pricePerSeat: 0,
    minSeats: 1,
    billing: 'usage',
    features: ['Pay as you go'],
    url: 'https://openai.com/api/pricing' // VERIFY: check https://openai.com/api/pricing
  }
];
