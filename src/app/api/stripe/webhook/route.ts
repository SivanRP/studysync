import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '@/server/lib/stripe';
import { prisma } from '@/server/db/client';
import { useIdempotency } from '@/server/lib/idempotency';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  if (!stripe) return NextResponse.json({ ok: true });
  const sig = headers().get('stripe-signature');
  const text = await req.text();
  let event: any;
  try {
    event = stripe.webhooks.constructEvent(text, sig ?? '', process.env.STRIPE_WEBHOOK_SECRET ?? '');
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  if (!useIdempotency(event.id)) return NextResponse.json({ ok: true });

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as any;
      const customer = session.customer as string | undefined;
      if (session.customer_email) {
        await prisma.user.update({
          where: { email: session.customer_email },
          data: { stripeCustomerId: customer },
        });
      }
      break;
    }
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const sub = event.data.object as any;
      const customerId = sub.customer as string;
      await prisma.subscription.updateMany({
        where: { user: { stripeCustomerId: customerId } },
        data: {
          status: event.type === 'customer.subscription.deleted' ? 'CANCELED' : 'ACTIVE',
          currentPeriodEnd: new Date((sub.current_period_end ?? 0) * 1000),
        },
      });
      break;
    }
  }

  return NextResponse.json({ received: true });
}


