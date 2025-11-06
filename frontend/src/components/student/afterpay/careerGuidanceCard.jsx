import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Inject mobile responsive CSS
const injectMobileCSS = () => {
  if (document.getElementById("career-guidance-card-mobile-css")) return;
  const style = document.createElement("style");
  style.id = "career-guidance-card-mobile-css";
  style.innerHTML = `
    @media (max-width: 600px) {
      .career-guidance-card {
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

const CareerGuidanceCard = () => {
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
      className="career-guidance-card bg-white rounded-lg shadow-md flex flex-col p-6"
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
          width="21"
          height="21"
          viewBox="0 0 21 21"
          fill="none"
        >
          <path
            d="M19.3069 12.4437C19.4313 10.9387 19.4523 9.59539 19.058 8.12679C16.8459 -0.127906 5.06108 -0.616092 2.17751 7.39128C1.57074 9.07649 1.52872 10.6712 1.69435 12.4437C2.04258 12.379 2.32455 12.147 2.68086 12.0169C4.20304 11.46 5.42547 11.38 6.07991 13.1081C6.70284 14.7529 7.05187 16.6531 7.65218 18.3245C7.88002 19.9968 6.75778 20.5739 5.33094 20.8907C1.99168 21.6327 1.3639 18.4425 0.730467 15.9531C-0.373193 11.6112 -0.552558 7.19811 2.54108 3.6329C6.74324 -1.20935 14.2548 -1.21258 18.4601 3.6329C21.9448 7.64831 21.2734 12.7945 19.8135 17.5171C19.3957 18.8685 19.1275 20.2045 17.6651 20.7832C16.3578 21.3005 13.5623 20.7541 13.3353 19.1045C13.1277 17.6003 14.7258 14.6551 14.9407 13.0458C15.1055 12.5609 15.4578 12.0832 15.9216 11.8448C17.0115 11.2846 18.2953 12.0751 19.3061 12.4421L19.3069 12.4437ZM4.09962 13.2665C3.88309 13.2948 2.92325 13.6455 2.74146 13.7741C1.78565 14.4522 2.31163 15.5611 2.56128 16.4664C2.81094 17.3716 3.15432 19.2112 4.17799 19.3753C4.50036 19.427 5.89812 19.1481 6.01931 18.9105C6.05163 18.8475 6.06536 18.782 6.06133 18.7117L4.50117 13.475C4.42603 13.2681 4.30403 13.239 4.09962 13.2657V13.2665ZM16.6956 13.2608C16.4217 13.3449 15.1597 18.0934 14.9399 18.7125C14.9342 18.7836 14.9439 18.8499 14.9819 18.9113C15.0716 19.0568 16.2908 19.4003 16.5194 19.4003C16.8911 19.4011 17.2838 19.2233 17.5334 18.9534C17.8687 18.5904 18.3042 16.9675 18.4585 16.4033C18.7179 15.4544 19.222 14.3762 18.1725 13.6997C18.002 13.5898 16.8329 13.218 16.6956 13.26V13.2608Z"
            fill="#2563EB"
          />
        </svg>
      </div>

      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-900 mb-1">
        Career Guidance
      </h2>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-2">
        Get expert and mentorship to help you navigate your career path
        effectively.
      </p>

      {/* Button */}
      <div className="flex items-center text-xs text-gray-400 mt-auto">
        <button
          className="cursor-pointer text-[#4F63EB] text-[14px]"
          onClick={() => navigate("/careerGuidance")}
        >
          {isMobile ? "Get Guidance >" : "View Career Guidance >"}
        </button>
      </div>
    </div>
  );
};

export default CareerGuidanceCard;
