import React, { useState, useEffect } from "react";
import NonVerifiedAccountDetails from "./NonVerifiedAccountDetails";
import { ArrowRight } from 'lucide-react';
import axiosInstance from "../../../config/axiosConfig";

const EmailWhatsappNotification = ({ userData }) => {
  const [showNonVerifiedDetails, setShowNonVerifiedDetails] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [nonVerifiedAccount , setnonVerifiedAccount] = useState()
  const [verifiedAccount , setverifiedAccount] = useState()
  const [totalUsers , settotalUsers] = useState()


  useEffect(() => {
    console.log("🔔 Notification mounted", userData);

    const getVerifiedAndUnverifiedUser = async () => {
      try {

        const userCount = await axiosInstance.get("/api/emailWhatsappNotification/getVerifiedAndUnverifiedUser"); 
        setnonVerifiedAccount(userCount.data.inactiveUsers)
        setverifiedAccount(userCount.data.activeUsers)
        settotalUsers(userCount.data.totalUsers)
        // setmockData(response.data.data);
      } catch (error) {
        console.error("Error fetching references:", error);
      }
    }

    getVerifiedAndUnverifiedUser()

   

  }, [userData]);

   const unverifiedpercentage = totalUsers > 0 ? (nonVerifiedAccount / totalUsers) * 100 : 0;
   const verifiedpercentage = totalUsers > 0 ? (verifiedAccount / totalUsers) * 100 : 0;

  const handleNonVerifiedViewDetails = () => {
    setSelectedStatus("All Status");
    setShowNonVerifiedDetails(true);
  };

  if (showNonVerifiedDetails) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50 w-full">
        <div className="w-full flex-1 p-6">
          <NonVerifiedAccountDetails
            userData={userData}
            onBack={() => setShowNonVerifiedDetails(false)}
            initialStatus={selectedStatus}
            totalUnverifiedUsers = {nonVerifiedAccount}
          />
        </div>
      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 w-full">
      <div className="w-full flex-1 p-6">
        {/* Outer Card */}
        <div className="relative w-full max-w-8xl mx-auto bg-white rounded-lg shadow-md p-8">
          {/* Header */}
          <div className="flex items-start gap-5 mb-8">
            {/* Icon Box */}
            <div className="relative w-[46px] h-[44px] bg-[#0035FF] rounded-[10px] shadow-md flex items-center justify-center self-center">
              <div className="absolute w-[17px] h-[17px] top-0 right-0 bg-[rgba(226,232,255,0.35)] rounded-full"></div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-[29px] h-[29px] text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {/* Calendar icon */}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3M3 11h18M5 5h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"
                />
              </svg>
            </div>

            {/* Title + Subtitle */}
            <div>
              <h2 className="font-poppins font-bold text-[24px] leading-[36px] text-black">
                Email / WhatsApp Notification
              </h2>
              <p className="font-poppins font-medium text-[18px] leading-[27px] text-[#918E8E]">
                Manage and monitor all system notification
              </p>
            </div>
          </div>

          {/* Two Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Non-Verified */}
            <div className="bg-white border border-[#B5B5B5] rounded-lg p-6 shadow-[0px_2px_4px_0px_#00000040] hover:shadow-md transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-[#FFEDD5] shadow-[0px_2px_4px_rgba(0,0,0,0.25)] flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.3615 14.2744C21.57 14.2744 23.47 12.3024 23.47 9.73437C23.47 7.19737 21.56 5.31787 19.3615 5.31787C17.1635 5.31787 15.253 7.23837 15.253 9.75487C15.253 12.3024 17.153 14.2744 19.3615 14.2744ZM7.539 14.5109C9.4495 14.5109 11.114 12.7849 11.114 10.5559C11.114 8.34787 9.439 6.71437 7.539 6.71437C5.629 6.71437 3.944 8.38887 3.9545 10.5769C3.9545 12.7849 5.6185 14.5109 7.5395 14.5109M1.808 23.7859H9.614C8.546 22.2349 9.8505 19.1124 12.059 17.4074C10.919 16.6474 9.4495 16.0824 7.529 16.0824C2.8965 16.0819 0 19.5019 0 22.3474C0 23.2724 0.5135 23.7859 1.808 23.7859ZM12.901 23.7859H25.812C27.4245 23.7859 28 23.3234 28 22.4194C28 19.7694 24.682 16.1129 19.3515 16.1129C14.031 16.1129 10.713 19.7694 10.713 22.4199C10.713 23.3234 11.288 23.7859 12.901 23.7859Z" fill="#EA580C" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Non-Verified Account
                  </h3>
                  <p className="font-[500] text-sm leading-[19px] sm:text-[14px] sm:leading-[21px] text-[#949494] font-poppins">
                    Account pending verification
                  </p>
                </div>
              </div>
              <div className="mb-6">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {nonVerifiedAccount}
                </div>
                <div className="h-2 bg-gray-100 rounded overflow-hidden">
                <div
                  className="h-full bg-[#FF8A00] rounded transition-all duration-500"
                  style={{ width: `${unverifiedpercentage}%` }}
                ></div>
              </div>
              </div>
              <div className="flex justify-between items-center">
                <button className="text-[13px] leading-[100%] tracking-[0%] font-[500] text-[#949494] hover:text-gray-800 font-poppins sm:text-[14px]">
                  Click to manage
                </button>
                <button
                  onClick={handleNonVerifiedViewDetails}
                  className="flex items-center gap-2 text-sm text-[#FF8A00] hover:text-orange-600 cursor-pointer"
                >
                  View Details
                  <ArrowRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Verified */}
            <div className="bg-white border border-[#B5B5B5] rounded-lg p-6 shadow-[0px_2px_4px_0px_#00000040] hover:shadow-md transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-[#DCFCE7] shadow-[0px_2px_4px_rgba(0,0,0,0.25)] flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.0132 13.0002L15.1673 9.15433L16.7111 7.63766L19.0132 9.93975L23.6173 5.33558L25.134 6.87933L19.0132 13.0002ZM9.75065 13.0002C8.55898 13.0002 7.53885 12.5759 6.69023 11.7272C5.84162 10.8786 5.41732 9.8585 5.41732 8.66683C5.41732 7.47516 5.84162 6.45502 6.69023 5.60641C7.53885 4.7578 8.55898 4.3335 9.75065 4.3335C10.9423 4.3335 11.9625 4.7578 12.8111 5.60641C13.6597 6.45502 14.084 7.47516 14.084 8.66683C14.084 9.8585 13.6597 10.8786 12.8111 11.7272C11.9625 12.5759 10.9423 13.0002 9.75065 13.0002ZM1.08398 21.6668V18.6335C1.08398 18.0196 1.24215 17.4556 1.55848 16.9413C1.87482 16.4271 2.29443 16.0342 2.81732 15.7627C3.93676 15.2029 5.07426 14.7833 6.22982 14.5038C7.38537 14.2243 8.55898 14.0842 9.75065 14.0835C10.9423 14.0828 12.1159 14.2229 13.2715 14.5038C14.427 14.7848 15.5645 15.2044 16.684 15.7627C17.2076 16.0335 17.6276 16.4264 17.9439 16.9413C18.2602 17.4563 18.418 18.0203 18.4173 18.6335V21.6668H1.08398Z" fill="#16A34A" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Verified Account
                  </h3>
                  <p className="font-[500] text-sm leading-[19px] sm:text-[14px] sm:leading-[21px] text-[#949494] font-poppins">
                    Successfully verified accounts
                  </p>
                </div>
              </div>
              <div className="mb-6">
                <div className="text-4xl font-bold text-[#22C55E] mb-2">
                  {verifiedAccount}
                </div>
                <div className="h-2 bg-gray-100 rounded overflow-hidden">
                <div
                  className="h-full bg-[#22C55E] rounded transition-all duration-500"
                  style={{ width: `${verifiedpercentage}%` }}
                ></div>
              </div>
              </div>
              {/* <div className="flex justify-between items-center">
                <button className="text-[13px] leading-[100%] tracking-[0%] font-[500] text-[#949494] hover:text-gray-800 font-poppins sm:text-[14px]">
                  Click to manage
                </button>
                <button className="flex items-center gap-2 text-sm text-green-600 hover:text-green-800">
                  View Details
                  <ArrowRight className="w-6 h-6 " />
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </div>
      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </div>
  );
};

export default EmailWhatsappNotification;
