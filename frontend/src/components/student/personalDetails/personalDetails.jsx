// axios removed — not used in this view
import date from "../../../assets/date.svg";
import React, { useEffect, useState } from "react";
import { Mail, MapPin, Phone, Calendar, Loader2Icon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CareerGuidanceNavbar from "../../studentSideNavBar";
import ProfileCompletion from "./profileComplete";
import axios from "../../../utils/axiosInstance";

const PersonalDetails = () => {
  const [profileComplete, setProfileComplete] = useState(false);
  const [formData, setFormData] = useState({
    emailId: "",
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
  // profileExists removed — not used in read-only view
  // loadingButton can be null | 'edit'
  const [loadingButton, setLoadingButton] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    // Check if profile is complete from localStorage
    const userDataStr = localStorage.getItem("userData");
    if (userDataStr) {
      const userData = JSON.parse(userDataStr);
      setProfileComplete(userData.personalDetailsCompleted === true);
    }

    // Use Axios instance for token refresh support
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
            emailId: data.user?.email || "",
            fullName: data.user?.fullName || "",
            phoneNumber: data.user?.phone || "",
          }));
          // profile doesn't exist — user will create via edit page
          return;
        }
        // student profile exists — populate fields
        const student = data.student;
        const isSame =
          typeof student.isSameAddress === "boolean"
            ? student.isSameAddress
            : false;

        setFormData({
          emailId: student.user?.email || "",
          fullName: student.user?.fullName || "",
          dob: student.dob || "",
          fathersName: student.fathersName || "",
          phoneNumber: student.user?.phone || "",
          whatsapp: student.whatsAppNumber || "",
          birthState: student.permanentAddress?.birthState || "",
          address: student.permanentAddress?.address || "",
          city: student.permanentAddress?.city || "",
          state: student.permanentAddress?.birthState || "", // Use birthState as permanent state if needed
          pinCode: student.permanentAddress?.pincode || "",
          isSameAddress: isSame,
          currentState: isSame
            ? student.permanentAddress?.birthState || ""
            : student.currentAddress?.currentState || "",
          currentCity: isSame
            ? student.permanentAddress?.city || ""
            : student.currentAddress?.city || "",
          currentPincode: isSame
            ? student.permanentAddress?.pincode || ""
            : student.currentAddress?.pincode || "",
          currentAddress: isSame
            ? student.permanentAddress?.address || ""
            : student.currentAddress?.address || "",
        });
      })
      .catch((err) => {
        console.error("❌ Error fetching profile:", err);
        toast.error("Failed to load profile data");
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

  if (name === "isSameAddress") {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        isSameAddress: true,
        currentState: prev.birthState,
        currentCity: prev.city,
        currentPincode: prev.pinCode,
        currentAddress: prev.address,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        isSameAddress: false,
      }));
    }
    return;
  }
  setFormData((prev) => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value,
  }));
  }

  const handleSubmitedit = () => {
    setLoadingButton('edit');
    navigate("/editprofile");
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50 w-full">
      <div className="md:w-72 w-full">
        <CareerGuidanceNavbar />
      </div>

      <div className="w-full md:w-[calc(100%-18rem)] flex-1 p-4 md:p-6 overflow-y-auto md:ml-9 md:pb-0">
        <div className="max-w-6xl mx-auto">
          <ProfileCompletion isComplete={profileComplete} />
          <div className="block md:hidden ml-1 mb-4 ">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">
              Personal Details
            </h2>
            <p className="text-sm text-[#4D4D4D]">
              Please provide your Personal Information
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-8">
            <div>
              <div className="hidden md:block">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Personal Details
                </h2>
                <p className="text-sm text-[#4D4D4D] mb-6">
                  Please provide your Personal Information
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InputField
                  label="Email ID"
                  name="emailId"
                  value={formData.emailId}
                  onChange={handleInputChange}
                  // icon={<Mail className="text-black"/>}
                  type="email"
                  readOnly
                />
                <InputField
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  readOnly
                />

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

                <div className="w-full  ">
                  <label className="block text-sm font-medium text-black mb-2">
                    Date of Birth
                  </label>

                  <div className="relative flex items-center">
                    <Calendar className="absolute left-3 mb-0.5 w-5 h-5 text-black" />

                    <div
                      className="absolute right-3 pointer-events-auto sm:hidden cursor-pointer z-10"
                      onClick={() => {
                        const dateInput =
                          document.querySelector('input[name="dob"]');
                        if (dateInput)
                          dateInput.showPicker
                            ? dateInput.showPicker()
                            : dateInput.click();
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M13.0599 16.0604C12.7787 16.3413 12.3974 16.4991 11.9999 16.4991C11.6024 16.4991 11.2212 16.3413 10.9399 16.0604L5.2819 10.4044C5.00064 10.123 4.84268 9.74138 4.84277 9.34352C4.84287 8.94567 5.00101 8.56414 5.2824 8.28288C5.56379 8.00162 5.9454 7.84366 6.34325 7.84375C6.74111 7.84384 7.12264 8.00198 7.4039 8.28338L11.9999 12.8794L16.5959 8.28338C16.8787 8.01 17.2575 7.85863 17.6508 7.86186C18.0441 7.86509 18.4204 8.02267 18.6986 8.30065C18.9769 8.57863 19.1348 8.95478 19.1384 9.34807C19.142 9.74137 18.991 10.1203 18.7179 10.4034L13.0609 16.0614L13.0599 16.0604Z"
                          fill="black"
                        />
                      </svg>
                    </div>

                    <input
                      type="date"
                      name="dob"
                      readOnly
                      value={formData.dob}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val) {
                          const [yyyy, mm, dd] = val.split("-");
                          handleInputChange({
                            target: {
                              name: "dob",
                              value: `${dd}-${mm}-${yyyy}`,
                              type: "text",
                            },
                          });
                        } else {
                          handleInputChange({
                            target: {
                              name: "dob",
                              value: "",
                              type: "text",
                            },
                          });
                        }
                      }}
                      className="
      w-full pl-10 pr-12 sm:pr-4 py-2.5 rounded-lg text-black border border-black bg-white
      hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none
      
      [&::-webkit-calendar-picker-indicator]:opacity-0
      [&::-webkit-calendar-picker-indicator]:absolute
      [&::-webkit-calendar-picker-indicator]:inset-0
      [&::-webkit-calendar-picker-indicator]:w-full
      [&::-webkit-calendar-picker-indicator]:h-full
      [&::-webkit-calendar-picker-indicator]:cursor-pointer
      [&::-webkit-calendar-picker-indicator]:pointer-events-none
      [&::-webkit-calendar-picker-indicator]:display-none
      [&::-moz-calendar-picker-indicator]:opacity-0
      [&::-moz-calendar-picker-indicator]:pointer-events-none
      [&::-moz-calendar-picker-indicator]:display-none
    "
                      placeholder="Date of Birth"
                    />

                    <img
                      src={date}
                      alt="calendar"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 opacity-0 sm:opacity-100"
                    />
                    {/* Show clear button if DOB is filled */}
                    {formData.dob && (
                      <button
                        type="button"
                        onClick={() =>
                          handleInputChange({
                            target: {
                              name: "dob",
                              value: "",
                              type: "text",
                            },
                          })
                        }
                        className="absolute right-3 text-gray-400 hover:text-red-500 focus:outline-none"
                        tabIndex={-1}
                        aria-label="Clear date"
                      ></button>
                    )}
                  </div>
                </div>
                <InputField
                  label="Father's Name"
                  name="fathersName"
                  value={formData.fathersName}
                  onChange={handleInputChange}
                  readOnly
                />
                <InputField
                  label="Phone Number"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  type="tel"
                  readOnly
                />
                <InputField
                  label="WhatsApp Number"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleInputChange}
                  type="tel"
                  readOnly
                />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Permanent Address
              </h2>
              <p className="text-sm text-[#4D4D4D] mb-3">
                Please provide your permanent address
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InputField
                  label="Birthplace State"
                  name="birthState"
                  value={formData.birthState}
                  onChange={handleInputChange}
                  readOnly
                />
                <InputField
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  readOnly
                />
                <InputField
                  label="PIN Code"
                  name="pinCode"
                  value={formData.pinCode}
                  onChange={handleInputChange}
                  readOnly
                />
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
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={3}
                  readOnly
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg text-black border border-black resize-none hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none"
                  placeholder="Enter your current address"
                />
              </div>

              <CheckboxField
                label="Check this box if your current address is the same as your permanent address"
                name="isSameAddress"
                checked={formData.isSameAddress}
                onChange={() => { }}
                disabled={true}
              />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Current Address
              </h2>
              <p className="text-sm text-[#4D4D4D] mb-3">
                Please provide your current address
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InputField
                  label="Current State"
                  name="currentState"
                  value={formData.currentState}
                  onChange={handleInputChange}
                  readOnly
                />
                <InputField
                  label="Current City"
                  name="currentCity"
                  value={formData.currentCity}
                  onChange={handleInputChange}
                  readOnly
                />
                <InputField
                  label="PIN Code"
                  name="currentPincode"
                  value={formData.currentPincode}
                  onChange={handleInputChange}
                  readOnly
                />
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
                  readOnly
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg text-black border border-black resize-none hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none"
                  placeholder="Enter your current address"
                />
              </div>
            </div>

              <div className="flex flex-col md:flex-row gap-4 justify-end">
                <button
                  type="button"
                  onClick={handleSubmitedit}
                  className="cursor-pointer w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
                  disabled={loadingButton === 'edit'}
                >
                  {loadingButton === 'edit' ? (
                    <Loader2Icon className="animate-spin" />
                  ) : (
                    "Edit Your Details"
                  )}
                </button>
                {/* <button
                type="submit"
                className="cursor-pointer w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
              >
                Submit
              </button> */}
              </div>
          </div>

          {/* <p className="text-sm text-center mt-4 -mb-2 text-gray-500">
            © 2025 CRTD Technologies. All rights reserved.
          </p> */}
          <p className="text-center text-gray-400 text-base font-normal p-[24px] font-poppins mt-6">
            © 2025 CRTD Technologies. All rights reserved.
          </p>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  icon,
  type = "text",
  placeholder = "",
  readOnly = false,
}) => (
  <div>
    <label className="block text-sm font-medium text-[#000000] mb-2">
      {label}
    </label>
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-3 w-4 h-4 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full ${icon ? "pl-10" : "px-4"
          } pr-4 py-2.5 rounded-lg text-black border border-black hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none`}
        placeholder={placeholder || label}
        readOnly={readOnly}
      />
    </div>
  </div>
);

const TextAreaField = ({ label, name, value, onChange, readOnly = false }) => (
  <div className="my-4">
    <label className="block text-sm font-medium text-[#000000] mb-2">
      {label}
    </label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      rows={3}
      className="w-full px-4 py-2.5 rounded-lg text-black border border-black resize-none hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none"
      placeholder={`Enter your ${label.toLowerCase()}`}
      readOnly={readOnly}
    />
  </div>
);

const CheckboxField = ({ label, name, checked, onChange, disabled }) => (
  <div className="flex items-start space-x-2">
    <input
      type="checkbox"
      name={name}
      checked={checked}
      onChange={onChange}
      className="w-4 h-4"
      disabled={disabled}
    />
    <label className="text-sm text-[#000000]">{label}</label>
  </div>
);

const _formatDateForInput = (dob) => {
  // Converting DD-MM-YYYY to YYYY-MM-DD for input[type="date"]

  if (!dob || dob.split("-").length !== 3) return "";
  const [dd, mm, yyyy] = dob.split("-");
  return `${yyyy}-${mm}-${dd}`;
};

export default PersonalDetails;
