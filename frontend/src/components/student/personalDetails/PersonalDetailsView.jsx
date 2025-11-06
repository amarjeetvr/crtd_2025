import React, { useState, useEffect } from "react";
import { Phone, Mail, Calendar, Edit, Save, X } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import api from "../../../utils/axiosInstance";
import CareerGuidanceNavbar from "../../studentSideNavBar";

const PersonalDetailsView = () => {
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
    sameAsPermament: false,
    currentState: "",
    currentCity: "",
    currentPincode: "",
    currentAddress: "",
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [originalData, setOriginalData] = useState({});

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("No auth token found. Please log in.");
      return;
    }

    try {
  const response = await api.get("/api/personalDetails/getStudentProfile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const student = response.data.student || {};
      const user = student.user || {};

      const profileData = {
        fullName: user.fullName || student.fullName || "",
        email: user.email || "",
        phoneNumber: user.phone || "",
        dob: student.dob || "",
        fathersName: student.fathersName || "",
        whatsAppNumber: student.whatsAppNumber || "",
        permanentBirthState: student.permanentAddress?.birthState || "",
        permanentCity: student.permanentAddress?.city || "",
        permanentPincode: student.permanentAddress?.pincode || "",
        permanentAddress: student.permanentAddress?.address || "",
        sameAsPermament: student.sameAsPermament || false,
        currentState: student.currentAddress?.currentState || "",
        currentCity: student.currentAddress?.city || "",
        currentPincode: student.currentAddress?.pincode || "",
        currentAddress: student.currentAddress?.address || "",
      };

      setFormData(profileData);
      setOriginalData(profileData);
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error("Failed to load profile data.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "sameAsPermament") {
      if (checked) {
        setFormData((prev) => ({
          ...prev,
          sameAsPermament: true,
          currentState: prev.permanentBirthState,
          currentCity: prev.permanentCity,
          currentPincode: prev.permanentPincode,
          currentAddress: prev.permanentAddress,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          sameAsPermament: false,
          currentState: "",
          currentCity: "",
          currentPincode: "",
          currentAddress: "",
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleEditClick = () => {
    setIsEditMode(true);
  };

  const handleCancelEdit = () => {
    setFormData(originalData);
    setIsEditMode(false);
  };

  const handleSaveChanges = async () => {
    setIsLoading(true);
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("No auth token found.");
      setIsLoading(false);
      return;
    }

    const payload = {
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      dob: formData.dob,
      fathersName: formData.fathersName,
      whatsAppNumber: formData.whatsAppNumber,
      sameAsPermament: formData.sameAsPermament,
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
  await api.put("/api/personalDetails/updateStudentProfile", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      toast.success("Profile updated successfully!");
      setOriginalData(formData);
      setIsEditMode(false);
      
      // Refresh data from server
      await fetchProfileData();
    } catch (error) {
      console.error("Update error:", error);
      toast.error("Failed to update profile.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderField = ({ label, name, type = "text", icon, placeholder }) => {
    const value = formData[name];
    
    if (!isEditMode) {
      return (
        <div key={name} className="mb-4">
          <label className="block text-sm font-medium mb-2 text-gray-700">{label}</label>
          <div className="relative">
            {icon && <div className="absolute left-3 top-3 text-gray-400">{icon}</div>}
            <div className={`w-full ${icon ? "pl-10" : "pl-4"} pr-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 min-h-[42px] flex items-center`}>
              {value || "Not provided"}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={name} className="mb-4">
        <label className="block text-sm font-medium mb-2 text-gray-700">{label}</label>
        <div className="relative">
          {icon && <div className="absolute left-3 top-3 text-gray-400">{icon}</div>}
          <input
            type={type}
            name={name}
            value={value}
            onChange={handleInputChange}
            className={`w-full ${icon ? "pl-10" : "pl-4"} pr-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
            placeholder={placeholder || label}
          />
        </div>
      </div>
    );
  };

  const renderTextArea = ({ label, name, placeholder, rows = 3 }) => {
    const value = formData[name];
    
    if (!isEditMode) {
      return (
        <div key={name} className="mb-4">
          <label className="block text-sm font-medium mb-2 text-gray-700">{label}</label>
          <div className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 min-h-[80px]">
            {value || "Not provided"}
          </div>
        </div>
      );
    }

    return (
      <div key={name} className="mb-4">
        <label className="block text-sm font-medium mb-2 text-gray-700">{label}</label>
        <textarea
          name={name}
          value={value}
          onChange={handleInputChange}
          rows={rows}
          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder={placeholder || label}
        />
      </div>
    );
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <div className="flex flex-col md:flex-row h-screen bg-gray-50 w-full">
        <div className="md:w-72 w-full">
          <CareerGuidanceNavbar />
        </div>

        <div className="w-full md:w-[calc(100%-18rem)] flex-1 p-4 md:p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {/* Header with Edit/Save buttons */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Personal Details</h1>
                  <p className="text-gray-600 mt-1">
                    {isEditMode ? "Edit your personal information" : "View your personal information"}
                  </p>
                </div>
                
                <div className="flex gap-2">
                  {!isEditMode ? (
                    <button
                      onClick={handleEditClick}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Edit size={16} />
                      Edit Your Details
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleCancelEdit}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                        disabled={isLoading}
                      >
                        <X size={16} />
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveChanges}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        disabled={isLoading}
                      >
                        <Save size={16} />
                        {isLoading ? "Saving..." : "Confirm Your Details"}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-8">
                {/* Personal Information Section */}
                <section>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Personal Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {renderField({ label: "Full Name", name: "fullName", type: "text" })}
                    {renderField({ label: "Email ID", name: "email", type: "email", icon: <Mail size={16} /> })}
                    {renderField({ label: "Phone Number", name: "phoneNumber", type: "tel", icon: <Phone size={16} /> })}
                    {renderField({ label: "Date of Birth", name: "dob", type: "date", icon: <Calendar size={16} /> })}
                    {renderField({ label: "Father's Name", name: "fathersName", type: "text" })}
                    {renderField({ label: "WhatsApp Number", name: "whatsAppNumber", type: "tel", icon: <Phone size={16} /> })}
                  </div>
                </section>

                {/* Permanent Address Section */}
                <section>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Permanent Address</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {renderField({ label: "State", name: "permanentBirthState" })}
                    {renderField({ label: "City", name: "permanentCity" })}
                    {renderField({ label: "PIN Code", name: "permanentPincode" })}
                  </div>
                  {renderTextArea({ label: "Address", name: "permanentAddress", placeholder: "Enter your permanent address" })}
                  
                  {isEditMode && (
                    <div className="flex items-start space-x-2 mt-4">
                      <input
                        type="checkbox"
                        name="sameAsPermament"
                        checked={formData.sameAsPermament}
                        onChange={handleInputChange}
                        className="mt-1 w-4 h-4"
                      />
                      <label className="text-sm text-gray-700">
                        Check this box if your current address is the same as your permanent address.
                      </label>
                    </div>
                  )}
                </section>

                {/* Current Address Section */}
                {(!formData.sameAsPermament || !isEditMode) && (
                  <section>
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Current Address</h2>
                    {formData.sameAsPermament && !isEditMode ? (
                      <p className="text-gray-600 italic">Same as permanent address</p>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {renderField({ label: "State", name: "currentState" })}
                          {renderField({ label: "City", name: "currentCity" })}
                          {renderField({ label: "PIN Code", name: "currentPincode" })}
                        </div>
                        {renderTextArea({ label: "Address", name: "currentAddress", placeholder: "Enter your current address" })}
                      </>
                    )}
                  </section>
                )}
              </div>
            </div>
            
            {/* <p className="text-sm text-center mt-6 text-gray-500">
              © 2025 CRTD Technologies. All rights reserved.
            </p> */}
            <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[24px] bg-white font-poppins mt-6">
              © 2025 CRTD Technologies. All rights reserved.
          </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PersonalDetailsView;
