import React, { useRef, useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  Loader2Icon,
  ChevronDown,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "../../../utils/axiosInstance";
import CareerGuidanceNavbar from "../../studentSideNavBar";
import date from "../../../assets/date.svg";

const EditDetails = () => {
  const dobInputRef = useRef(null);

  //handler to open the date picker for this specific input
  const handleDobIconClick = () => {
    dobInputRef.current?.showPicker();
  };

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    dob: "",
    fathersName: "",
    whatsAppNumber: "",
    permanentBirthState: "",
    permanentCity: "",
    permanentPincode: "",
    permanentAddress: "",
    isSameAddress: false,
    currentState: "",
    currentCity: "",
    currentPincode: "",
    currentAddress: "",
  });

  const [showPermanentStateDropdown, setShowPermanentStateDropdown] =
    useState(false);
  const [showCurrentStateDropdown, setShowCurrentStateDropdown] =
    useState(false);

  // Refs for dropdown wrappers
  const birthStateRef = useRef(null);
  const currentStateRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      // If click is outside the Birth State dropdown
      if (
        birthStateRef.current &&
        !birthStateRef.current.contains(event.target)
      ) {
        setShowPermanentStateDropdown(false);
      }
      // If click is outside the Current State dropdown
      if (
        currentStateRef.current &&
        !currentStateRef.current.contains(event.target)
      ) {
        setShowCurrentStateDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const indianStates = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ];

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    axios
      .get("/api/personalDetails/getStudentProfile")
      .then((res) => {
        const student = res.data.student || {};
        const user = student.user || {};

        setFormData({
          fullName: user.fullName || student.fullName || "",
          email: user.email || "",
          phoneNumber: user.phone || "",
          dob: student.dob || "",
          fathersName: student.fathersName || "",
          whatsAppNumber: student.whatsAppNumber || "",

          // Permanent Address
          permanentBirthState: student.permanentAddress?.birthState || "",
          permanentCity: student.permanentAddress?.city || "",
          permanentPincode: student.permanentAddress?.pincode || "",
          permanentAddress: student.permanentAddress?.address || "",

          isSameAddress: student.isSameAddress || false,

          // Current Address
          currentState: student.currentAddress?.currentState || "",
          currentCity: student.currentAddress?.city || "",
          currentPincode: student.currentAddress?.pincode || "",
          currentAddress: student.currentAddress?.address || "",
        });
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        toast.error("Failed to load profile.");
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Reset profile completion status when user makes any changes
    localStorage.setItem("profileComplete", "false");

    // Input validation for different field types
    let validatedValue = value;

    // City validation - only allow letters, spaces, hyphens, and apostrophes
    if (name === "permanentCity" || name === "currentCity") {
      validatedValue = value.replace(/[^a-zA-Z\s\-']/g, "");
    }

    // Pincode validation - only allow 6 digits
    if (name === "permanentPincode" || name === "currentPincode") {
      validatedValue = value.replace(/[^0-9]/g, "").slice(0, 6);
    }

    // Address validation - prevent special characters like @, #, %, etc. (allow & for business names)
    if (name === "permanentAddress" || name === "currentAddress") {
      validatedValue = value.replace(/[@#%^*()+={}[\]|\\:";'<>?]/g, "");
    }

    if (name === "isSameAddress") {
      if (checked) {
        setFormData((prev) => ({
          ...prev,
          isSameAddress: true,
          currentState: prev.permanentBirthState,
          currentCity: prev.permanentCity,
          currentPincode: prev.permanentPincode,
          currentAddress: prev.permanentAddress,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          isSameAddress: false,
          currentState: "",
          currentCity: "",
          currentPincode: "",
          currentAddress: "",
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : validatedValue,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // ...existing validation code...
    const payload = {
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      dob: formData.dob,
      fathersName: formData.fathersName,
      whatsAppNumber: formData.whatsAppNumber,
      isSameAddress: formData.isSameAddress,
      permanentAddress: {
        birthState: formData.permanentBirthState,
        city: formData.permanentCity,
        pincode: formData.permanentPincode,
        address: formData.permanentAddress,
      },
      currentAddress: {
        currentState: formData.currentState,
        city: formData.currentCity,
        pincode: formData.currentPincode,
        address: formData.currentAddress,
      },
    };

    try {
      setIsLoading(true);
      await axios.put("/api/personalDetails/updateStudentProfile", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      toast.success("Profile updated successfully!");
      // Reset profile completion status since details were edited
      localStorage.setItem("profileComplete", "false");
      // Trigger forceSidebarUpdate to fetch fresh name from backend
      window.dispatchEvent(new Event("forceSidebarUpdate"));
      setTimeout(() => {
        window.location.href = "/personal-details";
      }, 2000);
    } catch (error) {
      console.error("Update error:", error);
      toast.error("Failed to update profile.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @media (max-width: 640px) {
          input[type="date"]::-webkit-calendar-picker-indicator {
            opacity: 0 !important;
            display: none !important;
            pointer-events: none !important;
            visibility: hidden !important;
            position: absolute !important;
            right: -9999px !important;
          }
          input[type="date"]::-moz-calendar-picker-indicator {
            opacity: 0 !important;
            display: none !important;
            pointer-events: none !important;
            visibility: hidden !important;
            position: absolute !important;
            right: -9999px !important;
          }
          input[type="date"] {
            background: transparent;
            -webkit-appearance: none !important;
            -moz-appearance: none !important;
          }
        }
        
        /* Additional fallback for all screen sizes */
        input[type="date"]::-webkit-calendar-picker-indicator {
          opacity: 0;
          pointer-events: none;
        }
        input[type="date"]::-moz-calendar-picker-indicator {
          opacity: 0;
          pointer-events: none;
        }
      `}</style>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
      />
      <div className="flex flex-col md:flex-row h-screen bg-gray-50 w-full">
        <div className="md:w-72 w-full">
          <CareerGuidanceNavbar />
        </div>

        <div className="w-full md:w-[calc(100%-18rem)] flex-1 p-4 md:p-6 overflow-y-auto md:ml-9 md:pb-0">
          <div className="max-w-6xl mx-auto">
            <div className="block md:hidden ml-1 mb-4 ">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Personal Details
              </h2>
              <p className="text-sm text-[#4D4D4D]">
                Please provide your Personal Information
              </p>
            </div>
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-lg shadow-sm p-6 space-y-8"
            >
              <section>
                <div className="hidden md:block">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Personal Details
                  </h2>
                  <p className="text-sm text-[#4D4D4D] mb-6">
                    Please provide your Personal Information
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: "Email ID", name: "email", type: "email" },
                    { label: "Full Name", name: "fullName", type: "text" },
                    {
                      label: "Date of Birth",
                      name: "dob",
                      type: "date",
                      icon: (
                        <Calendar className="absolute left-1 w-5 h-5 text-black" />
                      ),
                      placeholder: "DD-MM-YYYY",
                    },
                    {
                      label: "Father's Name",
                      name: "fathersName",
                      type: "text",
                    },
                    { label: "Phone Number", name: "phoneNumber", type: "tel" },
                    {
                      label: "WhatsApp Number",
                      name: "whatsAppNumber",
                      type: "tel",
                    },
                  ].map(({ label, name, type = "text", icon, placeholder }) => (
                    <div key={name}>
                      <label className="block text-sm font-medium mb-2">
                        {label}
                      </label>
                      <div className="relative">
                        {icon && (
                          <div className="absolute left-3 top-3">{icon}</div>
                        )}
                        <input
                          type={type}
                          name={name}
                          ref={name === "dob" ? dobInputRef : null}
                          value={formData[name]}
                          onChange={handleInputChange}
                          placeholder={placeholder || label}
                          className={
                            type === "date"
                              ? `w-full pl-10 pr-12 sm:pr-4 py-2.5 rounded-lg text-black border border-black bg-white hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none
                                [&::-webkit-calendar-picker-indicator]:opacity-0
                                [&::-webkit-calendar-picker-indicator]:absolute
                                [&::-webkit-calendar-picker-indicator]:inset-0
                                [&::-webkit-calendar-picker-indicator]:w-full
                                [&::-webkit-calendar-picker-indicator]:h-full
                                [&::-webkit-calendar-picker-indicator]:cursor-pointer
                                [&::-webkit-calendar-picker-indicator]:pointer-events-none
                                [&::-moz-calendar-picker-indicator]:opacity-0
                                [&::-moz-calendar-picker-indicator]:pointer-events-none`
                              : `hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full ${
                                  icon ? "pl-10" : "pl-4"
                                } pr-4 py-2.5 rounded-lg border border-black text-black ${
                                  name === "fullName" ||
                                  name === "email" ||
                                  name === "phoneNumber"
                                    ? "bg-white cursor-not-allowed"
                                    : ""
                                }`
                          }
                          required
                          readOnly={
                            name === "fullName" ||
                            name === "email" ||
                            name === "phoneNumber"
                          }
                        />
                        {name === "dob" && (
                          <img
                            src={date}
                            alt="calendar"
                            onClick={handleDobIconClick}
                            className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 z-10 pointer-events-auto"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-2">
                  Permanent Address
                </h2>
                <p className="text-sm text-gray-600 mb-6">
                  Please provide your Permanent Address
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Birthplace State
                    </label>
                    <div className="relative" ref={birthStateRef}>
                      <div
                        onClick={() =>
                          setShowPermanentStateDropdown(
                            !showPermanentStateDropdown
                          )
                        }
                        className="cursor-pointer hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none flex justify-between items-center w-full border border-black text-black bg-white rounded-lg px-4 py-2.5"
                      >
                        <span
                          className={
                            formData.permanentBirthState
                              ? "text-black"
                              : "text-gray-400"
                          }
                        >
                          {formData.permanentBirthState || "Select State"}
                        </span>
                        <ChevronDown className="w-4 h-4 text-gray-500" />
                      </div>
                      {showPermanentStateDropdown && (
                        <div className="absolute z-10 bg-white border border-black rounded-md mt-1 w-full max-h-60 overflow-y-auto shadow-lg">
                          {indianStates.map((state) => (
                            <div
                              key={state}
                              onClick={() => {
                                handleInputChange({
                                  target: {
                                    name: "permanentBirthState",
                                    value: state,
                                  },
                                });
                                setShowPermanentStateDropdown(false);

                                // If same address is checked, update current state too
                                if (formData.isSameAddress) {
                                  handleInputChange({
                                    target: {
                                      name: "currentState",
                                      value: state,
                                    },
                                  });
                                }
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
                  {[
                    { label: "City", name: "permanentCity" },
                    { label: "PIN Code", name: "permanentPincode" },
                  ].map(({ label, name }) => (
                    <div key={name}>
                      <label className="block text-sm font-medium mb-2">
                        {label}
                      </label>
                      <input
                        type="text"
                        name={name}
                        value={formData[name]}
                        onChange={handleInputChange}
                        className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full px-4 py-2.5 rounded-lg border border-black text-black"
                        placeholder={label}
                        required
                      />
                    </div>
                  ))}
                </div>

                <div className="relative my-4">
                  <label className="block text-sm font-medium text-[#000000] mb-2">
                    Address
                  </label>

                  {/* Icon inside textarea */}
                  <MapPin
                    size={18}
                    color="#423e3e"
                    strokeWidth={1.25}
                    className="absolute top-[42px] left-3 pointer-events-none"
                  />

                  {/* Textarea with left padding to make space for icon */}
                  <textarea
                    name="permanentAddress"
                    value={formData.permanentAddress}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg text-black border border-black resize-none hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none"
                    placeholder="Enter your current address"
                  />
                </div>

                <div className="flex items-start space-x-2">
                  <input
                    type="checkbox"
                    name="isSameAddress"
                    checked={formData.isSameAddress}
                    onChange={handleInputChange}
                    className="w-4 h-4"
                  />
                  <label className="text-sm text-gray-700">
                    Check this box if your current address is the same as your
                    permanent address.
                  </label>
                </div>
              </section>

              {!formData.isSameAddress && (
                <section>
                  <h2 className="text-xl font-semibold mb-2">
                    Current Address
                  </h2>
                  <p className="text-sm text-gray-600 mb-6">
                    Please provide your Current Address
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Current State
                      </label>
                      <div className="relative" ref={currentStateRef}>
                        <div
                          onClick={() =>
                            !formData.isSameAddress &&
                            setShowCurrentStateDropdown(
                              !showCurrentStateDropdown
                            )
                          }
                          className={`${
                            formData.isSameAddress
                              ? "bg-gray-100 cursor-not-allowed"
                              : "cursor-pointer hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400"
                          } outline-none flex justify-between items-center w-full border border-black text-black rounded-lg px-4 py-2.5`}
                        >
                          <span
                            className={
                              formData.currentState
                                ? "text-black"
                                : "text-gray-400"
                            }
                          >
                            {formData.currentState || "Select State"}
                          </span>
                          <ChevronDown className="w-4 h-4 text-gray-500" />
                        </div>
                        {!formData.isSameAddress &&
                          showCurrentStateDropdown && (
                            <div className="absolute z-10 bg-white border border-black rounded-md mt-1 w-full max-h-60 overflow-y-auto shadow-lg">
                              {indianStates.map((state) => (
                                <div
                                  key={state}
                                  onClick={() => {
                                    handleInputChange({
                                      target: {
                                        name: "currentState",
                                        value: state,
                                      },
                                    });
                                    setShowCurrentStateDropdown(false);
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
                    {[
                      { label: "City", name: "currentCity" },
                      { label: "PIN Code", name: "currentPincode" },
                    ].map(({ label, name }) => (
                      <div key={name}>
                        <label className="block text-sm font-medium mb-2">
                          {label}
                        </label>
                        <input
                          type="text"
                          name={name}
                          value={formData[name]}
                          onChange={handleInputChange}
                          className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full px-4 py-2.5 rounded-lg border border-black text-black"
                          placeholder={label}
                          required
                        />
                      </div>
                    ))}
                  </div>
                  <div className="relative my-4">
                    <label className="block text-sm font-medium text-[#000000] mb-2">
                      Address
                    </label>

                    {/* Icon inside textarea */}
                    <MapPin
                      size={18}
                      color="#423e3e"
                      strokeWidth={1.25}
                      className="absolute top-[42px] left-3 pointer-events-none"
                    />

                    {/* Textarea with left padding to make space for icon */}
                    <textarea
                      name="currentAddress"
                      value={formData.currentAddress}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg text-black border border-black resize-none hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none"
                      placeholder="Enter your current address"
                    />
                  </div>
                </section>
              )}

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
            {/* <p className="text-sm text-center mt-10 text-gray-500">
              © 2025 CRTD Technologies. All rights reserved.
            </p> */}
              <p className="text-center text-gray-400 text-base font-normal p-[24px] font-poppins mt-6">
              © 2025 CRTD Technologies. All rights reserved.
              </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditDetails;

// import React, { useState, useEffect } from "react";
// import { Phone, Mail, Calendar } from "lucide-react";
// import { toast, ToastContainer } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';
// import axios from "axios";
// import CareerGuidanceNavbar from "../../studentSideNavBar";

// const EditDetails = () => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phoneNumber: "",
//     dob: "",
//     fathersName: "",
//     whatsAppNumber: "",
//     permanentBirthState: "",
//     permanentCity: "",
//     permanentPincode: "",
//     permanentAddress: "",
//     sameAsPermament: false,
//     currentState: "",
//     currentCity: "",
//     currentPincode: "",
//     currentAddress: "",
//   });

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       toast.error("No auth token found. Please log in.");
//       return;
//     }

//     axios
//       .get("/api/personalDetails/getStudentProfile", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => {
//         const student = res.data.student || {};
//         const user = res.data.user || {};

//         setFormData({
//           // User - top-level fields
//           fullName: user.fullName || student.fullName || "",
//           email: user.email || "",
//           phoneNumber: user.phone || "",

//           // Student fields
//           dob: student.dob || "",
//           fathersName: student.fathersName || "",
//           whatsAppNumber: student.whatsAppNumber || "",

//           // Permanent Address
//           permanentBirthState: student.permanentAddress?.birthState || "",
//           permanentCity: student.permanentAddress?.city || "",
//           permanentPincode: student.permanentAddress?.pincode || "",
//           permanentAddress: student.permanentAddress?.address || "",

//           // Checkbox
//           sameAsPermament: student.sameAsPermament || false,

//           // Current Address
//           currentState: student.currentAddress?.currentState || "",
//           currentCity: student.currentAddress?.city || "",
//           currentPincode: student.currentAddress?.pincode || "",
//           currentAddress: student.currentAddress?.address || "",
//         });
//       })
//       .catch((err) => {
//         console.error("Fetch error:", err);
//         toast.error("Failed to load profile.");
//       });
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     if (name === "sameAsPermament") {
//       if (checked) {
//         setFormData((prev) => ({
//           ...prev,
//           sameAsPermament: true,
//           currentState: prev.permanentBirthState,
//           currentCity: prev.permanentCity,
//           currentPincode: prev.permanentPincode,
//           currentAddress: prev.permanentAddress,
//         }));
//       } else {
//         setFormData((prev) => ({
//           ...prev,
//           sameAsPermament: false,
//           currentState: "",
//           currentCity: "",
//           currentPincode: "",
//           currentAddress: "",
//         }));
//       }
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: type === "checkbox" ? checked : value,
//       }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const token = localStorage.getItem("token");

//     if (!token) {
//       toast.error("No auth token found.");
//       return;
//     }

//     const payload = {
//       fullName: formData.fullName,
//       email: formData.email,
//       phoneNumber: formData.phoneNumber,
//       dob: formData.dob,
//       fathersName: formData.fathersName,
//       whatsAppNumber: formData.whatsAppNumber,
//       sameAsPermament: formData.sameAsPermament,
//       permanentAddress: {
//         birthState: formData.permanentBirthState,
//         city: formData.permanentCity,
//         pincode: formData.permanentPincode,
//         address: formData.permanentAddress,
//       },
//       currentAddress: {
//         currentState: formData.currentState,
//         city: formData.currentCity,
//         pincode: formData.currentPincode,
//         address: formData.currentAddress,
//       },
//     };

//     try {
//       await axios.put("/api/personalDetails/updateStudentProfile", payload, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       });

//       toast.success("Profile updated successfully!");
//     } catch (error) {
//       console.error("Update error:", error);
//       toast.error("Failed to update profile.");
//     }
//   };

//   return (
//     <>
//       <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
//       <div className="flex flex-col md:flex-row h-screen bg-gray-50 w-full">
//         <div className="md:w-72 w-full">
//           <CareerGuidanceNavbar />
//         </div>

//         <div className="w-full md:w-[calc(100%-18rem)] flex-1 p-4 md:p-6 overflow-y-auto">
//           <div className="max-w-6xl mx-auto">
//             <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-8">
//               <section>
//                 <h2 className="text-xl font-semibold mb-2">Personal Details</h2>
//                 <p className="text-sm text-gray-600 mb-6">Please provide your personal information</p>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                   {[
//                     { label: "Full Name", name: "fullName", type: "text" },
//                     { label: "Email ID", name: "email", type: "email", icon: <Mail /> },
//                     { label: "Phone Number", name: "phoneNumber", type: "tel", icon: <Phone /> },
//                     { label: "Date of Birth", name: "dob", type: "date", icon: <Calendar /> },
//                     { label: "Father's Name", name: "fathersName", type: "text" },
//                     { label: "WhatsApp Number", name: "whatsAppNumber", type: "tel", icon: <Phone /> },
//                   ].map(({ label, name, type = "text", icon }) => (
//                     <div key={name}>
//                       <label className="block text-sm font-medium mb-2">{label}</label>
//                       <div className="relative">
//                         {icon && <div className="absolute left-3 top-3">{icon}</div>}
//                         <input
//                           type={type}
//                           name={name}
//                           value={formData[name]}
//                           onChange={handleInputChange}
//                           className={`w-full ${icon ? "pl-10" : "pl-4"} pr-4 py-2.5 rounded-lg border border-black text-black`}
//                           placeholder={label}
//                         />
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </section>

//               <section>
//                 <h2 className="text-xl font-semibold mb-2">Permanent Address</h2>
//                 <p className="text-sm text-gray-600 mb-6">Please provide your Permanent Address</p>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                   {[
//                     { label: "State", name: "permanentBirthState" },
//                     { label: "City", name: "permanentCity" },
//                     { label: "PIN Code", name: "permanentPincode" },
//                   ].map(({ label, name }) => (
//                     <div key={name}>
//                       <label className="block text-sm font-medium mb-2">{label}</label>
//                       <input
//                         type="text"
//                         name={name}
//                         value={formData[name]}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-2.5 rounded-lg border border-black text-black"
//                         placeholder={label}
//                       />
//                     </div>
//                   ))}
//                 </div>
//                 <div className="my-4">
//                   <label className="block text-sm font-medium mb-2">Address</label>
//                   <textarea
//                     name="permanentAddress"
//                     value={formData.permanentAddress}
//                     onChange={handleInputChange}
//                     rows={3}
//                     className="w-full px-4 py-2.5 rounded-lg border border-black text-black resize-none"
//                     placeholder="Enter your permanent address"
//                   />
//                 </div>
//                 <div className="flex items-start space-x-2">
//                   <input
//                     type="checkbox"
//                     name="sameAsPermament"
//                     checked={formData.sameAsPermament}
//                     onChange={handleInputChange}
//                     className="mt-1 w-4 h-4"
//                   />
//                   <label className="text-sm text-gray-700">
//                     Check this box if your current address is the same as your permanent address.
//                   </label>
//                 </div>
//               </section>

//               {!formData.sameAsPermament && (
//                 <section>
//                   <h2 className="text-xl font-semibold mb-2">Current Address</h2>
//                   <p className="text-sm text-gray-600 mb-6">Please provide your Current Address</p>
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     {[
//                       { label: "State", name: "currentState" },
//                       { label: "City", name: "currentCity" },
//                       { label: "PIN Code", name: "currentPincode" },
//                     ].map(({ label, name }) => (
//                       <div key={name}>
//                         <label className="block text-sm font-medium mb-2">{label}</label>
//                         <input
//                           type="text"
//                           name={name}
//                           value={formData[name]}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-2.5 rounded-lg border border-black text-black"
//                           placeholder={label}
//                         />
//                       </div>
//                     ))}
//                   </div>
//                   <div className="my-4">
//                     <label className="block text-sm font-medium mb-2">Address</label>
//                     <textarea
//                       name="currentAddress"
//                       value={formData.currentAddress}
//                       onChange={handleInputChange}
//                       rows={3}
//                       className="w-full px-4 py-2.5 rounded-lg text-black border-[1px] border-black resize-none"
//                       placeholder="Enter your current address"
//                     />
//                   </div>
//                 </section>
//               )}

//               <div className="flex flex-col md:flex-row gap-4 justify-end">
//                 <button
//                   type="submit"
//                   className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
//                 >
//                   Confirm Your Details
//                 </button>
//               </div>
//             </form>
//             <p className="text-sm text-center mt-10 text-gray-500">
//               © 2025 CRTD Technologies. All rights reserved.
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default EditDetails;
