import React from 'react';
import { useNavigate } from 'react-router-dom';
import './registerDiv.css';

const RegisterDiv = ({ onClose }) => {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate("/newUserRegistration"); // Adjust this path if needed
  };''
  
 return (
  <div className="register-modal-overlay p-6">
    <div className="register-modal-content relative w-full max-w-md md:max-w-lg border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between p-4 md:px-6 md:py-4 border-b border-gray-200">
        <h2 className="text-lg md:text-xl font-bold text-black">Register</h2>
        <button
          onClick={onClose}
          aria-label="Close"
          className="text-gray-500 hover:text-gray-700 text-2xl md:text-xl"
        >
          &times;
        </button>
      </div>
      
      {/* Content */}
      <div className="p-4 md:px-6 md:py-6">
        <ol className="list-decimal list-inside space-y-3 md:space-y-2 text-gray-800 text-sm md:text-base">
          <li className="leading-tight">
            <span className="font-bold">Sign Up</span> – Quick and easy login creation.
          </li>
          <li className="leading-tight">
            <span className="font-bold">Set Up Your Dashboard</span> – Add your info and preferences.
          </li>
          <li className="leading-tight">
            <span className="font-bold">Go Premium</span> – Subscribe to access all top features!
          </li>
        </ol>
      </div>
      
      {/* Footer */}
      <div className="flex justify-end items-center gap-2 md:gap-3 p-3 md:px-6 md:py-4 border-t rounded-b-2xl border-gray-200 bg-gray-50">
        <button
          onClick={onClose}
          className="px-3 py-1.5 md:px-5 md:py-2 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 transition text-sm md:text-base"
        >
          Close
        </button>
        <button
          onClick={handleRegister}
          className="px-3 py-1.5 md:px-5 md:py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition text-sm md:text-base"
        >
          Register Now
        </button>
      </div>
    </div>
  </div>
);
};

export default RegisterDiv;