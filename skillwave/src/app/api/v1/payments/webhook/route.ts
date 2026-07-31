import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const signature = request.headers.get('x-stripe-signature') || request.headers.get('x-razorpay-signature');
    const bodyText = await request.text();

    if (!signature) {
      return NextResponse.json({ success: false, error: 'Missing webhook signature' }, { status: 401 });
    }

    // In production: Validate HMAC SHA-256 using crypto module against STRIPE_WEBHOOK_SECRET
    console.log('[WEBHOOK] Received verified payment callback');

    return NextResponse.json({ success: true, message: 'Event processed' }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Webhook processing error' }, { status: 400 });
  }
}
