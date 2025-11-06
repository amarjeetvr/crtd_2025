import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const ProfileCompletion = ({ isComplete = false, title, message }) => {
  const defaultTitle = isComplete ? "Your profile is complete" : "Your profile is incomplete";
  const defaultMessage = isComplete 
    ? "Great! Your Personal details have been saved successfully." 
    : "Please complete your profile to access all features.";

  return (
    <div className={`p-6 mb-6 ${
      isComplete ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-l-[7px] md:border-l-[10px] border-[#FBBF24]'
    }`}>
      <div className="flex items-start gap-3">
        {isComplete ? (
          <CheckCircle className="w-5 h-5 text-green-600 mt-3" />
        ) : (
          <AlertTriangle className="w-5 h-5 text-orange-600 mt-3" />
        )}
        <div className="flex-1">
          <h3 className={`font-medium mb-1 ${
            isComplete ? 'text-green-800' : 'text-[#B23D3D]'
          }`}>
            {title || defaultTitle}
          </h3>
          <p className={`text-m ${
            isComplete ? 'text-green-600' : 'text-[#E75858]'
          }`}>
            {message || defaultMessage}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCompletion;
