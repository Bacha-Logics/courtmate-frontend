"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { createCase } from "@/services/case.service";

export default function CreateCasePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    case_number: "",
    court_type: "",
    court_name: "",
    judge_name: "",
    client_name: "",
    client_phone: "",
    opponent_name: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Case title is required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createCase(form);

      router.push("/cases");
    } catch (err) {
      setError(err?.message || "Failed to create case");
    } finally {
      setLoading(false);
    }
  };

  // Field configuration with icons and placeholders
  const fields = [
    {
      name: "title",
      label: "Case Title",
      type: "text",
      placeholder: "e.g., Smith vs Johnson Property Dispute",
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
      required: true,
      colSpan: "full"
    },
    {
      name: "case_number",
      label: "Case Number",
      type: "text",
      placeholder: "e.g., CV-2024-0123",
      icon: "M7 20l4-16m2 16l4-16M6 9h14M4 15h14",
      colSpan: "half"
    },
    {
      name: "court_type",
      label: "Court Type",
      type: "text",
      placeholder: "e.g., District Court, High Court",
      icon: "M3 6l3-3m0 0l3 3m-3-3v12m0 0l-3 3m3-3h12M21 6l-3-3m0 0l-3 3m3-3v12m0 0l3 3m-3-3H3",
      colSpan: "half"
    },
    {
      name: "court_name",
      label: "Court Name",
      type: "text",
      placeholder: "e.g., Manhattan Supreme Court",
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
      colSpan: "half"
    },
    {
      name: "judge_name",
      label: "Judge Name",
      type: "text",
      placeholder: "e.g., Hon. Sarah Johnson",
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
      colSpan: "half"
    },
    {
      name: "client_name",
      label: "Client Name",
      type: "text",
      placeholder: "e.g., John Smith",
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
      colSpan: "half"
    },
    {
      name: "client_phone",
      label: "Client Phone",
      type: "tel",
      placeholder: "e.g., (555) 123-4567",
      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
      colSpan: "half"
    },
    {
      name: "opponent_name",
      label: "Opponent Name",
      type: "text",
      placeholder: "e.g., Jane Johnson",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      colSpan: "half"
    }
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0] py-4 sm:py-6 lg:py-8 px-3 sm:px-4 lg:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header with Back Button - Mobile Optimized */}
          <div className="mb-5 sm:mb-6 lg:mb-8">
            <div className="flex items-center gap-3 mb-3">
              {/* Back Button - Touch friendly */}
              <button
                onClick={() => router.back()}
                className="flex items-center justify-center w-9 h-9 bg-white rounded-lg border border-gray-200 text-gray-600 hover:bg-[#1e3c5c] hover:text-white transition-all duration-200 shadow-sm active:bg-[#1e3c5c] active:text-white touch-manipulation"
                aria-label="Go back"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              
              {/* Title */}
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#1e3c5c]">
                Create New Case
              </h1>
            </div>
            
            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-gray-600 ml-12 sm:ml-12">
              Fill in the details below to create a new case
            </p>
          </div>

          {/* Main Form */}
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md overflow-hidden border border-gray-200">
            {/* Form Header */}
            <div className="bg-[#1e3c5c] px-4 sm:px-5 lg:px-6 py-3 sm:py-4">
              <h2 className="text-base sm:text-lg font-semibold text-white flex items-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Case Information
              </h2>
              <p className="text-[10px] sm:text-xs text-blue-200 mt-1 ml-6 sm:ml-7">
                All fields marked with * are required
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-5 lg:p-6">
              {/* Error Message */}
              {error && (
                <div className="mb-4 sm:mb-5 bg-red-50 border-l-4 border-red-500 p-3 sm:p-4 rounded-lg">
                  <div className="flex items-start">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-xs sm:text-sm text-red-700">{error}</p>
                  </div>
                </div>
              )}

              {/* Form Fields Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
                {fields.map((field) => (
                  <div 
                    key={field.name} 
                    className={field.colSpan === "full" ? "sm:col-span-2" : ""}
                  >
                    <label 
                      htmlFor={field.name}
                      className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                    >
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
                        <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={field.icon} />
                        </svg>
                      </div>
                      
                      <input
                        id={field.name}
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="block w-full pl-7 sm:pl-10 pr-3 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-900 placeholder-gray-400 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] transition-colors bg-white hover:bg-white focus:bg-white"
                      />
                    </div>

                    {/* Character count or hint */}
                    {field.name === "client_phone" && (
                      <p className="mt-1 text-[10px] sm:text-xs text-gray-400">
                        Format: (555) 123-4567
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Form Actions - Stack on mobile */}
              <div className="mt-5 sm:mt-6 lg:mt-8 pt-4 sm:pt-5 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 inline-flex justify-center items-center px-4 sm:px-5 py-2.5 sm:py-3 bg-[#1e3c5c] text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-[#2a4a70] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1e3c5c] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating...
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Create Case
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => router.push("/cases")}
                    className="flex-1 inline-flex justify-center items-center px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-300 bg-white text-gray-700 text-xs sm:text-sm font-medium rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all shadow-sm touch-manipulation"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Cancel
                  </button>
                </div>

                {/* Additional Help Text */}
                <p className="text-center text-[10px] sm:text-xs text-gray-400 mt-3 sm:mt-4">
                  You can add documents and schedule hearings after creating the case
                </p>
              </div>
            </form>
          </div>

          {/* Quick Tips Card - Mobile Optimized */}
          <div className="mt-4 sm:mt-5 lg:mt-6 bg-[#1e3c5c]/5 rounded-lg p-3 sm:p-4 border border-[#1e3c5c]/20">
            <div className="flex items-start space-x-2 sm:space-x-3">
              <div className="flex-shrink-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-medium text-[#1e3c5c]">Quick Tips</h3>
                <ul className="mt-1 text-[10px] sm:text-xs text-gray-600 list-disc list-inside space-y-0.5">
                  <li>Case title should clearly identify the matter</li>
                  <li>Include the full case number if available</li>
                  <li>Client phone number helps with quick communication</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}