import React, { useState } from "react";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

const ActionButtonOfEmailWhatsAppNotification = ({ isOpen, onClose, onSend ,data , clicked}) => {
  if (!isOpen) return null;
  const [message, setMessage] = useState("")
const [loading, setLoading] = useState(false);
const [showmessage , setShowmessage] = useState("")

  data(message)
useEffect(() => {
  if (clicked) {
    let msg = "";
    let finalmessage = ""

 if (clicked === "Education Info Pending") {
        finalmessage ="Update Your Education Information"
        msg = `Dear User,\n\nWe noticed that your education details have not been completed yet in your profile.\nProviding accurate education information helps us verify your background and connect you with the right opportunities.\n\nPlease log in to your account and update your education details at the earliest convenience.\n\nThank you.`;
      } else if (clicked === "Membership Pending") {
        finalmessage ="Membership Pending"
        msg = `Dear User,\n\nYour membership process is still incomplete. Completing your membership will give you access to exclusive features, updates, and resources tailored for our members.\n\nPlease complete your membership registration as soon as possible to avoid interruptions in your access.\n\nThank you.`;
      } else if (clicked === "Personal Info Pending") {
        finalmessage ="Complete Your Profile to Proceed"
        msg = `Dear User,\n\nWe noticed that your personal information section is still pending.\nCompleting this information is essential for us to maintain accurate records and to serve you better.\n\nKindly log in and update your personal details to complete your profile.\n\nThank you.`;
      } else {
        msg = `Dear User,\n\nYour current status is: ${clicked}.\nPlease log in to your account and take the necessary actions to complete your profile.\n\nThank you.`;
      }

    setMessage(finalmessage);
    setShowmessage(msg)
  }
}, [clicked , setMessage]);


  const handleOnSend = async () => {
    try {
      setLoading(true);
      await onSend();
    } finally {
      setLoading(false);
    }
  };
  
  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-brightness-70">
      <div className="relative w-[500px] bg-white rounded-2xl shadow-[0px_2px_19px_-2px_rgba(0,0,0,0.25)] p-6">
        {/* Close Icon */}
        <button
          className="absolute top-4 right-5 text-xl text-black cursor-pointer"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Header */}
        {/* <h2 className="text-center text-lg font-medium font-poppins mb-6">
          Completed Template
        </h2> */}

        {/* Status Field */}
        {/* <div className="mb-5">
          <label className="block text-black text-base font-medium mb-2">
            Status
          </label>
          <input
            type="text"
            value="Completed"
            readOnly
            className="w-full border border-gray-400 rounded-lg px-4 py-2 text-gray-500 text-[16px] font-poppins"
          />
        </div> */}
        

        {/* Message Field */}
        <div className="mb-6">
          <label className="block text-black text-base font-medium mb-2">
            Message
          </label>
          <textarea 
            value={showmessage.replace(/<br\/>/g, "\n")}
            rows={4}
            className="w-full border h-40 border-gray-400 rounded-lg px-4 py-2 text-gray-500 text-[16px] font-poppins resize-none"
            onChange={(e)=>data(e.target.value)}
          />
        </div>

        {/* Send Button */}
        <div className="flex justify-end">
          <button
            className="w-[99px] h-[44px] bg-[#095EFC] rounded-lg text-white font-semibold cursor-pointer text-lg"
            onClick={handleOnSend}
          >
           {loading ? (
      <span className="flex items-center gap-1 text-sm">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="flex items-center">
          Sending
          <span className="animate-pulse ml-1">...</span>
        </span>
      </span>
    ) : (
      "Send"
    )}
          </button>
        </div>



      </div>
    </div>
  );
};

export default ActionButtonOfEmailWhatsAppNotification;
