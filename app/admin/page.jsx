"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAdminOverview,
  getAllUsers,
  suspendUser,
  activateUser,
  inspectUser,
  getAuditLogs,
  getSystemHealth,
} from "@/services/admin.service";

export default function AdminDashboard() {
  const router = useRouter();
  const [overview, setOverview] = useState(null);
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [health, setHealth] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [o, u, l, h] = await Promise.all([
        getAdminOverview(),
        getAllUsers(),
        getAuditLogs(),
        getSystemHealth()
      ]);

      setOverview(o);
      setUsers(u);
      setLogs(l);
      setHealth(h);
    } catch (error) {
      console.error("Failed to load dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSuspend = async (id) => {
    await suspendUser(id);
    loadData();
  };

  const handleActivate = async (id) => {
    await activateUser(id);
    loadData();
  };

  const handleInspect = async (id) => {
    const data = await inspectUser(id);
    setSelectedUser(data);
  };

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      // Clear auth tokens/storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.clear();
      
      // Optional: Call logout API if you have one
      // await logout();
      
      // Redirect to login page
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLogoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-[#1e3c5c] border-t-[#c49a6c] rounded-full animate-spin"></div>
          <p className="text-[#c49a6c] font-medium mt-4 text-center">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-gray-800">
      {/* Professional legal pattern background */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 10 L50 30 L30 50 L10 30 Z' stroke='%233b5d7a' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        {/* Header with Professional Styling */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#1e3c5c] rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-[#c49a6c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#1e3c5c]">
                Admin Dashboard
              </h1>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Welcome back, Administrator • {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          
          {/* Functional Logout Button */}
          <button
            onClick={handleLogout}
            disabled={logoutLoading}
            className="inline-flex items-center px-5 py-2.5 bg-[#1e3c5c] hover:bg-[#2a4a70] text-white rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            {logoutLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Signing out...</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Sign Out</span>
              </>
            )}
          </button>
        </div>

        {/* Overview Cards - Enhanced visibility */}
        {overview && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            <StatCard 
              title="Total Users" 
              value={overview.total_users}
              subtitle="Registered members"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              }
              color="navy"
            />
            <StatCard 
              title="Total Cases" 
              value={overview.total_cases}
              subtitle="Active proceedings"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              }
              color="gold"
            />
            <StatCard 
              title="Total Hearings" 
              value={overview.total_hearings}
              subtitle="Scheduled sessions"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
              color="teal"
            />
            <StatCard 
              title="Documents" 
              value={overview.total_documents}
              subtitle="Legal files"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
              color="burgundy"
            />
          </div>
        )}

        {/* System Health - Clean professional style */}
        {health && (
          <div className="bg-white border border-gray-200 rounded-xl p-5 mb-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#f0e9e0] rounded-lg">
                  <svg className="w-5 h-5 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h2 className="font-serif font-semibold text-[#1e3c5c]">System Status</h2>
                  <p className="text-xs text-gray-500">All systems operational</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center px-3 py-1 bg-[#e8f0e8] text-[#2c5f2d] text-sm rounded-full">
                  <span className="w-2 h-2 bg-[#2c5f2d] rounded-full mr-2"></span>
                  Status: {health.status}
                </span>
                <span className="inline-flex items-center px-3 py-1 bg-[#e6edf5] text-[#1e3c5c] text-sm rounded-full">
                  <span className="w-2 h-2 bg-[#1e3c5c] rounded-full mr-2"></span>
                  Database: {health.database}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* User Management - Enhanced table */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-serif font-semibold text-[#1e3c5c]">Court Officers & Members</h2>
            <span className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200">
              {users.length} total
            </span>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] lg:min-w-full">
                <thead className="bg-[#f8f5f0] border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#1e3c5c] uppercase tracking-wider">ID</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#1e3c5c] uppercase tracking-wider">Officer</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#1e3c5c] uppercase tracking-wider">Status</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#1e3c5c] uppercase tracking-wider">Role</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#1e3c5c] uppercase tracking-wider">Cases</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#1e3c5c] uppercase tracking-wider">Hearings</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#1e3c5c] uppercase tracking-wider">Docs</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-[#1e3c5c] uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((u, index) => (
                    <tr key={u.id} className="hover:bg-[#f8f5f0] transition-colors">
                      <td className="px-4 py-4">
                        <span className="font-mono text-sm text-gray-600">#{u.id}</span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-[#1e3c5c] rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                            {u.phone?.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-sm font-medium text-gray-900">{u.phone}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          u.is_active 
                            ? 'bg-[#e8f0e8] text-[#2c5f2d]' 
                            : 'bg-[#fce8e8] text-[#b22222]'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${
                            u.is_active ? 'bg-[#2c5f2d]' : 'bg-[#b22222]'
                          }`}></span>
                          {u.is_active ? "Active" : "Suspended"}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          u.is_admin 
                            ? 'bg-[#e6edf5] text-[#1e3c5c]' 
                            : 'bg-[#f0e9e0] text-[#8b7355]'
                        }`}>
                          {u.is_admin ? "Admin" : "Lawyer"}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700">{u.cases_count || 0}</td>
                      <td className="px-4 py-4 text-sm text-gray-700">{u.hearings_count || 0}</td>
                      <td className="px-4 py-4 text-sm text-gray-700">{u.documents_count || 0}</td>
                      <td className="px-4 py-4">
                        <div className="flex space-x-2">
                          {u.is_active ? (
                            <button
                              onClick={() => handleSuspend(u.id)}
                              className="p-1.5 text-gray-500 hover:text-[#b22222] transition-colors"
                              title="Suspend"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                              </svg>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleActivate(u.id)}
                              className="p-1.5 text-gray-500 hover:text-[#2c5f2d] transition-colors"
                              title="Activate"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </button>
                          )}
                          <button
                            onClick={() => handleInspect(u.id)}
                            className="p-1.5 text-gray-500 hover:text-[#1e3c5c] transition-colors"
                            title="Inspect"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Audit Logs - Clean timeline */}
        <div className="mb-8">
          <h2 className="text-xl font-serif font-semibold text-[#1e3c5c] mb-4">Recent Activity</h2>
          
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200 shadow-sm">
            {logs.length === 0 ? (
              <div className="p-8 text-center">
                <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p className="text-gray-500">No recent activity</p>
              </div>
            ) : (
              logs.slice(0, 5).map((log) => (
                <div key={log.id} className="p-4 hover:bg-[#f8f5f0] transition-colors">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-xs font-medium text-[#1e3c5c] bg-[#e6edf5] px-2 py-1 rounded-full">
                      {log.action}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(log.created_at).toLocaleString('en-PK', {
                        hour: '2-digit',
                        minute: '2-digit',
                        day: '2-digit',
                        month: 'short'
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-800 mb-2">{log.description}</p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-gray-600">Actor: {log.actor_phone || 'System'}</span>
                    <span className="text-gray-400">→</span>
                    <span className="text-gray-600">Target: {log.target_phone || 'System'}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-500 pt-4 border-t border-gray-200">
          <p>© {new Date().getFullYear()} Court Management System. All rights reserved.</p>
        </div>
      </div>

      {/* User Inspection Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedUser(null)}>
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1e3c5c] rounded-full flex items-center justify-center text-white font-bold">
                    {selectedUser.user.phone.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-[#1e3c5c]">Member Details</h3>
                    <p className="text-sm text-gray-600">{selectedUser.user.phone}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-[#f8f5f0] rounded-lg p-3 text-center">
                  <p className="text-xl font-semibold text-[#1e3c5c]">{selectedUser.cases.length}</p>
                  <p className="text-xs text-gray-600">Cases</p>
                </div>
                <div className="bg-[#f8f5f0] rounded-lg p-3 text-center">
                  <p className="text-xl font-semibold text-[#1e3c5c]">{selectedUser.hearings.length}</p>
                  <p className="text-xs text-gray-600">Hearings</p>
                </div>
                <div className="bg-[#f8f5f0] rounded-lg p-3 text-center">
                  <p className="text-xl font-semibold text-[#1e3c5c]">{selectedUser.documents.length}</p>
                  <p className="text-xs text-gray-600">Documents</p>
                </div>
              </div>

              {selectedUser.cases.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-[#1e3c5c] mb-2">Cases</p>
                  <div className="space-y-2">
                    {selectedUser.cases.map((item, i) => (
                      <div key={i} className="bg-[#f8f5f0] rounded-lg p-2 text-sm text-gray-700">
                        {item.title || `Case #${i + 1}`}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => setSelectedUser(null)}
                className="w-full mt-4 px-4 py-2 bg-[#1e3c5c] text-white rounded-lg text-sm font-medium hover:bg-[#2a4a70] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Enhanced Stat Card Component
function StatCard({ title, value, subtitle, icon, color }) {
  const colors = {
    navy: {
      bg: 'bg-[#1e3c5c]/5',
      icon: 'bg-[#1e3c5c]',
      text: 'text-[#1e3c5c]'
    },
    gold: {
      bg: 'bg-[#c49a6c]/5',
      icon: 'bg-[#c49a6c]',
      text: 'text-[#c49a6c]'
    },
    teal: {
      bg: 'bg-[#2c5f5f]/5',
      icon: 'bg-[#2c5f5f]',
      text: 'text-[#2c5f5f]'
    },
    burgundy: {
      bg: 'bg-[#800020]/5',
      icon: 'bg-[#800020]',
      text: 'text-[#800020]'
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 ${colors[color].bg} rounded-lg`}>
          <div className={`${colors[color].text}`}>
            {icon}
          </div>
        </div>
        <span className={`text-xs font-medium ${colors[color].text}`}>Today</span>
      </div>
      <p className="text-2xl font-serif font-bold text-gray-900 mb-0.5">{value}</p>
      <p className="text-sm font-medium text-gray-700">{title}</p>
      <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}