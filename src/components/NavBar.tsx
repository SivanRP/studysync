"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';

  const links = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/groups', label: 'Groups' },
    { href: '/tasks', label: 'Tasks' },
    { href: '/study', label: 'Study' },
    { href: '/chat', label: 'Chat & Video' },
    { href: '/billing', label: 'Billing' },
  ];

export function NavBar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/dashboard" className="font-bold text-black text-xl">StudySync</Link>
        <div className="flex gap-6 text-sm items-center">
          {links.map((l) => (
            <Link 
              key={l.href} 
              href={l.href} 
              className={`transition-colors ${
                pathname?.startsWith(l.href) 
                  ? 'font-semibold text-black' 
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              {l.label}
            </Link>
          ))}
          {session && (
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
              <span className="text-sm text-gray-600">{session.user?.name || session.user?.email}</span>
              <button
                onClick={() => signOut()}
                className="text-sm text-gray-500 hover:text-black transition-colors"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}


