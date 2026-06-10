import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createServerClient, type CookieOptions } from '@supabase/ssr';

export async function middleware(request: NextRequest) {
  // If no real Supabase credentials, bypass middleware and let client-side handle it.
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const isDemoMode = !supabaseUrl || supabaseUrl === 'https://placeholder.supabase.co';
  if (isDemoMode) {
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  const supabase = createServerClient(
    supabaseUrl!,
    supabaseAnonKey!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options });
          response = NextResponse.next({ request: { headers: request.headers } });
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options });
          response = NextResponse.next({ request: { headers: request.headers } });
          response.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );

  const { data: { user }, error: userError } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const isLoginPage = pathname.startsWith('/login');
  const isAdminRoute = pathname.startsWith('/admin');
  const isStudentRoute = pathname.startsWith('/student');

  // If the user is not logged in, protect dashboard routes
  if (!user) {
    if (isAdminRoute || isStudentRoute) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    return response;
  }

  // User IS logged in — fetch their profile to determine role.
  // If the profile query fails for any reason (RLS error, network, etc.),
  // we ALLOW the request through and let the client-side auth handle it.
  // This avoids middleware boot-looping the user back to /login.
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role, is_active')
    .eq('id', user.id)
    .single();

  if (profileError || !profile) {
    // Profile query failed — don't block navigation, let client handle it
    console.warn('[Middleware] Profile fetch failed, allowing through:', profileError?.message);
    return response;
  }

  // Protect /admin routes — only admins allowed
  if (isAdminRoute && profile.role !== 'admin') {
    return NextResponse.redirect(new URL('/student/dashboard', request.url));
  }

  // Protect /student routes — only students allowed
  if (isStudentRoute && profile.role !== 'student') {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  // Redirect already logged-in users away from /login
  if (isLoginPage) {
    const dest = profile.role === 'admin' ? '/admin/dashboard' : '/student/dashboard';
    return NextResponse.redirect(new URL(dest, request.url));
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
