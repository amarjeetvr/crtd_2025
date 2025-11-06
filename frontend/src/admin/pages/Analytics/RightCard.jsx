import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import User from "../assets/year_icon/blu_user.svg";
import Target from "../assets/year_icon/blu_trgt.svg";
import Spark from "../assets/year_icon/blu_spark.svg";
import Setting from "../assets/year_icon/blu_set.svg";
import Growth1 from "../assets/year_icon/blu_pro.svg";
import RightCardModal from './RightCardModal';
import { toast } from 'react-toastify';

const RightCard = ({ currentYear, data, onDataUpdate, isLoading }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (!data) return null;

    const handleSettingsClick = () => {

            const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const Analytics = subAdminData.moduleAccess.analytics;

                            
             // Example usage
             if (Analytics.view && Analytics.edit) {
                // Both view and edit are true → allow action
                 setIsModalOpen(true);
                } else if (Analytics.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
                setIsModalOpen(true);
            }
        
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
    };

    const handleModalSubmit = (formData) => {
        // Handle the form submission here
        console.log('Right Card Settings Updated:', formData);
        // Refresh the data after modal submission
        if (onDataUpdate) {
            onDataUpdate();
        }
    };

    return (
        <>
            <div className="bg-[#EEF5FF] flex-1 min-w-[300px] max-w-[520px] h-[576px] border border-[#5960EB] rounded-2xl p-5 flex flex-col justify-between relative">

                {/* Loading Overlay */}
                {isLoading && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
                        <div className="flex flex-col items-center gap-3">
                            <Loader2 className="w-8 h-8 animate-spin text-[#5960EB]" />
                            <p className="text-sm text-gray-600 font-medium">Updating data...</p>
                        </div>
                    </div>
                )}

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl flex items-center justify-center">
                            <img src={Spark} alt=" " className="w-12 h-14" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Current Year {currentYear}
                            </h2>
                            <p className="text-sm text-blue-600">Active Revenue Generation</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium flex items-center gap-1">
                            <div >
                                <img src={Growth1} alt=" " className="w-[17px] h-[16px]" />
                            </div>
                            {data.status || 'Active'}
                        </span>
                        <button
                            className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
                            onClick={handleSettingsClick}
                        >
                            <img src={Setting} alt=" " className="w-[25px] h-[25px]" />
                        </button>
                    </div>
                </div>

                {/* User Stats */}
                <div className="grid grid-cols-2 gap-3 mt-5">
                    <div className="bg-white rounded-2xl border border-[#A6ACBE] p-4">
                        <div className="flex items-center gap-2 mb-1 ml-3">
                            {/* User Icon */}
                            <img src={User} alt=" " className="w-[19.08px] h-[14.55px]" />
                            <span className="text-sm text-gray-600 font-medium">REGISTERED USERS</span>
                        </div>
                        <p className="text-2xl font-bold text-gray-800 ml-13">{data.registeredUsers?.toLocaleString() || 0}</p>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#A6ACBE] p-4">
                        <div className="flex items-center gap-2 mb-1 ml-6">
                            {/* Target Icon */}
                            <img src={Target} alt=" " className="w-[16px] h-[15px]" />
                            <span className="text-sm text-gray-600 font-medium">TARGET USERS</span>
                        </div>
                        <p className="text-2xl font-bold text-gray-800 ml-14 overflow-auto">{data.targetUsers?.toLocaleString() || 0}</p>
                    </div>
                </div>

                {/* Revenue Section */}
                <div className="bg-white border border-[#A6ACBE] rounded-2xl flex mt-5 overflow-hidden">
                    <div className="flex-1 flex flex-col items-center justify-center py-6">
                        <p className="text-sm text-gray-600 font-medium"><span className="text-blue-600">$</span> Projected Revenue</p>
                        <p className="text-2xl font-bold text-blue-600">
                        ₹{data.projectedRevenue > 100000 ? (data.projectedRevenue / 100000) + 'L' : data.projectedRevenue}
                            </p>
                    </div>
                    <div className="w-px bg-[#A6ACBE]"></div>
                    <div className="flex-1 flex flex-col items-center justify-center py-6">
                        <p className="text-sm text-gray-600 font-medium"><span className="text-blue-600">$</span> Targeted Revenue</p>
                        <p className="text-2xl font-bold text-blue-600">
                            ₹{data.targetedRevenue > 100000 ? ((data.targetedRevenue % 100000) ? (data.targetedRevenue / 100000).toFixed(1) + 'L' : (data.targetedRevenue / 100000) + 'L') : data.targetedRevenue}
                            </p>
                    </div>
                </div>

                {/* Progress Section */}
                <div className="bg-[#FAFBFF] border border-[#A6ACBE] rounded-2xl mt-5 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-gray-700 text-sm font-bold">Progress to Target</p>
                        <span className="text-xl font-bold text-blue-600">{data.progressPercentage || 0}%</span>
                    </div>
                    <div className="w-full h-4 rounded-full bg-[#BFDCFE] overflow-hidden">
                        <div
                            className="h-4 bg-gradient-to-r from-[#79A6F9] to-[#5558E9] rounded-full"
                            style={{ width: `${data.progressPercentage || 0}%` }}
                        ></div>
                    </div>
                    <p className="text-sm mt-2 !text-[#3763DE]">Current year progress tracking</p>
                </div>

                {/* Invisible Navigation Buttons - Same structure as left card for alignment */}
                <div className="flex justify-between">
                    <div>
                        <button
                            className="bg-transparent text-transparent px-2 py-1 rounded-xl flex items-center gap-2 text-sm font-medium pointer-events-none invisible"
                        >
                            <div className="w-[17.35px] h-[17.21px]"></div>
                            Previous Year
                        </button>
                    </div>
                    <div>
                        <button
                            className="bg-transparent text-transparent px-2 py-1 rounded-xl flex items-center gap-2 text-sm font-medium pointer-events-none invisible"
                        >
                            <div className="w-[17.35px] h-[17.21px]"></div>
                            Next Year
                        </button>
                    </div>
                </div>

            </div>

            {/* Modal */}
            <RightCardModal
                isOpen={isModalOpen}
                onClose={handleModalClose}
                currentData={data}
                currentYear={currentYear}
                onSubmit={handleModalSubmit}
            />
        </>
    );
};

export default RightCard;