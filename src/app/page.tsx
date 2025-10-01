import Link from 'next/link';
import { NeuralBackground } from '@/components/NeuralBackground';

export default function HomePage() {
  return (
    <>
      <NeuralBackground />
      <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-6 relative z-10">
        <div className="text-center space-y-6">
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-black">
            StudySync
          </h1>
          <p className="text-center text-gray-700 max-w-2xl text-lg md:text-xl">
            Collaborative study platform: create groups, track study time, manage tasks, and connect with fellow students.
          </p>
        </div>
        <div className="flex gap-4 flex-wrap justify-center">
          <Link 
            className="px-8 py-4 rounded-lg bg-black text-white hover:bg-gray-800 transition-all duration-300 font-semibold border border-black" 
            href="/api/auth/signin"
          >
            Sign in with Google
          </Link>
          {process.env.NEXTAUTH_ALLOW_DEMO === '1' && (
            <Link 
              className="px-8 py-4 rounded-lg bg-white text-black border border-gray-300 hover:bg-gray-50 transition-all duration-300 font-semibold" 
              href="/api/auth/signin?provider=credentials"
            >
              Demo Login
            </Link>
          )}
          <Link 
            className="px-8 py-4 rounded-lg bg-white text-black border border-gray-300 hover:bg-gray-50 transition-all duration-300 font-semibold" 
            href="/dashboard"
          >
            View Dashboard
          </Link>
        </div>
      </main>
    </>
  );
}


