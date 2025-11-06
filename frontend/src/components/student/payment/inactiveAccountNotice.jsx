import React from "react";
import { FaInfoCircle } from "react-icons/fa";

const InactiveAccountNotice = () => (
 <div className=" mt-10 max-w-full h-auto md:h-[90px] border border-yellow-300 rounded-md bg-yellow-50 flex items-start md:items-center p-4  ">
    <FaInfoCircle className="text-yellow-600 mt-1 md:mt-0 mr-3 shrink-0" size={18} />
    <span className="text-[#92400E] text-sm md:text-base font-normal font-[Poppins] leading-relaxed">
      Your account will remain inactive until payment is completed. By proceeding, you agree to our{" "}
      <span >Terms of Service</span> and{" "}
      <span >Payment Policy</span>.
    </span>
  </div>
);

export default InactiveAccountNotice;