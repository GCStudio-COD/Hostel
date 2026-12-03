import { NextRequest, NextResponse } from 'next/server';
import {
  getWhatsAppConfig,
  issueOtpForSession,
  matchIncomingChallenge,
  sendWhatsAppTextMessage,
  verifyMetaWebhookSignature,
} from '../../../../../lib/whatsapp-otp';

interface MetaWebhookMessage {
  from?: string;
  id?: string;
  type?: string;
  text?: { body?: string };
}

interface MetaWebhookPayload {
  object?: string;
  entry?: Array<{
    changes?: Array<{
      field?: string;
      value?: {
        messages?: MetaWebhookMessage[];
      };
    }>;
  }>;
}

/**
 * GET /api/auth/whatsapp/webhook
 * Meta Cloud API webhook verification handshake.
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const expectedToken = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN?.trim();

  if (mode === 'subscribe' && expectedToken && token === expectedToken && challenge) {
    return new NextResponse(challenge, {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    });
  }

  return NextResponse.json({ error: 'Webhook verification failed.' }, { status: 403 });
}

/**
 * POST /api/auth/whatsapp/webhook
 * Receives incoming WhatsApp messages from residents and replies with a 6-digit OTP
 * inside Meta's free 24-hour customer service window.
 */
export async function POST(request: NextRequest) {
  try {
    const configResult = getWhatsAppConfig();
    if (!configResult.configured) {
      console.error(
        '[WhatsApp Webhook] Missing env vars:',
        configResult.missing.join(', ')
      );
      return NextResponse.json(
        { error: 'WhatsApp configuration incomplete.' },
        { status: 503 }
      );
    }

    const rawBody = await request.text();

    // Verify Meta signature when WHATSAPP_APP_SECRET is provided
    if (configResult.config.appSecret) {
      const signature = request.headers.get('x-hub-signature-256');
      const isValidSig = verifyMetaWebhookSignature(
        rawBody,
        signature,
        configResult.config.appSecret
      );
      if (!isValidSig) {
        console.warn('[WhatsApp Webhook] Invalid X-Hub-Signature-256 header.');
        return NextResponse.json({ error: 'Invalid signature.' }, { status: 401 });
      }
    }

    let payload: MetaWebhookPayload;
    try {
      payload = JSON.parse(rawBody) as MetaWebhookPayload;
    } catch {
      return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
    }

    if (payload.object !== 'whatsapp_business_account') {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    for (const entry of payload.entry ?? []) {
      for (const change of entry.changes ?? []) {
        if (change.field !== 'messages') continue;

        const messages = change.value?.messages ?? [];
        for (const msg of messages) {
          if (msg.type !== 'text' || !msg.from || !msg.text?.body) {
            continue;
          }

          const senderPhone = msg.from;
          const messageBody = msg.text.body;
          const match = matchIncomingChallenge(senderPhone, messageBody);

          if (match.outcome === 'NOT_FOUND') {
            continue;
          }

          if (match.outcome === 'EXPIRED') {
            await sendWhatsAppTextMessage(
              senderPhone,
              'Your NookLiving login request has expired. Please go back to the Resident Portal login page and request a new WhatsApp code.',
              configResult.config
            );
            continue;
          }

          if (match.outcome === 'PHONE_MISMATCH') {
            await sendWhatsAppTextMessage(
              senderPhone,
              `Phone number mismatch: please enter this WhatsApp number (+${match.senderPhone}) on the NookLiving Resident Portal login page and try again.`,
              configResult.config
            );
            continue;
          }

          // Valid match: generate 6-digit OTP and reply inside the free 24-hour service window
          const otp = issueOtpForSession(match.session);
          const replyText = [
            'NookLiving Resident Portal',
            '',
            `Your login OTP is: *${otp}*`,
            '',
            'Valid for 5 minutes. Do not share this code with anyone.',
          ].join('\n');

          const sendResult = await sendWhatsAppTextMessage(
            senderPhone,
            replyText,
            configResult.config
          );

          if (!sendResult.ok) {
            // Roll back status so the UI surfaces the delivery error cleanly
            match.session.status = 'WAITING_FOR_MESSAGE';
            match.session.lastError = `WhatsApp delivery failed: ${sendResult.error}`;
            console.error('[WhatsApp Webhook] Failed to send OTP reply:', sendResult.error);
          }
        }
      }
    }

    // Always acknowledge valid webhook events with 200 OK so Meta does not retry
    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err) {
    console.error('[WhatsApp Webhook] Unhandled error:', err);
    return NextResponse.json({ error: 'Webhook processing error.' }, { status: 500 });
  }
}
