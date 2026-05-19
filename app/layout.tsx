import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import ConditionalShell from '@/components/layout/ConditionalShell';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nischitha Pro Badminton Academy — Elite Coaching in Bengaluru',
  description: 'NPBA offers professional badminton coaching programs for kids, adults, corporate batches, and competitive state-level players across Bengaluru.',
  keywords: 'badminton academy, NPBA, Bengaluru, coaching, GM Nischitha, badminton training',
  openGraph: {
    title: 'Nischitha Pro Badminton Academy',
    description: 'Elite Badminton Coaching For Future Champions',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#0a1628] text-white antialiased overflow-x-hidden">
        <AuthProvider>
          <ConditionalShell>{children}</ConditionalShell>
        </AuthProvider>
      </body>
    </html>
  );
}
