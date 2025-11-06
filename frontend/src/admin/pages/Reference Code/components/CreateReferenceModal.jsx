import React, { useState, useEffect, useCallback } from "react";
import { X, User, Mail, Phone, RefreshCw, Loader2 } from "lucide-react";
import axiosInstance from "../../../../config/axiosConfig";
import { toast } from 'react-toastify';


const CreateReferenceModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    refCode: "",
  });

  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateCode = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setFormData((prev) => ({ ...prev, refCode: code }));
  };

  const validateForm = useCallback(() => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Candidate name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!formData.refCode.trim())
      newErrors.refCode = "Generate a reference code";
    return newErrors;
  }, [formData]);

  // ✅ Always runs, no conditional hooks
  useEffect(() => {
    const errs = validateForm();
    setErrors(errs);
    setIsFormValid(Object.keys(errs).length === 0);
  }, [formData, validateForm]);

  const handleSubmit = async () => {
  const validationErrors = validateForm();

  if (Object.keys(validationErrors).length === 0) {
    setIsLoading(true); // Start loading
    try {
      // 🔥 Send POST request to backend
      const response = await axiosInstance.post("/api/references/create", formData);

      if (response.data.success) {
        console.log("✅ Data added successfully:", response.data.data);

        // Reset form
        onSubmit(formData);

        // Show toast
        toast.success("Code generated and sent to mail successfully!");

        // Close immediately (no delay needed)
        onClose();
        setFormData({ name: "", email: "", phone: "", refCode: "" });
        setErrors({});
      }
    } catch (error) {
      if (error.response && error.response.data.message.includes("duplicate key")) {
    toast.error("Data already exists!");
  } else {
     toast.error(error.response?.data?.message || error.message);
  }
    } finally {
      setIsLoading(false); // Stop loading
    }
  } else {
    setErrors(validationErrors);
  }
};

  // ✅ Conditionally render JSX only
  if (!isOpen) return <></>;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#262626]/30 backdrop ">
      <div className="bg-white w-[95%] max-w-md rounded-2xl shadow-xl border border-gray-300">
         
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-gray-800">
            Create Reference Code
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          {/* Candidate Name */}
          <div>
  <label className="block text-sm font-semibold text-gray-600 mb-2">
    Candidate Name *
  </label>
  <div
    className={`flex items-center border rounded-lg px-3 py-2 ${
      errors.name ? "border-red-500" : "border-gray-300"
    }`}
  >
    <User className="text-gray-400 w-4 h-4 mr-2" />
    <input
      type="text"
      name="name"
      placeholder="Enter candidate name"
      value={formData.name}
      onChange={handleChange}
      onKeyDown={(e) => {
        if (/[0-9]/.test(e.key)) {
          e.preventDefault(); // digit press block ho jayega
        }
      }}
      className="w-full outline-none text-sm"
    />
  </div>
  {errors.name && (
    <p className="text-xs text-red-500 mt-1">{errors.name}</p>
  )}
</div>


          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">
              Email ID *
            </label>
            <div
              className={`flex items-center border rounded-lg px-3 py-2 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            >
              <Mail className="text-gray-400 w-4 h-4 mr-2" />
              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                className="w-full outline-none text-sm"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
  <label className="block text-sm font-semibold text-gray-600 mb-2">
    Phone Number *
  </label>
  <div
    className={`flex items-center border rounded-lg px-3 py-2 ${
      errors.phone ? "border-red-500" : "border-gray-300"
    }`}
  >
    <Phone className="text-gray-400 w-4 h-4 mr-2" />
    <input
      type="tel"
      name="phone"
      placeholder="Enter mobile number"
      value={formData.phone}
      onChange={handleChange}
      onKeyDown={(e) => {
        if (
          !/[0-9]/.test(e.key) && // sirf digits allow
          e.key !== "Backspace" &&
          e.key !== "Tab" &&
          e.key !== "ArrowLeft" &&
          e.key !== "ArrowRight" &&
          e.key !== "Delete"
        ) {
          e.preventDefault();
        }
      }}
      className="w-full outline-none text-sm"
    />
  </div>
  {errors.phone && (
    <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
  )}
</div>


          {/* Reference Code */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">
              Reference Code *
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                name="refCode"
                value={formData.refCode}
                readOnly
                placeholder="Generate a reference code"
                className={`flex-1 border rounded-lg px-3 py-2 font-semibold text-sm outline-none ${
                  errors.refCode ? "border-red-500" : "border-gray-300"
                }`}
              />
              <button
                onClick={generateCode}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg text-sm text-gray-600 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Generate
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-3 ml-1">
              Click “Generate” to create an auto 6-digit reference code
            </p>
            {errors.refCode && (
              <p className="text-xs text-red-500 mt-1">{errors.refCode}</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 pb-8 mt-4 border-t border-[#D1D5DB]">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-5 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isFormValid || isLoading}
            className="px-6 py-2 bg-[#0851F0] text-white rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating...
              </>
            ) : (
              "Create Ref. Code"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateReferenceModal;
