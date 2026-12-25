/**
 * Passes chat messages on to Gemini. The API key stays on the server; in the page's own
 * JavaScript, anybody could copy it.
 */

const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';
const MAX_MESSAGES = 12;
const MAX_CHARACTERS = 2_000;

const INSTRUCTIONS =
  'You are a friendly travel guide for India. Answer questions about its states, culture, food, festivals and travel. ' +
  'If a question is about something else, say so and offer to help with India. Answer in at most six short bullet points, one per line.';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const json = (status: number, body: unknown) => Response.json(body, { status });

function readMessages(body: unknown): ChatMessage[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return null;
  }
  const valid = messages.every(
    (message) =>
      (message?.role === 'user' || message?.role === 'assistant') &&
      typeof message.content === 'string' &&
      message.content.trim() !== '' &&
      message.content.length <= MAX_CHARACTERS,
  );
  return valid && messages[messages.length - 1].role === 'user' ? messages : null;
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return json(405, { error: 'Use POST' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return json(503, { error: 'The chat is not set up' });
  }

  const messages = readMessages(await request.json().catch(() => null));
  if (!messages) {
    return json(400, { error: 'Invalid messages' });
  }

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: INSTRUCTIONS }] },
        contents: messages.map(({ role, content }) => ({
          role: role === 'assistant' ? 'model' : 'user',
          parts: [{ text: content }],
        })),
        generationConfig: { maxOutputTokens: 2_048 },
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      console.error('Gemini answered', response.status, await response.text());
      return json(502, { error: 'The guide cannot answer right now' });
    }

    const data = await response.json();
    const parts: { text?: string }[] = data.candidates?.[0]?.content?.parts ?? [];
    const reply = parts.map((part) => part.text ?? '').join('').trim();
    return reply ? json(200, { reply }) : json(502, { error: 'The guide has no answer to that' });
  } catch (error) {
    console.error('Gemini request failed', error);
    return json(502, { error: 'The guide cannot answer right now' });
  }
}

export const config = { path: '/api/chat' };
