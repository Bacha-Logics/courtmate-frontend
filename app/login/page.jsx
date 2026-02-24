"use client";

import { useState } from "react";
import { requestOtp, verifyOtp } from "@/services/auth.service";
import { saveToken } from "@/utils/token";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("phone");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [debugOtp, setDebugOtp] = useState("");

  const router = useRouter();

  const handleRequestOtp = async () => {
    if (!phone.trim()) {
      setError("Phone number is required");
      return;
    }

    // Basic phone validation (Pakistan format)
    const phoneRegex = /^03[0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
      setError("Please enter a valid Pakistani phone number (03XXXXXXXXX)");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await requestOtp(phone);

      // 🔥 Show OTP for MVP testing
      if (response && response.otp) {
        setDebugOtp(response.otp);
        setOtp(response.otp); // auto-fill for testing
      }

      setStep("otp");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setError("OTP is required");
      return;
    }

    if (otp.length !== 6) {
      setError("OTP must be 6 digits");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await verifyOtp(phone, otp);

      saveToken(response.access_token);

      // Save user data for later use
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
      }

      // Role based redirect
      if (response.user?.is_admin) {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToPhone = () => {
    setStep("phone");
    setOtp("");
    setDebugOtp("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Small Stars Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Star pattern overlay */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 2l3.5 7.5 8 .5-6 5.5 2 8-7.5-4-7.5 4 2-8-6-5.5 8-.5L15 2z' fill='%23c49a6c' fill-opacity='0.3' /%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px'
          }}
        />
        
        {/* Additional scattered stars */}
        <div className="absolute top-10 left-10 w-2 h-2 bg-[#c49a6c]/20 rounded-full"></div>
        <div className="absolute top-20 right-20 w-3 h-3 bg-[#c49a6c]/20 rounded-full"></div>
        <div className="absolute bottom-10 left-20 w-2 h-2 bg-[#c49a6c]/20 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-4 h-4 bg-[#c49a6c]/20 rounded-full"></div>
        <div className="absolute top-1/2 left-5 w-1.5 h-1.5 bg-[#c49a6c]/20 rounded-full"></div>
        <div className="absolute top-1/3 right-5 w-2.5 h-2.5 bg-[#c49a6c]/20 rounded-full"></div>
      </div>

      {/* Professional Legal Pattern Background (subtle) */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 10 L50 30 L30 50 L10 30 Z' stroke='%231e3c5c' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Main Login Container */}
      <div className="relative w-full max-w-md z-10">
        {/* Decorative Corner Elements */}
        <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-[#1e3c5c]/20 rounded-tl-2xl"></div>
        <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-[#1e3c5c]/20 rounded-br-2xl"></div>
        
        {/* Main Card */}
        <div className="relative bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden backdrop-blur-sm bg-white/95">
          {/* Header with Logo - Exactly as specified */}
          <div className="px-6 py-8 text-center border-b border-gray-100">
            <div className="flex items-center justify-center mb-4">
              {/* Logo - Scales of Justice (exact copy from your code) */}
              <div className="relative">
                <div className="w-16 h-16 bg-[#1e3c5c] rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-[#c49a6c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                {/* Small decorative star above logo */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#c49a6c] rounded-full flex items-center justify-center text-[10px] text-white shadow-sm">
                  ✦
                </div>
              </div>
            </div>
            
            <h1 className="text-3xl font-serif font-bold text-[#1e3c5c] mb-2">Courtmate</h1>
            <p className="text-gray-500 text-sm font-light tracking-wide">
              Secure Access to Legal Case Management
            </p>
          </div>

          {/* Form Section */}
          <div className="p-6 sm:p-8">
            {/* Error Message */}
            {error && (
              <div className="mb-5 bg-red-50 border-l-4 border-red-500 p-3 rounded-lg">
                <div className="flex items-start">
                  <svg className="w-4 h-4 text-red-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-red-700">{error}</p>
                </div>
              </div>
            )}

            {step === "phone" ? (
              /* Phone Number Step */
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-gray-600 uppercase tracking-wider">
                    Phone Number
                  </label>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1e3c5c] to-[#2a4a70] rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="03XXXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] transition-all text-sm"
                        maxLength={11}
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Enter your registered mobile number</p>
                </div>

                <button
                  onClick={handleRequestOtp}
                  disabled={loading}
                  className="w-full bg-[#1e3c5c] hover:bg-[#2a4a70] text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Request OTP</span>
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            ) : (
              /* OTP Verification Step */
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Verification Code
                    </label>
                    <button
                      onClick={handleBackToPhone}
                      className="text-xs text-[#1e3c5c] hover:text-[#2a4a70] transition-colors font-medium"
                    >
                      Change number
                    </button>
                  </div>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1e3c5c] to-[#2a4a70] rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="6-digit code"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        maxLength={6}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#1e3c5c] focus:border-[#1e3c5c] transition-all text-center text-lg tracking-widest"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Enter the 6-digit code sent to {phone}</p>
                </div>

                {/* 🔥 DEBUG OTP DISPLAY - Styled to match your theme */}
                {debugOtp && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-yellow-200 rounded-full flex items-center justify-center">
                        <span className="text-yellow-700 text-xs">!</span>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-yellow-800">Test OTP (Development Mode)</p>
                        <p className="text-lg font-bold text-yellow-700 tracking-wider">{debugOtp}</p>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  className="w-full bg-[#1e3c5c] hover:bg-[#2a4a70] text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify & Login</span>
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </button>

                {/* Resend OTP option */}
                <div className="text-center">
                  <button
                    onClick={handleRequestOtp}
                    className="text-xs text-gray-400 hover:text-[#1e3c5c] transition-colors"
                  >
                    Didn't receive code? Resend
                  </button>
                </div>
              </div>
            )}

            {/* Footer Note with Star */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-center text-gray-400 flex items-center justify-center">
                <span className="text-[#c49a6c] mr-1">✦</span>
                Protected by end-to-end encryption
                <span className="text-[#c49a6c] ml-1">✦</span>
              </p>
            </div>
          </div>
        </div>

        {/* Legal Footer with Stars */}
        <p className="text-xs text-center text-gray-400 mt-6 flex items-center justify-center gap-2">
          <span className="text-[#c49a6c]">✧</span>
          © {new Date().getFullYear()} Courtmate • Your Legal Platform
          <span className="text-[#c49a6c]">✧</span>
        </p>
      </div>
    </div>
  );
}