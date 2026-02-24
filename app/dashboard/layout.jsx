"use client";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Sidebar - Fixed */}
        <div className="fixed left-0 top-0 h-full w-72 z-30">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 ml-72 min-h-screen flex flex-col">
          <div className="sticky top-0 z-20">
            <Topbar />
          </div>

          <main className="flex-1 p-6 lg:p-8 overflow-auto">
            <div className="fixed inset-0 pointer-events-none opacity-20" 
                 style={{
                   backgroundImage: `radial-gradient(circle at 1px 1px, #9ca3af 1px, transparent 0)`,
                   backgroundSize: '40px 40px'
                 }} 
            />
            
            <div className="relative z-10 max-w-7xl mx-auto animate-fadeIn">
              {children}
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 py-3 px-6 text-xs text-gray-400">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <span>© 2026 Court Management System. All rights reserved.</span>
              <span>v1.0</span>
            </div>
          </footer>
        </div>
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        * { scroll-behavior: smooth; }
      `}</style>
    </ProtectedRoute>
  );
}