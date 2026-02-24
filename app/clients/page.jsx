"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getClients } from "@/services/client.service";

export default function ClientsPage() {
  const router = useRouter();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchClients() {
      try {
        const data = await getClients();
        setClients(data || []);
      } catch (err) {
        setError(err?.message || "Failed to load clients");
      } finally {
        setLoading(false);
      }
    }

    fetchClients();
  }, []);

  // Filter clients based on search
  const filteredClients = clients.filter(client => 
    client.client_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.client_phone?.includes(searchTerm)
  );

  const totalClients = clients.length;
  const totalCases = clients.reduce(
    (sum, c) => sum + (c.total_cases || 0),
    0
  );
  const activeCases = clients.reduce((sum, c) => sum + (c.active_cases || 0), 0);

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
            <p className="text-[#1e3c5c] font-medium mt-4">Loading clients...</p>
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

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header with Back Button */}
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
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1e3c5c]">Clients</h1>
                <p className="text-sm text-gray-500 mt-1">Manage your client relationships</p>
              </div>
            </div>

            {/* Search Bar - Fixed text color to black */}
            <div className="relative max-w-md">
              <input
                type="text"
                placeholder="Search by name or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] text-gray-900 placeholder-gray-400"
              />
              <svg className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Summary Cards - Navy Blue Theme */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <div className="bg-[#1e3c5c] rounded-lg p-4 shadow-md">
              <p className="text-white/80 text-xs">Total Clients</p>
              <p className="text-2xl font-bold text-white mt-1">{totalClients}</p>
              <p className="text-white/60 text-xs mt-1">registered</p>
            </div>
            <div className="bg-[#1e3c5c] rounded-lg p-4 shadow-md">
              <p className="text-white/80 text-xs">Total Cases</p>
              <p className="text-2xl font-bold text-white mt-1">{totalCases}</p>
              <p className="text-white/60 text-xs mt-1">across all clients</p>
            </div>
            <div className="bg-[#1e3c5c] rounded-lg p-4 shadow-md">
              <p className="text-white/80 text-xs">Active Cases</p>
              <p className="text-2xl font-bold text-white mt-1">{activeCases}</p>
              <p className="text-white/60 text-xs mt-1">currently active</p>
            </div>
            <div className="bg-[#1e3c5c] rounded-lg p-4 shadow-md">
              <p className="text-white/80 text-xs">Avg Cases</p>
              <p className="text-2xl font-bold text-white mt-1">
                {totalClients ? (totalCases / totalClients).toFixed(1) : 0}
              </p>
              <p className="text-white/60 text-xs mt-1">per client</p>
            </div>
          </div>

          {/* Client List */}
          <div className="space-y-4">
            {/* Section Header with Logo */}
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-[#1e3c5c] rounded-lg flex items-center justify-center shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-lg font-serif font-semibold text-[#1e3c5c]">Client Directory</h2>
              <div className="flex-1 h-px bg-gray-200"></div>
              <p className="text-xs text-gray-400">
                {filteredClients.length} of {clients.length}
              </p>
            </div>

            {filteredClients.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <div className="bg-[#1e3c5c]/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <p className="text-gray-600">No clients found</p>
                <p className="text-sm text-gray-400 mt-1">
                  {searchTerm ? 'Try adjusting your search' : 'Add your first client to get started'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {filteredClients.map((client, index) => {
                  const initials = getInitials(client.client_name);
                  
                  return (
                    <div
                      key={index}
                      onClick={() => router.push(`/clients/${encodeURIComponent(client.client_phone)}`)}
                      className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden group"
                    >
                      {/* Navy Blue Accent Bar */}
                      <div className="h-1 bg-[#1e3c5c]"></div>
                      
                      <div className="p-3">
                        {/* Header with Avatar */}
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-[#1e3c5c] rounded-full flex items-center justify-center text-white font-medium text-xs">
                            {initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-serif font-semibold text-[#1e3c5c] truncate">
                              {client.client_name || 'Unnamed Client'}
                            </h3>
                          </div>
                        </div>

                        {/* Phone Number */}
                        <div className="flex items-center text-xs text-gray-600 mb-2">
                          <svg className="w-3 h-3 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span className="truncate">{client.client_phone || 'No phone'}</span>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <div className="bg-gray-50 rounded p-1.5 text-center">
                            <p className="text-xs font-medium text-[#1e3c5c]">{client.total_cases || 0}</p>
                            <p className="text-[10px] text-gray-500">Total</p>
                          </div>
                          <div className="bg-gray-50 rounded p-1.5 text-center">
                            <p className="text-xs font-medium text-green-600">{client.active_cases || 0}</p>
                            <p className="text-[10px] text-gray-500">Active</p>
                          </div>
                        </div>

                        {/* Last Case Date */}
                        {client.last_case_date && (
                          <div className="mt-2 text-[10px] text-gray-400">
                            Last case: {new Date(client.last_case_date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                        )}

                        {/* View Indicator */}
                        <div className="mt-2 flex items-center justify-end">
                          <span className="text-[10px] text-[#1e3c5c] opacity-0 group-hover:opacity-100 transition-opacity">
                            View Details →
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}