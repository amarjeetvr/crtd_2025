import React, { useEffect, useState } from "react";
import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa";
import { UserPlus, CircleCheckBig, GraduationCap, Briefcase } from "lucide-react";
import "./SignUp.css";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "../../../footer";
import ReferenceCard from "./ReferenceCard";
import { useLocation } from "react-router-dom";
import axios from "axios";
import useTotalCollaborations from "../../../../../hooks/useTotalCollaborations";

import {
  PasswordValidation,
  validatePasswordFields,
} from "../common/PasswordValidation";

const SignUpPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // Redirect if user tries to access /signup directly without reference code
  useEffect(() => {
    if (
      window.location.pathname === "/signup" &&
      (!location.state || !location.state.code || String(location.state.code).length !== 6)
    ) {
      navigate("/newUserRegistration", { replace: true });
    }
  }, [navigate, location.state]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [refName, setrefName] = useState()
  const [refEmail, setrefEmail] = useState()
  const [refCode, setrefCode] = useState()

  const { totalCollaborations, loading: loadingCollabs } = useTotalCollaborations();


  useEffect(() => {
    const codevalue = location.state?.code;


    const getData = async () => {
      if (codevalue.length === 6) {


        try {
          const codeStr = String(codevalue);
          const res = await axios.get(`/api/references/details/${codeStr}`);
          console.log(res);

          if (res.status === 200 && res.data.success) {
            setrefName(res.data.data.name)
            setrefEmail(res.data.data.email)
            setrefCode(res.data.data.refCode)
            setEmail(res.data.data.email)
            setFullName(res.data.data.name)

          } else {
            alert("Invalid reference code"); // simple error handling
          }
        } catch (error) {
          console.error("Error verifying reference code:", error);
          alert("Error verifying reference code");
        }
      } else {
        alert("Please enter a 6-digit code");
      }
    };
    getData()

  }, [])


  const getEmailError = () => {
    if (email.trim() === "" && errors.email === "empty")
      return "Email is required";
    if (/[A-Z]/.test(email)) return "Use only lowercase letters in email";
    if (errors.email === "Unsupported email domain") return errors.email;
    return null;
  };

  const getPhoneError = () => {
    if (phone.trim() === "" && errors.phone === "empty")
      return "Phone number is required";
    if (!/^[6-9]\d{9}$/.test(phone))
      return "Please enter a valid 10-digit number";
    return null;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (/\d/.test(fullName)) {
      toast.error("Full name should not contain numbers");
      newErrors.fullName = "Invalid full name";
      return;
    }

    if (!email.trim()) newErrors.email = "Email is required";

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      toast.error("Please enter a valid 10-digit number");
      newErrors.phone = "Invalid phone number";
      return;
    }

    // ✅ Call the fixed validator (without toast inside it)
    const passwordErrors = validatePasswordFields({
      password,
      confirmPassword,
    });
    Object.assign(newErrors, passwordErrors);

    // ✅ Show toasts here instead
    if (passwordErrors.password) {
      toast.error(passwordErrors.password);
    }
    if (passwordErrors.confirmPassword) {
      toast.error(passwordErrors.confirmPassword);
    }

    if (!agreeTerms) {
      newErrors.terms = "You must agree to the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSignUp = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    const payload = { fullName, email, phone, password, confirmPassword };

    try {
      const res = await fetch("/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("Signup API response:", data);

      if (res.ok && data.user && data.user.fullName && data.user.email) {
        toast.success("Account created successfully! Please verify OTP.");

        // Store OTP token and email
        localStorage.setItem("otpToken", data.otpToken);
        localStorage.setItem("registeredEmail", data.user.email);

        navigate("/verify-otp");

        // Reset form
        setFullName("");
        setEmail("");
        setPhone("");
        setPassword("");
        setConfirmPassword("");
        setAgreeTerms(false);
        setErrors({});
      } else {
        toast.error(data.message || "Signup failed");
      }
    } catch (err) {
      console.error("Signup error:", err);
      toast.error("Server error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div>
        <header className="p-6">
          <div className="logo" style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            <img src="crtdLogo.png" alt="CRTD Logo" /> CRTD Technologies
          </div>
        </header>

        <div className="signup-wrapper">
          <div className="signup-left">
            <form
              className="signup-form-card"
              onSubmit={(e) => {
                e.preventDefault();
                handleSignUp();
              }}
            >
              <div className="signup-icon">
                <img src="crtdLogo.png" alt="logo" />
              </div>
              <h2>Create Your Account</h2>
              <p style={{
                textAlign: "center",
                fontSize: "0.8rem",
                color: "#666",
                marginBottom: "1rem",
                marginTop: "0.2rem" // decrease this to reduce gap
              }}>Join our community of tech professionals</p>

              <ReferenceCard
                code={refCode}
                name={refName}
                email={refEmail}
              />
              <div className="input-group">
                <FaUser className="icon input-icon-left" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={errors.fullName ? "input-error" : ""}
                  readOnly
                />
              </div>
              {errors.fullName && <p className="error-text">{errors.fullName}</p>}
<div className="input-group">
  <FaEnvelope className="icon input-icon-left" />
  <input
    type="email"
    placeholder="Enter your email"
    value={
      email
        ? (() => {
            const [username, domain] = email.split("@");
            const visiblePart = username.slice(0, 3);
            const maskedPart = ".".repeat(Math.max(username.length - 3, 1));
            return `${visiblePart}${maskedPart}@${domain}`;
          })()
        : ""
    }
    onChange={(e) => setEmail(e.target.value.toLowerCase())}
    className={errors.email ? "input-error" : ""}
    readOnly
  />
</div>
              {errors.email && <p className="error-text">{errors.email}</p>}

              <div className="input-group">
                <FaPhone
                  className="icon input-icon-left"
                  style={{
                    transform: "translateY(-50%) rotate(90deg)",
                    // color: "#999",
                    // height: "18px",
                    // width: "18px",
                    // pointerEvents: "none",
                    // position: "absolute",
                    // top: "50%",
                    // left: "14px",
                  }}
                />
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d{0,10}$/.test(value)) {
                      setPhone(value);
                    }
                  }}
                  className={errors.phone ? "input-error" : ""}
                />
              </div>
              {errors.phone && <p className="error-text">{errors.phone}</p>}

              <PasswordValidation
                password={password}
                confirmPassword={confirmPassword}
                setPassword={setPassword}
                setConfirmPassword={setConfirmPassword}
                errors={errors}
              />

              <div className="checkbox-group md:ml-0.5">
                <input
                  type="checkbox"
                  className="w-3.5 h-3.5"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />
                <span>
                  I agree to the <Link to="/PrivacyNotice" target="_blank" rel="noopener noreferrer">Terms and Conditions</Link>
                </span>
              </div>
              {errors.terms && <p className="error-text">{errors.terms}</p>}



              <button
                className="signup-btn flex w-full items-center justify-center gap-x-2 rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                type="submit"
                disabled={isLoading}
              >
                <UserPlus className="h-5 w-5" />
                <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
              </button>


              <p className="switch-login">
                Already have an account? <a href="/login">Sign in instead</a>
              </p>
            </form>
          </div>

          <div className="signup-right">
            <div className="signup-info-box">
              <h2 className="text-xl font-semibold">Join Our Tech Community</h2>
              <div className="info-item">
                <div className="LogoCont">
                  <Briefcase className="info-icon" color="#93C5FD" style={{ width: '24px', height: '24px' }} />
                </div>
                <div>
                  <strong className="font-medium text-md">Exclusive Job Opportunities</strong>
                  <p className="font-normal text-sm">Access to premium tech positions from top companies.</p>
                </div>
              </div>

              <div className="info-item">
                <div className="LogoCont">
                  <GraduationCap className="info-icon" color="#93C5FD" style={{ width: '24px', height: '24px' }} />
                </div>
                <div>
                  <strong className="font-medium text-md">Career Growth</strong>
                  <p className="font-normal text-sm">Professional development and learning resources.</p>
                </div>
              </div>

              <div className="info-item">
                <div className="LogoCont">
                  <CircleCheckBig className="info-icon" color="#93C5FD" style={{ width: '24px', height: '24px' }} />
                </div>
                <div>
                  <strong className="font-medium text-md">Verified Companies</strong>
                  <p className="font-normal text-sm">All employers are thoroughly vetted for quality.</p>
                </div>
              </div>

              <div className="signup-stats">
                <div className="stat-card">
                  <h3>3,000+</h3>
                  <p>Tech Jobs</p>
                </div>
                <div className="stat-card">
                  <h3>{loadingCollabs ? "Loading..." : `${totalCollaborations}+`}</h3>
                  <p>Partner Companies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
      <Footer />

      <style>
        {`
          .input-group {
            position: relative;
            width: 100%;
          }

          .input-group input {
            width: 100%;
            box-sizing: border-box;
            padding-left: 2.7rem !important;
            padding-right: 1rem;
          }

          .input-group .input-icon-left {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: #888;
            font-size: 1.1rem;
            pointer-events: none;
          }

          @media (max-width: 768px) {
            .input-group input {
              padding-left: 2.4rem !important;
            }

            .input-group .input-icon-left {
              left: 0.7rem;
              font-size: 1rem;
            }
          }
        `}
      </style>
    </>
  );
};

export default SignUpPage;
