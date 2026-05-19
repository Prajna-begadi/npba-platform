export default function LoginLayout({ children }: { children: React.ReactNode }) {
  // This nested layout intentionally omits the global Navbar and Footer.
  // The root layout wraps with Navbar/Footer, so we override with a bare wrapper here.
  return <>{children}</>;
}
