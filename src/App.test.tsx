import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelmetProvider } from 'react-helmet-async';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

function open(path: string) {
  window.history.pushState({}, '', path);
  render(
    <HelmetProvider>
      <App />
    </HelmetProvider>,
  );
  return userEvent.setup();
}

const heading = (name: string | RegExp) => screen.findByRole('heading', { name }, { timeout: 5_000 });

afterEach(() => vi.unstubAllGlobals());

describe('pages', () => {
  it('shows a state', async () => {
    open('/state/kerala');
    expect((await heading('Kerala')).tagName).toBe('H1');
  });

  it('shows a page for unknown addresses', async () => {
    open('/no-such-page');
    expect(await screen.findByText('404')).toBeInTheDocument();
  });

  it('sends visitors without an account from the profile to the login', async () => {
    open('/profile');
    expect(await heading('Welcome Back')).toBeInTheDocument();
  });

  it('signs up and opens the profile', async () => {
    const user = open('/signup');
    await user.type(await screen.findByLabelText('Full name'), 'Asha');
    await user.type(screen.getByLabelText('Email address'), 'asha@example.com');
    await user.click(screen.getByRole('button', { name: 'Sign Up' }));

    expect(await heading('Asha')).toBeInTheDocument();
  });
});

describe('chat', () => {
  it('shows the answer', async () => {
    const fetchMock = vi.fn(async () => Response.json({ reply: '- Visit **Munnar**\n- Try appam' }));
    vi.stubGlobal('fetch', fetchMock);
    const user = open('/no-such-page');

    await user.click(screen.getByRole('button', { name: 'Open the Mystic India Guide' }));
    await user.type(screen.getByLabelText('Your question'), 'Kerala?{Enter}');

    const chat = screen.getByRole('region', { name: 'Mystic India Guide' });
    expect(await within(chat).findByText(/Visit Munnar/)).toHaveTextContent('• Visit Munnar • Try appam');
    const [, request] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(request.body as string)).toEqual({ messages: [{ role: 'user', content: 'Kerala?' }] });
  });

  it('keeps the question when the guide cannot answer', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({}, { status: 503 })));
    const user = open('/no-such-page');

    await user.click(screen.getByRole('button', { name: 'Open the Mystic India Guide' }));
    await user.type(screen.getByLabelText('Your question'), 'Kerala?{Enter}');

    expect(await screen.findByRole('alert')).toHaveTextContent('cannot answer right now');
    expect(screen.getByLabelText('Your question')).toHaveValue('Kerala?');
  });
});
