import React, { useState, useEffect } from "react";
import { X, User, Mail, Phone, Hash, Loader2 } from "lucide-react";
import axiosInstance from "../../../../config/axiosConfig";
import { toast } from 'react-toastify';

const EditButton = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
    refCode: "",
  });
  
  const [isLoading, setIsLoading] = useState(false);

  // Generate a new reference code (used only if no initialData)
  const generateCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  // Populate modal fields whenever it opens
  useEffect(() => {
    if (isOpen) {
      setFormData(
        initialData
          ? {
              id: initialData.id,
              name: initialData.name || "",
              email: initialData.email || "",
              phone: initialData.whatsapp || initialData.phone || "",
              refCode: initialData.refCode || generateCode(),
            }
          : {
              id: null,
              name: "",
              email: "",
              phone: "",
              refCode: generateCode(),
            }
      );
    }
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    
  e.preventDefault();
  if (!formData.name || !formData.email || !formData.phone) return;
  
  setIsLoading(true); // Start loading
  try {
    const codeStr = String(formData.refCode); // assuming `refCode` is the identifier
    const res = await axiosInstance.put(`/api/references/edit/${codeStr}`, formData);
    if (res.data.success) {
      toast.success("Reference code updated successfully!");
      onSubmit(formData); // send updated values back
      onClose();
    } else {
      toast.error(res.data.message || "Failed to update reference code.");
    }
  } catch (error) {
    console.error("❌ Error updating reference code:", error);
    toast.error("Something went wrong while updating!");
  } finally {
    setIsLoading(false); // Stop loading
  }
};

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Background Overlay with Blur */}
      <div
        className="absolute inset-0 bg-[#262626]/30 backdrop "
        onClick={onClose}
      ></div>
      {/* Modal Box */}
      <div className="relative bg-white rounded-2xl shadow-xl border border-gray-300 w-full max-w-md z-10">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-300 px-6 py-4">
          <h2 className="text-lg font-semibold">Edit Your Details</h2>
          <button onClick={onClose}>
            <X className="w-6 h-6 text-gray-500 hover:text-gray-700 cursor-pointer" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Candidate Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Candidate Name
            </label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
              <User className="w-4 h-4 mr-2 text-gray-500" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full outline-none"
                placeholder="Enter candidate name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email ID</label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
              <Mail className="w-4 h-4 mr-2 text-gray-500" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full outline-none"
                placeholder="Enter email address"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Phone Number
            </label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
              <Phone className="w-4 h-4 mr-2 text-gray-500" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => {
                  // ✅ Allow only digits and limit to 10
                  const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                  handleChange({ target: { name: "phone", value } });
                }}
                required
                className="w-full outline-none"
                placeholder="Enter phone number"
                maxLength={10} // ✅ ensures input can't exceed 10 chars
              />
            </div>
          </div>

          {/* Reference Code */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Reference Code
            </label>
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-gray-100">
              <Hash className="w-4 h-4 mr-2 text-gray-500" />
              <input
                type="text"
                name="refCode"
                value={formData.refCode}
                readOnly
                className="w-full outline-none bg-gray-100 text-gray-500"
              />
            </div>
          </div>

          
        
        {/* Actions */}
          <div className="flex justify-end gap-3 p-6 border-t border-gray-300">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="cursor-pointer px-4 py-2 rounded-md border bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="cursor-pointer px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Confirm"
              )}
            </button>
          </div>
          </form>
      </div>
    </div>
  );
};

export default EditButton;
