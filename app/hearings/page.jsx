"use client";

import { useEffect, useState } from "react";
import {
  getTodayHearings,
  getTomorrowHearings,
  getUpcomingHearings,
} from "@/services/hearing.service";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useRouter } from "next/navigation";

export default function HearingsPage() {
  const router = useRouter();
  const [today, setToday] = useState([]);
  const [tomorrow, setTomorrow] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHearings() {
      try {
        const [t, tm, up] = await Promise.all([
          getTodayHearings(),
          getTomorrowHearings(),
          getUpcomingHearings(),
        ]);

        setToday(t);
        setTomorrow(tm);
        setUpcoming(up);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchHearings();
  }, []);

  // Helper function to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Format time
  const formatTime = (timeString) => {
    if (!timeString) return 'Time TBD';
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const Section = ({ title, data }) => {
    return (
      <div className="mb-8 last:mb-0">
        {/* Section Header with Logo */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-[#1e3c5c] rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-lg font-serif font-semibold text-[#1e3c5c]">{title}</h2>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Content - Grid with 4 cards per row */}
        {data.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="bg-[#1e3c5c]/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-gray-500">No hearings scheduled</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {data.map((hearing) => (
              <div
                key={hearing.id}
                onClick={() => {
                if (hearing.case?.id) {
                router.push(`/cases/${hearing.case.id}`);
                        }
                  }}
                className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden group"
              >
                {/* Navy Blue Accent Bar */}
                <div className="h-1 bg-[#1e3c5c]"></div>
                
                <div className="p-3">
                  {/* Case Title */}
                  <h3 className="text-sm font-serif font-semibold text-[#1e3c5c] mb-1">
                      {hearing.case.title}
                  </h3>

                  <p className="text-xs text-gray-400">
                      Case #{hearing.case.case_number}
                  </p>

{hearing.case.court_name && (
  <p className="text-xs text-gray-500 mt-1 truncate">
    {hearing.case.court_name}
  </p>
)}

                  {/* Date and Time */}
                  <div className="space-y-1 mb-2">
                    <div className="flex items-center text-xs text-gray-600">
                      <span className="w-4 text-center mr-1">📅</span>
                      <span className="truncate">{formatDate(hearing.hearing_date)}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <span className="w-4 text-center mr-1">⏰</span>
                      <span>{formatTime(hearing.hearing_time)}</span>
                    </div>
                  </div>

                  {/* Notes - Only show if exists */}
                  {hearing.notes && (
                    <div className="mt-2 pt-2 border-t border-gray-100">
                      <p className="text-xs text-gray-500 line-clamp-2">
                        <span className="font-medium text-gray-600">Notes: </span>
                        {hearing.notes}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
          <div className="text-center">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-[#1e3c5c]/20 rounded-full"></div>
              <div className="w-16 h-16 border-4 border-[#1e3c5c] border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
            </div>
            <p className="text-[#1e3c5c] font-medium mt-4">Loading hearings...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (error) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-[#f8f5f0] py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const totalHearings = today.length + tomorrow.length + upcoming.length;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0] py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header with Back Button and Stats */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={() => router.back()}
                className="flex items-center justify-center w-10 h-10 bg-white rounded-xl border border-gray-200 text-gray-600 hover:bg-[#1e3c5c] hover:text-white transition-all duration-200 shadow-sm hover:shadow-md"
                aria-label="Go back"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              
              <div>
                <h1 className="text-3xl font-serif font-bold text-[#1e3c5c]">Hearings</h1>
                <p className="text-sm text-gray-500 mt-1">
                  {totalHearings} hearing{totalHearings !== 1 ? 's' : ''} scheduled
                </p>
              </div>
            </div>

            {/* Stats Cards - Navy Blue with Logo */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#1e3c5c] rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
                  <svg className="w-full h-full text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-white/80 text-xs font-medium">Today</p>
                <p className="text-2xl font-bold text-white mt-1">{today.length}</p>
                <p className="text-white/60 text-xs mt-1">hearing{today.length !== 1 ? 's' : ''}</p>
              </div>
              <div className="bg-[#1e3c5c] rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
                  <svg className="w-full h-full text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-white/80 text-xs font-medium">Tomorrow</p>
                <p className="text-2xl font-bold text-white mt-1">{tomorrow.length}</p>
                <p className="text-white/60 text-xs mt-1">hearing{tomorrow.length !== 1 ? 's' : ''}</p>
              </div>
              <div className="bg-[#1e3c5c] rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
                  <svg className="w-full h-full text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2zM9 10h.01M15 10h.01M9 16h.01M15 16h.01" />
                  </svg>
                </div>
                <p className="text-white/80 text-xs font-medium">Upcoming</p>
                <p className="text-2xl font-bold text-white mt-1">{upcoming.length}</p>
                <p className="text-white/60 text-xs mt-1">hearing{upcoming.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <Section title="Today's Hearings" data={today} />
          <Section title="Tomorrow's Hearings" data={tomorrow} />
          <Section title="Upcoming Hearings" data={upcoming} />
        </div>
      </div>
    </ProtectedRoute>
  );
}