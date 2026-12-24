// The same chat for the copy of the site on Vercel, which looks for functions in this folder.
import handler from '../netlify/functions/chat.js';

export const POST = handler;
