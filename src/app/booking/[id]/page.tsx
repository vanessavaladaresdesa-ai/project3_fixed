'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Service } from '@/types/database';
import { useRouter, useParams } from 'next/navigation';
import { Calendar, Clock, CreditCard } from 'lucide-react';

export default function BookingPage() {
  const { id } = useParams();
  const router = useRouter();
  const [service, setService] = useState<Service | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchService() {
      const { data } = await supabase
        .from('services')
        .select('*')
        .eq('id', id)
        .single();
      
      if (data) setService(data);
      setLoading(false);
    }
    fetchService();
  }, [id]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push(`/login?redirect=/booking/${id}`);
      return;
    }

    const bookingDate = new Date(`${date}T${time}`);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: id,
          date: bookingDate.toISOString(),
        }),
      });

      if (res.ok) {
        router.push('/dashboard/bookings');
      } else {
        const error = await res.json();
        alert(error.error || 'Failed to book service');
        setSubmitting(false);
      }
    } catch (e) {
      console.error(e);
      alert('An error occurred');
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div></div>;
  if (!service) return <p className="text-center py-20 text-gray-500">Service not found.</p>;

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-indigo-600 px-8 py-6 text-white">
          <h1 className="text-3xl font-bold">{service.title}</h1>
          <p className="mt-2 text-indigo-100">{service.description}</p>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
            <div>
              <p className="text-sm text-gray-500 uppercase font-medium">Service Price</p>
              <p className="text-3xl font-bold text-gray-900">${service.price}</p>
            </div>
            <div className="flex items-center text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg">
              <CreditCard className="w-5 h-5 mr-2" />
              <span className="font-medium">Secure Booking</span>
            </div>
          </div>

          <form onSubmit={handleBooking} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  Select Date
                </label>
                <input 
                  type="date" 
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <Clock className="w-4 h-4 mr-2" />
                  Select Time
                </label>
                <input 
                  type="time" 
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 disabled:opacity-50"
            >
              {submitting ? 'Processing...' : 'Confirm Booking'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
