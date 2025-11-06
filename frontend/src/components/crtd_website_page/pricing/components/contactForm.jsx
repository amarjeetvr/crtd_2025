import React, { useState, useEffect } from "react";
import "../styles/ContactForm.css";
import axios from "axios";
import { ChevronDown } from 'lucide-react';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import {
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
} from 'react-icons/fa';
import { toast } from "react-toastify";
import OTPModel from "../../contactUs/contactUs/OTPModel";

const ContactForm = () => {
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
  const [isFormValid, setIsFormValid] = useState(false);

  // Validation functions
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

  // Check if form is valid
  useEffect(() => {
    const isValid = 
      validateFullName(form.fullName) &&
      validateEmail(form.email) &&
      validateCompany(form.company) &&
      form.services.trim() !== "" &&
      validateAddress(form.address) &&
      validateDevelopers(form.developers) &&
      validateMessage(form.message) &&
      Object.values(errors).every(error => error === "");
    
    setIsFormValid(isValid);
  }, [form, errors]);

  // Send OTP
  const sendOTP = async (email) => {
    setIsSendingOTP(true);
    try {
      const response = await axios.post("/api/contactInquiry/send-otp", { email });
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
    <div className="crtd-contact-main-container">
      <div className="crtd-contact-header-section">
        <h1 className="crtd-contact-main-heading">
          Connecting you with fresh talent at scale.
        </h1>
        <p>
          Get in touch with our recruitment specialists to discuss your hiring needs
        </p>
      </div>

      <div className="crtd-contact-content-wrapper">
        <div className="crtd-contact-info-card">
          <h2 className="crtd-contact-info-title">Contact Information</h2>

          <div className="crtd-contact-info-item">
            <h3 className="crtd-contact-info-label">
              <MapPin size={20} strokeWidth={1} className="text-[#0082DF]" />
              Office Address
            </h3>
            <p className="crtd-contact-info-detail">
              <a
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                Bangalore, Bhopal–India
              </a>
            </p>
          </div>

          <div className="crtd-contact-info-item">
            <h3 className="crtd-contact-info-label">
              <Mail size={20} strokeWidth={1} className="text-[#0082DF]" />
              Email Us
            </h3>
            <p className="crtd-contact-info-detail">
              <a
                style={{ color: "#0082DF", textDecoration: "none" }}
              >
                support@crtd.in
              </a>
            </p>
          </div>

          <div className="crtd-contact-info-item">
            <h3 className="crtd-contact-info-label">
              <Phone size={20} strokeWidth={1} className="text-[#0082DF]" />
              Contact Us
            </h3>
            <p className="crtd-contact-info-detail">
              <a
                style={{ color: "#0082DF", textDecoration: "none" }}
              >
                +91 8815165433
              </a>
            </p>
          </div>

          <div className="crtd-contact-info-item">
            <h3 className="crtd-contact-info-label">
              <Clock size={20} strokeWidth={1} className="text-[#0082DF]" />
              Business Hours
            </h3>
            <p className="crtd-contact-info-detail">
              Monday - Friday: 9:00 AM - 6:00 PM
            </p>
          </div>

          <div>
            <h3 className="crtd-contact-social-title">Follow Us</h3>
            <div className="soc-links flex gap-4">
              <a
                href="https://www.linkedin.com/company/crtd-technologies/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-2 shadow-md hover:shadow-lg transition"
              >
                <FaLinkedin className="text-[#0082DF] w-6 h-6" />
              </a>

              <a
                href="https://www.instagram.com/crtd_technologies?igsh=NXAyajY4MjVzeTRk"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-2 shadow-md hover:shadow-lg transition"
              >
                <FaInstagram className="text-[#0082DF] w-6 h-6" />
              </a>

              <a
                href="https://wa.me/+918815165433"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-2 shadow-md hover:shadow-lg transition"
              >
                <FaWhatsapp className="text-[#0082DF] w-6 h-6" />
              </a>

              <a
                href="mailto:info@crtd.in"
                className="bg-white rounded-full p-2 shadow-md hover:shadow-lg transition"
              >
                <FaEnvelope className="text-[#0082DF] w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="crtd-contact-form-card" id="contact-form">
          <h2 className="crtd-contact-form-title">Send Us a Message</h2>

          <form className="crtd-contact-form" onSubmit={handleSubmit}>
            <div className="crtd-form-row">
              <div className="crtd-form-group">
                <label htmlFor="fullName" className="crtd-form-label">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Your name"
                  className={`crtd-form-input ${errors.fullName ? "error" : ""}`}
                  value={form.fullName}
                  onChange={handleChange}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="crtd-form-group">
                <label htmlFor="email" className="crtd-form-label">
                  Business Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email"
                  className={`crtd-form-input ${errors.email ? "error" : ""}`}
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="crtd-form-row">
              <div className="crtd-form-group">
                <label htmlFor="company" className="crtd-form-label">
                  Company Name *
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Your company"
                  value={form.company}
                  className={`crtd-form-input ${errors.company ? "error" : ""}`}
                  onChange={handleChange}
                />
                {errors.company && (
                  <p className="text-red-500 text-xs mt-1">{errors.company}</p>
                )}
              </div>

              <div className="crtd-form-group">
                <label htmlFor="services" className="crtd-form-label">
                  Services Interested in *
                </label>
                <div className="crtd-select-wrapper">
                  <select
                    id="services"
                    name="services"
                    className={`crtd-form-select ${errors.services ? "error" : ""}`}
                    value={form.services}
                    onChange={handleSelectChange}
                  >
                    <option value="" disabled hidden>Service Interested In</option>
                    <option value="Standard Fresher Recruitment">Standard Fresher Recruitment</option>
                    <option value="Bulk Fresher Hiring">Bulk Fresher Hiring</option>
                    <option value="End-to-End Fresher Hiring">End-to-End Fresher Hiring</option>
                    <option value="On-Payroll Fresher Hiring">On-Payroll Fresher Hiring</option>
                    <option value="Third-Party Payroll for Freshers">Third-Party Payroll for Freshers</option>
                  </select>
                  <ChevronDown className="absolute right-[10px] top-1/2 transform -translate-y-1/2 text-[#8A8484] text-2xl pointer-events-none" />
                </div>
                {errors.services && (
                  <p className="text-red-500 text-xs mt-1">{errors.services}</p>
                )}
              </div>
            </div>

            <div className="crtd-form-row">
              <div className="crtd-form-group">
                <label htmlFor="address" className="crtd-form-label">
                  Office Address *
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Address"
                  value={form.address}
                  onChange={handleChange}
                  className={`crtd-form-input ${errors.address ? "error" : ""}`}
                />
                {errors.address && (
                  <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                )}
              </div>

              <div className="crtd-form-group">
                <label htmlFor="developers" className="crtd-form-label">
                  Number of Developers Needed *
                </label>
                <input
                  type="number"
                  name="developers"
                  id="developers"
                  placeholder="Enter the numbers"
                  className={`crtd-form-input ${errors.developers ? "error" : ""}`}
                  value={form.developers}
                  min="1"
                  onKeyDown={(e) => {
                    if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
                      e.preventDefault();
                    }
                  }}
                  onChange={handleChange}
                />
                {errors.developers && (
                  <p className="text-red-500 text-xs mt-1">{errors.developers}</p>
                )}
              </div>
            </div>

            <div className="crtd-form-group">
              <label htmlFor="message" className="crtd-form-label">
                Subject or Message *
              </label>
              <textarea
                id="message"
                rows="4"
                name="message"
                className={`crtd-form-textarea ${errors.message ? "error" : ""}`}
                value={form.message}
                onChange={handleChange}
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-xs mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={!isFormValid || isSendingOTP || isSubmitting}
              className={`crtd-form-submit-btn ${isFormValid ? "enabled" : "disabled-look"}`}
            >
              {isSendingOTP || isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {isSendingOTP ? "Sending..." : "Submitting..."}
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        </div>
      </div>

      <OTPModel
        email={form.email}
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        onVerify={verifyOTP}
        onResend={resendOTP}
        isLoading={isVerifying || isSendingOTP}
      />
    </div>
  );
};

export default ContactForm;