import { NextResponse } from 'next/server';
import { stripe } from '@/server/lib/stripe';
import { requireSession } from '@/server/auth/session';
import { prisma } from '@/server/db/client';

export async function POST() {
  const session = await requireSession();
  if (!stripe) return NextResponse.json({ error: 'Stripe not configured' }, { status: 501 });
  const user = await prisma.user.findUnique({ where: { id: (session.user as any).id } });
  if (!user?.stripeCustomerId) {
    return NextResponse.json({ error: 'No Stripe customer' }, { status: 400 });
  }
  const portal = await stripe.billingPortal.sessions.create({
    customer: user.stripeCustomerId,
    return_url: `${process.env.NEXTAUTH_URL}/billing`,
  });
  return NextResponse.json({ url: portal.url });
}


