"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getCaseById,
  updateCase,
  deleteCase,
} from "@/services/case.service";
import {
  getUpcomingHearings,
  createHearing,
} from "@/services/hearing.service";
import {
  uploadDocument,
  getCaseDocuments,
  downloadDocument,
  deleteDocument,
} from "@/services/document.service";

import StatusBadge from "@/components/StatusBadge";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function CaseDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [caseData, setCaseData] = useState(null);
  const [originalCaseData, setOriginalCaseData] = useState(null);
  const [hearings, setHearings] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [showHearingForm, setShowHearingForm] = useState(false);

  const [hearingForm, setHearingForm] = useState({
    hearing_date: "",
    hearing_time: "",
    notes: "",
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const caseResponse = await getCaseById(id);
        setCaseData(caseResponse);
        setOriginalCaseData(caseResponse);

        const allHearings = await getUpcomingHearings();
        setHearings(
          allHearings.filter((h) => h.case_id === Number(id))
        );

        await fetchDocuments();
      } catch (err) {
        setError(err?.message || "Failed to load case");
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchData();
  }, [id]);

  const fetchDocuments = async () => {
    try {
      const docs = await getCaseDocuments(id);
      setDocuments(docs);
    } catch (err) {
      setError(err?.message || "Failed to load documents");
    }
  };

  const handleChange = (e) => {
    setCaseData({
      ...caseData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await updateCase(id, caseData);
      setEditing(false);
      setOriginalCaseData(caseData);
    } catch (err) {
      setError(err?.message || "Update failed");
    }
  };

  const handleCancel = () => {
    setCaseData(originalCaseData);
    setEditing(false);
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this case?"
    );
    if (!confirmDelete) return;

    try {
      await deleteCase(id);
      router.push("/cases");
    } catch (err) {
      setError(err?.message || "Delete failed");
    }
  };

  const handleAddHearing = async (e) => {
    e.preventDefault();

    try {
      await createHearing({
        ...hearingForm,
        case_id: Number(id),
      });

      const refreshed = await getUpcomingHearings();
      setHearings(
        refreshed.filter((h) => h.case_id === Number(id))
      );

      setHearingForm({
        hearing_date: "",
        hearing_time: "",
        notes: "",
      });
      setShowHearingForm(false);
    } catch (err) {
      setError(err?.message || "Failed to add hearing");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      await uploadDocument(selectedFile, id);
      await fetchDocuments();
      setSelectedFile(null);
    } catch (err) {
      setError(err?.message || "Upload failed");
    }
  };

  const handleDeleteDocument = async (docId) => {
    if (!window.confirm("Are you sure you want to delete this document?")) return;

    try {
      await deleteDocument(docId);
      await fetchDocuments();
    } catch (err) {
      setError(err?.message || "Failed to delete document");
    }
  };

  // Format date for display
const formatDate = (dateString) => {
  if (!dateString) return "—";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-4 border-[#1e3c5c] border-t-[#c49a6c] rounded-full animate-spin"></div>
            <p className="text-[#1e3c5c] font-medium">Loading case details...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!caseData) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center px-4">
          <div className="text-center">
            <svg className="w-16 h-16 sm:w-20 sm:h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#1e3c5c] mb-2">Case Not Found</h2>
            <p className="text-sm sm:text-base text-gray-600 mb-4">The case you're looking for doesn't exist.</p>
            <button 
              onClick={() => router.push("/cases")}
              className="px-5 sm:px-6 py-2.5 bg-[#1e3c5c] text-white text-sm sm:text-base rounded-lg hover:bg-[#2a4a70] transition-colors"
            >
              Back to Cases
            </button>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#f8f5f0] py-4 sm:py-6 lg:py-8 px-3 sm:px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header with Back Button */}
          <div className="mb-5 sm:mb-6 lg:mb-8">
            <div className="flex items-center gap-3 mb-3">
              {/* Back Button */}
              <button
                onClick={() => router.back()}
                className="flex items-center justify-center w-9 h-9 bg-white rounded-lg border border-gray-200 text-gray-600 hover:bg-[#1e3c5c] hover:text-white transition-all duration-200 shadow-sm active:bg-[#1e3c5c] active:text-white touch-manipulation"
                aria-label="Go back"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              
              {/* Title and Case Number */}
              <div className="flex-1 min-w-0">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-serif font-bold text-[#1e3c5c] truncate">
                  {caseData.title}
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Case #{caseData.case_number || "N/A"}</p>
              </div>

              {/* Status Badge - Always Visible */}
              <div className="flex-shrink-0">
                {editing ? (
                  <select
                    name="status"
                    value={caseData.status}
                    onChange={handleChange}
                    className="text-xs sm:text-sm border border-[#1e3c5c] rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] bg-white text-[#1e3c5c] font-medium"
                  >
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                  </select>
                ) : (
                  <StatusBadge status={caseData.status} />
                )}
              </div>
            </div>

            {/* Edit/View Mode Toggle - Only shows when not editing */}
            {!editing && (
              <div className="flex justify-end mt-3">
                <button
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center px-4 py-2 bg-[#1e3c5c] text-white text-xs sm:text-sm rounded-lg hover:bg-[#2a4a70] transition-all shadow-sm"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Case
                </button>
              </div>
            )}
          </div>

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

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {/* Left Column - Case Details & Documents */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-5 lg:space-y-6">
              {/* Case Information Card */}
              <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden border border-gray-200">
                <div className="bg-[#1e3c5c] px-4 sm:px-5 py-3 sm:py-4">
                  <h2 className="text-sm sm:text-base font-semibold text-white flex items-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Case Information
                  </h2>
                </div>
                
                <div className="p-4 sm:p-5 lg:p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
                    {/* Court Type */}
                    <div>
                      <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">COURT TYPE</p>
                      {editing ? (
                        <input
                          name="court_type"
                          value={caseData.court_type || ""}
                          onChange={handleChange}
                          className="w-full text-xs sm:text-sm text-gray-900 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] bg-white"
                          placeholder="Enter court type"
                        />
                      ) : (
                        <p className="text-xs sm:text-sm text-gray-900">
                          {caseData.court_type || <span className="text-gray-400 italic">Not provided</span>}
                        </p>
                      )}
                    </div>

                    {/* Judge */}
                    <div>
                      <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">JUDGE</p>
                      {editing ? (
                        <input
                          name="judge_name"
                          value={caseData.judge_name || ""}
                          onChange={handleChange}
                          className="w-full text-xs sm:text-sm text-gray-900 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] bg-white"
                          placeholder="Enter judge name"
                        />
                      ) : (
                        <p className="text-xs sm:text-sm text-gray-900">
                          {caseData.judge_name || <span className="text-gray-400 italic">Not provided</span>}
                        </p>
                      )}
                    </div>

                    {/* Client Phone */}
                    <div>
                      <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">CLIENT PHONE</p>
                      {editing ? (
                        <input
                          name="client_phone"
                          value={caseData.client_phone || ""}
                          onChange={handleChange}
                          className="w-full text-xs sm:text-sm text-gray-900 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] bg-white"
                          placeholder="Enter client phone"
                        />
                      ) : (
                        <p className="text-xs sm:text-sm text-gray-900">
                          {caseData.client_phone || <span className="text-gray-400 italic">Not provided</span>}
                        </p>
                      )}
                    </div>

                    {/* Court Name */}
                    <div>
                      <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">COURT NAME</p>
                      {editing ? (
                        <input
                          name="court_name"
                          value={caseData.court_name || ""}
                          onChange={handleChange}
                          className="w-full text-xs sm:text-sm text-gray-900 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] bg-white"
                          placeholder="Enter court name"
                        />
                      ) : (
                        <p className="text-xs sm:text-sm text-gray-900">
                          {caseData.court_name || <span className="text-gray-400 italic">Not provided</span>}
                        </p>
                      )}
                    </div>

                    {/* Client Name */}
                    <div>
                      <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">CLIENT NAME</p>
                      {editing ? (
                        <input
                          name="client_name"
                          value={caseData.client_name || ""}
                          onChange={handleChange}
                          className="w-full text-xs sm:text-sm text-gray-900 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] bg-white"
                          placeholder="Enter client name"
                        />
                      ) : (
                        <p className="text-xs sm:text-sm text-gray-900">
                          {caseData.client_name || <span className="text-gray-400 italic">Not provided</span>}
                        </p>
                      )}
                    </div>

                    {/* Opponent */}
                    <div>
                      <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">OPPONENT</p>
                      {editing ? (
                        <input
                          name="opponent_name"
                          value={caseData.opponent_name || ""}
                          onChange={handleChange}
                          className="w-full text-xs sm:text-sm text-gray-900 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] bg-white"
                          placeholder="Enter opponent name"
                        />
                      ) : (
                        <p className="text-xs sm:text-sm text-gray-900">
                          {caseData.opponent_name || <span className="text-gray-400 italic">Not provided</span>}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Edit Mode Buttons - Only show when editing */}
                  {editing && (
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 sm:pt-5 mt-4 sm:mt-5 border-t border-gray-200">
                      <button
                        onClick={handleUpdate}
                        className="flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 bg-[#1e3c5c] text-white text-xs sm:text-sm rounded-lg hover:bg-[#2a4a70] transition-all shadow-sm"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Save Changes
                      </button>

                      <button
                        onClick={handleCancel}
                        className="flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 border border-gray-300 bg-white text-gray-700 text-xs sm:text-sm rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Documents Section - Always visible */}
              <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden border border-gray-200">
                <div className="bg-[#1e3c5c] px-4 sm:px-5 py-3 sm:py-4">
                  <h2 className="text-sm sm:text-base font-semibold text-white flex items-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Documents
                  </h2>
                </div>

                <div className="p-4 sm:p-5 lg:p-6">
                  {/* Upload Section */}
                  <div className="mb-4 sm:mb-5 bg-gray-50 rounded-lg p-3 sm:p-4 border-2 border-dashed border-gray-300">
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      <input
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files[0] || null)}
                        className="flex-1 w-full text-xs sm:text-sm text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#1e3c5c]/10 file:text-[#1e3c5c] hover:file:bg-[#1e3c5c]/20"
                      />
                      <button
                        onClick={handleUpload}
                        disabled={!selectedFile}
                        className={`flex items-center justify-center px-4 sm:px-5 py-2 text-xs sm:text-sm rounded-lg transition-all shadow-sm w-full sm:w-auto ${
                          selectedFile 
                            ? 'bg-[#1e3c5c] text-white hover:bg-[#2a4a70]' 
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Upload
                      </button>
                    </div>
                  </div>

                  {/* Documents List */}
                  {documents.length === 0 ? (
                    <div className="text-center py-6 sm:py-8">
                      <svg className="w-12 h-12 sm:w-14 sm:h-14 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m-5 7h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <p className="text-xs sm:text-sm text-gray-500">No documents uploaded yet</p>
                    </div>
                  ) : (
                    <div className="space-y-2 sm:space-y-3">
                      {documents.map((doc, index) => (
                        <div
                          key={doc.id}
                          className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-sm transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                              <div className="flex-shrink-0">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#1e3c5c]/10 rounded-lg flex items-center justify-center">
                                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                                  {doc.original_name || `Document ${index + 1}`}
                                </p>
                                <p className="text-[10px] sm:text-xs text-gray-500">
                                  Uploaded: {formatDate(doc.uploaded_at)}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => downloadDocument(doc.id)}
                                className="flex items-center px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 text-gray-700 text-xs sm:text-sm rounded-lg hover:bg-gray-200 transition-colors"
                                title="Download document"
                              >
                                <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                Download
                              </button>
                              <button
                                onClick={() => handleDeleteDocument(doc.id)}
                                className="flex items-center px-3 sm:px-4 py-1.5 sm:py-2 bg-red-50 text-red-600 text-xs sm:text-sm rounded-lg hover:bg-red-100 transition-colors border border-red-200"
                                title="Delete document"
                              >
                                <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Hearings */}
            <div className="space-y-4 sm:space-y-5 lg:space-y-6">
              {/* Schedule Hearing */}
              <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden border border-gray-200">
                <div className="bg-[#1e3c5c] px-4 sm:px-5 py-3 sm:py-4">
                  <h2 className="text-sm sm:text-base font-semibold text-white flex items-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Schedule Hearing
                  </h2>
                </div>
                <div className="p-4 sm:p-5">
                  {!showHearingForm ? (
                    <button
                      onClick={() => setShowHearingForm(true)}
                      className="w-full flex items-center justify-center px-4 py-3 bg-[#1e3c5c] text-white text-xs sm:text-sm rounded-lg hover:bg-[#2a4a70] transition-all shadow-sm"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      + Add New Hearing
                    </button>
                  ) : (
                    <form onSubmit={handleAddHearing} className="space-y-3 sm:space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Date</label>
                        <input
                          type="date"
                          value={hearingForm.hearing_date}
                          onChange={(e) => setHearingForm({ ...hearingForm, hearing_date: e.target.value })}
                          className="w-full text-xs sm:text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c]"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Time</label>
                        <input
                          type="time"
                          value={hearingForm.hearing_time}
                          onChange={(e) => setHearingForm({ ...hearingForm, hearing_time: e.target.value })}
                          className="w-full text-xs sm:text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c]"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Notes</label>
                        <textarea
                          value={hearingForm.notes}
                          onChange={(e) => setHearingForm({ ...hearingForm, notes: e.target.value })}
                          rows="2"
                          className="w-full text-xs sm:text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c]"
                          placeholder="Add hearing notes..."
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="flex-1 px-4 py-2 bg-[#1e3c5c] text-white text-xs sm:text-sm rounded-lg hover:bg-[#2a4a70] transition-all shadow-sm"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowHearingForm(false)}
                          className="px-4 py-2 border border-gray-300 bg-white text-gray-700 text-xs sm:text-sm rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* Upcoming Hearings */}
              <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden border border-gray-200">
                <div className="bg-[#1e3c5c] px-4 sm:px-5 py-3 sm:py-4">
                  <h2 className="text-sm sm:text-base font-semibold text-white flex items-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Upcoming Hearings
                  </h2>
                </div>

                <div className="p-4 sm:p-5">
                  {hearings.length === 0 ? (
                    <div className="text-center py-6">
                      <svg className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-xs sm:text-sm text-gray-500">No hearings scheduled</p>
                    </div>
                  ) : (
                    <div className="space-y-2 sm:space-y-3">
                      {hearings.map((hearing) => (
                        <div
                          key={hearing.id}
                          className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-sm transition-all"
                        >
                          <div className="flex items-start space-x-2 sm:space-x-3">
                            <div className="flex-shrink-0">
                              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#1e3c5c]/10 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </div>
                            </div>
                            <div className="flex-1">
                              <p className="text-xs sm:text-sm font-medium text-gray-900">
                                {new Date(hearing.hearing_date).toLocaleDateString('en-US', {
                                  weekday: 'short',
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </p>
                              <p className="text-[10px] sm:text-xs text-[#1e3c5c] font-medium">
                                {hearing.hearing_time}
                              </p>
                              {hearing.notes && (
                                <p className="text-[10px] sm:text-xs text-gray-600 mt-1 sm:mt-2 border-t border-gray-200 pt-1 sm:pt-2">
                                  {hearing.notes}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Delete Action - Separate from Edit */}
              {!editing && (
                <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200">
                  <h3 className="text-sm sm:text-base font-semibold text-red-600 mb-3 sm:mb-4">Danger Zone</h3>
                  <button
                    onClick={handleDelete}
                    className="w-full flex items-center justify-center px-4 py-2.5 sm:py-3 bg-red-600 text-white text-xs sm:text-sm rounded-lg hover:bg-red-700 transition-all shadow-sm"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete Case
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}