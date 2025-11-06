import React from "react";
import { Shield } from "lucide-react";
import greentick from "../../../../../assets/greentick.svg";

export default function ReferenceCard({ code, name, email }) {
  return (
    <div className="w-full flex justify-center items-center mt-0 pb-5">
      <div className="bg-green-100 border border-blue-400 rounded-3xl shadow-sm w-full px-6 sm:px-10">

        {/* Header */}
        <div className="flex items-center justify-center gap-2 text-green-700 mt-3 font-semibold mb-3">
          <Shield className="w-4 h-4 flex-shrink-0" strokeWidth={2.5} />
          <span className="text-xs sm:text-sm md:text-base">
            Reference code verified: <span className="font-bold">{code}</span>
          </span>
        </div>

        {/* Candidate Info */}
        <div className="bg-white font-semibold rounded-md border border-black p-1 mb-2">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-center sm:text-left">
            <div className="pl-3">
              <p className="mb-1 text-[11px] sm:text-xs text-gray-600">Candidate Name :</p>
              <p className="text-xs sm:text-sm break-words">{name}</p>
            </div>
            <div className="pr-3">
              <p className="mb-1 text-[11px] sm:text-xs text-gray-600">Email Id :</p>
              <p className="text-xs sm:text-sm break-words mb-0.5 sm:mb-0 ml-4 sm:ml-0">
                {(() => {
                  if (!email) return "";
                  const [username, domain] = email.split("@");
                  const visiblePart = username.slice(0, 3);
                  const maskedPart = ".".repeat(Math.max(username.length - 3, 1));
                  return `${visiblePart}${maskedPart}@${domain}`;
                })()}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-center mb-4 text-green-600 font-medium text-xs sm:text-sm">
          <img
            src={greentick}
            alt="greentick"
            className="w-5 h-4 mr-1  inline-block align-middle"
          />
          <span className="text-[10px]  sm:text-xs">You are authorized to create account</span>
        </div>
      </div>
    </div>
  );
}
