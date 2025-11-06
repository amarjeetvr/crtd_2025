import React from "react";
import { FaSuitcase } from "react-icons/fa"; // bag/icon for job board
import { FiLock } from "react-icons/fi";    // lock icon

const JobBoardCard = () => (
  <div
    className="bg-white rounded-lg shadow-md flex flex-col p-6 border border-gray-200 w-full max-w-[600px] h-[195px]  hover:brightness-98"
    // style={{ marginLeft: window.innerWidth < 640 ? '0px' : "50px", }}
  >
    {/* Icon */}
    <div className="w-10 h-10 bg-[#2563EB33] rounded-md flex items-center justify-center mb-4">
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="21" viewBox="0 0 22 21" fill="none">
      <path d="M17.9081 6.10742H3.59743C2.60948 6.10742 1.80859 6.85361 1.80859 7.77409V16.1074C1.80859 17.0279 2.60948 17.7741 3.59743 17.7741H17.9081C18.896 17.7741 19.6969 17.0279 19.6969 16.1074V7.77409C19.6969 6.85361 18.896 6.10742 17.9081 6.10742Z" stroke="#2563EB" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14.3311 17.7734V4.4401C14.3311 3.99808 14.1426 3.57415 13.8072 3.26159C13.4717 2.94903 13.0167 2.77344 12.5423 2.77344H8.96461C8.49019 2.77344 8.03519 2.94903 7.69972 3.26159C7.36425 3.57415 7.17578 3.99808 7.17578 4.4401V17.7734" stroke="#2563EB" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>

    {/* Title */}
    <h2 className="text-lg font-semibold text-[#111827] mb-1">Job Board</h2>

    {/* Description */}
    <p className="text-sm text-[#4B5563] mb-2 text-[12px] font-normal">
      Browse and apply for fresher job opportunities across multiple industries and locations
    </p>

    {/* Lock/Payment Info */}
    <div className="flex items-center text-xs text-[#8A94A2] mt-auto font-medium">
      <FiLock className="mr-1" /> Locked (Requires Payment)
    </div>
  </div>
);

export default JobBoardCard;