import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { EyeOff, Eye, LogIn } from "lucide-react";
import { toast } from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from "../../../footer";
import axios from "../../../../../utils/axiosInstance";
import "./LoginPage.css";

import useFreshersPlaced from "../../../../../hooks/useFreshersPlaced";
import useTotalCollaborations from "../../../../../hooks/useTotalCollaborations";

function LoginPage() {

  const { freshersPlaced, loading } = useFreshersPlaced();
   const { totalCollaborations, loading: loadingCollabs } = useTotalCollaborations();

  const navigate = useNavigate();
  const remembered = JSON.parse(
    localStorage.getItem("rememberMeData") || "null"
  );
  const [email, setEmail] = useState(remembered?.email || "");
  const [password, setPassword] = useState(remembered?.password || "");
  const [rememberMe, setRememberMe] = useState(!!remembered);
  const [errors, setErrors] = useState({ email: false, password: false });
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    const hasUppercase = /[A-Z]/.test(email);
    const isEmailEmpty = email.trim() === "";
    const newErrors = {
      email: isEmailEmpty || hasUppercase,
      password: password.trim() === "",
    };
    setErrors(newErrors);
    if (isEmailEmpty) {
      toast.error("Email is required");
      return;
    }
    if (hasUppercase) {
      toast.error("Use lower-case letters in email");
      return;
    }
    if (newErrors.password) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const emailLower = email.toLowerCase();
      const res = await fetch("/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: emailLower, password }),
        credentials: "include",
      });

      const data = await res.json();
      if (res.ok) {
        if (rememberMe) {
          localStorage.setItem(
            "rememberMeData",
            JSON.stringify({ email: emailLower, password })
          );
        } else {
          localStorage.removeItem("rememberMeData");
        }

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);

        const userId = JSON.parse(localStorage.getItem("user"))?._id;
        const token = localStorage.getItem("accessToken");

       
       // --- Fetch Educational Details ---
let eduExists = false;
if (userId && token) {
  try {
    const res = await axios.get(
      `/api/education/getEducationalinfo?userId=${userId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    let edu = null;
    if (res.data?.data && Array.isArray(res.data.data) && res.data.data.length > 0) {
      edu = res.data.data[0]; // pick first object
      localStorage.removeItem("unlock");
    }

    if (!edu || Object.keys(edu).length === 0) {
      localStorage.removeItem("educationalDetails");
      localStorage.removeItem("unlock");
    } else {
      const passingYearRaw = edu.yearOfPassing || edu.passingYear || "";
      const educationalDetails = {
        highestQualification: edu.highestQualification || edu.highestEducation || "",
        passingYear: passingYearRaw !== "" ? String(passingYearRaw) : "",
      };
      localStorage.setItem("educationalDetails", JSON.stringify(educationalDetails));
      console.log("Educational Details:", educationalDetails);
      eduExists = true;
    }
  } catch (error) {
    localStorage.removeItem("educationalDetails");
    localStorage.removeItem("unlock");
    localStorage.setItem("congratulationsShown", "false");
    console.error("Error fetching educational details:", error);
  }
} else {
  localStorage.removeItem("educationalDetails");
  localStorage.removeItem("unlock");
  localStorage.setItem("congratulationsShown", "false");
}


        // --- Fetch Personal Details ---
        let personalExists = false;
        try {
          const personalRes = await axios.get(
            "/api/personalDetails/getStudentProfile",
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          const pdata = personalRes.data;
          if (pdata.student === null) {
            localStorage.removeItem("personalDetails");
          } else {
            const s = pdata.student;
            const personalDetails = {
              emailId: s.user?.email || "",
              fullName: s.user?.fullName || s.fullName || "",
              dob: s.dob || "",
              fathersName: s.fathersName || "",
              phoneNumber: s.user?.phone || "",
              whatsapp: s.whatsAppNumber || "",
              birthState: s.permanentAddress?.birthState || s.birthState || "",
              address: s.permanentAddress?.address || s.address || "",
              city: s.permanentAddress?.city || s.city || "",
              state: s.permanentAddress?.state || s.currentState || "",
              pinCode: s.permanentAddress?.pincode || s.pincode || "",
              isSameAddress: s.isSameAddress || false,
              currentState: s.currentAddress?.currentState || "",
              currentCity: s.currentAddress?.city || "",
              currentPincode: s.currentAddress?.pincode || "",
              currentAddress: s.currentAddress?.address || "",
            };
            localStorage.setItem(
              "personalDetails",
              JSON.stringify(personalDetails)
            );
            personalExists = true;
            console.log("Personal Details:", personalDetails);
          }
        } catch (err) {
          localStorage.removeItem("personalDetails");
          localStorage.removeItem("unlock");
          localStorage.setItem("congratulationsShown", "false");
          console.error("Error fetching personal details:", err);
        }

        // --- Update userData completion flags ---
        let userData = {};
        try {
          userData = JSON.parse(localStorage.getItem("userData")) || {};
        } catch {
          userData = {};
        }
        userData.personalDetailsCompleted = personalExists;
        userData.educationalDetailsCompleted = eduExists;
        localStorage.setItem("userData", JSON.stringify(userData));

        toast.success("Login successful!");

        // --- Membership Check ---
        const membershipRes = await axios.get(
          `/api/user/membership?email=${email}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (membershipRes.data.membershipStatus === "active") {
          navigate("/payment-done");
        } else {
          navigate("/dashboard");
        }
      } else {
        toast.error(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Server error. Please try again.");
    }
  };

  return (
    <div>
      <div className="iamLogin">
        <header className="header">
          <div
            className="logo cursor-pointer inline-flex w-fit"
            onClick={() => navigate("/")}
          >
            <img src="crtdLogo.png" alt="CRTD Logo" />
            <span>CRTD Technologies</span>
          </div>
        </header>

        <div className="login-wrapper">
        <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 9999 }}
      />
          <div className="login-left">
            <div className="login-form-card">
              <div className="login-icon">
                <img src="crtdLogo.png" alt="CRTD Logo" />
              </div>
              <h2 className="text-black font-bold text-2xl my-4">
                Welcome Back!
              </h2>
              <p className="subtext">
                Sign in to access your career opportunities
              </p>

              <div className="flex flex-col space-y-[20px]">
                <div>
                  <div className="relative flex items-center">
                    <FaEnvelope
                      className="absolute left-3 text-gray-500 pointer-events-none"
                      style={{ top: "50%", transform: "translateY(-50%)" }}
                    />
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleLogin();
                        }
                      }}
                      className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      } focus:border-gray-200`}
                      style={{ height: 44 }}
                    />
                  </div>
                  {email.trim() === "" && errors.email && (
                    <p className="text-red-500 text-sm mt-1 ml-1">
                      Email is required
                    </p>
                  )}
                  {/[A-Z]/.test(email) && (
                    <p className="text-red-500 text-sm mt-1 ml-1">
                      Use lower-case letters
                    </p>
                  )}
                </div>

                <div>
                  <div className="relative flex items-center">
                    {showPassword ? (
                      <Eye
                        className="absolute left-3 text-gray-500 cursor-pointer w-4 h-4"
                        style={{ top: "50%", transform: "translateY(-50%)" }}
                        onClick={() => setShowPassword(false)}
                      />
                    ) : (
                      <EyeOff
                        className="absolute left-3 text-gray-500 cursor-pointer w-4 h-4"
                        style={{ top: "50%", transform: "translateY(-50%)" }}
                        onClick={() => setShowPassword(true)}
                      />
                    )}
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleLogin();
                        }
                      }}
                      className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none ${
                        errors.password ? "border-red-500" : "border-gray-300"
                      } focus:border-gray-200`}
                      style={{ height: 44 }}
                    />
                  </div>
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1 ml-1">
                      Password is required
                    </p>
                  )}
                </div>
              </div>

              <div className="flex my-[14px]  items-center justify-between text-[13px]">
                <label className="ml-[4px] flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-blue-500 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
  className="login-btn flex w-full items-center justify-center gap-x-2 rounded-md bg-gray-100 px-4 py-2 text-gray-800 hover:bg-gray-200"
  onClick={handleLogin}
>
  <span>Sign In</span>
  <LogIn className="h-5 w-5" />
</button>

              <p className="switch-login">
                Don’t have an account? <a href="/newUserRegistration">Sign up</a>
              </p>
            </div>
          </div>

          <div className="login-right">
            <div className="login-info-box">
              <h2>Start Your Tech Career Journey</h2>
              <p>
                Connect with top tech companies and find your dream job with
                CRTD Technologies
              </p>
              <div className="login-stats">
                <div className="stat-card">
                  <h3>{loading ? "Loading..." : `${freshersPlaced}+`}</h3>
                  <p>Placements</p>
                </div>
                <div className="stat-card">
                  <h3>{loading ? "Loading..." : `${totalCollaborations}+`}</h3>
                  <p>Companies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default LoginPage;
