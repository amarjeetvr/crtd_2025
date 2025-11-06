import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/PricingPlans.css";
import { ChevronDown } from 'lucide-react';
import axios from "axios";
import OTPModel from "../../contactUs/contactUs/OTPModel";

import planIcon from '../../../../assets/Images/One-pp.svg';
import Two from '../../../../assets/Images/Two-pp.svg';
import Three from '../../../../assets/Images/Three-pp.svg';
import Four from '../../../../assets/Images/Four-pp.svg';
import Five from '../../../../assets/Images/Five-pp.svg';

const plans = [
  {
    title: "Standard Fresher Recruitment",
    tag: "Per Hire Model",
    price: "₹30,000 – ₹50,000",
    type: "per hire",
    detail: "Best for low to medium volume hiring (20–100 positions)",
    features: [
      "Job Description Creation & Branding",
      "Resume Sourcing & First-Round Screening",
      "Candidate Shortlisting & Coordination",
      "Interview Setup with Hiring Teams",
      "1-Free Replacement within 30 days"
    ],
    buttonText: "Get Started",
    highlight: false,
    logo: planIcon,
    className_Icon: "card-icon One_I",
    className_Button: "plan-button One_B"
  },
  {
    title: "Bulk Fresher Hiring",
    tag: "Minimum 50 Candidates",
    price: "₹10,000 – ₹30,000",
    type: "per hire",
    detail: "Best for high-volume hiring across departments and locations",
    features: [
      "Mass Outreach & JD Promotions",
      "Resume Screening & Telephonic Rounds",
      "Centralized Drive/Event Planning",
      "Offer Management & Follow-ups",
      "Dedicated Account Manager",
      "Real-Time Hiring Dashboards"
    ],
    buttonText: "Get Started",
    highlight: true,
    logo: Two,
    className_Icon: "card-icon Two_I",
    className_Button: "plan-button Two_B"
  },
  {
    title: "End-to-End Fresher Hiring",
    tag: "RPO Model",
    price: "₹35,000",
    type: "per month",
    detail: "Best for companies outsourcing complete fresher recruitment",
    features: [
      "Full-Time Dedicated Recruiter",
      "Branding, Sourcing, Screening, Interviews",
      "Offer Rollouts & Onboarding Coordination",
      "Campus Drive Support (Virtual or Onsite)",
      "KPI Tracking & Weekly Reporting",
      "Custom plans for 50+ Hires/month"
    ],
    buttonText: "Get Started",
    highlight: false,
    logo: Three,
    className_Icon: "card-icon Three_I",
    className_Button: "plan-button Three_B"
  },
  {
    title: "On-Payroll Fresher Hiring",
    tag: "Direct Onboarding",
    price: "₹10,000",
    type: "per hire",
    detail: "Best for companies onboarding candidates directly to their payroll",
    features: [
      "Background Verification & Documentation",
      "PF/ESI/Gratuity Setup Assistance",
      "Offer Letter Drafting & Joining Management",
      "Onboarding Consultation & Guidance",
      "Optional ₹1,000/month per employee for HR support"
    ],
    buttonText: "Get Started",
    highlight: false,
    logo: Four,
    className_Icon: "card-icon Four_I",
    className_Button: "plan-button Four_B"
  },
  {
    title: "Third-Party Payroll for Freshers",
    tag: "CRTD's Payroll",
    price: "₹8,000 – ₹10,000",
    type: "per employee/month",
    detail: "Best for companies preferring to keep candidates under CRTD's payroll",
    features: [
      "Monthly Payroll Processing",
      "Statutory Compliance (PF, ESI, TDS, etc.)",
      "Payslips, Tax filings, and Form-16",
      "Attendance & Leave tracking",
      "Exit & Final Settlement Services",
      "Dedicated Payroll Account Manager"
    ],
    buttonText: "Get Started",
    highlight: false,
    logo: Five,
    className_Icon: "card-icon Five_I",
    className_Button: "plan-button Five_B"
  }
];

const ContactFormModal = ({ onClose, selectedPlan }) => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    company: '',
    services: selectedPlan || '',
    address: '',
    developers: '',
    message: ''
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
        onClose();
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
    
    // Check for empty fields
    const emptyFields = Object.values(form).some(value => value.trim() === "");
    if (emptyFields) {
      toast.error('Please fill all required fields before submitting.', {
        position: "bottom-right",
        autoClose: 4000,
      });
      return;
    }

    // if (Object.keys(errors).length > 0) {
    //   toast.error('Please fix the errors in the form before submitting.', {
    //     position: "bottom-right",
    //     autoClose: 8000,
    //   });
    //   return;
    // }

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
    <div className="crtd-modal-overlay">
      <div className="crtd-modal-content">
        <span className="absolute top-6 right-8 z-2"><button className="cursor-pointer crtd-modal-close text-[24px]" onClick={onClose}>×</button></span>
        <h2 className="crtd-contact-form-title">Send Us a Message</h2>

        <form className="crtd-contact-form" onSubmit={handleSubmit}>
          <div className="crtd-form-row">
            <div className="crtd-form-group">
              <label htmlFor="fullName" className="crtd-form-label">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Your name"
                className={`crtd-form-input ${errors.fullName ? 'error' : ''}`}
                value={form.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            <div className="crtd-form-group">
              <label htmlFor="email" className="crtd-form-label">Business Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
                className={`crtd-form-input ${errors.email ? 'error' : ''}`}
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
          </div>

          <div className="crtd-form-row">
            <div className="crtd-form-group">
              <label htmlFor="company" className="crtd-form-label">Company Name *</label>
              <input
                type="text"
                id="company"
                name="company"
                placeholder="Your company"
                className={`crtd-form-input ${errors.company ? 'error' : ''}`}
                value={form.company}
                onChange={handleChange}
              />
              {errors.company && <span className="error-message">{errors.company}</span>}
            </div>

            <div className="crtd-form-group">
              <label htmlFor="services" className="crtd-form-label">Services Interested in *</label>
              <div className="crtd-select-wrapper">
                <select
                  id="services"
                  name="services"
                  className={`crtd-form-select ${errors.services ? 'error' : ''}`}
                  value={form.services}
                  onChange={handleSelectChange}
                >
                  <option value="" disabled hidden>Select a service</option>
                  {plans.map((plan, index) => (
                    <option key={index} value={plan.title}>{plan.title}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-[10px] top-1/2 transform -translate-y-1/2 text-[#8A8484] text-2xl pointer-events-none" />
              </div>
              {errors.services && <span className="error-message">{errors.services}</span>}
            </div>
          </div>

          <div className="crtd-form-row">
            <div className="crtd-form-group">
              <label htmlFor="address" className="crtd-form-label">Office Address *</label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="Address"
                className={`crtd-form-input ${errors.address ? 'error' : ''}`}
                value={form.address}
                onChange={handleChange}
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            <div className="crtd-form-group">
              <label htmlFor="developers" className="crtd-form-label">Number of Developers Needed *</label>
              <input
                type="number"
                id="developers"
                name="developers"
                placeholder="Enter the numbers"
                className={`crtd-form-input ${errors.developers ? 'error' : ''}`}
                value={form.developers}
                min="1"
                onKeyDown={(e) => {
                  if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
                    e.preventDefault();
                  }
                }}
                onChange={handleChange}
              />
              {errors.developers && <span className="error-message">{errors.developers}</span>}
            </div>
          </div>

          <div className="crtd-form-group">
            <label htmlFor="message" className="crtd-form-label">Subject or Message *</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              className={`crtd-form-textarea ${errors.message ? 'error' : ''}`}
              value={form.message}
              onChange={handleChange}
            ></textarea>
            {errors.message && <span className="error-message">{errors.message}</span>}
          </div>

          <button
            type="submit"
            disabled={!isFormValid || isSendingOTP || isSubmitting}
            className={`cursor-pointer crtd-form-submit-btn ${isFormValid ? "enabled" : "disabled-look"}`}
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

const PricingPlans = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleButtonClick = (planTitle) => {
    setSelectedPlan(planTitle);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPlan(null);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="pricing-section" id="pricing-section">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={true}
        pauseOnHover={false}
        limit={1}
        theme="light"
      />

      {showModal && <ContactFormModal onClose={closeModal} selectedPlan={selectedPlan} />}
      <div className="pricing-header">
        <h2 className="section-title">Our Pricing Plans</h2>
        <p className="section-subtitle">
          Whether you're looking for one hire or one hundred, we provide structured solutions<br />
          tailored to your hiring needs
        </p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`pricing-card ${plan.highlight ? 'highlighted' : ''}`}
          >
            <div className="card-top">
              <div className={plan.className_Icon}>
                <img src={plan.logo} alt="Plan icon" />
              </div>
              <h3 className="plan-title">{plan.title}</h3>
              <p className="plan-tag">{plan.tag}</p>
              <div className="price-wrapper">
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">/{plan.type}</span>
              </div>
              <p className="price-detail">{plan.detail}</p>
            </div>

            <div className="card-features">
              <ul>
                {plan.features.map((feature, i) => (
                  <li key={i} className="feature-item">
                    <span className={`check-icon ${plan.title === "Standard Fresher Recruitment" ? "standard-freshers-tick" :
                        plan.title === "End-to-End Fresher Hiring" ? "end-to-end-freshers-tick" :
                          plan.title === "On-Payroll Fresher Hiring" ? "on-payroll-freshers-tick" : ""
                      }`}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={plan.className_Button}
              onClick={() => handleButtonClick(plan.title)}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      <div className="pricing-footer">
        <p className="footer-text">
          Not sure which plan fits your needs? Contact us for a customized solution.
        </p>
        <button
          className="cta-button"
          onClick={() => scrollToSection('contact-form')}
        >
          Get Custom Quote
        </button>
      </div>
    </section>
  );
};

export default PricingPlans;