import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './modalCommon.css';
import axios from "axios";

function RegistrationFeeModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleRegister = () => {
    onClose(); // optional: close modal first
    navigate("/newUserRegistration");
  };

  const [membershipPrice, setMembershipPrice] = React.useState("1000");
  const [membershipYear, setMembershipYear] = React.useState("1 Year");

useEffect(()=>{
    const fetchMembershipDetails = async () => {
      try {
        const response = await axios.get(
          "/api/membership/membership-details"
        ); // Replace with your actual endpoint
        const data = response.data.data;
        console.log("Fetched membership details:", data);
        
        setMembershipPrice(data.pricing || "1000");
        setMembershipYear(data.heading.split(" ")[0] || "1 Year");

      } catch (error) {
        console.error("Failed to fetch membership details:", error);
        // Keep default values
      }
    };

    fetchMembershipDetails();
  }, []);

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
            id="registration-fee-title"
            className="text-xl font-semibold text-gray-900"
          >
            Registration Fee
          </h2>
        </div>
        <hr className="my-4 border-gray-200" />
        <div className="px-6 pb-6">
          <ol className="list-decimal pl-5 space-y-2 text-lg text-gray-900">
            <li>
              <span className="font-bold">Just ₹{membershipPrice}</span> &ndash; That’s all it takes
            </li>
            <li>
              <span className="font-bold">One-Time Only</span> &ndash; No recurring charges
            </li>
            <li>
              <span className="font-bold">Enjoy {membershipYear} Access</span> &ndash; Unlimited premium benefits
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

export default RegistrationFeeModal;