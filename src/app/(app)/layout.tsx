import { NavBar } from '@/components/NavBar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <NavBar />
      <div className="mx-auto w-full max-w-6xl p-6 flex-1">{children}</div>
    </div>
  );
}


