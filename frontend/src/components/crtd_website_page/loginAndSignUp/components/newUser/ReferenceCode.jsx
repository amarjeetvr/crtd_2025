import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import InvalidReferenceCode from './InvalidReferenceCode';


function ReferenceCode({ back , redirect}) {
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [invalidCode , setInvalidCode] = useState(false)
  const navigate = useNavigate()

  
  const handleVerify = async () => {
  if (code.length === 6) {
    setIsVerifying(true);

    try {
      const codeStr = String(code);

      const res = await axios.get(`/api/references/details/${codeStr}`);
      console.log(res);
      
      if (res.status === 200 && res.data.success) {
        setIsVerifying(false);
        navigate("/signup", { state: { code: codeStr } });
      } else {
        setIsVerifying(false);
        setInvalidCode(true)
      }
    } catch (error) {
      console.error("Error verifying reference code:", error);
      setIsVerifying(false);
      setInvalidCode(true)
    }
  }
};



  return (
    <div className="m-3 md:my-16 md bg-white rounded-2xl md:max-w-lg w-auto md:mx-auto"
      style={{ boxShadow: '0px 0px 10px 2px #00000026' }}
    >

      {invalidCode && (<InvalidReferenceCode finalback={() => setInvalidCode(false)} 
    finalbacktwo={() => back(false)} finalredirect={redirect} />)}

      {/* Header */}
      {!invalidCode && (<div className="flex justify-between items-start px-2 md:px-6 pt-5 pb-2 bg-[#688ACF3D] rounded-t-2xl">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Join CRTD Technologies</h2>
          <p className="text-[#111827] text-md">Start your career journey</p>
        </div>
        <button className="text-black text-[20px] hover:text-gray-600 cursor-pointer" onClick={() => {
          back(false)
        }}>✕</button>
      </div>)}

      {/* Body */}
      {!invalidCode && (<div className="flex flex-col items-center p-4 md:p-6">
        {/* Logo */}
        <div className="mb-4 bg-[#9EC7FD66] p-2 rounded-xl">
          <img src="/crtdLogo.png" alt="Logo" className="h-12 w-12 object-contain" />
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-1">Enter Reference Code</h3>
        <p className="text-md text-black mb-6 pt-4">Enter your 6-digit verification code</p>

          {/* Input */}
          <div className="border border-black px-4 py-6 rounded-2xl shadow-[0_4px_10px_rgba(128,128,128,0.4)] flex justify-center items-center flex-col">
            <div

            className={`border border-[#D1D5DB] rounded-xl shadow-sm py-4 flex w-fit px-6 
              ${isVerifying ? "bg-[#FEF4DDD4]" : ""}`}
          >
            <input
              type="text"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              className="w-32 tracking-wide text-center text-2xl font-semibold border-none outline-none"
              placeholder="000000"
            />
          </div>

          {/* Show loader text while verifying */}
          {isVerifying && (
            <p className="text-orange-500 text-sm mt-4 flex items-center gap-2">
              <span className="animate-spin border-2 border-t-transparent border-orange-500 rounded-full w-4 h-4"></span>
              Verifying Code...
            </p>
          )}

          {/* Code options */}
          <div className="mt-6 border border-[#0082DF] rounded-lg px-4 py-3 w-full max-w-sm text-center bg-[#EFF6FF]">
            <p className="text-sm text-[#293B9F] font-semibold mb-2">Code received via:</p>
            <div className="flex justify-center gap-6 text-blue-600 text-sm font-medium">
              <button className="flex items-center text-[#0082DF] gap-1"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"> <path fill="#0082DF" d="M4.616 19q-.691 0-1.153-.462T3 17.384V6.616q0-.691.463-1.153T4.615 5h14.77q.69 0 1.152.463T21 6.616v10.769q0 .69-.463 1.153T19.385 19zM12 12.116L4 6.885v10.5q0 .269.173.442t.443.173h14.769q.269 0 .442-.173t.173-.443v-10.5zM12 11l7.692-5H4.308zM4 6.885V6v11.385q0 .269.173.442t.443.173H4z" /> </svg>Email</button>
              <button className="flex items-center gap-1 text-[#0082DF]"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"> <path fill="#0082DF" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28" /> </svg> WhatsApp</button>
              <button className="flex items-center gap-1 text-[#0082DF]"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 24 24"> <path fill="none" stroke="#0082DF" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384" /> </svg>Phone</button>
            </div>
          </div>
        </div>
      </div>)}

      {/* Footer */}
      {!invalidCode && (<div className="flex justify-around items-center p-6 pb-10 gap-6 lg:gap-0">
        <button className="bg-[#9EC7FD66] text-sm lg:text-[16px] px-10 py-2 rounded-lg font-semibold text-black cursor-pointer hover:bg-gray-200" onClick={() => {
          back(false)
        }}>
          Back
        </button>
        <button
          onClick={handleVerify}
          disabled={code.length !== 6 || isVerifying}
          className={`px-3 lg:px-6 py-2 rounded-lg font-semibold flex items-center gap-2 ${code.length === 6 && !isVerifying
              ? "bg-blue-500 text-white hover:bg-blue-600"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
        >
          {isVerifying ? (
            <>
              <span className="animate-spin border-2 border-t-transparent border-white rounded-full w-4 h-4"></span>
              Verifying...
            </>
          ) : (
            <>
            <p className='cursor-pointer whitespace-nowrap text-sm lg:text-[16px]'>Verify Code</p>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-right-icon lucide-move-right"><path d="M18 8L22 12L18 16"/><path d="M2 12H22"/></svg>
            </>
          )}
        </button>
      </div>)}
    </div>

  );
}

export default ReferenceCode;

