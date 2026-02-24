"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getReminders, deleteReminder } from "@/services/reminderService";
import ProtectedRoute from "@/components/ProtectedRoute";

interface Reminder {
  id: number;
  type: string;
  remind_at: string;
  is_sent: boolean;
  retry_count: number;
  max_retries: number;
  case?: {
    title?: string;
    case_number?: string;
  };
  hearing?: {
    hearing_date?: string;
    hearing_time?: string;
  };
}

const formatType = (type: string) => {
  switch (type) {
    case "1_day_before":
      return "1 Day Before Hearing";
    case "2_hours_before":
      return "2 Hours Before Hearing";
    case "after_hearing":
      return "After Hearing Follow-up";
    default:
      return type;
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "1_day_before":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      );
    case "2_hours_before":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "after_hearing":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      );
    default:
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      );
  }
};

export default function RemindersPage() {
  const router = useRouter();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [status, setStatus] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReminders = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getReminders(status);
      setReminders(data || []);
    } catch (err: unknown) {
  if (err instanceof Error) {
    setError(err.message);
     } else {
     setError("Failed to load reminders");
   }
   console.error(err);
  } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReminders();
  }, [status]);

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this reminder?")) {
      try {
        await deleteReminder(id);
        loadReminders();
      } catch (err: unknown) {
  if (err instanceof Error) {
    setError(err.message);
  } else {
    setError("Failed to delete reminder");
  }
}
    }
  };

  const handleBack = () => {
    router.back();
  };

  // Format date
  const formatDateTime = (dateString: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Get status badge
  const getStatusBadge = (reminder: Reminder) => {
    const isFailed = !reminder.is_sent && reminder.retry_count >= reminder.max_retries;
    
    if (isFailed) {
      return {
        label: "Failed",
        className: "bg-red-100 text-red-700 border-red-200"
      };
    } else if (reminder.is_sent) {
      return {
        label: "Sent",
        className: "bg-green-100 text-green-700 border-green-200"
      };
    } else {
      return {
        label: "Pending",
        className: "bg-yellow-100 text-yellow-700 border-yellow-200"
      };
    }
  };

  // Get card border color
  const getCardBorder = (reminder: Reminder) => {
    const isFailed = !reminder.is_sent && reminder.retry_count >= reminder.max_retries;
    
    if (isFailed) {
      return "border-red-200 hover:border-red-300";
    } else if (reminder.is_sent) {
      return "border-green-200 hover:border-green-300";
    } else {
      return "border-gray-200 hover:border-[#1e3c5c]";
    }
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
            <p className="text-[#1e3c5c] font-medium mt-4">Loading reminders...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const pendingCount = reminders.filter(r => !r.is_sent && r.retry_count < r.max_retries).length;
  const sentCount = reminders.filter(r => r.is_sent).length;
  const failedCount = reminders.filter(r => !r.is_sent && r.retry_count >= r.max_retries).length;
  const totalCount = reminders.length;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header with Back Button */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={handleBack}
                className="flex items-center justify-center w-10 h-10 bg-white rounded-xl border border-gray-200 text-gray-600 hover:bg-[#1e3c5c] hover:text-white transition-all duration-200 shadow-sm"
                aria-label="Go back"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1e3c5c]">Reminders</h1>
                <p className="text-sm text-gray-500 mt-1">Manage your scheduled reminders</p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              <div className="bg-[#1e3c5c] rounded-lg p-3 shadow-md">
                <p className="text-white/80 text-xs">Total</p>
                <p className="text-xl font-bold text-white mt-1">{totalCount}</p>
              </div>
              <div className="bg-yellow-600 rounded-lg p-3 shadow-md">
                <p className="text-white/80 text-xs">Pending</p>
                <p className="text-xl font-bold text-white mt-1">{pendingCount}</p>
              </div>
              <div className="bg-green-600 rounded-lg p-3 shadow-md">
                <p className="text-white/80 text-xs">Sent</p>
                <p className="text-xl font-bold text-white mt-1">{sentCount}</p>
              </div>
              <div className="bg-red-600 rounded-lg p-3 shadow-md">
                <p className="text-white/80 text-xs">Failed</p>
                <p className="text-xl font-bold text-white mt-1">{failedCount}</p>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-3 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-4">
              {["pending", "sent", "failed"].map((s) => {
                const count = s === "pending" ? pendingCount : s === "sent" ? sentCount : failedCount;
                return (
                  <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-all
                      ${status === s
                        ? 'bg-[#1e3c5c] text-white shadow-md'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                      }
                    `}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                    {count > 0 && <span className="ml-1 text-xs opacity-80">({count})</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reminders Grid */}
          {reminders.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <div className="bg-[#1e3c5c]/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-lg font-serif font-semibold text-[#1e3c5c] mb-2">No reminders found</h3>
              <p className="text-sm text-gray-500">
                {status === "pending" ? "No pending reminders at the moment" : 
                 status === "sent" ? "No sent reminders to display" : 
                 "No failed reminders"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reminders.map((reminder) => {
                const isFailed = !reminder.is_sent && reminder.retry_count >= reminder.max_retries;
                const statusBadge = getStatusBadge(reminder);
                const cardBorder = getCardBorder(reminder);

                return (
                  <div
                    key={reminder.id}
                    className={`bg-white rounded-xl border ${cardBorder} hover:shadow-lg transition-all duration-200 overflow-hidden group`}
                  >
                    {/* Status Bar */}
                    <div className={`h-1.5 ${
                      isFailed ? 'bg-red-500' : reminder.is_sent ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></div>
                    
                    <div className="p-4">
                      {/* Header with Type and Status */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-[#1e3c5c]/10 rounded-lg flex items-center justify-center text-[#1e3c5c]">
                            {getTypeIcon(reminder.type)}
                          </div>
                          <div>
                            <span className="text-xs font-medium text-gray-400 uppercase">Type</span>
                            <p className="text-sm font-medium text-gray-800">
                              {formatType(reminder.type)}
                            </p>
                          </div>
                        </div>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full border ${statusBadge.className}`}>
                          {statusBadge.label}
                        </span>
                      </div>

                      {/* Date and Time */}
                      <div className="bg-gray-50 rounded-lg p-3 mb-3">
                        <div className="flex items-center text-gray-700">
                          <span className="mr-2">⏰</span>
                          <span className="text-sm text-gray-700">{formatDateTime(reminder.remind_at)}</span>
                        </div>
                      </div>

                      {/* Retry Info */}
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">
                          Retry: {reminder.retry_count}/{reminder.max_retries}
                        </span>
                        {isFailed && (
                          <span className="text-red-600 font-medium">Max retries exceeded</span>
                        )}
                      </div>

                      {/* Progress Bar for retries */}
                      <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            isFailed ? 'bg-red-500' : reminder.is_sent ? 'bg-green-500' : 'bg-[#1e3c5c]'
                          }`}
                          style={{ width: `${(reminder.retry_count / reminder.max_retries) * 100}%` }}
                        ></div>
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(reminder.id)}
                        className="w-full mt-4 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium rounded-lg transition-colors border border-red-200 flex items-center justify-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete Reminder
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}