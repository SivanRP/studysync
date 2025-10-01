import '../styles/globals.css';
import type { Metadata } from 'next';
import { AppProviders } from './providers';
import { KeyboardShortcuts } from '@/components/KeyboardShortcuts';
import { FullscreenToggle } from '@/components/FullscreenToggle';

export const metadata: Metadata = {
  title: 'StudySync',
  description: 'AI-powered collaborative study tracker',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>
          {children}
          <KeyboardShortcuts />
          <FullscreenToggle />
        </AppProviders>
      </body>
    </html>
  );
}


