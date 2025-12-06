import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 10; // Vercel function timeout

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Immediately return success to Stripe/client
    // This prevents the user from waiting
    const response = NextResponse.json(
      { received: true, status: 'processing' },
      { status: 200 }
    );

    // Process heavy operations asynchronously WITHOUT awaiting
    // This allows the response to return immediately
    processPaymentAsync(body).catch((error) => {
      console.error('Async payment processing error:', error);
      // Log to your error tracking service (Sentry, etc.)
    });

    return response;
  } catch (error) {
    console.error('Payment success endpoint error:', error);
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Missing session_id' },
        { status: 400 }
      );
    }

    // Return immediately
    const response = NextResponse.json(
      { received: true, sessionId, status: 'processing' },
      { status: 200 }
    );

    // Process asynchronously
    processPaymentAsync({ sessionId }).catch((error) => {
      console.error('Async payment processing error:', error);
    });

    return response;
  } catch (error) {
    console.error('Payment success GET endpoint error:', error);
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}

// Async processing function that runs in the background
async function processPaymentAsync(data: any) {
  try {
    // Add a small delay to ensure response is sent first
    await new Promise(resolve => setTimeout(resolve, 100));

    // TODO: Add your heavy operations here:
    // 1. Verify payment with Stripe
    // 2. Update database
    // 3. Send confirmation emails
    // 4. Update user subscription status
    // 5. Trigger webhooks
    
    console.log('Processing payment data:', data);

    // Example: Database update (replace with your actual DB logic)
    // await db.update(users).set({ subscription: 'pro' }).where(eq(users.id, userId));

    // Example: Send email (replace with your actual email service)
    // await sendEmail({ to: userEmail, template: 'payment-success' });

    console.log('Payment processed successfully');
  } catch (error) {
    console.error('Error in async payment processing:', error);
    // TODO: Implement retry logic or dead letter queue
    throw error;
  }
}
