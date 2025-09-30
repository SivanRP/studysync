export default function BillingPage() {
  const hasStripe = Boolean(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  return (
    <div>
      <h2 className="text-2xl font-semibold">Billing</h2>
      {!hasStripe ? (
        <p className="mt-4 text-sm text-gray-600">Stripe not configured. Billing is disabled.</p>
      ) : (
        <div className="mt-4 flex gap-3">
          <button className="px-4 py-2 rounded bg-black text-white">Upgrade to Premium</button>
          <button className="px-4 py-2 rounded border">Open Customer Portal</button>
        </div>
      )}
    </div>
  );
}


