import { NextResponse } from 'next/server';
import { stripe, PRICES } from '@/server/lib/stripe';
import { requireSession } from '@/server/auth/session';

export async function POST() {
  const session = await requireSession();
  if (!stripe) return NextResponse.json({ error: 'Stripe not configured' }, { status: 501 });
  const customerEmail = session.user?.email ?? undefined;
  const checkout = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer_email: customerEmail,
    line_items: [{ price: PRICES.PREMIUM_MONTHLY, quantity: 1 }],
    success_url: `${process.env.NEXTAUTH_URL}/billing?success=1`,
    cancel_url: `${process.env.NEXTAUTH_URL}/billing?canceled=1`,
  });
  return NextResponse.json({ url: checkout.url });
}


