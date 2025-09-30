import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'StudySync',
  description: 'AI-powered collaborative study tracker',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}


