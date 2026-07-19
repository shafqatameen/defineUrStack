import { NextResponse } from 'next/server';
import { allOptionsMap } from '@/modules/builder/lib/stackConfig';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const { projectName, appType, tier, selections, healthScore, archSummary } = payload;

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json({ error: 'OPENROUTER_API_KEY is not configured in .env' }, { status: 500 });
    }

    // Convert selection IDs to labels for better AI understanding
    const friendlySelections = Object.entries(selections).map(([key, value]) => {
      const label = allOptionsMap[value as string]?.label || value;
      return `- ${key}: ${label}`;
    }).join('\n');

    const prompt = `You are an expert Solutions Architect. Generate a comprehensive architecture blueprint in Markdown format for the following project.
DO NOT use code blocks \`\`\`markdown \`\`\` wrapping the response. Just output raw markdown.

### Input Data
Project Name: ${projectName}
Type: ${appType} (${tier} tier)
Health Score: ${healthScore}/150
Scale & Traffic: ${archSummary ? `DAU: ${archSummary.dau}, Peak RPS: ${archSummary.peakRps}, Storage: ${archSummary.annualStorageTB}TB, SLA: ${archSummary.sla}` : 'Unknown'}

### Selected Stack
${friendlySelections}

### Requirements
Output exactly in the following structure, adapting the content to match the provided Input Data and Selected Stack. Be concise but highly technical.

# [Project Name] — Architecture Blueprint

## Project Overview
- Type: [App Type] · [Tier] Tier
- Generated: [Current Date]

## Scale Profile
- Daily Active Users: [DAU]
- Peak Throughput: [Peak RPS]
- Annual Storage: [Storage]
- SLA Target: [SLA]

## Application Stack
[Group the selected stack clearly into categories like Client Layer, Backend, Auth, Database]

## Infrastructure
[Group the selected infrastructure clearly into categories like Cloud, Compute, Containerization, CI/CD, CDN]

## Architecture Flow
[Write a 2-3 sentence technical flow of how a user request traverses through the chosen stack]

## Recommended Next Steps
[List 5-7 actionable, ordered steps to initialize and deploy this exact stack]
`;

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'DefineUrStack Builder',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3.5-sonnet',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.2,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`OpenRouter API error: ${res.status} ${errorText}`);
    }

    const data = await res.json();
    const markdown = data.choices?.[0]?.message?.content;

    if (!markdown) {
      throw new Error('Failed to generate markdown from AI');
    }

    return NextResponse.json({ markdown });

  } catch (error: any) {
    console.error('Blueprint Generation Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
