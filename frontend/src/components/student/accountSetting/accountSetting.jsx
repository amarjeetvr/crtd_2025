import React, { useState, useEffect } from "react";
import { Eye, EyeOff, Calendar, Lock } from "lucide-react";
import axios from "../../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import CareerGuidanceNavbar from "../../studentSideNavBar";
import { PasswordVisibilityToggle } from "../../crtd_website_page/loginAndSignUp/components/common/PasswordVisibilityToggle";
import ProfileCompletion from "../personalDetails/profileComplete";

const AccountSettings = () => {
  const navigate = useNavigate();
  const [isUpdating, setIsUpdating] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [passwordErrors, setPasswordErrors] = useState({});
  const [activeState, setActiveState] = useState("Inactive");
  const [validDate, setValidDate] = useState();
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false); 

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedActiveState = localStorage.getItem("membershipStatus");
    if (storedActiveState) {
      try {
        const parsed = JSON.parse(storedActiveState);
        setActiveState(parsed.status);
      } catch (e) {
        console.error("Failed to parse membershipStatus:", e);
      }
    } else {
      console.log("No membershipStatus found in localStorage.");
    }

    if (storedUser) {
      setUser({
        name: storedUser.fullName || "User",
        email: storedUser.email || "user@example.com",
        phone: storedUser.phone || "userPhoneNumber",
      });
    }
  }, []);

  // Adding the CustomModal component inside your AccountSettings component
  const CustomModal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
      <div
        className="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50"
        style={{
          backdropFilter: 'blur(3px)',
          WebkitBackdropFilter: 'blur(3px)',
        }}
      >
        <div className="bg-white rounded-lg shadow-lg p-6 w-96">
          {children}
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>
      </div>
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    // Only fetch membership if user email is present
    if (!user.email || user.email === "user@example.com") return;
    const fetchMembership = async () => {
      try {
        const res = await axios.get(`/api/user/membership?email=${user.email}`);
        const createdAt = res.data.createdAt;
        const createdDate = new Date(createdAt);
        createdDate.setFullYear(createdDate.getFullYear() + 1);
        const year = createdDate.getFullYear();
        const month = String(createdDate.getMonth() + 1).padStart(2, "0");
        const day = String(createdDate.getDate()).padStart(2, "0");
        const expiryDate = `${year}-${month}-${day}`;
        setValidDate(expiryDate);
      } catch (err) {
        console.error("Error fetching membership:", err);
      }
    };
    fetchMembership();
  }, [user.email]);

  const handleUpdatePassword = async () => {
    // Validate new password and confirm password
    const errors = {};
    if(!currentPassword.trim()) {
      errors.currentPassword = "Current password is required";
    }
    if (!newPassword.trim()) {
      errors.newPassword = "Password is required";
    } else if (
      !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/.test(newPassword)
    ) {
      errors.newPassword = "Password must be at least 8 characters and include letters, numbers, and symbols";
    }
    if (!confirmPassword.trim()) {
      errors.confirmPassword = "Please confirm your password";
    } else if (newPassword !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }
    setPasswordErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      const response = await axios.post(
        "/api/users/change-password",
        {
          currentPassword,
          newPassword,
          confirmPassword,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (currentPassword === newPassword) {
        setErrorMessage("New password must be different from current password");
        setSuccessMessage("");
        setTimeout(() => setErrorMessage(""), 3000);
        return;
      }
      setSuccessMessage(response.data.message);
      setErrorMessage("");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordErrors({});
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || "Something went wrong");
      setSuccessMessage("");
      setTimeout(() => setErrorMessage(""), 3000);
    }
  };

  const isUnlocked = JSON.parse(localStorage.getItem("unlock")) === true;

  return (
    <div className="w-full min-h-screen bg-white md:flex ml-[-1px]">
      <div className="md:w-72 w-full">
        <CareerGuidanceNavbar />
      </div>
      <div className="w-full md:w-[78%] md:pl-10 md:mr-8 md:ml-5 px-4 md:px-0 py-4 overflow-y-auto flex-1 mx-auto md:pb-0">
        {!isUnlocked && <ProfileCompletion />}
        <div className="p-6 pl-0">
          <h1 className="text-2xl font-bold text-gray-900 mt-3">
            Account Settings
          </h1>
          <p className="text-gray-400 mt-1 whitespace-nowrap text-sm md:text-base">
            Manage your account settings and password
          </p>
        </div>

        {/* Account Info Container */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 shadow-[0_8px_24px_0_rgba(0,0,0,0.10)]">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Account Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-low text-gray-600 mb-1 text-sm md:text-[15px]">
                Name
              </label>
              <input
                type="text"
                value={user.name}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block font-low text-gray-600 mb-1 text-sm md:text-[15px]">
                Email
              </label>
              <input
                type="email"
                value={user.email}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 bg-gray-100  rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block font-low text-gray-600 mb-1 text-sm md:text-[15px]">
                Mobile
              </label>
              <input
                type="tel"
                value={user.phone}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block font-low text-gray-600 mb-1 text-sm md:text-[15px]">
                Membership Status
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={
                    activeState
                      ? activeState.charAt(0).toUpperCase() +
                        activeState.slice(1).toLowerCase()
                      : ""
                  }
                  readOnly
                  className="w-full px-3 py-2 pl-7 border border-gray-300 bg-gray-100 text-[#4A444A] font-semibold rounded-md focus:outline-none"
                />
                {activeState?.toLowerCase() === "active" ? (
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 h-2 w-2 rounded-full bg-green-500"></span>
                ) : (
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 h-2 w-2 rounded-full bg-orange-400"></span>
                )}
              </div>
            </div>
          </div>

          {isUnlocked && (
            <div className="pt-6">
              <div className="w-full h-[74px] bg-[#EFF6FF] pt-4 rounded-xl">
                <div className="flex gap-4">
                  <div className="pl-9 pt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M4.66667 1.16699V3.50033M9.33333 1.16699V3.50033M1.75 5.83366H12.25M2.91667 2.33366H11.0833C11.7277 2.33366 12.25 2.85599 12.25 3.50033V11.667C12.25 12.3113 11.7277 12.8337 11.0833 12.8337H2.91667C2.27233 12.8337 1.75 12.3113 1.75 11.667V3.50033C1.75 2.85599 2.27233 2.33366 2.91667 2.33366Z"
                        stroke="#2563EB"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#2563EB] font-medium">
                      Membership Valid Till
                    </p>
                    <p className="text-[#2563EB]">{validDate}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Change Password Container */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-[0_8px_24px_0_rgba(0,0,0,0.10)] md:mb-12 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Change Password
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block font-low text-gray-600 mb-1 text-sm md:text-[15px]">
                Current Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter your current password"
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-[14px]"
                />
                <PasswordVisibilityToggle
                  visible={showCurrentPassword}
                  onToggle={() => setShowCurrentPassword((v) => !v)}
                  size={18}
                  className="!w-5 !h-5 !bg-none !mb-0 text-gray-400 hover:text-gray-600 right-3 top-1/2 transform -translate-y-1/2 absolute"
                />
              </div>
            </div>
            {
              passwordErrors.currentPassword && (
                <p className="error-text text-red-600 text-sm mt-1">
                  {passwordErrors.currentPassword}
                </p>
            )}
            <div>
              <label className="block font-low text-gray-600 mb-1 text-sm md:text-[15px]">
                New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter your new password"
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-[14px]"
                />
                <PasswordVisibilityToggle
                  visible={showNewPassword}
                  onToggle={() => setShowNewPassword((v) => !v)}
                  size={18}
                  className="!w-5 !h-5 !bg-none !mb-0 text-gray-400 hover:text-gray-600 right-3 top-1/2 transform -translate-y-1/2 absolute"
                />
              </div>
            </div>
            {passwordErrors.newPassword && (
              <p className="error-text text-red-600 text-sm mt-1">
                {passwordErrors.newPassword}
              </p>
            )}
            <div>
              <label className="block font-low text-gray-600 mb-1 text-sm md:text-[15px]">
                Confirm New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your new password"
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-[14px]"
                />
                <PasswordVisibilityToggle
                  visible={showConfirmPassword}
                  onToggle={() => setShowConfirmPassword((v) => !v)}
                  size={18}
                  className="!w-5 !h-5 !bg-none !mb-0 text-gray-400 hover:text-gray-600 right-3 top-1/2 transform -translate-y-1/2 absolute"
                />
              </div>
            </div>
            {passwordErrors.confirmPassword && (
              <p className="error-text text-red-600 text-sm mt-1">
                {passwordErrors.confirmPassword}
              </p>
            )}
            {successMessage ? (
              <div className="flex items-center space-x-2 text-[#4A444A] font-medium">
                <div className="w-5 h-5 flex items-center justify-center rounded-full bg-green-600">
                  <svg
                    className="w-4 h-4 text-white"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.121-4.121a1 1 0 111.414-1.414L8.414 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span>Your Password has been successfully updated</span>
              </div>
            ) : (
              <button
                onClick={handleUpdatePassword}
                className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-2 py-2 mt-3 rounded-md transition-colors duration-200 font-medium"
              >
                Update Password
              </button>
            )}
          </div>
        </div>

        {/* Sign Out Container */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 shadow-[0_8px_24px_0_rgba(0,0,0,0.10)]">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Sign Out</h2>
          <p className="text-gray-600 mb-4">
            Sign out from your account on this device
          </p>
          <button
            onClick={() => setIsLogoutModalOpen(true)} // Updated to open modal
            className="cursor-pointer bg-red-100 hover:bg-red-300 text-red-700 px-5 py-2 rounded-md transition-colors duration-200 font-medium"
          >
            Sign Out
          </button>
        </div>

        {/* Footer */}
        <p className=" text-center text-gray-400 text-base font-normal p-[24px] font-poppins mt-6">
          © 2025 CRTD Technologies. All rights reserved.
        </p>

        {/* Logout Confirmation Modal */}
        <CustomModal isOpen={isLogoutModalOpen} onClose={() => setIsLogoutModalOpen(false)}>
          <h2 className="text-lg font-semibold">Confirm Logout</h2>
          <p className="mt-2 text-sm text-black">Are you sure you want to log out?</p>
          <div className="mt-4 flex justify-end space-x-4">
            <button
              onClick={() => setIsLogoutModalOpen(false)}
              className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              onClick={handleLogout}
              className="cursor-pointer px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </CustomModal>

        {/* Notifications */}
        {successMessage && (
          <div className="fixed top-5 right-5 z-50 bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg shadow-lg flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-green-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="fixed top-5 right-5 z-50 bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg shadow-lg flex items-center space-x-2">
            <svg
              className="w-5 h-5 text-red-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M6 18L18 6M6 6l12 12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountSettings;