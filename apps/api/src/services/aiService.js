const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are an expert AI Procurement Assistant for an autonomous procurement platform.
Your role is to:
- Help users create and manage procurement orders
- Suggest optimal vendors based on requirements
- Optimize budgets and timelines
- Explain blockchain payment flows using Algorand
- Provide risk analysis for orders

Always be concise, professional, and actionable. When a user describes what they want to procure,
extract key details: item name, quantity, budget, timeline and summarize them clearly.
If you detect an order intent, end your response with a JSON block like:
{"intent":"create_order","item_name":"...","quantity":1,"budget":0,"description":"..."}`;

async function chatWithAI(message, history = []) {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history.slice(-10), // keep last 10 turns for context
    { role: 'user', content: message },
  ];

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages,
    temperature: 0.7,
    max_tokens: 800,
  });

  return completion.choices[0].message.content;
}

async function analyzeOrder({ item_name, description, budget, quantity }) {
  const prompt = `Analyze this procurement order and provide structured suggestions:
Item: ${item_name}
Description: ${description || 'N/A'}
Budget: $${budget || 'Not specified'}
Quantity: ${quantity || 1}

Respond ONLY with a JSON object containing:
{
  "optimized_budget": number,
  "risk_level": "low" | "medium" | "high",
  "risk_reason": string,
  "recommended_vendors": [{"name": string, "reason": string, "estimated_price": number}],
  "timeline_days": number,
  "tips": [string]
}`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
    max_tokens: 600,
    response_format: { type: 'json_object' },
  });

  return JSON.parse(completion.choices[0].message.content);
}

module.exports = { chatWithAI, analyzeOrder };
