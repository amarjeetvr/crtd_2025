import React from "react";
import { useNavigate } from "react-router-dom";
import { Shield } from 'lucide-react';

function ReviewProcess({ back }) {
  const navigate = useNavigate();

  //   const handleBackClick = () => {
  //     navigate("/signup"); 
  //   };

  return (
    <div className="mx-auto m-3 md:my-16 bg-white md:rounded-3xl md:max-w-2xl w-auto p-4 md:p-8 border border-blue-100"
      style={{ boxShadow: '0px 0px 10px 5px #00000026' }}
    >
      {/* Review Process Section */}
      <div className="bg-[#EBF4FF] border border-blue-200 rounded-xl p-4 md:p-6 mb-4">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-xl text-[#214FB4]">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 2 24 24">
              <g fill="#0b028dff">
                <path d="M7 18h10v-2H7zm10-4H7v-2h10zM7 10h4V8H7z" />
                <path fillRule="evenodd" d="M6 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V9a7 7 0 0 0-7-7zm0 2h7v5h6v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m9 .1A5.01 5.01 0 0 1 18.584 7H15z" clipRule="evenodd" />
              </g>
            </svg>
          </span>
          <h2 className="text-[20px] font-bold text-[#023D8D]">Review Process:</h2>
        </div>

        {/* Proper bullet alignment */}
        <ul className="list-disc pl-4 text-[#214FB4] text-sm font-medium ml-3 mb-6 space-y-2">
          <li>Our recruitment team will review your uploaded details and resume.</li>
          <li>When your resume is eligible, you will receive your Reference Code.</li>
          <li>You’ll be contacted via Email, WhatsApp, or Phone call with your code.</li>
          <li>Use the Reference Code to Create your account and apply for jobs.</li>
        </ul>
        <div className="border-t my-4" style={{ borderColor: "#5B78B326" }}></div>

        <p className="text-[14px] text-[#023D8D] font-bold mb-3 ml-2">Once your resume is eligible, you receive your Reference Code through:</p>

        <div className="flex gap-8 text-[#023D8D] font-bold text-[12px] ml-3">
          <span className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"> <path fill="#0082DF" d="M4.616 19q-.691 0-1.153-.462T3 17.384V6.616q0-.691.463-1.153T4.615 5h14.77q.69 0 1.152.463T21 6.616v10.769q0 .69-.463 1.153T19.385 19zM12 12.116L4 6.885v10.5q0 .269.173.442t.443.173h14.769q.269 0 .442-.173t.173-.443v-10.5zM12 11l7.692-5H4.308zM4 6.885V6v11.385q0 .269.173.442t.443.173H4z" /> </svg>
            Email
          </span>
          <span className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"> <path fill="#0082DF" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28" /> </svg>
            WhatsApp
          </span>
          <span className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 24 24"> <path fill="none" stroke="#0082DF" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384" /> </svg>
            Phone Call
          </span>
        </div>
      </div>
      {/* Important Message Section */}
      <div className="bg-[#FFEB6814] border border-yellow-300 rounded-xl p-6 mb-8 flex items-start gap-4 text-sm text-yellow-800">
        <Shield />
        <div>
          <span className="font-bold">! Important: </span>
          <span className="font-bold">A valid Reference Code is required to create an account and apply for job opportunities.</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row gap-4">
        <button
          // onClick={handleBackClick}
          className="bg-gray-100 text-gray-800 font-semibold py-4 px-16 md:w-full rounded-lg shadow-md hover:bg-gray-200 transition-colors duration-200" onClick={() => {
            back(false)
          }}
        >
          Back
        </button>
        <button onClick={() => window.open("https://forms.gle/MWZ4ZwbrzgdPu2gQ6")} className="bg-indigo-600 font-semibold py-4 px-16 text-white font-medium md:font-semibold py-1 md:py-2 px-4 md:px-10 w-full rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200 flex justify-center items-center gap-2">
          <span className="mb-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </span>
          Submit for Review
        </button>
      </div>
    </div>
  );
}

export default ReviewProcess;
