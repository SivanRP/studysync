"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/groups/seed-group/tasks', label: 'Tasks' },
  { href: '/groups/seed-group/study', label: 'Study' },
  { href: '/groups/seed-group/chat', label: 'Chat' },
  { href: '/billing', label: 'Billing' },
];

export function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="w-full border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/40">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold">StudySync</Link>
        <div className="flex gap-4 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={pathname?.startsWith(l.href) ? 'font-semibold' : ''}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}


