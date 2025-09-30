import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold">StudySync</h1>
      <p className="text-center max-w-xl">
        AI-powered collaborative study tracker: create groups, track study time, manage tasks, and
        view analytics.
      </p>
      <div className="flex gap-3">
        <Link className="px-4 py-2 rounded bg-black text-white" href="/api/auth/signin">
          Sign in with Google
        </Link>
        <Link className="px-4 py-2 rounded border" href="/dashboard">
          View Dashboard
        </Link>
      </div>
    </main>
  );
}


