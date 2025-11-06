// src/components/ConfirmDeleteModal.jsx
import React from "react";
import { toast } from "react-toastify";

const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  const handleConfirm = async () => {
    try {
      await onConfirm(); // <-- make sure onConfirm is a Promise
      toast.success("Job deleted successfully", { position: "top-right" });
    } catch (error) {
      toast.error("Failed to delete job ❌", { position: "top-right" });
    } finally {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 animate-fade-in">
        {/* Header */}
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Confirm Deletion
        </h2>
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete this job? This action cannot be undone.
        </p>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            className="px-5 py-2.5 rounded-lg border border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200 transition cursor-pointer"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-5 py-2.5 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition cursor-pointer"
            onClick={handleConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;