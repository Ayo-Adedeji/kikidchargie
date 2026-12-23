import { PORTAL_CONFIG } from '../data/availability';

/**
 * Sends a zero-backend email notification via FormSubmit when Madam
 * acknowledges her 24/7 availability. Uses keepalive so the request
 * completes even if the user navigates away shortly after clicking.
 */
export async function sendAcceptanceNotification(): Promise<void> {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(
    PORTAL_CONFIG.notificationEmail
  )}`;

  const payload = {
    _subject: 'THE 24/7 AVAILABILITY PORTAL — Madam Accepted!',
    _template: 'table',
    _captcha: 'false',
    Status: '24/7 Availability Acknowledged',
    Recipient: PORTAL_CONFIG.recipientTitle,
    Schedule: '7 Days Active • 24 Hours Daily (12:00 AM – 11:59 PM)',
    AcceptedAt: new Date().toLocaleString(),
    TimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown',
    ScreenSize: `${window.innerWidth}x${window.innerHeight}`,
  };

  try {
    await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // Keep the confirmation UX smooth even if the network request fails.
  }
}
