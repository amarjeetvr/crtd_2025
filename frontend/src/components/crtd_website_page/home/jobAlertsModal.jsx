import React from "react";
import { useNavigate } from "react-router-dom";
import './modalCommon.css';

function JobAlertsModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleRegister = () => {
    onClose(); 
    navigate("/newUserRegistration");
  };

  if (!isOpen) return null;

  return (
    <div className="register-modal-overlay p-6">
      <div className="register-modal-content relative w-full max-w-md md:max-w-lg border border-gray-200">
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded transition text-2xl md:text-xl"
        >
          &times;
        </button>
        <div className="px-6 pt-6 pb-0">
          <h2
            id="job-alerts-title"
            className="text-xl font-semibold text-gray-900"
          >
            Job Alerts
          </h2>
        </div>
        <hr className="my-4 border-gray-200" />
        <div className="px-6 pb-6">
          <ol className="list-decimal pl-5 space-y-2 text-lg text-gray-900">
            <li>
              <span className="font-bold">Instant Job Alerts</span> &ndash; Get notified as soon as jobs go live
            </li>
            <li>
              <span className="font-bold">Direct Interview Access</span> &ndash; Skip the queue and reach recruiters directly
            </li>
            <li>
              <span className="font-bold">Apply Faster, No Waiting</span> &ndash; Save time with quick application access
            </li>
          </ol>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Close
          </button>
          <button
            onClick={handleRegister}
            className="px-5 py-2 rounded bg-blue-600 text-white font-medium hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Register Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default JobAlertsModal;