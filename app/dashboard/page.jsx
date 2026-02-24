"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getDashboardOverview } from "@/services/dashboard.service";
import {
  getAnalyticsSummary,
  getAnalyticsTrends,
} from "@/services/analytics.service";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

export default function DashboardPage() {
  const router = useRouter();
  const [overview, setOverview] = useState(null);
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState(null);
  const [showGraphs, setShowGraphs] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const [overviewData, summaryData, trendsData] = await Promise.all([
          getDashboardOverview(),
          getAnalyticsSummary(),
          getAnalyticsTrends()
        ]);

        setOverview(overviewData);
        setSummary(summaryData);
        setTrends(trendsData);
      } catch (err) {
        setError(err?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-[#1e3c5c] border-t-[#c49a6c] rounded-full animate-spin"></div>
            <p className="text-[#1e3c5c] font-medium mt-4 text-center">Loading Dashboard...</p>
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
            <div className="bg-white border-l-4 border-[#b22222] rounded-lg p-6 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-[#b22222]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-medium text-gray-900">Error Loading Dashboard</h3>
                  <p className="text-sm text-gray-600 mt-1">{error}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const counts = overview?.counts || {};

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0]">
        {/* Professional legal pattern background */}
        <div className="fixed inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 10 L50 30 L30 50 L10 30 Z' stroke='%233b5d7a' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
          {/* Quick Overview Section - Moved to top */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-lg font-serif font-semibold text-[#1e3c5c]">Quick Overview</h2>
              <span className="px-2 py-0.5 bg-[#2c5f2d]/10 text-[#2c5f2d] text-xs rounded-full">Live</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Active Cases"
                value={counts.active_cases || 0}
                subtitle="Currently active"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                color="navy"
                hoverColor="#1e3c5c"
              />
              <StatCard
                title="Today's Hearings"
                value={counts.today_hearings || 0}
                subtitle="Scheduled today"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                color="gold"
                hoverColor="#1e3c5c"
              />
              <StatCard
                title="Total Cases"
                value={counts.total_cases || 0}
                subtitle="All time"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                }
                color="teal"
                hoverColor="#1e3c5c"
              />
              <StatCard
                title="Upcoming Hearings"
                value={counts.upcoming_hearings || 0}
                subtitle="Next 7 days"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                }
                color="burgundy"
                hoverColor="#1e3c5c"
              />
            </div>
          </div>

          {/* Analytics Summary Section */}
          {summary && (
            <div className="mb-8">
              <h2 className="text-lg font-serif font-semibold text-[#1e3c5c] mb-4">Case Analytics</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <AnalyticCard
                  title="Pending Cases"
                  value={summary.pending || 0}
                  change="+2 this week"
                  color="gold"
                  hoverColor="#1e3c5c"
                />
                <AnalyticCard
                  title="Closed Cases"
                  value={summary.closed_cases || 0}
                  change="+5 this month"
                  color="green"
                  hoverColor="#1e3c5c"
                />
                <AnalyticCard
                  title="Hearings (Last 7d)"
                  value={summary.hearings_last_7_days || 0}
                  change="vs previous week"
                  color="blue"
                  hoverColor="#1e3c5c"
                />
                <AnalyticCard
                  title="Hearings (Next 7d)"
                  value={summary.hearings_next_7_days || 0}
                  change="Upcoming"
                  color="purple"
                  hoverColor="#1e3c5c"
                />
              </div>
            </div>
          )}

          {/* Trends Section */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <h2 className="text-lg font-serif font-semibold text-[#1e3c5c]">Activity Trends</h2>
              
              <button
                onClick={() => setShowGraphs(!showGraphs)}
                className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-[#1e3c5c] hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                {showGraphs ? "Hide Charts" : "Show Charts"}
              </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              {/* Weekly Hearings */}
              {trends?.hearings_weekly?.length > 0 && (
                <div className="p-4 sm:p-5 border-b border-gray-200">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Weekly Hearings</h3>
                  <div className="space-y-2">
                    {trends.hearings_weekly.slice(0, 4).map((item, index) => (
                      <div 
                        key={index} 
                        className="group flex items-center justify-between p-2 bg-[#f8f5f0] rounded-lg hover:bg-[#1e3c5c] transition-all duration-300 cursor-pointer"
                      >
                        <span className="text-sm text-gray-600 group-hover:text-white transition-colors">
                          Week of {formatDate(item.week_start)}
                        </span>
                        <span className="text-sm font-medium text-[#1e3c5c] group-hover:text-white transition-colors">
                          {item.count} hearings
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Charts */}
              {showGraphs && trends?.cases_monthly?.length > 0 && (
                <div className="p-4 sm:p-5">
                  <h3 className="text-sm font-medium text-gray-700 mb-4">Monthly Case Activity</h3>
                  
                  <div className="h-64 sm:h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={trends.cases_monthly} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis 
                          dataKey="month" 
                          tick={{ fill: '#6b7280', fontSize: 11 }}
                          axisLine={{ stroke: '#d1d5db' }}
                        />
                        <YAxis 
                          tick={{ fill: '#6b7280', fontSize: 11 }}
                          axisLine={{ stroke: '#d1d5db' }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #e5e7eb',
                            borderRadius: '6px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                        <Bar 
                          dataKey="opened" 
                          fill="#1e3c5c" 
                          radius={[4, 4, 0, 0]} 
                          name="Cases Opened"
                          className="hover:fill-[#2a4a70] transition-colors cursor-pointer"
                        />
                        <Bar 
                          dataKey="closed" 
                          fill="#c49a6c" 
                          radius={[4, 4, 0, 0]} 
                          name="Cases Closed"
                          className="hover:fill-[#1e3c5c] transition-colors cursor-pointer"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Velocity Summary */}
                  <div className="mt-4 p-3 bg-[#f8f5f0] rounded-lg group hover:bg-[#1e3c5c] transition-all duration-300 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 group-hover:text-white transition-colors">
                        Net Case Velocity
                      </span>
                      <span className="text-sm font-medium text-[#1e3c5c] group-hover:text-white transition-colors">
                        {trends.cases_monthly.reduce((acc, curr) => acc + (curr.opened - curr.closed), 0)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Stats */}
              {trends?.hearings_weekly?.length > 0 && (
                <div className="border-t border-gray-200 bg-[#f8f5f0] px-4 sm:px-5 py-3 group hover:bg-[#1e3c5c] transition-all duration-300 cursor-pointer">
                  <div className="flex flex-wrap gap-4 text-xs text-gray-600 group-hover:text-white transition-colors">
                    <span>Total Hearings: {trends.hearings_weekly.reduce((sum, item) => sum + item.count, 0)}</span>
                    <span>•</span>
                    <span>Avg: {Math.round(trends.hearings_weekly.reduce((sum, item) => sum + item.count, 0) / trends.hearings_weekly.length)}/week</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-gray-500 pt-4 border-t border-gray-200">
            <p>© {new Date().getFullYear()} Court Management System. All rights reserved.</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

// Stat Card Component with hover effect
function StatCard({ title, value, subtitle, icon, color, hoverColor }) {
  const colors = {
    navy: {
      bg: 'bg-[#1e3c5c]/5',
      icon: 'text-[#1e3c5c]',
      value: 'text-[#1e3c5c]'
    },
    gold: {
      bg: 'bg-[#c49a6c]/5',
      icon: 'text-[#c49a6c]',
      value: 'text-[#c49a6c]'
    },
    teal: {
      bg: 'bg-[#2c5f5f]/5',
      icon: 'text-[#2c5f5f]',
      value: 'text-[#2c5f5f]'
    },
    burgundy: {
      bg: 'bg-[#800020]/5',
      icon: 'text-[#800020]',
      value: 'text-[#800020]'
    }
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 p-5 hover:bg-[#1e3c5c] transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 ${colors[color].bg} group-hover:bg-white/20 rounded-lg ${colors[color].icon} group-hover:text-white transition-colors`}>
          {icon}
        </div>
      </div>
      <p className={`text-2xl font-serif font-bold text-gray-900 group-hover:text-white transition-colors mb-0.5`}>
        {value}
      </p>
      <p className={`text-sm font-medium text-gray-700 group-hover:text-white/90 transition-colors`}>
        {title}
      </p>
      <p className={`text-xs text-gray-500 group-hover:text-white/80 transition-colors mt-1`}>
        {subtitle}
      </p>
    </div>
  );
}

// Analytic Card Component with hover effect
function AnalyticCard({ title, value, change, color, hoverColor }) {
  const colors = {
    gold: 'text-[#c49a6c]',
    green: 'text-[#2c5f2d]',
    blue: 'text-[#1e3c5c]',
    purple: 'text-[#5e4b8c]'
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 p-4 hover:bg-[#1e3c5c] transition-all duration-300 cursor-pointer">
      <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors mb-1">{title}</p>
      <p className={`text-2xl font-serif font-bold ${colors[color]} group-hover:text-white transition-colors mb-1`}>
        {value}
      </p>
      <p className="text-xs text-gray-500 group-hover:text-white/80 transition-colors">{change}</p>
    </div>
  );
}

// Format Date Helper
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}