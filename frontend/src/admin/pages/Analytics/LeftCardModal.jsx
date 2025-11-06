import React, { useState, useRef, useEffect } from 'react';
import { X, Loader2 } from "lucide-react";
import Setting from "../assets/year_icon/grn_set.svg";
import Calender from "../assets/year_icon/cal2.svg";
import Edit from "../assets/year_icon/grn_edit.svg";
import axiosInstance from "../../../config/axiosConfig";
import { toast } from 'react-toastify';

const LeftCardModal = ({ isOpen, onClose, currentData, currentYear, onSubmit }) => {
    // Calculate financial year dates based on currentYear
    const getFinancialYearDates = (year) => {
        const startDate = `${year - 1}-04-01`; // April 1st of previous year
        const endDate = `${year}-03-31`;       // March 31st of current year
        return { startDate, endDate };
    };

    const { startDate: financialStartDate, endDate: financialEndDate } = getFinancialYearDates(currentYear);

    const [formData, setFormData] = useState({
        startDate: financialStartDate,
        endDate: financialEndDate,
        targetUsers: currentData?.targetUsers || 1000,
        targetRevenueFirst: 1000,
        targetRevenueSecond: currentData?.targetRevenueSecond || 1000
    });

    const [isEditing, setIsEditing] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const firstInputRef = useRef(null);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const calculateTotalRevenue = () => {
        return (formData.targetUsers * formData.targetRevenueSecond).toLocaleString();
    };

    const handleSubmit = async () => {
        const totalRevenue = formData.targetUsers * formData.targetRevenueSecond;
        setIsSubmitting(true);
        
        // Trigger data update loading state in parent component
        onSubmit({
            ...formData,
            totalTargetRevenue: totalRevenue,
        });
        
        try {
            const response = await axiosInstance.post('/api/analytics/update-target-users', {
                year: currentYear,
                targetUsers: formData.targetUsers,
                startDate: formData.startDate,
                endDate: formData.endDate,
                targetRevenueSecond: formData.targetRevenueSecond
            });
            console.log('Updated Target Users:', response.data);
            
            // Show success toast
            toast.success('Settings updated successfully!');
            
            setIsEditing(false);
            onClose();
        } catch (error) {
            console.error('Error updating target users:', error);
            toast.error('Failed to update settings. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Update form data when year changes
    useEffect(() => {
        const { startDate, endDate } = getFinancialYearDates(currentYear);
        if (currentData) {
            setFormData({
                startDate,
                endDate,
                targetUsers: currentData?.targetUsers || 1000,
                targetRevenueFirst: 1000,
                targetRevenueSecond: currentData?.targetRevenueSecond || 1000
            });
        }
    }, [isOpen, currentData, currentYear]);

    const handleEditClick = () => {


        const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const Analytics = subAdminData.moduleAccess.analytics;

                            
             // Example usage
             if (Analytics.view && Analytics.edit) {
                // Both view and edit are true → allow action
                setIsEditing(true);
                setTimeout(() => {
                    firstInputRef.current?.focus();
                }, 0);
                } else if (Analytics.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
                setIsEditing(true);
                setTimeout(() => {
                    firstInputRef.current?.focus();
                }, 0);
            }






        
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-[#262626]/30 backdrop flex items-center justify-center z-50">
            <div className="bg-[#F1FBF6] border-2 border-[#0087058A] rounded-2xl p-6 w-[780px] max-w-[90vw] shadow-xl relative">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6.5 right-4 text-black cursor-pointer"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Header */}
                <div className="flex items-center justify-between mb-6 pr-8">
                    <div className="flex items-center gap-3">
                        <img src={Setting} alt="Settings" className="w-6 h-6" />
                        <h2 className="text-xl font-semibold text-gray-800">Settings</h2>
                    </div>
                    <button
                        onClick={handleEditClick}
                        className="text-[#1AA260] hover:text-green-700 font-medium cursor-pointer"
                    >
                        <div className="flex items-center gap-2">
                            <img src={Edit} alt=" " className="w-[16px] h-[16px]" />
                            Edit
                        </div>
                    </button>
                </div>

                {/* Current Year Date Range */}
                <div className="mb-6">
                    <label className="block text-gray-600 text-sm font-medium mb-3">
                        Financial Year Date Range (Year {currentYear})
                    </label>
                    <div className="flex gap-3">
                        <div className="flex-1 relative">
                            <input
                                type="date"
                                ref={firstInputRef}
                                value={formData.startDate}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none appearance-none"
                                disabled={true}
                                readOnly
                            />
                        </div>
                        <div className="flex-1 relative">
                            <input
                                type="date"
                                value={formData.endDate}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none appearance-none"
                                disabled={true}
                                readOnly
                            />
                        </div>
                    </div>
                </div>

                {/* Enter Target Users */}
                <div className="mb-6">
                    <label className="block text-gray-600 text-sm font-medium mb-3">
                        Enter Target Users
                    </label>
                    <input
                        type="number"
                        value={formData.targetUsers}
                        onChange={(e) => handleInputChange('targetUsers', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="1000"
                        disabled={!isEditing}
                    />
                </div>

                {/* Enter Target Revenue */}
                <div className="mb-8">
                    <label className="block text-gray-600 text-sm font-medium mb-3">
                        Enter Target Revenue
                    </label>
                    <div className="flex items-center gap-3">
                        <input
                            type="number"
                            value={formData.targetUsers}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none"
                            placeholder="1000"
                            disabled={true}
                            readOnly
                        />
                        <span className="text-gray-600 font-bold text-lg">×</span>
                        <input
                            type="number"
                            value={formData.targetRevenueSecond}
                            onChange={(e) => handleInputChange('targetRevenueSecond', parseInt(e.target.value) || 0)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="1000"
                            disabled={!isEditing}
                        />
                        <span className="text-gray-600 font-bold text-lg">=</span>
                        <span className="text-gray-800 font-bold text-lg min-w-[100px]">
                            {calculateTotalRevenue()}
                        </span>
                    </div>
                </div>

                {/* Submit Button */}
                {isEditing && (
                    <div className="flex justify-end">
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="bg-[#1AA260] hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-8 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                'Submit'
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LeftCardModal;
