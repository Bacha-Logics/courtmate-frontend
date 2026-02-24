"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);

  useEffect(() => {
    // Format the current date
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    setCurrentDate(formattedDate);
  }, []);

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      // Clear auth tokens/storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('userPhone');
      sessionStorage.clear();
      
      // Redirect to login
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLogoutLoading(false);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Left Side - Logo and Title */}
          <div className="flex items-center gap-3">
            {/* Logo - Home Icon */}
            <div className="relative">
              <div className="w-10 h-10 bg-[#1e3c5c] rounded-lg flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-[#c49a6c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#c49a6c] rounded-full border-2 border-white"></div>
            </div>

            {/* Title and Welcome */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1e3c5c] leading-tight">
                Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 flex items-center gap-1">
                <svg className="w-3 h-3 text-[#c49a6c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Welcome back
              </p>
            </div>
          </div>

          {/* Right Side - Date and Sign Out Button */}
          <div className="flex items-center gap-4">
            {/* Date - Hidden on mobile */}
            <div className="hidden md:flex items-center gap-2 text-sm bg-[#f8f5f0] px-4 py-2 rounded-lg">
              <svg className="w-4 h-4 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-600">{currentDate}</span>
            </div>

            {/* Sign Out Button */}
            <button
              onClick={handleLogout}
              disabled={logoutLoading}
              className="inline-flex items-center px-4 py-2 bg-[#1e3c5c] hover:bg-[#2a4a70] text-white rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm text-sm"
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
        </div>

        {/* Mobile Date - Shows below on mobile */}
        <div className="md:hidden mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-3 h-3 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xs text-gray-600">{currentDate}</span>
            </div>
            <span className="text-xs text-[#1e3c5c] font-medium">Court Management</span>
          </div>
        </div>
      </div>
    </header>
  );
}