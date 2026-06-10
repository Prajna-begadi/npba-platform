'use client';

import { useState, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  LayoutDashboard, Video, Bell, Calendar, BarChart3,
  LogOut, Menu, X, ChevronRight, Upload, Users, Image
} from 'lucide-react';
import Logo from '@/components/ui/Logo';

const sidebarLinks = [
  { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Students', href: '/admin/dashboard/students', icon: Users },
  { label: 'Videos', href: '/admin/dashboard/videos', icon: Video },
  { label: 'Gallery', href: '/admin/dashboard/gallery', icon: Image },
  { label: 'Upload Video', href: '/admin/dashboard/upload', icon: Upload },
  { label: 'Announcements', href: '/admin/dashboard/announcements', icon: Bell },
  { label: 'Schedules', href: '/admin/dashboard/schedules', icon: Calendar },
  { label: 'Analytics', href: '/admin/dashboard/analytics', icon: BarChart3 },
];

export default function AdminDashboardLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#060e1a]">
      {/* Sidebar — Desktop */}
      <aside className="desktop-sidebar flex-col w-64 bg-[#0a1628] border-r border-white/5 fixed top-0 left-0 bottom-0 z-40">
        {/* Logo */}
        <div className="p-6 border-b border-white/5">
          <Link href="/" className="flex items-center gap-3">
            <Logo size={40} />
            <div>
              <p className="text-white font-bold text-sm">NPBA Admin</p>
              <p className="text-gray-500 text-[10px] tracking-widest uppercase">Dashboard</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`sidebar-link ${active ? 'active' : ''}`}
              >
                <link.icon className="w-5 h-5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center text-white font-bold text-sm">
              {user?.full_name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.full_name || 'Admin'}</p>
              <p className="text-gray-500 text-xs truncate">{user?.email || 'admin@npba.in'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 py-2 px-3 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#0a1628]/95 backdrop-blur-xl border-b border-white/5 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo size={32} />
          <span className="text-white font-bold text-sm">Admin</span>
        </Link>
        <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-400">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50 lg:hidden" onClick={() => setSidebarOpen(false)} />
          <div className="fixed top-0 left-0 bottom-0 w-72 bg-[#0a1628] z-50 lg:hidden flex flex-col border-r border-white/10">
            <div className="p-4 flex items-center justify-between border-b border-white/10">
              <span className="text-white font-bold">Admin Menu</span>
              <button onClick={() => setSidebarOpen(false)} className="p-2 text-gray-400"><X className="w-5 h-5" /></button>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1">
              {sidebarLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link key={link.href} href={link.href} onClick={() => setSidebarOpen(false)}
                    className={`sidebar-link ${active ? 'active' : ''}`}>
                    <link.icon className="w-5 h-5" />
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 ml-auto text-gray-600" />
                  </Link>
                );
              })}
            </nav>
            <div className="p-4 border-t border-white/10">
              <button onClick={handleLogout} className="w-full flex items-center gap-2 py-2 px-3 rounded-lg text-gray-400 hover:text-red-400 text-sm">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </>
      )}

      {/* Main Content */}
      <div className="sidebar-content-adjust pt-16 lg:pt-0 overflow-x-auto">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
