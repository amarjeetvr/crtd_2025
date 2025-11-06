import React, { useState } from "react";
import axiosInstance from "../../../config/axiosConfig";
import { ToastContainer,toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const InquiryViewModal = ({ user, onClose }) => {
  const [status, setStatus] = useState(user?.resolved ? "resolved" : "pending");
  
  if (!user) return null;
  
const data={
  id:user._id,
  resolved: status === "resolved"
}
  const handledone= async()=>{
    console.log("Done button clicked, status:", status, "data:", data);
try{
 const response = await axiosInstance.put(`/api/contactInquiry/updateStatus`, data);
 console.log("API response:", response);
toast.success(`Inquiry ${status === "resolved" ? "resolved" : "marked as pending"}`);
 onClose();
}
catch(error){
  console.error("API error:", error);
  toast.error("something went wrong please try again")
console.log(error);
}
  }

  return (
    // Backdrop
    <div className="fixed font-poppins inset-0 backdrop-brightness-50 bg-opacity-50 flex justify-center items-center z-50">
      {/* Modal Container */}
      <div className="bg-white rounded-xl shadow-2xl p-4 w-full max-w-3xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 cursor-pointer right-4 text-gray-400 hover:text-gray-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <h2 className="text-2xl font-bold mb-4 font-poppins">
          Inquiry Form - View
        </h2>
        
        {/* Full-width border */}
        <div className=" border-b border-gray-300 mb-4" />

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <label className="block text-md font-medium text-gray-900 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={user.fullName}
              readOnly
              className="w-full px-3 py-2 bg-white border text-gray-400 border-gray-300 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-md font-medium text-gray-900 mb-1">
              Business Email
            </label>
            <input
              type="email"
              value={user.email}
              readOnly
              className="w-full px-3 py-2 text-gray-400 bg-white border border-gray-300 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-md font-medium text-gray-900 mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={user.company}
              readOnly
              className="w-full px-3 py-2 text-gray-400 bg-white border border-gray-300 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-md font-medium text-gray-900 mb-1">
              Service Interested In
            </label>
            <input
              type="text"
              value={user.services}
              readOnly
              className="w-full px-3 py-2 text-gray-400 bg-white border border-gray-300 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-md font-medium text-gray-900 mb-1">
              Office Address
            </label>
            <input
              type="text"
              value={user.address}
              readOnly
              className="w-full px-3 py-2 text-gray-400 bg-white border border-gray-300 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-md font-medium text-gray-900 mb-1">
              No of Developers Needed
            </label>
            <input
              type="number"
              value={user.developers}
              readOnly
              className="w-full px-3 py-2 text-gray-400 bg-white border border-gray-300 rounded-md focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-md font-medium text-gray-900 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 cursor-pointer py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            >
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-md font-medium text-gray-900 mb-1">
              Subject or Message
            </label>
            <textarea
              value={user.message}
              readOnly
              rows="4"
              className="w-full px-3 py-2 text-gray-400 bg-white border border-gray-300 rounded-md focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={onClose}
            className="px-6 cursor-pointer py-2 bg-gray-100 text-gray-700 font-semibold rounded-md hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
          onClick={handledone}
            // For now, "Update" will also close the modal
            className="px-6 cursor-pointer py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default InquiryViewModal;