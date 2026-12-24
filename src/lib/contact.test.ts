import { expect, it } from 'vitest';
import { CONTACT_EMAIL, mailtoLink } from './contact';

it('writes a mail that keeps special characters', () => {
  const link = new URL(
    mailtoLink({ name: 'Asha & Ravi', email: 'asha@example.com', destination: 'Goa', message: 'Hi!\n100% sure?' }),
  );

  expect(link.pathname).toBe(CONTACT_EMAIL);
  expect(link.searchParams.get('subject')).toBe('Mystic India: message from Asha & Ravi');
  expect(link.searchParams.get('body')).toBe(
    'Hi!\n100% sure?\r\n\r\nName: Asha & Ravi\r\nEmail: asha@example.com\r\nDestination: Goa',
  );
});
