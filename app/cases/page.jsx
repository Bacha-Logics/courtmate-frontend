"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCases } from "@/services/case.service";
import StatusBadge from "@/components/StatusBadge";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function CasesPage() {
  const [cases, setCases] = useState([]);
  const [filteredCases, setFilteredCases] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const router = useRouter();

  useEffect(() => {
    async function fetchCases() {
      try {
        setLoading(true);
        setError("");

        const data = await getCases();

        if (Array.isArray(data)) {
          setCases(data);
          setFilteredCases(data);
        } else {
          setCases([]);
          setFilteredCases([]);
        }
      } catch (err) {
        setError(err?.message || "Failed to load cases");
      } finally {
        setLoading(false);
      }
    }

    fetchCases();
  }, []);

  // Filter cases based on search term
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredCases(cases);
    } else {
      const filtered = cases.filter(
        (c) =>
          c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.case_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.client_name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCases(filtered);
    }
  }, [searchTerm, cases]);

  // Status color mapping for gradients
  const getStatusGradient = (status) => {
    switch(status?.toLowerCase()) {
      case 'active':
        return 'from-green-50 to-emerald-50 border-l-4 border-l-green-500';
      case 'pending':
        return 'from-yellow-50 to-amber-50 border-l-4 border-l-yellow-500';
      case 'closed':
        return 'from-gray-50 to-slate-50 border-l-4 border-l-gray-500';
      default:
        return 'from-gray-50 to-slate-50 border-l-4 border-l-gray-300';
    }
  };

  // Calculate stats
  const totalCases = cases.length;
  const activeCases = cases.filter(c => c.status?.toLowerCase() === 'active').length;
  const pendingCases = cases.filter(c => c.status?.toLowerCase() === 'pending').length;
  const closedCases = cases.filter(c => c.status?.toLowerCase() === 'closed').length;

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header with Back Button (always to dashboard) and Title */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              {/* Back Button - Always navigates to dashboard */}
              <button
                onClick={() => router.push("/dashboard")}
                className="flex items-center justify-center w-10 h-10 bg-white rounded-lg border border-gray-200 text-gray-600 hover:bg-[#1e3c5c] hover:text-white transition-all duration-200 shadow-sm"
                aria-label="Back to dashboard"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#1e3c5c]">
                  My Cases
                </h1>
                <p className="text-gray-600 mt-2">
                  Manage and track all your legal cases
                </p>
              </div>

              <button
                onClick={() => router.push("/cases/new")}
                className="inline-flex items-center justify-center px-6 py-3 bg-[#1e3c5c] text-white font-medium rounded-lg hover:bg-[#2a4a70] transition-all duration-200 shadow-md"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                New Case
              </button>
            </div>

            {/* Search Bar */}
            <div className="mt-6 relative max-w-md">
              <input
                type="text"
                placeholder="Search by case title, number, or client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] text-gray-900 placeholder-gray-400"
              />
              <svg className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Search Results Count */}
            {searchTerm && (
              <p className="text-sm text-gray-500 mt-2">
                Found {filteredCases.length} {filteredCases.length === 1 ? 'case' : 'cases'}
              </p>
            )}
          </div>

          {/* Stats Cards */}
          {!loading && !error && cases.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <StatCard 
                title="Total Cases" 
                value={totalCases} 
                color="navy"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                }
              />
              <StatCard 
                title="Active" 
                value={activeCases} 
                color="green"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />
              <StatCard 
                title="Pending" 
                value={pendingCases} 
                color="gold"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />
              <StatCard 
                title="Closed" 
                value={closedCases} 
                color="gray"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                }
              />
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg shadow-sm">
              <div className="flex">
                <svg className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-[#1e3c5c] border-t-[#c49a6c] rounded-full animate-spin"></div>
              </div>
              <p className="text-[#1e3c5c] font-medium mt-4">Loading your cases...</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && cases.length === 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-200">
              <div className="max-w-md mx-auto">
                <div className="bg-[#f8f5f0] w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-semibold text-[#1e3c5c] mb-2">No cases yet</h3>
                <p className="text-gray-600 mb-6">Get started by creating your first case</p>
                <button
                  onClick={() => router.push("/cases/new")}
                  className="inline-flex items-center px-6 py-3 bg-[#1e3c5c] text-white font-medium rounded-lg hover:bg-[#2a4a70] transition-all duration-200 shadow-md"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Create New Case
                </button>
              </div>
            </div>
          )}

          {/* Cases Grid - Show filtered cases */}
          {!loading && !error && cases.length > 0 && (
            <>
              {filteredCases.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                  <p className="text-gray-500">No cases match your search criteria</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCases.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => router.push(`/cases/${c.id}`)}
                      className={`group bg-gradient-to-br ${getStatusGradient(c.status)} rounded-xl hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 overflow-hidden border border-gray-200`}
                    >
                      <div className="p-6">
                        {/* Header with Status */}
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-serif font-semibold text-[#1e3c5c] truncate group-hover:text-[#2a4a70] transition-colors">
                              {c.title}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                              </svg>
                              Case #{c.case_number || "N/A"}
                            </p>
                          </div>
                          <StatusBadge status={c.status} />
                        </div>

                        {/* Case Details Preview */}
                        <div className="space-y-2 mt-4">
                          {c.court_name && (
                            <div className="flex items-center text-sm text-gray-600">
                              <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                              <span className="truncate">{c.court_name}</span>
                            </div>
                          )}
                          
                          {c.client_name && (
                            <div className="flex items-center text-sm text-gray-600">
                              <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                              <span className="truncate">{c.client_name}</span>
                            </div>
                          )}

                          {c.opponent_name && (
                            <div className="flex items-center text-sm text-gray-600">
                              <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                              </svg>
                              <span className="truncate">vs {c.opponent_name}</span>
                            </div>
                          )}
                        </div>

                        {/* Footer with Date */}
                        <div className="mt-6 pt-4 border-t border-gray-200">
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span className="flex items-center">
                              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              {c.status?.toLowerCase() === "closed" && c.closed_at ? (
                                <>Closed {formatDate(c.closed_at)}</>
                              ) : (
                                <>Created {formatDate(c.created_at)}</>
                              )}
                            </span>
                            
                            {/* View Details Indicator */}
                            <span className="flex items-center text-[#1e3c5c] opacity-0 group-hover:opacity-100 transition-opacity">
                              View Details
                              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Hover Gradient Overlay */}
                      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#c49a6c] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}

// Stat Card Component
function StatCard({ title, value, color, icon }) {
  const colors = {
    navy: 'bg-[#1e3c5c] text-white',
    green: 'bg-green-600 text-white',
    gold: 'bg-[#c49a6c] text-white',
    gray: 'bg-gray-600 text-white'
  };

  const bgColors = {
    navy: 'bg-[#1e3c5c]/10',
    green: 'bg-green-100',
    gold: 'bg-[#c49a6c]/10',
    gray: 'bg-gray-100'
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-3 ${bgColors[color]} rounded-lg`}>
          <div className={colors[color].split(' ')[0]}>{icon}</div>
        </div>
        <span className={`text-2xl font-serif font-bold ${colors[color].split(' ')[0]}`}>{value}</span>
      </div>
      <p className="text-sm text-gray-600">{title}</p>
    </div>
  );
}