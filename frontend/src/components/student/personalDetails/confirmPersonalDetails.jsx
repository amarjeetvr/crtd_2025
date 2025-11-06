import React, { useRef, useState, useEffect } from "react";
import axios from "../../../utils/axiosInstance";
import { User, MapPin, Phone, Mail, Calendar, ChevronDown, Loader2Icon } from "lucide-react";
import date from "../../../assets/date.svg";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CareerGuidanceNavbar from "../../studentSideNavBar";
import ProfileCompletion from "./profileComplete";


const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const ConfirmPersonalDetails = () => {
  const dateInputRef = useRef(null);

  // 2. Create to open the date picker
  const handleIconClick = () => {
    dateInputRef.current?.showPicker();
  };

  const [profileComplete, setProfileComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    dob: "",
    fathersName: "",
    phoneNumber: "",
    whatsapp: "",
    birthState: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    isSameAddress: false,
    currentState: "",
    currentCity: "",
    currentPincode: "",
    currentAddress: "",
  });

  const [showBirthStateDropdown, setShowBirthStateDropdown] = useState(false);
  const [showCurrentStateDropdown, setShowCurrentStateDropdown] = useState(false);

  // Refs for dropdown wrappers
  const birthStateRef = useRef(null);
  const currentStateRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      // If click is outside the Birth State dropdown
      if (birthStateRef.current && !birthStateRef.current.contains(event.target)) {
        setShowBirthStateDropdown(false);
      }
      // If click is outside the Current State dropdown
      if (currentStateRef.current && !currentStateRef.current.contains(event.target)) {
        setShowCurrentStateDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);



  const navigate = useNavigate();

  useEffect(() => {
    // Check if profile is complete from localStorage
    const userDataStr = localStorage.getItem("userData");
    if (userDataStr) {
      const userData = JSON.parse(userDataStr);
      setProfileComplete(userData.personalDetailsCompleted === true);
    }

    axios
      .get("/api/personalDetails/getStudentProfile")
      .then((res) => {
        const data = res.data;
        if (!data.success) {
          toast.error("Failed to load profile data");
          return;
        }
        if (!data.student) {
          // First time – load from user model
          setFormData((prev) => ({
            ...prev,
            email: data.user?.email || "",
            fullName: data.user?.fullName || "",
            phoneNumber: data.user?.phone || "",
          }));
          return;
        }
        const student = data.student;
        const isSame = typeof student.isSameAddress === "boolean" ? student.isSameAddress : false;
        setFormData({
          email: student.user?.email || "",
          fullName: student.user?.fullName || "",
          dob: student.dob || "",
          fathersName: student.fathersName || "",
          phoneNumber: student.user?.phone || "",
          whatsapp: student.whatsAppNumber || "",
          birthState: student.permanentAddress?.birthState || "",
          address: student.permanentAddress?.address || "",
          city: student.permanentAddress?.city || "",
          state: student.permanentAddress?.birthState || "",
          pinCode: student.permanentAddress?.pincode || "",
          isSameAddress: isSame,
          currentState: isSame ? student.permanentAddress?.birthState || "" : student.currentAddress?.currentState || "",
          currentCity: isSame ? student.permanentAddress?.city || "" : student.currentAddress?.city || "",
          currentPincode: isSame ? student.permanentAddress?.pincode || "" : student.currentAddress?.pincode || "",
          currentAddress: isSame ? student.permanentAddress?.address || "" : student.currentAddress?.address || "",
        });
      })
      .catch((err) => {
        console.error("❌ Error fetching profile:", err);
        if (err.response && err.response.status === 401) {
          toast.error("Session expired. Please login again.");
          navigate("/login");
        } else {
          toast.error("Failed to load profile data");
        }
      });
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "isSameAddress") {
      // If checkbox is checked, copy permanent address details to current address
      setFormData((prev) => ({
        ...prev,
        isSameAddress: checked,
        currentState: checked ? prev.permanentBirthState : "",
        currentCity: checked ? prev.permanentCity : "",
        currentPincode: checked ? prev.permanentPincode : "",
        currentAddress: checked ? prev.permanentAddress : ""
      }));
    } else {
      setFormData((prev) => {
        let newValue = value;

        // Input validation for different field types
        // City validation - only allow letters, spaces, hyphens, and apostrophes
        if (name === "permanentCity" || name === "currentCity") {
          newValue = value.replace(/[^a-zA-Z\s\-']/g, "");
        }

        // Pincode validation - only allow 6 digits
        if (name === "permanentPincode" || name === "currentPincode") {
          newValue = value.replace(/[^0-9]/g, "").slice(0, 6);
        }

        // Address validation - prevent special characters like @, #, %, etc. (allow & for business names)
        if (name === "permanentAddress" || name === "currentAddress") {
          newValue = value.replace(/[@#%^*()+={}[\]|\\:";'<>?]/g, "");
        }

        // Restrict WhatsApp number to digits only and max 10
        if (name === "whatsAppNumber") {
          if (!/^\d{0,10}$/.test(value)) {
            // If invalid, keep previous value
            newValue = prev.whatsAppNumber;
          }
        }

        const newState = {
          ...prev,
          [name]: newValue,
        };

        // Update current address if "same address" is checked
        if (prev.isSameAddress) {
          switch (name) {
            case "permanentBirthState":
              newState.currentState = newValue;
              break;
            case "permanentCity":
              newState.currentCity = newValue;
              break;
            case "permanentPincode":
              newState.currentPincode = newValue;
              break;
            case "permanentAddress":
              newState.currentAddress = newValue;
              break;
          }
        }
        return newState;
      });
    }
  };

  const validateForm = () => {
    const nameRegex = /^[A-Za-z\s]{3,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!nameRegex.test(formData.fullName)) {
      toast.error("Please enter a valid full name (letters only, min 3 characters).");
      return false;
    }

    if (!nameRegex.test(formData.fathersName)) {
      toast.error("Please enter a valid father's name.");
      return false;
    }

    if (!formData.dob) {
      toast.error("Please select your date of birth.");
      return false;
    }

    // Check if the selected date is not in the future
    const selectedDate = new Date(formData.dob);
    const today = new Date();
    if (selectedDate > today) {
      toast.error("Date of birth cannot be in the future.");
      return false;
    }

    if (!phoneRegex.test(formData.whatsAppNumber)) {
      toast.error("Please enter a valid 10-digit WhatsApp number starting with 6-9.");
      return false;
    }

    if (!formData.permanentBirthState || !formData.permanentCity || !formData.permanentAddress) {
      toast.error("Please fill in all permanent address fields.");
      return false;
    }

    // City validation - only allow letters, spaces, hyphens, and apostrophes
    const cityPattern = /^[a-zA-Z\s\-']+$/;
    if (!cityPattern.test(formData.permanentCity)) {
      toast.error("Permanent City should only contain letters, spaces, hyphens, and apostrophes.");
      return false;
    }

    // Pincode validation - must be exactly 6 digits
    const strictPincodePattern = /^\d{6}$/;
    if (!strictPincodePattern.test(formData.permanentPincode)) {
      toast.error("Permanent PIN Code must be exactly 6 digits.");
      return false;
    }

    // Address validation - prevent special characters (allow & for business names)
    const addressPattern = /^[a-zA-Z0-9\s\-',./()&]+$/;
    if (!addressPattern.test(formData.permanentAddress)) {
      toast.error("Permanent Address contains invalid characters. Please remove special characters like @, #, %, etc.");
      return false;
    }

    if (!formData.isSameAddress) {
      if (!formData.currentState || !formData.currentCity || !formData.currentAddress) {
        toast.error("Please fill in all current address fields.");
        return false;
      }

      if (!cityPattern.test(formData.currentCity)) {
        toast.error("Current City should only contain letters, spaces, hyphens, and apostrophes.");
        return false;
      }

      if (!strictPincodePattern.test(formData.currentPincode)) {
        toast.error("Current PIN Code must be exactly 6 digits.");
        return false;
      }

      if (!addressPattern.test(formData.currentAddress)) {
        toast.error("Current Address contains invalid characters. Please remove special characters like @, #, %, etc.");
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      const payload = {
        fullName: formData.fullName,
        dob: formData.dob,
        fathersName: formData.fathersName,
        phoneNumber: formData.phoneNumber,
        whatsapp: formData.whatsAppNumber,
        birthState: formData.permanentBirthState,
        address: formData.permanentAddress,
        city: formData.permanentCity,
        state: formData.permanentBirthState,
        pinCode: formData.permanentPincode,
        isSameAddress: formData.isSameAddress,
        currentState: formData.isSameAddress ? formData.permanentBirthState : formData.currentState,
        currentCity: formData.isSameAddress ? formData.permanentCity : formData.currentCity,
        currentPincode: formData.isSameAddress ? formData.permanentPincode : formData.currentPincode,
        currentAddress: formData.isSameAddress ? formData.permanentAddress : formData.currentAddress,
      };

      await axios.post("/api/personalDetails/createStudentProfile", payload);

      // Save personal details to localStorage for sidebar completion check
      localStorage.setItem('personalDetails', JSON.stringify(payload));

      // Update user data to mark personal details as completed
      let userData = {};
      try {
        userData = JSON.parse(localStorage.getItem('userData')) || {};
      } catch {
        userData = {};
      }
      userData.personalDetailsCompleted = true;
      localStorage.setItem('userData', JSON.stringify(userData));

      // Set profile as complete
      setProfileComplete(true);
      localStorage.setItem("profileComplete", "true");

      // Trigger updates for sidebar and other components
      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new Event('forceSidebarUpdate'));

      toast.success("Details saved successfully!");
      setIsLoading(false);
      navigate("/dashboard"); // Navigate to dashboard
    } catch (err) {
      console.error("Error submitting form:", err);
      setIsLoading(false);
      if (err.response && err.response.status === 401) {
        toast.error("Session expired. Please login again.");
        navigate("/login");
      } else if (!navigator.onLine) {
        toast.error("You appear to be offline. Please check your internet connection.");
      } else {
        toast.error("Network error while saving details. Please try again.");
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50 w-full">
      <div className="md:w-72 w-full">
        <CareerGuidanceNavbar activeTab="personalDetails" />
      </div>

      <div className="w-full md:w-[calc(100%-18rem)] flex-1 p-4 md:p-6 overflow-y-auto md:ml-9 md:pb-0">

        <div className="max-w-6xl mx-auto">
          <ProfileCompletion
            isComplete={profileComplete}
            title={profileComplete ? "Personal details completed!" : "Complete your personal details"}
            message={profileComplete ? "Thank you for providing your personal information." : "Please fill in all required personal information to proceed."}
          />
          <div className="block md:hidden ml-1 mb-4 ">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">
              Personal Details
            </h2>
            <p className="text-sm text-[#4D4D4D]">
              Please provide your Personal Information
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-8">

            <form onSubmit={handleSubmit}>
              {/* Personal Details */}
              <div>
                <div className="hidden md:block">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Personal Details
                  </h2>
                  <p className="text-sm text-[#4D4D4D] mb-6">
                    Please provide your Personal Information
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email ID
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-4 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        readOnly
                        value={formData.email}
                        onChange={handleInputChange}
                        className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400  w-full pl-10 pr-4 py-2.5 rounded-lg text-black border-[1px] border-gray-300 outline-none "
                        placeholder="john@gmail.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      readOnly
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 w-full px-4 py-2.5 rounded-lg text-black border-[1px] border-gray-300  outline-none"
                      placeholder="John Francis D'Souza"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth
                    </label>

                    <div className="relative">
                      {/* Left-side icon */}
                      <Calendar className="absolute left-3 top-3 w-5 h-5 text-black" />

                      <input
                        ref={dateInputRef}
                        placeholder="DD-MM-YYYY"
                        name="dob"
                        type="date"
                        value={formData.dob}
                        onChange={handleInputChange}
                        max={new Date().toISOString().split("T")[0]}
                        className={`
                          w-full pl-10 pr-4 sm:pr-12 py-2.5 h-11.5 rounded-lg font-medium border-[1px] border-gray-300 bg-white
                          hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none
                          text-sm sm:text-base 
                          placeholder:text-sm sm:placeholder:text-base md:placeholder:text-lg
                          [&::-webkit-calendar-picker-indicator]:opacity-0
                          ${formData.dob ? "text-black" : "text-gray-400"}
                        `}
                      />

                      {/* Custom right-side icon (hidden on mobile) */}
                      <img
                        src={date}
                        alt="calendar"
                        onClick={handleIconClick}
                        className=" absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 "
                      />
                    </div>
                  </div>


                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Father's Name
                    </label>
                    <input
                      type="text"
                      name="fathersName"
                      value={formData.fathersName}
                      onChange={handleInputChange}
                      className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full px-4 py-2.5 border border-gray-300 rounded-lg "
                      placeholder="Father's Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        name="phoneNumber"
                        readOnly
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg "
                        placeholder="1234567890"
                        maxLength={10}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      WhatsApp Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        maxLength={10}
                        name="whatsAppNumber"
                        value={formData.whatsAppNumber}
                        onChange={handleInputChange}
                        className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg "
                        placeholder="1234567890"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Permanent Address */}
              <div>
                <h2 className="text-xl font-semibold mb-2 mt-5">
                  Permanent Address
                </h2>
                <p className="text-sm text-gray-600 mb-6">
                  Please provide your Permanent Address
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Birth State
                    </label>
                    <div className="relative" ref={birthStateRef}>
                      <div
                        onClick={() => setShowBirthStateDropdown(!showBirthStateDropdown)}
                        className={`cursor-pointer hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none flex justify-between items-center w-full border border-gray-300 text-black bg-white rounded-lg px-4 py-2.5`}
                      >
                        <span className={formData.permanentBirthState ? "text-black" : "text-[#6b6b6b]"}>
                          {formData.permanentBirthState || "State"}
                        </span>
                        <ChevronDown className="w-4 h-4 ml-2 text-gray-500" />
                      </div>

                      {showBirthStateDropdown && (
                        <div className="absolute z-10 bg-white border border-gray-300 rounded-md mt-1 w-full max-h-60 overflow-y-auto shadow-lg">
                          {indianStates.map((state) => (
                            <div
                              key={state}
                              onClick={() => {
                                const syntheticEvent = { target: { name: 'permanentBirthState', value: state } };
                                handleInputChange(syntheticEvent);
                                setShowBirthStateDropdown(false);
                              }}
                              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            >
                              {state}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="permanentCity"
                      value={formData.permanentCity}
                      onChange={handleInputChange}
                      className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full px-4 py-2.5 border border-gray-300 rounded-lg "
                      placeholder="City"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      PIN Code
                    </label>
                    <input
                      type="text"
                      name="permanentPincode"
                      value={formData.permanentPincode}
                      onChange={handleInputChange}
                      className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full px-4 py-2.5 border border-gray-300 rounded-lg "
                      placeholder="PIN Code"
                    />
                  </div>
                </div>

                <div className="my-4">
                  <label className="block text-sm font-medium mb-2">
                    Address
                  </label>
                  <textarea
                    name="permanentAddress"
                    value={formData.permanentAddress}
                    onChange={handleInputChange}
                    rows={4}
                    className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 w-full px-4 py-2.5 rounded-lg text-black border-[1px] border-gray-300 resize-none outline-none"
                    placeholder="Enter your permanent address"
                  />
                </div>

                <div className="flex items-start space-x-2 ">
                  <input
                    type="checkbox"
                    id="isSameAddress"
                    name="isSameAddress"
                    checked={formData.isSameAddress}
                    onChange={handleInputChange}
                    className="mt-1 w-4 h-3 cursor-pointer"
                  />
                  <label
                    htmlFor="isSameAddress"
                    className="text-sm text-gray-700 cursor-pointer"
                  >
                    Check this box if your current address is the same as your
                    permanent address.
                  </label>
                </div>
              </div>

              {/* Current Address */}
              <div>
                <h2 className="text-xl font-semibold mb-2 mt-3">
                  Current Address
                </h2>
                <p className="text-sm text-gray-600 mb-6">
                  Please provide your Current Address
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current State
                    </label>
                    <div className="relative" ref={currentStateRef}>
                      {/* This is the clickable input box */}
                      <div
                        onClick={() => {
                          if (!formData.isSameAddress) {
                            setShowCurrentStateDropdown(!showCurrentStateDropdown);
                          }
                        }}
                        className={`${formData.isSameAddress
                            ? "bg-gray-100 cursor-not-allowed"
                            : "cursor-pointer hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400"
                          } outline-none flex justify-between items-center w-full border border-gray-300 text-black bg-white rounded-lg px-4 py-2.5`}
                      >
                        <span className={formData.currentState ? "text-black" : "text-[#6b6b6b]"}>
                          {formData.currentState || "State"}
                        </span>
                        <ChevronDown className="w-4 h-4 ml-2 text-gray-500" />
                      </div>

                      {/* This is the dropdown list that appears */}
                      {showCurrentStateDropdown && !formData.isSameAddress && (
                        <div className="absolute z-10 bg-white border border-gray-300 rounded-md mt-1 w-full max-h-60 overflow-y-auto shadow-lg">
                          {indianStates.map((state) => (
                            <div
                              key={state}
                              onClick={() => {
                                const syntheticEvent = { target: { name: 'currentState', value: state } };
                                handleInputChange(syntheticEvent);
                                setShowCurrentStateDropdown(false); // Close dropdown on selection
                              }}
                              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            >
                              {state}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="currentCity"
                      value={formData.currentCity}
                      onChange={handleInputChange}
                      disabled={formData.isSameAddress}
                      className={`hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full px-4 py-2.5 border border-gray-300 rounded-lg  ${formData.isSameAddress ? "bg-gray-100" : ""
                        }`}
                      placeholder="City"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      PIN Code
                    </label>
                    <input
                      type="text"
                      name="currentPincode"
                      value={formData.currentPincode}
                      onChange={handleInputChange}
                      disabled={formData.isSameAddress}
                      className={`hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full px-4 py-2.5 border border-gray-300 rounded-lg  ${formData.isSameAddress ? "bg-gray-100" : ""
                        }`}
                      placeholder="PIN Code"
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <textarea
                    name="currentAddress"
                    value={formData.currentAddress}
                    onChange={handleInputChange}
                    disabled={formData.isSameAddress}
                    rows={4}
                    className={`hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full px-4 py-2.5 rounded-lg text-black border-[1px] border-gray-300 resize-none ${formData.isSameAddress
                      ? "bg-gray-100"
                      : ""
                      } outline-none`}
                    placeholder="Enter your current address"
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 justify-end">
                <button
                  type="submit"
                  className="cursor-pointer w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2Icon className="animate-spin" />
                  ) : (
                    "Confirm Your Details"
                  )}
                </button>
              </div>
            </form>
          </div>
          {/* <p className="text-sm text-center mt-10 text-gray-500">
            © 2025 CRTD Technologies. All rights reserved.
          </p> */}
          <p className=" text-center text-gray-400 text-base font-normal p-[24px]  font-poppins mt-6">
              © 2025 CRTD Technologies. All rights reserved.
          </p>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>);
};

const _formatDateForInput = (dob) => {
  // Converting DD-MM-YYYY to YYYY-MM-DD for input[type="date"]
  if (!dob || dob.split("-").length !== 3) return "";
  const [dd, mm, yyyy] = dob.split("-");
  return `${yyyy}-${mm}-${dd}`;
};

export default ConfirmPersonalDetails;



