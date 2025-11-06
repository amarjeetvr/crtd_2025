import React, { useState } from "react";
import call from "../../../../assets/ContactUs/mingcute_phone-fill.png";
import msg from "../../../../assets/Images/wpf_message-outline.png";
import location from "../../../../assets/ContactUs/basil_location-solid.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { HiChevronDown } from "react-icons/hi";
import axios from "axios";
import OTPModel from "./OTPModel";

function BusinessConnectForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    company: "",
    services: "",
    address: "",
    developers: "",
    message: ""
  });



  const [errors, setErrors] = useState({});
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSendingOTP, setIsSendingOTP] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verifiedEmail, setVerifiedEmail] = useState("");

  // Validation functions (unchanged)
  const validateFullName = (name) => /^[a-zA-Z\s]{2,50}$/.test(name.trim());
  const validateEmail = (email) => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return false;
    }

    const domain = email.split("@")[1].toLowerCase();
    const blockedDomains = [
      "gmail.com",
      "yahoo.com",
      "hotmail.com",
      "outlook.com",
      "aol.com",
      "icloud.com",
      "mail.com",
      "zoho.com",
      "protonmail.com",
      "gmx.com"
    ];

    return !blockedDomains.includes(domain);
  };
  const validateCompany = (company) => company.trim().length >= 2 && company.trim().length <= 100;
  const validateAddress = (address) => address.trim().length >= 10 && address.trim().length <= 200;
  const validateDevelopers = (dev) => {
    const num = parseInt(dev, 10);
    return !isNaN(num) && num > 0 && num <= 10000;
  };
  const validateMessage = (msg) => msg.trim().length >= 5 && msg.trim().length <= 500;

  const sendOTP = async (email) => {

    
    
    setIsSendingOTP(true);
    try {
      const response = await axios.post("/api/contactInquiry/send-otp", { email: email,
      fullName: form.fullName});
      if (response.data.success) {
        toast.success("OTP sent to your email");
        setShowOTPModal(true);
      } else {
        toast.error("Failed to send OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast.error("Failed to send OTP. Please try again.");
    } finally {
      setIsSendingOTP(false);
    }
  };

  // Verify OTP
  const verifyOTP = async (otp) => {
    setIsVerifying(true);
    try {
      const response = await axios.post("/api/contactInquiry/verify-otp", {
        email: form.email,
        otp
      });

      if (response.data.success) {
        toast.success("Email verified successfully");
        setVerifiedEmail(form.email);
        setShowOTPModal(false);
        // Now submit the form
        await submitForm();
      } else {
        toast.error("Invalid OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      toast.error("Failed to verify OTP. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  // Resend OTP
  const resendOTP = async () => {
    setIsSendingOTP(true);
    try {
      const response = await axios.post("/api/contactInquiry/resend-otp", {
        email: form.email
      });
      
      if (response.data.success) {
        toast.success("New OTP sent to your email");
      } else {
        toast.error("Failed to resend OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error resending OTP:", error);
      toast.error("Failed to resend OTP. Please try again.");
    } finally {
      setIsSendingOTP(false);
    }
  };

  // Submit form after OTP verification
  const submitForm = async () => {
    setIsSubmitting(true);
    try {
      const response = await axios.post("/api/contactInquiry/sendinquiry", form);
      
      if (response.data) {
        toast.success("Thank you for reaching out. We'll contact you soon.", {
          position: "bottom-right",
          autoClose: 4000,
        });
        
        // Reset form
        setForm({
          fullName: "",
          email: "",
          company: "",
          services: "",
          address: "",
          developers: "",
          message: "",
        });
        setErrors({});
        setVerifiedEmail("");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.", {
        position: "bottom-right",
        autoClose: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateFullName(form.fullName)) {
      newErrors.fullName = "Full name must contain only letters and spaces (2-50 characters)";
    }

    if (!validateEmail(form.email)) {
      newErrors.email = "Please enter a valid business email address (no personal emails like Gmail, Yahoo)";
    }
    if (!validateCompany(form.company)) {
      newErrors.company = "Company name must be between 2-100 characters";
    }

    if (!form.services || form.services === "") {
      newErrors.services = "Please select a service you are interested in";
    }

    if (!validateAddress(form.address)) {
      newErrors.address = "Office address must be between 10-200 characters";
    }

    if (!validateDevelopers(form.developers)) {
      newErrors.developers = "Please enter a valid number of developers (1-10000)";
    }

    if (!validateMessage(form.message)) {
      newErrors.message = "Message must be between 5-500 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Sanitize input for specific fields
    if (name === "fullName") {
      newValue = value.replace(/[^a-zA-Z\s]/g, "");
    }
    if (name === "developers") {
      newValue = value.replace(/[^0-9]/g, "");
    }

    setForm({ ...form, [name]: newValue });

    // Live validation check for instant feedback
    let errorMsg = "";
    switch (name) {
      case "fullName":
        if (!validateFullName(newValue)) {
          errorMsg = "Full name must contain only letters and spaces (2-50 characters)";
        }
        break;
      case "email":
        if (!validateEmail(newValue)) {
          errorMsg = "Please enter a valid business email address (no personal emails like Gmail, Yahoo)";
        }
        break;
      case "company":
        if (!validateCompany(newValue)) {
          errorMsg = "Company name must be between 2-100 characters";
        }
        break;
      case "services":
        if (newValue.trim() === "") {
          errorMsg = "Please select a service you are interested in";
        }
        break;
      case "address":
        if (!validateAddress(newValue)) {
          errorMsg = "Office address must be between 10-200 characters";
        }
        break;
      case "developers":
        if (!validateDevelopers(newValue)) {
          errorMsg = "Please enter a valid number of developers (1-10000)";
        }
        break;
      case "message":
        if (!validateMessage(newValue)) {
          errorMsg = "Message must be between 5-500 characters";
        }
        break;
      default:
        break;
    }
    setErrors((prevErrors) => ({ ...prevErrors, [name]: errorMsg }));
  };

  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({
      ...prev,
      [name]: value.trim() === "" ? "Please select a service you are interested in" : "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    // Check for empty fields
    const emptyFields = Object.values(form).some(value => value.trim() === "");
    if (emptyFields) {
      toast.error('Please fill all required fields before submitting.', {
        position: "bottom-right",
        autoClose: 4000,
      });
      setErrors(newErrors);
      return;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix the errors in the form before submitting.', {
        position: "bottom-right",
        autoClose: 8000,
      });
      return;
    }

    // Check if email is already verified
    if (verifiedEmail === form.email) {
      await submitForm();
      return;
    }

    // For business emails, send OTP first
    if (validateEmail(form.email)) {
      await sendOTP(form.email);
    } else {
      toast.error("Please enter a valid business email address");
    }
  };

  return (
    <div className="w-full flex flex-col items-center font-['Segoe_UI'] p-[40px_20px] box-border bg-white relative">
      <div className="text-center mb-[40px] w-full max-w-[1257px] mx-auto">
        <h2 className="text-[36px] text-[#1F44AB] font-bold">
          Let's Get in Touch
        </h2>
        <p className="text-[#5F5F5F] text-[18px] font-[400] mt-[8px] mb-[60px]">
          We appreciate your interest in CRTD
        </p>

        <div className="flex justify-center mt-[30px] w-full">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-[30px] md:gap-[50px] lg:gap-[100px] w-full max-w-[1257px] px-[20px]">
            {/* Phone */}
            <a
              className="flex items-center gap-[12px] text-[#333] text-[0.95rem] text-left w-full sm:w-[calc(50%-15px)] md:w-[240px] no-underline hover:text-[#1F44AB] "
            >
              <div className="w-[70px] h-[70px] bg-[#1F44AB] rounded-full shrink-0 flex items-center justify-center">
                <img src={call} alt="Call" className="p-[20px]" />
              </div>
              <div>
                <strong
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: "18px",
                    lineHeight: "24px",
                    letterSpacing: "0%",
                    color: "#1F44AB",
                    whiteSpace: "nowrap",
                  }}
                >
                  Customer Support
                </strong>
                <br />
                <span
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#8A8484",
                  }}
                >
                  +91 881516 5433
                </span>
              </div>
            </a>
            {/* Email */}
            <a
              className="flex items-center gap-[12px] text-[#333] text-[0.95rem] text-left w-full sm:w-[calc(50%-15px)] md:w-[240px] no-underline hover:text-[#1F44AB] "
            >
              <div className="w-[70px] h-[70px] bg-[#1F44AB] rounded-full shrink-0 flex items-center justify-center">
                <img src={msg} alt="Email" className="p-[20px]" />
              </div>
              <div>
                <strong
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: "18px",
                    lineHeight: "24px",
                    letterSpacing: "0%",
                    color: "#1F44AB",
                  }}
                >
                  Email
                </strong>
                <br />
                <span
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#8A8484",
                  }}
                >
                  support@crtd.in
                </span>
              </div>
            </a>
            {/* Address */}
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-[12px] text-[#333] text-[0.95rem] text-left w-full sm:w-[calc(50%-15px)] md:w-[240px] no-underline hover:text-[#1F44AB] "
            >
              <div className="w-[70px] h-[70px] bg-[#1F44AB] rounded-full shrink-0 flex items-center justify-center">
                <img src={location} alt="Location" className="p-[20px]" />
              </div>
              <div>
                <strong
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: "18px",
                    lineHeight: "24px",
                    letterSpacing: "0%",
                    color: "#1F44AB",
                  }}
                >
                  Address
                </strong>
                <br />
                <span
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#8A8484",
                  }}
                >
                  Bangalore, Bhopal–India
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-[20px] bg-gradient-to-br from-[#2a3b8f] to-[#3c58d2] w-full max-w-[1257px] rounded-[20px] p-[30px] text-white shadow-[0_10px_25px_rgba(0,0,0,0.1)] box-border">
        <h3 className="text-center font-poppins font-semibold text-[22px] md:text-[36px] leading-[100%] tracking-[0%] mb-[25px] md:pb-4 whitespace-nowrap">
          Business Collaboration Form
        </h3>
        <form
          className="flex flex-col gap-[20px]"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="flex flex-col md:flex-row gap-[20px] w-full">
            <div className="flex-1 flex flex-col gap-[8px] w-full box-border">
              <label
                htmlFor="fullName"
                className="font-poppins font-medium text-[16px] leading-[100%] tracking-[0%] text-white text-left"
              >
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                className="w-full p-[12px_15px] rounded-[8px] border-none text-[1rem] outline-none bg-white box-border text-black"
              />
              {errors.fullName && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.fullName}
                </span>
              )}
            </div>
            <div className="flex-1 flex flex-col gap-[8px] w-full box-border">
              <label
                htmlFor="email"
                className="font-poppins font-medium text-[16px] leading-[100%] tracking-[0%] text-white text-left"
              >
                Business Email
              </label>
              <input
                type="email"
                id="businessEmail"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-[12px_15px] rounded-[8px] border-none text-[1rem] outline-none bg-white box-border text-black"
              />
              {errors.email && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.email}
                </span>
              )}
            </div>
            <div className="flex-1 flex flex-col gap-[8px] w-full box-border">
              <label
                htmlFor="company"
                className="font-poppins font-medium text-[16px] leading-[100%] tracking-[0%] text-white text-left"
              >
                Company Name
              </label>
              <input
                type="text"
                id="companyName"
                name="company"
                value={form.company}
                onChange={handleChange}
                className="w-full p-[12px_15px] rounded-[8px] border-none text-[1rem] outline-none bg-white box-border text-black"
              />
              {errors.company && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.company}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-[20px] w-full">
            <div className="flex-1 flex flex-col gap-[8px] w-full box-border">
              <label
                htmlFor="services"
                className="font-poppins font-medium text-[16px] leading-[100%] tracking-[0%] text-white text-left"
              >
                Services Interested In
              </label>
              <div className="relative w-full">
                <select
                  id="services"
                  name="services"
                  value={form.services}
                  onChange={handleSelectChange}
                  className="w-full p-[12px_15px] pr-[40px] rounded-[8px] border-none text-[1rem] outline-none bg-white text-[#2a3b8f] box-border appearance-none cursor-pointer"
                >
                  <option value="" disabled hidden>Select a service</option>
                  <option value="Standard Fresher Recruitment">Standard Fresher Recruitment</option>
                    <option value="Bulk Fresher Hiring">Bulk Fresher Hiring</option>
                    <option value="End-to-End Fresher Hiring">End-to-End Fresher Hiring</option>
                    <option value="On-Payroll Fresher Hiring">On-Payroll Fresher Hiring</option>
                    <option value="Third-Party Payroll for Freshers">Third-Party Payroll for Freshers</option>
                </select>
                <HiChevronDown className="absolute right-[15px] top-1/2 transform -translate-y-1/2 text-[#023D8D] text-2xl pointer-events-none" />
              </div>
              {errors.services && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.services}
                </span>
              )}
            </div>
            <div className="flex-1 flex flex-col gap-[8px] w-full box-border">
              <label
                htmlFor="address"
                className="font-poppins font-medium text-[16px] leading-[100%] tracking-[0%] text-white text-left"
              >
                Office Address
              </label>
              <input
                type="text"
                id="officeAddress"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="w-full p-[12px_15px] rounded-[8px] border-none text-[1rem] outline-none bg-white box-border text-black"
              />
              {errors.address && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.address}
                </span>
              )}
            </div>
            <div className="flex-1 flex flex-col gap-[8px] w-full box-border">
              <label
                htmlFor="developers"
                className="font-poppins font-medium text-[16px] leading-[100%] tracking-[0%] text-white text-left"
              >
                Number of Developers Needed
              </label>
              <input
                type="number"
                id="developersNeeded"
                name="developers"
                value={form.developers}
                min="1"
                  onKeyDown={(e) => {
                    if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
                      e.preventDefault();
                    }
                  }}
                required
                onChange={handleChange}

                className="w-full p-[12px_15px] rounded-[8px] border-none text-[1rem] outline-none bg-white box-border text-black"
              />
              {errors.developers && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.developers}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-[20px] w-full">
            <div className="flex-1 flex flex-col gap-[8px] w-full box-border">
              <label
                htmlFor="message"
                className="font-poppins font-medium text-[16px] leading-[100%] tracking-[0%] text-white text-left"
              >
                Subject or Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                className="w-full p-[12px_15px] rounded-[8px] border-none text-[1rem] outline-none bg-white box-border h-[124px] resize-none text-black"
              ></textarea>
              {errors.message && (
                <span style={{ color: "red", fontSize: "14px" }}>
                  {errors.message}
                </span>
              )}
            </div>
          </div>
          <button
            type="submit"
            disabled={isSendingOTP || isSubmitting}
            className="w-full md:w-[250px] h-[54px] self-start bg-white text-[#2a3b8f] p-[12px_24px] rounded-[8px] border-none font-poppins font-bold text-[18px] leading-[18px] tracking-[0%] cursor-pointer transition-[0.3s_ease] hover:bg-[#dfe6ff] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSendingOTP || isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-[#2a3b8f]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </>
            ) : (
              "Submit Request"
            )}
          </button>
        </form>
      </div>

      <OTPModel
        email={form.email}
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        onVerify={verifyOTP}
        onResend={resendOTP}
        isLoading={isVerifying || isSendingOTP}
      />

      <ToastContainer position="bottom-right" autoClose={4000} />
    </div>
  );
}

export default BusinessConnectForm;
