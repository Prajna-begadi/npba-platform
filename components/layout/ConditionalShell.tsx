'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';

// Routes where global Navbar and Footer should NOT appear
const NO_SHELL_PREFIXES = ['/login', '/admin', '/student'];

export default function ConditionalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showShell = !NO_SHELL_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  return (
    <>
      {showShell && <Navbar />}
      <main>{children}</main>
      {showShell && <Footer />}
    </>
  );
}
