import React, { useState, useEffect } from "react";
import axiosInstance from '../../../config/axiosConfig'; 
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import cross from "../../assets/Dashboard/cros.svg";
import user from "../../assets/Dashboard/user.svg";
import greenclock from "../assets/greenclock.svg";
import blackclock from "../assets/blackclock.svg";
import ModuleAccess from "./ModuleAccess";
import { MapPin } from "lucide-react";

const Rolenewuser = ({ setIsOpen, userData = null, isViewMode = false, refreshList, onUpdateSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [moduleAccess, setModuleAccess] = useState({});

    
    

    const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

    



    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        mobileNumber: "",
        whatsAppNumber: "",
        password: "",
        confirmPassword: "",
        role: "Sub-Admin",
        status: true,
        roleDescription: "",
        loginStartTime: "10:00",
        loginEndTime: "18:00",
        accessStartDate: "",
        accessEndDate: "",
        passingYear: [],
        birthPlaceState: [],
        collegeStates: [],
        permissionExcess: {}
    });

    // Prefill form if userData is provided
    useEffect(() => {
        if (userData) {
            setFormData({
                fullName: userData.fullName || userData.name || "",
                email: userData.email || "",
                mobileNumber: userData.mobileNumber || "",
                whatsAppNumber: userData.whatsAppNumber || "",
                password: "",
                confirmPassword: "",
                role: userData.role || "Sub-Admin",
                status: userData.status === "Active" || userData.status === true || userData.login_status === "Online",
                roleDescription: userData.roleDescription || userData.permission_excess || "",
                loginStartTime: userData.loginStartTime || "10:00",
                loginEndTime: userData.loginEndTime || "18:00",
                accessStartDate: userData.accessStartDate ? userData.accessStartDate.split('T')[0] : "",
                accessEndDate: userData.accessEndDate ? userData.accessEndDate.split('T')[0] : "",
                passingYear: userData.passingYear || "",
                birthPlaceState: userData.birthPlaceState || "",
                collegeStates: userData.collegeStates || "",
                permissionExcess:  userData.permissionExcess || {}
            });
            
            if (userData.permissionExcess) {
                setModuleAccess(userData.permissionExcess);
            }
        }
        setEditMode(false);
    }, [userData]);

const yearOptions = Array.from({ length: 25 }, (_, i) => 2005 + i);
const handleAddYear = (e) => {
  const year = e.target.value;
  if (year && !formData.passingYear.includes(year)) {
    setFormData({ 
      ...formData, 
      passingYear: [...formData.passingYear, year] 
    });
  }
  // Reset the dropdown value
  e.target.value = "";
};

const handleRemoveYear = (year) => {
  setFormData({
    ...formData,
    passingYear: formData.passingYear.filter((y) => y !== year),
  });
};


const handleAddBirthState = (e) => {
  const state = e.target.value;
  if (state && !formData.birthPlaceState.includes(state)) {
    setFormData({
      ...formData,
      birthPlaceState: [...formData.birthPlaceState, state],
    });
  }
  // Reset the dropdown value
  e.target.value = "";
};

const handleRemoveBirthState = (state) => {
  setFormData({
    ...formData,
    birthPlaceState: formData.birthPlaceState.filter((s) => s !== state),
  });
};

const handleAddCollegeState = (e) => {
  const state = e.target.value;
  if (state && !formData.collegeStates.includes(state)) {
    setFormData({
      ...formData,
      collegeStates: [...formData.collegeStates, state],
    });
  }
  // Reset the dropdown value
  e.target.value = "";
};

const handleRemoveCollegeState = (state) => {
  setFormData({
    ...formData,
    collegeStates: formData.collegeStates.filter((s) => s !== state),
  });
};

    

    // Handle input change
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleModuleAccessChange = (permissions) => {
        // permissions is now an object, not an array
        
        
        setModuleAccess(permissions);
    };

    // Random password generator
    const generatePassword = () => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
        let pass = "";
        for (let i = 0; i < 10; i++) {
            pass += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setFormData({ 
            ...formData, 
            password: pass, 
            confirmPassword: pass 
        });
    };

    const validateForm = () => {
        // Password validation only required for create mode, not edit mode
        if (!isViewMode && formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return false;
        }

        

        // 📧 Email validation
        if (formData.email) {
            // Simple email regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
            toast.error("Please enter a valid email address");
            return false;
            }
        }

        // Date validation
        if (formData.accessStartDate && formData.accessEndDate && 
            new Date(formData.accessStartDate) >= new Date(formData.accessEndDate)) {
            toast.error("Access end date must be after start date");
            return false;
        }

        // Time validation
        if (formData.loginStartTime >= formData.loginEndTime) {
            toast.error("Login end time must be after start time");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;

        setLoading(true);

        try {
            if (isViewMode && editMode) {
                // UPDATE MODE
                await handleUpdate(e);
            } else {
                // CREATE MODE
                await handleCreate(e);
            }
        } catch (error) {
            console.error("Error:", error);
            const errorMessage = error.response?.data?.message || "An error occurred";
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        console.log("form",formData);
        
        const payload = {
            ...formData,
            status: formData.status ? "Active" : "Inactive",
            permissionExcess: Object.fromEntries(
                Object.entries(moduleAccess).map(([key, value]) => {
                    const { enabled, access, ...rest } = value;
                    return [key, rest];
                })
            ),
            accessStartDate: formData.accessStartDate ? new Date(formData.accessStartDate).toISOString() : "",
            accessEndDate: formData.accessEndDate ? new Date(formData.accessEndDate).toISOString() : "",
            loginStartTime: formData.loginStartTime,
            loginEndTime: formData.loginEndTime
        };

       
        

        const response = await axiosInstance.post("/api/rolesAndPermission/addSubAdmin", payload);
        
        if (response.data.success) {
            toast.success("Sub-Admin created successfully! Credentials sent via email.");
            setIsOpen(false);
            if (refreshList) refreshList();
        } else {
            toast.error(response.data.message || "Failed to create Sub-Admin");
        }
    };

    const handleUpdate = async (e) => {
        const payload = {
            ...formData,
            status: formData.status ? "Active" : "Inactive",
            permissionExcess: moduleAccess,
            accessStartDate: formData.accessStartDate ? new Date(formData.accessStartDate).toISOString() : "",
            accessEndDate: formData.accessEndDate ? new Date(formData.accessEndDate).toISOString() : "",
            loginStartTime: formData.loginStartTime,
            loginEndTime: formData.loginEndTime
        };

        // Remove password fields if they're empty (don't update password)
        if (!payload.password) {
            delete payload.password;
            delete payload.confirmPassword;
        } else {
            // If password is provided, remove confirmPassword
            delete payload.confirmPassword;
        }

        const response = await axiosInstance.put(`/api/rolesAndPermission/updateSubAdmin/${userData._id}`, payload);
        
        if (response.data.success) {
            toast.success("Sub-Admin updated successfully!");
            setIsOpen(false);
            if (refreshList) refreshList();
             if (onUpdateSuccess) onUpdateSuccess();
        } else {
            toast.error(response.data.message || "Failed to update Sub-Admin");
        }
    };

   
    
    
    
    // Cancel edit mode
    const handleCancelEdit = () => {
        setEditMode(false);
        // Reset form to userData
        if (userData) {
            setFormData({
                fullName: userData.fullName || userData.name || "",
                email: userData.email || "",
                mobileNumber: userData.mobileNumber || "",
                whatsAppNumber: userData.whatsAppNumber || "",
                password: "",
                confirmPassword: "",
                role: userData.role || "Sub-Admin",
                status: userData.status === "Active" || userData.status === true || userData.login_status === "Online",
                roleDescription: userData.roleDescription || userData.permission_excess || "",
                loginStartTime: userData.loginStartTime || "10:00",
                loginEndTime: userData.loginEndTime || "18:00",
                accessStartDate: userData.accessStartDate ? userData.accessStartDate.split('T')[0] : "",
                accessEndDate: userData.accessEndDate ? userData.accessEndDate.split('T')[0] : "",
                passingYear: userData.passingYear || [],
                birthPlaceState: userData.birthPlaceState || [],
                collegeStates: userData.collegeStates || [],
                permissionExcess: userData.permissionExcess || {}
            });
        }
    };

    // Determine if fields should be disabled
    const isDisabled = isViewMode && !editMode;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-scroll no-scrollbar">
            <div className="w-[95%] sm:w-[90%] md:w-[85%] lg:w-[75%] bg-white max-h-[90vh] overflow-y-auto no-scrollbar rounded-lg shadow-lg relative p-4 sm:p-6">
                {/* Header */}
                <div className="flex justify-between items-center pb-2">
                    <div className="ml-2 sm:ml-4 flex flex-col text-left">
                        <h2 className="text-2xl sm:text-3xl font-bold text-blue-700">
                            {isViewMode
                                ? editMode
                                    ? "Edit Sub-Admin"
                                    : "Sub-Admin Profile"
                                : "Add Sub-Admin"}
                        </h2>
                        <p className="text-gray-500 mt-1 text-sm sm:text-base">
                            Configure permissions and access controls
                        </p>
                    </div>
                    {isViewMode && !editMode ? (
                        <button
                            onClick={() => setEditMode(true)}
                            className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg text-sm sm:text-base"
                        >
                            Edit
                        </button>
                    ) : (
                        <button onClick={() => setIsOpen(false)} className="cursor-pointer bg-white">
                            <img src={cross} alt="close" className="w-6 h-6 sm:w-7 sm:h-7" />
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="mt-4 space-y-6">
                    {/* Basic Info Section */}
                    <div className="bg-[#EEF5FF] p-3 sm:p-4 lg:p-8 border-2 border-blue-200 rounded-2xl">
                        <p className="font-bold text-lg sm:text-xl mb-4 flex items-center gap-4">
                            <span><img src={user} alt="user" className="w-6 h-6 sm:w-7 sm:h-7" /></span>
                            Basic Information
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-4">
                            {/* Full Name */}
                            <div className="space-y-3 mt-2">
                                <label className="block text-sm sm:text-base  font-semibold text-gray-700 ">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="border-2 text-black bg-white border-blue-100 rounded-lg p-2 w-full"
                                    disabled={isDisabled}
                                    required
                                />
                            </div>
                            {/* Email */}
                            <div className="space-y-3 mt-2">
                                <label className="block text-sm md:text-base font-semibold text-gray-700 ">
                                    Email ID *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="border-2 text-black bg-white border-blue-100 rounded-lg p-2 w-full"
                                    disabled={isDisabled}
                                    required
                                />
                            </div>
                            {/* Mobile */}
                            <div className="space-y-3 mt-2">
  <label className="block text-sm md:text-base font-semibold text-gray-700 ">
    Mobile Number *
  </label>
  <input
    type="text"
    name="mobileNumber"
    value={formData.mobileNumber}
    onChange={handleChange}
    className="border-2 text-black bg-white border-blue-100 rounded-lg p-2 w-full"
    disabled={isDisabled}
    required
    pattern="[6-9]\d{9}"
    title="Enter a valid 10-digit mobile number"
    maxLength="10"
    onKeyDown={(e) => {
      if (
        !/[0-9]/.test(e.key) &&
        e.key !== "Backspace" &&
        e.key !== "Tab" &&
        e.key !== "ArrowLeft" &&
        e.key !== "ArrowRight" &&
        e.key !== "Delete"
      ) {
        e.preventDefault();
      }
    }}
  />
</div>

                            {/* WhatsApp */}
                            <div className="space-y-3 mt-2">
  <label className="block text-sm md:text-base font-semibold text-gray-700 ">
    WhatsApp Number *
  </label>
  <input
    type="text"
    name="whatsAppNumber"
    value={formData.whatsAppNumber}
    onChange={handleChange}
    className="border-2 bg-white text-black border-blue-100 rounded-lg p-2 w-full"
    disabled={isDisabled}
    required
    pattern="[6-9]\d{9}"
    title="Enter a valid 10-digit WhatsApp number"
    maxLength="10"
    onKeyDown={(e) => {
      if (
        !/[0-9]/.test(e.key) &&
        e.key !== "Backspace" &&
        e.key !== "Tab" &&
        e.key !== "ArrowLeft" &&
        e.key !== "ArrowRight" &&
        e.key !== "Delete"
      ) {
        e.preventDefault();
      }
    }}
  />
</div>

                            {/* Password + Generate */}
                            {!isViewMode && (
                                <>
                                    <div className="flex flex-col space-y-3 mt-2">
                                        <label className="block text-sm md:text-base font-semibold text-gray-700 ">
                                            Password *
                                        </label>
                                        <div className="flex flex-col sm:flex-row gap-2 w-full">
                                            <input
                                                type="text"
                                                name="password"
                                                autoComplete="off"
                                                value={formData.password}
                                                onChange={handleChange}
                                                className="border-2 bg-white text-black border-blue-100 rounded-lg p-2 w-full sm:flex-1"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={generatePassword}
                                                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm sm:text-base w-full sm:w-auto"
                                            >
                                                Generate
                                            </button>
                                        </div>
                                    </div>
                                    {/* Confirm Password */}
                                    <div className="space-y-3 mt-2">
                                        <label className="block text-sm md:text-base font-semibold text-gray-700">
                                            Confirm Password *
                                        </label>
                                        <input
                                            type="text"
                                            name="confirmPassword"
                                            autoComplete="off"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            className="border-2 bg-white text-black border-blue-100 rounded-lg p-2 w-full"
                                            required
                                        />
                                    </div>
                                </>
                            )}
                            {/* Role */}
                            <div className="space-y-3 mt-2">
                                <label className="block text-sm md:text-base font-semibold text-gray-700 ">
                                    Role
                                </label>
                                <input type="text"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="border-1 text-gray-700 bg-white border-blue-100 rounded-lg p-2 w-full"
                                    disabled={isDisabled} 
                                    readOnly/>
                            </div>
                            {/* Status */}
                            <div className="flex flex-col space-y-3 mt-2 justify-center">
                                <label className="block text-sm md:text-base font-semibold text-gray-700 ">
                                    Status
                                </label>
                                <div
                                    onClick={() =>
                                        !isDisabled && setFormData({ ...formData, status: !formData.status })
                                    }
                                    className={`flex items-center gap-3 cursor-pointer select-none ${isDisabled ? "pointer-events-none opacity-60" : ""}`}
                                >
                                    <div
                                        className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${formData.status ? "bg-gradient-to-r from-[#00E000] to-[#007A00]" : "bg-gradient-to-r from-[#7A0000] to-[#E00000]"
                                            }`}
                                    >
                                        <div
                                            className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${formData.status ? "translate-x-6" : "translate-x-0"
                                                }`}
                                        />
                                    </div>
                                    <span
                                        className={`font-semibold ${formData.status ? "text-green-600" : "text-red-600"
                                            }`}
                                    >
                                        {formData.status ? "Active" : "Inactive"}
                                    </span>
                                </div>
                            </div>
                            {/* Role Description */}
                            <div className="col-span-1 space-y-3 mt-2  sm:col-span-2 lg:col-span-3">
                                <label className="block text-sm md:text-base font-semibold text-gray-700 ">
                                    Role Description *
                                </label>
                                <input
                                    type="text"
                                    name="roleDescription"
                                    value={formData.roleDescription}
                                    onChange={handleChange}
                                    className="border-2 text-black bg-white border-blue-100 rounded-lg p-2 w-full"
                                    disabled={isDisabled}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Access Controls & Birth-Place */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {/* Access Controls */}
                        <div className="bg-green-50 p-4 sm:p-5 rounded-2xl border border-green-300">
                            <p className="font-semibold text-lg mb-4 flex items-center gap-2 text-green-700">
                                <span><img src={greenclock} alt="clock" className="w-6 h-6" /></span>
                                Access Controls
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Start/End Time */}
                                <div className="space-y-3">
                                    <label className="block text-sm md:text-base font-medium">Login Start Time *</label>
                                    <input 
                                        type="time" 
                                        name="loginStartTime"
                                        value={formData.loginStartTime}
                                        onChange={handleChange}
                                        className="border-2 border-green-100 bg-white rounded-lg p-2 w-full"
                                        disabled={isDisabled}
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="block text-sm md:text-base font-medium">Login End Time *</label>
                                    <input 
                                        type="time" 
                                        name="loginEndTime"
                                        value={formData.loginEndTime}
                                        onChange={handleChange}
                                        className="border-2 border-green-100 bg-white rounded-lg p-2 w-full"
                                        disabled={isDisabled}
                                        required
                                    />
                                </div>
                                {/* Dates */}
                                <div className="space-y-3">
                                    <label className="block text-sm md:text-base font-medium">Access Start Date *</label>
                                    <input 
                                        type="date" 
                                        name="accessStartDate"
                                        value={formData.accessStartDate}
                                        onChange={handleChange}
                                        className="border-2 border-green-100 bg-white rounded-lg p-2 w-full"
                                        disabled={isDisabled}
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="block text-sm font-medium">Access End Date *</label>
                                    <input 
                                        type="date" 
                                        name="accessEndDate"
                                        value={formData.accessEndDate}
                                        onChange={handleChange}
                                        className="border-2 border-green-100 rounded-lg bg-white p-2 w-full"
                                        disabled={isDisabled}
                                        required
                                    />
                                </div>
                                {/* Passing Year */}
                    <div className="col-span-1 sm:col-span-2 space-y-3">
  <label className="block text-sm md:text-base font-medium">Passing Year *</label>

  <div className="relative w-full">
    <div className="flex flex-wrap gap-2 items-center border-2 border-green-200 rounded-lg p-2 bg-white">
      {/* Selected years as tags */}
      {formData.passingYear.map((year) => (
        <span
          key={year}
          className="bg-green-100 text-green-700 px-3 py-1 rounded-lg flex items-center gap-2"
        >
          {year}
          <button
            type="button"
            onClick={() => handleRemoveYear(year)}
            className="text-red-500 hover:text-red-700 font-bold"
            disabled={isViewMode && !editMode}
          >
            ✕
          </button>
        </span>
      ))}

      {/* Dropdown with remaining years */}
      <select
        onChange={handleAddYear}
        value="" // keeps resetting dropdown after each selection
        className="flex-1 bg-transparent text-gray-500 outline-none min-w-[120px]"
        disabled={isDisabled}
      >
        <option value="" disabled>
          {formData.passingYear.length > 0 ? ' ' : 'All Years Selected'}
        </option>
        {yearOptions
          .filter((year) => !formData.passingYear.includes(year)) // remove already selected
          .map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
      </select>
    </div>
  </div>
</div>

                            </div>


                        </div>
                        {/* States */}
                        <div className="bg-purple-50 p-4 sm:p-5 rounded-2xl border border-purple-300">
<div className="space-y-3">
  <label className="block text-sm md:text-base font-medium flex items-center gap-2">
    <MapPin className="text-[#A516EC] w-5 h-5" />
    Birth-Place State *
  </label>

  <div className="relative w-full">
    <div className="flex flex-wrap gap-2 items-center border-2 border-purple-200 rounded-lg p-2 bg-white">
      {/* Selected states as tags */}
      {formData.birthPlaceState.map((state) => (
        <span
          key={state}
          className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg flex items-center gap-2"
        >
          {state}
          <button
            type="button"
            onClick={() => handleRemoveBirthState(state)}
            className="text-red-500 hover:text-red-700 font-bold"
            disabled={isViewMode && !editMode}
          >
            ✕
          </button>
        </span>
      ))}

      {/* Dropdown with remaining states */}
      <select
        onChange={handleAddBirthState}
        value=""
        className="flex-1 bg-transparent text-gray-500 outline-none min-w-[120px]"
        disabled={isDisabled}
      >
        <option value="" disabled>
          {formData.birthPlaceState.length > 0 ? ' ' : 'All States Selected'}
        </option>
        {indianStates
          .filter((state) => !formData.birthPlaceState.includes(state))
          .map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
      </select>
    </div>
  </div>
                           <div className="space-y-3">
  <label className="block text-sm md:text-base font-medium flex items-center gap-2">
    <MapPin className="text-[#A516EC] w-5 h-5" />
    College State *
  </label>

  <div className="relative w-full">
    <div className="flex flex-wrap gap-2 items-center border-2 border-purple-200 rounded-lg p-2 bg-white">
      {/* Selected college states as tags */}
      {formData.collegeStates.map((state) => (
        <span
          key={state}
          className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg flex items-center gap-2"
        >
          {state}
          <button
            type="button"
            onClick={() => handleRemoveCollegeState(state)}
            className="text-red-500 hover:text-red-700 font-bold"
            disabled={isViewMode && !editMode}
          >
            ✕
          </button>
        </span>
      ))}

      {/* Dropdown with remaining states */}
      <select
        onChange={handleAddCollegeState}
        value=""
        className="flex-1 bg-transparent text-gray-500 outline-none min-w-[120px]"
        disabled={isDisabled}
      >
        <option value="" disabled>
          {formData.collegeStates.length > 0 ? ' ' : 'All States Selected'}
        </option>
        {indianStates
          .filter((state) => !formData.collegeStates.includes(state))
          .map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
      </select>
    </div>
  </div>
</div>
</div>
                            <div className="mt-6">
                                <p className="text-sm mb-3 text-gray-500 font-medium">Frequently Selected States</p>
                                <div className="flex gap-2 flex-wrap">
                                    {["Maharashtra", "Karnataka", "Rajasthan", "Kerala"].map((state) => (
                                        <span key={state} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm">
                                            {state}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Module Access */}
                    <div className="px-1  mt-8">
                        <ModuleAccess 
                            value={moduleAccess}
                            onChange={handleModuleAccessChange} 
                            disabled={isDisabled}
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row  justify-end gap-3 sm:gap-4 mt-6">
                        {isViewMode && !editMode ? (
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="px-6 py-2 cursor-pointer bg-gray-200 rounded-lg text-sm sm:text-base"
                            >
                                Close
                            </button>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    onClick={editMode ? handleCancelEdit : () => setIsOpen(false)}
                                    className="px-6 py-2 cursor-pointer bg-gray-200 rounded-lg text-sm sm:text-base"
                                    disabled={loading}
                                >
                                    {editMode ? "Cancel" : "Cancel"}
                                </button>
                                <button
                                    type="submit"
                                    className="px-7 py-2 cursor-pointer bg-blue-600 text-white rounded-lg text-sm sm:text-base disabled:opacity-50"
                                    disabled={loading}
                                >
                                    {loading ? (editMode ? "Updating..." : "Creating...") : (editMode ? "Update Sub-Admin" : "Create Sub-Admin")}
                                </button>
                            </>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Rolenewuser;