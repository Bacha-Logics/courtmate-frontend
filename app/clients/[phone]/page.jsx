"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getClientCases } from "@/services/client.service";
import {
  getTodayHearings,
  getTomorrowHearings,
  getUpcomingHearings,
} from "@/services/hearing.service";
import StatusBadge from "@/components/StatusBadge";

export default function ClientDetailPage() {
  const { phone } = useParams();
  const router = useRouter();

  const decodedPhone = decodeURIComponent(phone);

  const [cases, setCases] = useState([]);
  const [todayHearings, setTodayHearings] = useState([]);
  const [tomorrowHearings, setTomorrowHearings] = useState([]);
  const [upcomingHearings, setUpcomingHearings] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const caseData = await getClientCases(decodedPhone);
        setCases(caseData || []);

        const today = await getTodayHearings();
        const tomorrow = await getTomorrowHearings();
        const upcoming = await getUpcomingHearings();

        const caseIds = caseData.map((c) => c.id);

        setTodayHearings(
          today.filter((h) => caseIds.includes(h.case_id))
        );

        setTomorrowHearings(
          tomorrow.filter((h) => caseIds.includes(h.case_id))
        );

        setUpcomingHearings(
          upcoming.filter((h) => caseIds.includes(h.case_id))
        );
      } catch (err) {
        setError(err?.message || "Failed to load client");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [decodedPhone]);

  // Helper function to format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Helper function to format time
  const formatTime = (timeString) => {
    if (!timeString) return 'Time TBD';
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Get initials from name
  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'CL';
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
            <p className="text-[#1e3c5c] font-medium mt-4">Loading client details...</p>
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

  const clientName = cases[0]?.client_name || "Client";
  const totalCases = cases.length;
  const activeCases = cases.filter(c => c.status?.toLowerCase() === 'active').length;
  const initials = getInitials(clientName);
  const totalHearings = todayHearings.length + tomorrowHearings.length + upcomingHearings.length;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Back Button & Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={() => router.back()}
                className="flex items-center justify-center w-10 h-10 bg-white rounded-xl border border-gray-200 text-gray-600 hover:bg-[#1e3c5c] hover:text-white transition-all duration-200 shadow-sm"
                aria-label="Go back"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1e3c5c]">Client Profile</h1>
                <p className="text-sm text-gray-500 mt-1">View client details and associated cases</p>
              </div>
            </div>
          </div>

          {/* Client Profile Header - Navy Blue */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 mb-6 overflow-hidden">
            <div className="bg-[#1e3c5c] px-4 sm:px-6 py-4 sm:py-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-white truncate">
                    {clientName}
                  </h2>
                  <div className="flex items-center text-white/80 text-sm mt-1">
                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href={`tel:${decodedPhone}`} className="hover:underline truncate">
                      {decodedPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid - Navy Blue Cards */}
            <div className="grid grid-cols-3 divide-x divide-gray-200">
              <div className="p-4 text-center">
                <p className="text-xl font-bold text-[#1e3c5c]">{totalCases}</p>
                <p className="text-xs text-gray-500 mt-1">Total Cases</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-xl font-bold text-green-600">{activeCases}</p>
                <p className="text-xs text-gray-500 mt-1">Active</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-xl font-bold text-[#1e3c5c]">{totalHearings}</p>
                <p className="text-xs text-gray-500 mt-1">Hearings</p>
              </div>
            </div>
          </div>

          {/* Cases Section */}
          <div className="mb-8">
            {/* Section Header with Logo */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#1e3c5c] rounded-lg flex items-center justify-center shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h2 className="text-lg font-serif font-semibold text-[#1e3c5c]">Cases</h2>
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-xs text-gray-400">{cases.length} total</span>
            </div>

            {cases.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <div className="bg-[#1e3c5c]/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <p className="text-gray-600">No cases found for this client</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cases.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => router.push(`/cases/${c.id}`)}
                    className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden group"
                  >
                    {/* Status Bar */}
                    <div className={`h-1 ${
                      c.status?.toLowerCase() === 'active' ? 'bg-green-500' :
                      c.status?.toLowerCase() === 'pending' ? 'bg-yellow-500' :
                      c.status?.toLowerCase() === 'closed' ? 'bg-gray-500' :
                      'bg-[#1e3c5c]'
                    }`}></div>
                    
                    <div className="p-3">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-sm font-serif font-semibold text-[#1e3c5c] truncate flex-1">
                          {c.title}
                        </h3>
                        <StatusBadge status={c.status} />
                      </div>

                      <div className="space-y-1.5">
                        {c.court_name && (
                          <div className="flex items-center text-xs text-gray-600">
                            <svg className="w-3 h-3 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            <span className="truncate">{c.court_name}</span>
                          </div>
                        )}
                        
                        {c.court_type && (
                          <div className="flex items-center text-xs text-gray-600">
                            <svg className="w-3 h-3 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3-3m0 0l3 3m-3-3v12m0 0l-3 3m3-3h12M21 6l-3-3m0 0l-3 3m3-3v12m0 0l3 3m-3-3H3" />
                            </svg>
                            <span>{c.court_type}</span>
                          </div>
                        )}
                        
                        {c.opponent_name && (
                          <div className="flex items-center text-xs text-gray-600">
                            <svg className="w-3 h-3 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span className="truncate">vs {c.opponent_name}</span>
                          </div>
                        )}
                      </div>

                      {/* View Indicator */}
                      <div className="mt-2 flex items-center justify-end">
                        <span className="text-[10px] text-[#1e3c5c] opacity-0 group-hover:opacity-100 transition-opacity">
                          View Case →
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Hearings Sections */}
          <div className="space-y-6">
            <HearingSection 
              title="Today's Hearings" 
              data={todayHearings}
              type="today"
            />
            
            <HearingSection 
              title="Tomorrow's Hearings" 
              data={tomorrowHearings}
              type="tomorrow"
            />
            
            <HearingSection 
              title="Upcoming Hearings" 
              data={upcomingHearings}
              type="upcoming"
            />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function HearingSection({ title, data, type }) {
  const router = useRouter();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'Time TBD';
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getBadgeColor = () => {
    switch(type) {
      case 'today':
        return 'bg-orange-100 text-orange-700';
      case 'tomorrow':
        return 'bg-blue-100 text-blue-700';
      case 'upcoming':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Section Header with Logo */}
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#1e3c5c] rounded-lg flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-sm font-serif font-semibold text-[#1e3c5c]">{title}</h3>
          </div>
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${getBadgeColor()}`}>
            {data.length}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {data.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-xs text-gray-500">No hearings scheduled</p>
          </div>
        ) : (
          <div className="space-y-2">
            {data.map((h) => (
              <div
                key={h.id}
                onClick={() => router.push(`/cases/${h.case_id}`)}
                className="group bg-gray-50 rounded-lg p-3 hover:shadow-sm transition-all cursor-pointer border border-gray-100"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-500 mb-1">Case #{h.case_id}</p>
                    
                    <div className="space-y-1">
                      <div className="flex items-center text-gray-700">
                        <span className="text-xs mr-1.5">📅</span>
                        <span className="text-xs">{formatDate(h.hearing_date)}</span>
                      </div>
                      <div className="flex items-center text-gray-700">
                        <span className="text-xs mr-1.5">⏰</span>
                        <span className="text-xs">{formatTime(h.hearing_time)}</span>
                      </div>
                    </div>

                    {h.notes && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{h.notes}</p>
                    )}
                  </div>

                  <span className="text-[10px] text-[#1e3c5c] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    View →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}