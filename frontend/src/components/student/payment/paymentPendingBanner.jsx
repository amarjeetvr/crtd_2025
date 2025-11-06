import React from "react";

const PaymentPendingBanner = ({ onPayNow }) => {
  return (
    <div className="flex h-[113px] bg-[#EFF6FF] border-l-[7px] md:border-l-[10px] border-[#6DA7F2]  w-full max-w-[1500px] min-w-[300px] mt-3 shadow-sm">
      <div className="flex flex-col justify-center w-full pt-3 pl-5">
        <div className="text-[#2D46A0] text-[14.5px] lg:text-[16px] font-normal text-base tracking-[-3%]">
          Registration payment pending
        </div>
        <div className="text-[#4A61A5] lg:text-[16px] text-[14.5px] md:text-base mt-1 font-light tracking-[-3%]">
          Complete your payment to unlock all features.
        </div>
        <button
          onClick={onPayNow}
          className="cursor-pointer flex items-center text-[#4A61A5] text-[14px] md:text-base underline hover:text-[#1E40AF] font-light w-fit tracking-[-3%] mt-1"
        >
          Pay Now
          <svg width="11" height="8" viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
          <path d="M1 3.5C0.723858 3.5 0.5 3.72386 0.5 4C0.5 4.27614 0.723858 4.5 1 4.5L1 3.5ZM10.3536 4.35355C10.5488 4.15829 10.5488 3.84171 10.3536 3.64645L7.17157 0.464466C6.97631 0.269204 6.65973 0.269204 6.46447 0.464466C6.2692 0.659728 6.2692 0.976311 6.46447 1.17157L9.29289 4L6.46447 6.82843C6.2692 7.02369 6.2692 7.34027 6.46447 7.53553C6.65973 7.7308 6.97631 7.7308 7.17157 7.53553L10.3536 4.35355ZM1 4L1 4.5L10 4.5V4V3.5L1 3.5L1 4Z" fill="#4A61A5"/>
          </svg>

        </button>
      </div>
    </div>
  );
};

export default PaymentPendingBanner;