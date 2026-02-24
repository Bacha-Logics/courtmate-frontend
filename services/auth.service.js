// services/auth.service.js

import { apiRequest } from "./api";

/**
 * Request OTP
 * Backend expects:
 * {
 *   phone: "03123456789"
 * }
 */
export async function requestOtp(phone) {
  try {
    const response = await apiRequest(
      "/auth/request-otp",
      "POST",
      { phone: phone }
    );

    return response;
  } catch (error) {
    throw error;
  }
}

/**
 * Verify OTP and receive JWT
 * Backend expects:
 * {
 *   phone: "03123456789",
 *   otp: "1234"
 * }
 */
export async function verifyOtp(phone, otp) {
  try {
    const response = await apiRequest(
      "/auth/verify-otp",
      "POST",
      {
        phone: phone,
        otp: otp,
      }
    );

    return response;
  } catch (error) {
    throw error;
  }
}
