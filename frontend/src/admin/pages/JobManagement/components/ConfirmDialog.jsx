import React from "react";
import { X } from "lucide-react";

const ConfirmDialog = ({ isOpen, onClose, onConfirm, jobTitle }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-brightness-70" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute cursor-pointer top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={22} />
        </button>

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Confirm Deletion
        </h2>

        {/* Message */}
        <p className="text-gray-700 mb-6">
          Are you sure you want to delete{" "}
          <span className="font-medium text-[#2563EB]">{jobTitle}</span> job?
        </p>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 cursor-pointer py-2 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 cursor-pointer py-2 rounded-xl bg-[#2563EB] text-white hover:bg-blue-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
