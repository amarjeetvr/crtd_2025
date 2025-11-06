import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Inject mobile responsive CSS
const injectMobileCSS = () => {
  if (document.getElementById("job-board-card-mobile-css")) return;
  const style = document.createElement("style");
  style.id = "job-board-card-mobile-css";
  style.innerHTML = `
    @media (max-width: 600px) {
      .job-board-card {
        width: 100% !important;
        min-width: 0 !important;
        height: auto !important;
        padding: 14px 10px !important;
        border-radius: 14px !important;
        margin-bottom: 12px !important;
      }
    } 
  `;
  document.head.appendChild(style);
};

const JobBoardCard = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  useEffect(() => {
    injectMobileCSS();

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className="job-board-card bg-white rounded-lg shadow-md flex flex-col p-6"
      style={{
        width: "504px",
        height: "211px",
        border: "1.5px solid #E5E7EB",
      }}
    >
      {/* Icon */}
      <div className="w-10 h-10 bg-blue-100 rounded-md flex items-center justify-center mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="27"
          height="27"
          viewBox="0 0 27 27"
          fill="none"
        >
          <path
            d="M22.327 8.16309H5.24293C4.06352 8.16309 3.10742 9.11919 3.10742 10.2986V20.9762C3.10742 22.1556 4.06352 23.1117 5.24293 23.1117H22.327C23.5064 23.1117 24.4625 22.1556 24.4625 20.9762V10.2986C24.4625 9.11919 23.5064 8.16309 22.327 8.16309Z"
            stroke="#2563EB"
            strokeWidth="1.53757"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.0538 23.1122V6.02809C18.0538 5.46172 17.8288 4.91854 17.4283 4.51806C17.0278 4.11757 16.4846 3.89258 15.9183 3.89258H11.6472C11.0809 3.89258 10.5377 4.11757 10.1372 4.51806C9.73671 4.91854 9.51172 5.46172 9.51172 6.02809V23.1122"
            stroke="#2563EB"
            strokeWidth="1.53757"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-900 mb-1">Job Board</h2>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-2">
        Browse and apply for fresher job opportunities across multiple
        industries and locations
      </p>

      {/* Button */}
      <div className="flex items-center text-xs text-gray-400 mt-auto">
        <button
          className="cursor-pointer text-[#4F63EB] text-[14px]"
          onClick={() => navigate("/job-board")}
        >
          {isMobile ? "Complete Now >" : "View Jobs >"}
        </button>
      </div>
    </div>
  );
};

export default JobBoardCard;
