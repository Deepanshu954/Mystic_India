export interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

/** The server accepts at most 12 messages, and the first one has to come from the visitor. */
const HISTORY = 11;

export async function askGuide(messages: ChatMessage[]): Promise<string> {
  const recent = messages.slice(-HISTORY);
  const firstQuestion = recent.findIndex(({ role }) => role === 'user');

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: recent.slice(firstQuestion).map(({ role, content }) => ({ role, content })) }),
  });
  if (!response.ok) {
    throw new Error(`The chat answered ${response.status}`);
  }
  const { reply } = (await response.json()) as { reply: string };
  return toBullets(reply);
}

function toBullets(text: string): string {
  return text
    .split('\n')
    .map((line) => line.replace(/^\s*[-•*]\s+/, '').replace(/\*\*/g, '').trim())
    .filter(Boolean)
    .map((line) => `• ${line}`)
    .join('\n');
}
