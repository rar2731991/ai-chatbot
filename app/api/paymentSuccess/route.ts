import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const sessionId = searchParams.get('session_id');

  if (!sessionId) {
    return NextResponse.redirect(new URL('/error?message=Invalid session', request.url));
  }

  // Immediately redirect user to success page
  const successUrl = new URL('/success', request.url);
  successUrl.searchParams.set('session_id', sessionId);

  // Process payment in background (non-blocking)
  processPaymentInBackground(sessionId).catch((error) => {
    console.error('Background payment processing failed:', error);
    // Log error but don't block user experience
  });

  return NextResponse.redirect(successUrl);
}

async function processPaymentInBackground(sessionId: string) {
  try {
    // Import Stripe lazily to avoid cold start delays
    const stripe = (await import('@/lib/stripe')).default;

    // Retrieve session details
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['line_items', 'customer'],
    });

    if (!session) {
      throw new Error('Session not found');
    }

    // Process all heavy operations here
    // These run in background and don't block the user
    await Promise.allSettled([
      updateUserSubscription(session),
      sendConfirmationEmail(session),
      logPaymentEvent(session),
    ]);

  } catch (error) {
    console.error('Error processing payment:', error);
    throw error;
  }
}

async function updateUserSubscription(session: any) {
  // Import database client lazily
  const { db } = await import('@/lib/db');

  // Update user subscription in database
  // Add your database logic here
  console.log('Updating subscription for session:', session.id);
}

async function sendConfirmationEmail(session: any) {
  // Send confirmation email asynchronously
  // Add your email service logic here
  console.log('Sending confirmation email for session:', session.id);
}

async function logPaymentEvent(session: any) {
  // Log payment event for analytics
  // Add your analytics logic here
  console.log('Logging payment event for session:', session.id);
}
