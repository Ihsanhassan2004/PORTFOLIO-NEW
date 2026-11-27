import { PERSONAL_INFO } from '../data/portfolio';

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  needsActivation?: boolean;
  message: string;
}

const CUSTOM_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim();
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

export function buildMailtoUrl(payload: Partial<ContactSubmissionPayload>): string {
  const subject = encodeURIComponent(
    payload.subject?.trim() || 'Portfolio Inquiry for Ihsan Hassan E'
  );
  const bodyLines = [
    payload.name ? `From: ${payload.name}` : '',
    payload.email ? `Reply-To: ${payload.email}` : '',
    '',
    payload.message?.trim() || '',
  ].filter((line, idx) => line !== '' || idx === 2);

  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
}

export async function submitContactForm(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResult> {
  if (CUSTOM_ENDPOINT) {
    const response = await fetch(CUSTOM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Form service returned status ${response.status}`);
    }

    return {
      ok: true,
      message: 'Your message has been delivered successfully. I will get back to you soon.',
    };
  }

  if (WEB3FORMS_KEY) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
      }),
    });

    const data = (await response.json()) as { success?: boolean; message?: string };
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Unable to deliver message through Web3Forms.');
    }

    return {
      ok: true,
      message: 'Your message has been delivered successfully. Thank you for reaching out!',
    };
  }

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      _replyto: payload.email,
      _subject: `Portfolio Inquiry: ${payload.subject}`,
      subject: payload.subject,
      message: payload.message,
      _template: 'table',
    }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    success?: string | boolean;
    message?: string;
  };

  if (!response.ok) {
    throw new Error(data.message || `Email relay responded with HTTP ${response.status}.`);
  }

  const isFalse = data.success === false || data.success === 'false';
  if (isFalse) {
    const rawMsg = data.message ?? 'Email forwarding activation is required.';
    const activationPending = rawMsg.toLowerCase().includes('activation');
    return {
      ok: false,
      needsActivation: activationPending,
      message: activationPending
        ? `Email relay activation was sent to ${PERSONAL_INFO.email}. You can also send your message immediately via your email client below.`
        : rawMsg,
    };
  }

  return {
    ok: true,
    message: 'Message sent directly to my inbox! Thank you for reaching out — I will reply shortly.',
  };
}
