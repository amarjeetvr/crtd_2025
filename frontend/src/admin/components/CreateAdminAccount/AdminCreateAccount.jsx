import React, { useState } from "react";
import axios from "axios";

export default function AdminCreateAccount() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    designation: "",
    accountType: "Super-Admin",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [loading, setLoading] = useState(false); 
  const [loadingSubmit, setLoadingSubmit] = useState(false); 
  const [otpToken, setOtpToken] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  // Handle account creation request
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Frontend validation before sending request
    if (!formData.fullName || !formData.email || !formData.password) {
      return setError("All required fields must be filled.");
    }

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match.");
    }

    try {
      setLoadingSubmit(true);
      const res = await axios.post("/api/admin/registerAdmin", formData);
      if (res.data.success) {
        setShowOtpPopup(true);
        if (res.data.otpToken) {
          setOtpToken(res.data.otpToken);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoadingSubmit(false);
    }
  };

  // Handle OTP verification
  const handleOtpVerify = async () => {
    if (!otp || otp.length !== 6) {
      return setError("Enter a valid 6-digit OTP.");
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "/api/admin/verifyAdminOtp",
        {
          otp,
        },
        {
          headers: {
            "Authorization": `Bearer ${otpToken}`
          }
        }
      );

      if (res.data.success) {
        setSuccess("✅ Account created successfully!");
        setShowOtpPopup(false);
        setFormData({
          fullName: "",
          email: "",
          designation: "",
          accountType: "Super-Admin",
          password: "",
          confirmPassword: "",
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP or validation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded-xl bg-white">
      <h2 className="text-xl font-bold mb-4">Create Admin Account</h2>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      {success && <p className="text-green-500 mb-2">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email ID"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="designation"
          placeholder="Designation"
          value={formData.designation}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

         <select
         name="accountType"
       value={formData.accountType}
        onChange={handleChange}
        className="w-full border p-2 rounded appearance-none"
       >
       <option>Super Admin</option>
         </select>

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          disabled={loadingSubmit} 
         className={`w-full py-2 rounded text-white ${
         loadingSubmit
         ? "bg-gray-400 cursor-not-allowed"
         : "bg-blue-600 hover:bg-blue-700"
          }`}
     >
          {loadingSubmit ? "Creating..." : "Create Account"} 
        </button>
      </form>

      {/* OTP POPUP */}
      {showOtpPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-40">
          <div className="bg-blue-100 p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-bold mb-3">Enter OTP</h3>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength="6"
              placeholder="6-digit OTP"
              className="w-full border p-2 rounded mb-3"
            />
            <button
            type="button"
              onClick={handleOtpVerify}
              disabled={loading} 
              className={`w-full py-2 rounded text-white ${
               loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
               }`}
                >
               {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
