import React from 'react';
import { Mail } from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa6";

// ✅ Status badge component
const StatusBadge = ({ status, icon, bg, text }) => (
  <span className={`inline-flex items-center justify-center gap-1 px-4 py-1 rounded-full max-w-[140px] text-[9px] font-medium ${bg} ${text}`}>
    {icon}
    <span className="break-words">{status}</span>
  </span>
);

// ✅ Next step badge component
const NextStepBadge = ({ nextStep }) => {
  // mark as completed if nextStep is "Account Created"
  const completed = nextStep === "Account Created";

  if (completed) {
    return (
      <div className="inline-flex items-center gap-1 text-green-600 text-[10px] font-medium">
        <span>✔</span>
        <span>Completed</span>
      </div>
    );
  }

  const nextStepText = (() => {
    switch (nextStep) {
      case "Education Info Pending":
        return "Complete Education Info";
      case "Personal Info Pending":
        return "Complete Personal Info";
      case "Membership Pending":
        return "Complete the Payment";
      default:
        return nextStep; // fallback
    }
  })();

  return (
    <div className="max-w-[120px] break-words text-[10px] font-medium">
      <span className="text-orange-600 font-medium">Next: </span>
      <span className="text-gray-600">{nextStepText}</span>
    </div>
  );
};

// ✅ Action button component
const ActionButton = ({ onClick, colorClass, label }) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-medium rounded-md transition-colors group ${colorClass}`}
  >
    {label === 'Email' ? (
      <Mail className="w-3 h-3 transition-all group-hover:text-white text-gray-700" />
    ) : (
      <FaWhatsapp className={`w-3 h-3 ${label === 'WhatsApp' ? 'text-white' : ''}`} />
    )}
    <span
      className={
        label === 'WhatsApp'
          ? 'text-white'
          : label === 'Email'
          ? 'text-gray-700 group-hover:text-white transition-colors'
          : ''
      }
    >
      {label}
    </span>
  </button>
);

export { StatusBadge, NextStepBadge, ActionButton };
