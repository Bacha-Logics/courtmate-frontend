"use client";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useState, useEffect } from "react";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      // Auto close sidebar on mobile when resizing from desktop to mobile
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0] relative">
        {/* Mobile Menu Overlay */}
        {sidebarOpen && isMobile && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar - Responsive */}
        <div className={`
          fixed left-0 top-0 h-full z-50 transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:w-72 w-64
        `}>
          <Sidebar onClose={() => setSidebarOpen(false)} isMobile={isMobile} />
        </div>

        {/* Main Content */}
        <div className={`
          min-h-screen flex flex-col transition-all duration-300
          ${sidebarOpen && !isMobile ? 'lg:ml-72' : 'ml-0'}
        `}>
          {/* Topbar with Menu Toggle */}
          <div className="sticky top-0 z-30 bg-white border-b border-gray-200">
            <Topbar 
              onMenuClick={toggleSidebar} 
              sidebarOpen={sidebarOpen}
              isMobile={isMobile}
            />
          </div>

          {/* Main Content Area */}
          <main className="flex-1 relative">
            {/* Subtle Pattern Background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02]" 
                 style={{
                   backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 10 L50 30 L30 50 L10 30 Z' stroke='%231e3c5c' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")`,
                   backgroundSize: '40px 40px'
                 }} 
            />
            
            {/* Content Container */}
            <div className="relative z-10 px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
              <div className="max-w-7xl mx-auto animate-fadeIn">
                {children}
              </div>
            </div>
          </main>

          {/* Footer - Mobile Optimized */}
          <footer className="bg-white border-t border-gray-200 py-2 sm:py-3 px-4 sm:px-6 text-[10px] sm:text-xs text-gray-400">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
              <span className="text-center sm:text-left">© 2026 Court Management System. All rights reserved.</span>
              <span className="text-[#1e3c5c] font-medium">v1.0</span>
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
        .animate-fadeIn { 
          animation: fadeIn 0.3s ease-out; 
        }
        
        /* Custom Scrollbar - Mobile Optimized */
        ::-webkit-scrollbar { 
          width: 6px; 
          height: 6px; 
        }
        ::-webkit-scrollbar-track { 
          background: #f1f1f1; 
          border-radius: 10px; 
        }
        ::-webkit-scrollbar-thumb { 
          background: #cbd5e1; 
          border-radius: 10px; 
        }
        ::-webkit-scrollbar-thumb:hover { 
          background: #94a3b8; 
        }
        
        /* Mobile Scrollbar - Thinner */
        @media (max-width: 640px) {
          ::-webkit-scrollbar { 
            width: 4px; 
            height: 4px; 
          }
        }
        
        /* Smooth Scrolling */
        * { 
          scroll-behavior: smooth; 
        }
        
        /* Better Touch Targets on Mobile */
        @media (max-width: 768px) {
          button, a {
            min-height: 44px;
            min-width: 44px;
          }
        }
        
        /* Selection Style */
        ::selection {
          background: rgba(30, 60, 92, 0.2);
          color: #1e3c5c;
        }
      `}</style>
    </ProtectedRoute>
  );
}