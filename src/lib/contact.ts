import { PROFILE } from '../data/portfolioData';

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const TIMEOUT_MS = 15_000;
// Web3Forms access keys are public identifiers, designed to be used in client-side code.
const WEB3FORMS_ACCESS_KEY = '23e80d44-46ec-4f81-80a5-8e7c541738e4';

const postJson = async (url: string, body: Record<string, string>): Promise<boolean> => {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return false;
    const data: { success?: boolean | string } = await res.json();
    return data.success === true || data.success === 'true';
  } catch {
    // Offline, blocked, timed out or malformed: the caller moves on to the next service.
    return false;
  }
};

/** Sends through FormSubmit, falling back to Web3Forms. Resolves to false if neither accepted it. */
export const sendMessage = async ({ name, email, phone, message }: ContactMessage): Promise<boolean> =>
  (await postJson(`https://formsubmit.co/ajax/${PROFILE.email}`, {
    sender_name: name,
    sender_email: email,
    sender_whatsapp: phone,
    message,
    _replyto: email,
    _subject: `New Portfolio Inquiry from ${name}`,
    _captcha: 'false',
    _template: 'table',
  })) ||
  (await postJson('https://api.web3forms.com/submit', {
    access_key: WEB3FORMS_ACCESS_KEY,
    name,
    email,
    whatsapp: phone,
    message,
    subject: `Portfolio Inquiry from ${name}`,
  }));
