import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';

// Helper to check if the current requester is an Admin
async function isAdmin() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  return profile?.role === 'admin';
}

// Service role client needed to bypass RLS and create users
function getAdminSupabase() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set. Cannot manage users on the server.');
  }

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    serviceRoleKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  );
}

export async function GET() {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminSupabase = getAdminSupabase();
    
    // In a real scenario, you might join the auth.users table or just query profiles
    const { data: profiles, error } = await adminSupabase
      .from('profiles')
      .select('*')
      .eq('role', 'student');

    if (error) throw error;

    const students = profiles.map(p => ({
      id: p.id,
      email: p.email, // Ensure email is in the profiles table if we want to display it
      full_name: p.full_name,
      status: p.is_active ? 'active' : 'inactive',
      created_at: p.created_at,
      course_access: p.course_access || 'All Courses'
    }));

    return NextResponse.json({ students });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { email, password, full_name, course_access } = body;

    const adminSupabase = getAdminSupabase();

    // 1. Create auth user
    const { data: authData, error: authError } = await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name }
    });

    if (authError) throw authError;

    // 2. Insert into profiles (may be handled by DB trigger, but doing manually just in case)
    // If DB trigger exists, this might be a constraint violation, so we use upsert or handle it.
    const { error: profileError } = await adminSupabase
      .from('profiles')
      .upsert({
        id: authData.user.id,
        email: email, // Add email to profile for easy querying in the dashboard
        full_name,
        role: 'student',
        is_active: true,
        course_access: course_access || 'All Courses',
        created_at: new Date().toISOString()
      });

    if (profileError) {
      // Clean up auth user if profile creation fails
      await adminSupabase.auth.admin.deleteUser(authData.user.id);
      throw profileError;
    }

    return NextResponse.json({ success: true, user: authData.user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { id, email, password, full_name, course_access } = body;

    const adminSupabase = getAdminSupabase();

    // Update Auth User if email or password changed
    const updateData: any = {};
    if (email) updateData.email = email;
    if (password) updateData.password = password;
    if (full_name) updateData.user_metadata = { full_name };

    if (Object.keys(updateData).length > 0) {
      const { error: authError } = await adminSupabase.auth.admin.updateUserById(id, updateData);
      if (authError) throw authError;
    }

    // Update Profile
    const { error: profileError } = await adminSupabase
      .from('profiles')
      .update({
        full_name,
        email, // Syncing email in profile
        course_access
      })
      .eq('id', id);

    if (profileError) throw profileError;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(req.url);
    const id = url.searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'User ID is required' }, { status: 400 });

    const adminSupabase = getAdminSupabase();

    // Deleting the auth user usually cascades to the public.profiles table
    const { error } = await adminSupabase.auth.admin.deleteUser(id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
