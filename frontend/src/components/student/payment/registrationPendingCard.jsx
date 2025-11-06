import React, { useState, useEffect } from "react";
import api from "../../../utils/axiosInstance";
import PremiumMembershipCard from "./premiumMembershipCard";

const RegistrationPendingCard = ({onPayNow}) => {
  const [showPremium, setShowPremium] = useState(false);
  const [registrationAmount, setRegistrationAmount] = useState(1000);

  useEffect(() => {
    const fetchRegistrationDetails = async () => {
      try {
  const response = await api.get("/api/membership/membership-details");
        const data = response.data.data;
        // console.log("Fetched registration details:", data);
        
        // Update registration amount if available from API
        if (data.pricing || data.amount) {
          setRegistrationAmount(data.pricing || data.amount);
        }
      } catch (error) {
        console.error("Failed to fetch registration details:", error);
        // Keep default value of 1000
      }
    };

    fetchRegistrationDetails();
  }, []);


  useEffect(() => {
    if (showPremium) {
      onPayNow(true);
    }
  }, [showPremium, onPayNow]);

  return (
    <div className="w-full max-w-[1500px] min-w-[300px] mx-full bg-white rounded-b-[20px] shadow-[0px_3px_6px_0px_rgba(0,_0,_0,_0.1)] overflow-hidden md:rounded-tr-3xl md:rounded-tl-[8px]  mt-5 px-6  py-6">
      {/* Banner */}
      <div className="flex items-start h-[106px] bg-[#FEFBEC] border-l-[7px] md:border-l-[10px] border-[#ED9E20]  pt-3 -mx-6 -mt-5 md:rounded-tl-[4px]">
        <div className="pt-2 pl-2 md:pt-4 md:px-2">
          <svg width="42" height="40" viewBox="0 0 42 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.4668 7.79883C19.0148 5.17763 22.8073 5.17785 24.3555 7.79883L33.3125 22.9658C34.8871 25.6322 32.9647 28.9998 29.8682 29H11.9551C8.85838 29 6.93612 25.6323 8.51074 22.9658L17.4668 7.79883Z" stroke="#ED9E20" stroke-width="2"/>
          <path d="M20.9121 12V22" stroke="#ED9E20" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="20.9134" cy="25" rx="1.02282" ry="1" fill="#ED9E20"/>
          </svg>

        </div>
        <div className="ml-1 md:pt-4">
          <div className="font-poppins font-normal text-[#734A2E] text-[15px] lg:text-base tracking-[-0.03px]">
            Registration Pending (₹{registrationAmount.toLocaleString("en-IN")})
          </div>
          <div className="text-[#9F591E] font-light text-[14px] leading-tight pt-1 lg:text-[16px] tracking-[-0.03px]">
            Complete your payment to unlock job applications and career guidance features.
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="mt-6">
        <p className="text-black text-[15px] md:text-[20px] leading-relaxed mb-6 tracking-[-0.03px]">
          Your profile is completed, but you need to make the registration payment to access all features of the platform.
        </p>
        <button
          onClick={() => setShowPremium(true)}
          className="cursor-pointer flex  text-[12px]  items-center px-5 py-2 bg-[#2563EB] hover:bg-[#1e40af] text-white rounded-md font-medium text-base transition-colors shadow-sm"
        >
          Pay Now to Unlock Job Applications
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 ml-2 text-white"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default RegistrationPendingCard;