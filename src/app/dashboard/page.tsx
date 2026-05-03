'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Profile } from '@/types/database';

export default function Dashboard() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    async function getProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        setProfile(data);
      }
    }
    getProfile();
  }, []);

  if (!profile) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Welcome, {profile.name}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Role</h3>
          <p className="mt-2 text-2xl font-semibold text-indigo-600 capitalize">{profile.role}</p>
        </div>
        
        {profile.role === 'user' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Bookings</h3>
            <p className="mt-2 text-2xl font-semibold text-gray-900">3</p>
          </div>
        )}

        {profile.role === 'professional' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Services</h3>
            <p className="mt-2 text-2xl font-semibold text-gray-900">5</p>
          </div>
        )}
      </div>

      <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
        </div>
        <div className="p-6">
          <p className="text-gray-500 italic">No recent activity to show.</p>
        </div>
      </div>
    </div>
  );
}
