"use client";
export default function BillingPage() {
  const hasStripe = Boolean(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  async function goCheckout() {
    const res = await fetch('/api/stripe/checkout', { method: 'POST' });
    const json = await res.json();
    if (json.url) window.location.href = json.url as string;
  }
  async function openPortal() {
    const res = await fetch('/api/stripe/portal', { method: 'POST' });
    const json = await res.json();
    if (json.url) window.location.href = json.url as string;
  }
  return (
    <div>
      <h2 className="text-2xl font-semibold">Billing</h2>
      {!hasStripe ? (
        <p className="mt-4 text-sm text-gray-600">Stripe not configured. Billing is disabled.</p>
      ) : (
        <div className="mt-4 flex gap-3">
          <button onClick={goCheckout} className="px-4 py-2 rounded bg-black text-white">Upgrade to Premium</button>
          <button onClick={openPortal} className="px-4 py-2 rounded border">Open Customer Portal</button>
        </div>
      )}
    </div>
  );
}


