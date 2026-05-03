'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Profile } from '@/types/database';
import Link from 'next/link';
import { LayoutDashboard, Calendar, Settings, LogOut, ShieldCheck, Briefcase } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState<string | undefined>('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }

      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      setProfile(profileData);
      setEmail(user.email);
      setLoading(false);
    }

    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6">
          <Link href="/" className="text-xl font-bold text-indigo-600">BookingApp</Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <Link href="/dashboard" className="flex items-center px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg group">
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Dashboard
          </Link>
          
          {profile?.role === 'user' && (
            <Link href="/dashboard/bookings" className="flex items-center px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg group">
              <Calendar className="w-5 h-5 mr-3" />
              My Bookings
            </Link>
          )}

          {(profile?.role === 'professional' || profile?.role === 'admin') && (
            <Link href="/dashboard/services" className="flex items-center px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg group">
              <Briefcase className="w-5 h-5 mr-3" />
              My Services
            </Link>
          )}

          {profile?.role === 'admin' && (
            <Link href="/dashboard/admin" className="flex items-center px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg group">
              <ShieldCheck className="w-5 h-5 mr-3" />
              Admin Panel
            </Link>
          )}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="mb-4 px-4 py-3 bg-gray-50 rounded-xl">
            <p className="text-sm font-bold text-gray-900 truncate">{profile?.name || 'User'}</p>
            <p className="text-xs text-gray-500 truncate mb-1">{email}</p>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800 capitalize">
              {profile?.role}
            </span>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
