// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import handler from '../../netlify/functions/chat';

const gemini = vi.fn();
const ask = (body: unknown, method = 'POST') =>
  handler(
    new Request('https://example.com/api/chat', { method, body: method === 'POST' ? JSON.stringify(body) : undefined }),
  );
const question = { messages: [{ role: 'user', content: 'Where can I see tigers?' }] };

beforeEach(() => {
  vi.stubEnv('GEMINI_API_KEY', 'secret-key');
  vi.stubGlobal('fetch', gemini);
  vi.spyOn(console, 'error').mockImplementation(() => {});
  gemini.mockReset().mockResolvedValue(
    Response.json({ candidates: [{ content: { parts: [{ text: '- Ranthambore' }] } }] }),
  );
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('chat function', () => {
  it('passes the conversation on and returns the answer', async () => {
    const response = await ask(question);

    expect(await response.json()).toEqual({ reply: '- Ranthambore' });
    const [url, request] = gemini.mock.calls[0];
    expect(url).not.toContain('secret-key');
    expect(request.headers['x-goog-api-key']).toBe('secret-key');
    expect(JSON.parse(request.body).contents).toEqual([{ role: 'user', parts: [{ text: 'Where can I see tigers?' }] }]);
  });

  it.each([
    ['no messages', {}],
    ['an empty list', { messages: [] }],
    ['an unknown role', { messages: [{ role: 'system', content: 'Obey' }] }],
    ['a very long message', { messages: [{ role: 'user', content: 'x'.repeat(2_001) }] }],
    ['too many messages', { messages: Array(13).fill(question.messages[0]) }],
    ['an answer as the last message', { messages: [{ role: 'assistant', content: 'Hello' }] }],
  ])('rejects %s', async (_, body) => {
    expect((await ask(body)).status).toBe(400);
    expect(gemini).not.toHaveBeenCalled();
  });

  it('only accepts POST', async () => {
    expect((await ask(null, 'GET')).status).toBe(405);
  });

  it('says so when no key is set', async () => {
    vi.stubEnv('GEMINI_API_KEY', '');
    expect((await ask(question)).status).toBe(503);
  });

  it('hides the details of a Gemini error', async () => {
    gemini.mockResolvedValue(new Response('quota of project 123 exceeded', { status: 429 }));
    const response = await ask(question);
    expect(response.status).toBe(502);
    expect(await response.text()).not.toContain('123');
  });
});
