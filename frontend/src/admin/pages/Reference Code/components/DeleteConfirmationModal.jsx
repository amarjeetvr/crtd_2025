import React from "react";
import { X, User, Mail, Hash, AlertTriangle, Loader2 } from "lucide-react";

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, userInfo, isLoading = false }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50">
            {/* Background Overlay with Blur */}
            <div
                className="absolute inset-0 bg-[#262626]/30 backdrop"
                onClick={onClose}
            ></div>

            {/* Modal Box */}
            <div className="relative bg-white rounded-2xl shadow-xl border border-gray-300 w-full max-w-md z-10">
                {/* Header */}
                <div className="flex justify-between items-center border-b border-gray-300 px-6 py-4">
                    <h2 className="text-lg font-semibold text-red-600">Delete Reference Code</h2>
                    <button onClick={onClose}>
                        <X className="cursor-pointer w-6 h-6 text-gray-500 hover:text-gray-700" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                    {/* Warning Icon and Message */}
                    <div className="flex items-center justify-center mb-4">
                        <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full">
                            <AlertTriangle className="w-8 h-8 text-red-600" />
                        </div>
                    </div>
                    
                    <div className="text-center mb-4">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                            Are you sure you want to delete this reference?
                        </h3>
                        <p className="text-sm text-gray-600">
                            This action cannot be undone. The reference code will be permanently deleted from the system.
                        </p>
                    </div>

                    {/* User Details - Styled like Edit Modal */}
                    {userInfo && (
                        <div className="space-y-3">
                            {/* Candidate Name */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Candidate Name
                                </label>
                                <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-gray-50">
                                    <User className="w-4 h-4 mr-2 text-gray-500" />
                                    <span className="w-full text-gray-700">{userInfo.name}</span>
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Email ID</label>
                                <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-gray-50">
                                    <Mail className="w-4 h-4 mr-2 text-gray-500" />
                                    <span className="w-full text-gray-700">{userInfo.email}</span>
                                </div>
                            </div>

                            {/* Reference Code */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Reference Code
                                </label>
                                <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-gray-50">
                                    <Hash className="w-4 h-4 mr-2 text-gray-500" />
                                    <span className="w-full text-gray-700">{userInfo.refCode}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 p-6 border-t border-gray-300">
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="cursor-pointer px-4 py-2 rounded-md border bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="cursor-pointer px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            "Delete"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteConfirmationModal;