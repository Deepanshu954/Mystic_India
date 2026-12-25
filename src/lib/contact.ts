export const CONTACT_EMAIL = 'deepanshu95488@gmail.com';

export interface ContactMessage {
  name: string;
  email: string;
  destination: string;
  message: string;
}

/** The site has no mail server, so the form opens the visitor's own mail program with the text filled in. */
export function mailtoLink({ name, email, destination, message }: ContactMessage): string {
  const lines = [message, '', `Name: ${name}`, `Email: ${email}`];
  if (destination) {
    lines.push(`Destination: ${destination}`);
  }
  const subject = encodeURIComponent(`Mystic India: message from ${name}`);
  const body = encodeURIComponent(lines.join('\r\n'));
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}
