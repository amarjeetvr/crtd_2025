import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import { ToastContainer } from "react-toastify";



function InvalidReferenceCode({finalback , finalbacktwo ,finalredirect}) {
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const navigate = useNavigate();
  

  

  const handleVerify = async () => {
    if (code.length === 6) {
      setIsVerifying(true);

      try {
        const codeStr = String(code);
        const res = await axios.get(`/api/references/details/${codeStr}`);
        console.log(res);

        if (res.status === 200 && res.data.success) {
          navigate("/signup", { state: { code: codeStr } });
          toast.success("Correct Reference Code")
        } else {
          toast.error("Invalid reference code"); // simple error handling
        }
      } catch (error) {
        console.error("Error verifying reference code:", error);
        toast.error("Wrong reference code Please check and try again.");
      } finally {
        setIsVerifying(false);
      }
    } else {
      toast.error("Please enter a 6-digit code");
      
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md max-w-2xl w-full">
      {/* Header */}
      <ToastContainer/>
      <div className="border-b border-b-[#7C7F86] px-6 py-4 flex flex-row justify-between items-center">
        <h2 className="text-xl font-bold text-[#000000]">New User Registration</h2>
        <button className="cursor-pointer hover:scale-110 transition-all duration-300" onClick={()=>{
          finalback(false)
            finalbacktwo(true)
        }}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 50 47"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.82959 46.8301L0.921875 42.1643L20.5527 23.501L0.921875 4.83769L5.82959 0.171875L25.4605 18.8352L45.0913 0.171875L49.9991 4.83769L30.3682 23.501L49.9991 42.1643L45.0913 46.8301L25.4605 28.1668L5.82959 46.8301Z"
              fill="#9CA3AF"
            />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="px-6 py-6 text-center">
        <h3 className="text-xl font-medium text-gray-900">Enter Your 6-Digit Reference Code
      </h3>
        <p className="text-[#b1b5bd] mt-3 text-base font-semibold">
          Please enter the 6-digit reference code provided by our recruitment team via Email, WhatsApp, or Phone Call.

        </p>

        <div className="mt-7 border border-[#023D8D9E] bg-[#036EFF1C] rounded-xl p-5 hover:shadow-md transition group">
          <div className="flex justify-center items-center relative ">
            <div className="text-center">
              <h4 className="text-base font-medium flex items-center gap-2 justify-center">
                6-Digit Reference Code
              </h4>
              <input
                type="text"
                maxLength="6"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className="w-40 text-center tracking-widest text-2xl font-semibold border-1 border-[#E11414] rounded-lg bg-white py-4 px-2 outline-none mt-3 shadow-md focus:shadow-lg"
                placeholder="000000"
              />
              <h4 className="text-sm font-semibold flex items-center gap-2 justify-center text-[#B82929] mt-3">
                Invalid reference code. Please check and try again.<br/>
                If you’re unsure, confirm your code with our recruitment team via Email, WhatsApp, or Phone Call.

              </h4>
              <h4 className="text-sm font-medium  gap-2 justify-center text-[#4B2ECC] mt-3">
                <span className="text-black">Don’t have a reference code yet?</span><br/> <span className="font-bold cursor-pointer hover:underline" onClick={()=>{
                  finalredirect(true)
                  finalback(false)
                  finalbacktwo(false)
                }}>Click here to request your reference code </span>

              </h4>
            </div>
          </div>
        </div>

        <div className="flex flex-row mt-6 gap-5">
          <button className="bg-[#EFF6FF] w-full text-[#7C7F86] rounded-xl py-3 border-1 border-[#958C8C] font-medium hover:brightness-95 transition-all duration-300 hover:shadow-md" onClick={()=>{
            finalback(false)
            finalbacktwo(true)
          }}>
            Back
          </button>

          <button
            className="bg-[#2563EB] text-white w-full rounded-xl py-3 border-1 font-medium hover:brightness-95 transition-all duration-300 hover:shadow-md"
            onClick={handleVerify}
            disabled={isVerifying}
          >
            {isVerifying ? "Verifying..." : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvalidReferenceCode;
