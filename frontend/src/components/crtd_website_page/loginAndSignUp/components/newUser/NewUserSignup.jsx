import React from 'react'
import { useState } from 'react';
import Footer from '../../../footer';
import ReferenceCode from './ReferenceCode';
import { Shield } from 'lucide-react';
import ReviewProcess from "./ReviewProcess";
import { useNavigate } from "react-router-dom";

function NewUserSignup() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const [isReferal, setisReferal] = useState(false)

  const [isReview, setIsReview] = useState(false);
  
  const navigate = useNavigate();

  return (
    <div className='bg-white' >
      <nav className="flex flex-col lg:flex-row justify-between items-center py-4 px-4 lg:px-5 font-semibold text-black bg-white shadow-lg"
        style={{ boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.15)' }}
      >
        {/* Logo and Hamburger/Close */}
        <div className="flex items-center w-full lg:w-auto justify-between mb-2 lg:mb-0">
          <div className="flex items-center" style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            <img
              src="/crtdLogo.png"
              alt="Logo"
              className="h-13 lg:h-16 mr-[8px] ml-[10px]"
            />
            <div className="flex flex-col items-start">
              <p className="font-bold text-xl">CRTD Technologies</p>
              <p className="text-sm font-[500]">Connecting Freshers</p>
            </div>
          </div>

          {/* Mobile Toggle Button */}
          {/* <button
            className="lg:hidden text-black focus:outline-none border-2 border-blue-800 p-1 rounded"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button> */}
        </div>
      </nav>

      {!isReferal && !isReview && (
        <div className="my-4 md:my-16 bg-white flex justify-center px-4">

          <div className="bg-white rounded-2xl max-w-2xl w-full"
            style={{ boxShadow: '0px 0px 10px 5px #00000026' }}
          >
            {/* Header */}
            <div className="border-b border-b-[#D1D5DB] px-6 py-4">
              <h2 className="text-xl font-extrabold text-gray-900">
                New User Registration
              </h2>
            </div>

            {/* Content */}
            <div className="px-6 py-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900">
                Join Our Community
              </h3>
              <p className="text-gray-500 mt-1 text-md">
                Choose your registration path to start
              </p>


              {/* Create Account */}
              <div className="mt-4 border border-[#D1D5D5] hover:border-[#7E88E4] hover:bg-[#EAEDFB] rounded-xl p-5 hover:shadow-md transition cursor-pointer group" onClick={() => {
                setisReferal(true)
              }}>
                <div className="flex justify-between items-center relative ">
                  <div className="text-left">
                    <h4 className="text-base text-[20px] font-semibold flex items-center gap-2 ">
                      {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                        className="transition-colors group-hover:fill-[#4B51C8]">
                        <path fill="#636363" className="group-hover:fill-[#4B51C8]" d="M12 20.962q-3.014-.895-5.007-3.651T5 11.1V5.692l7-2.615l7 2.615V11.1q0 3.454-1.993 6.21T12 20.963m0-1.062q2.6-.825 4.3-3.3t1.7-5.5V6.375l-6-2.23l-6 2.23V11.1q0 3.025 1.7 5.5t4.3 3.3m0-7.88" />
                      </svg> */}
                       <Shield  className="text-[#636363] transition-colors group-hover:text-[#4B51C8] mt-1" strokeWidth={2.1} absoluteStrokeWidth />
                      Create Account
                    </h4>

                    <p className="text-[#374151] pl-8 font-bold text-sm pt-1">
                      Have a Reference  Code ? Enter your 6-digit code and create account
                    </p>
                    <button className="text-left text-[#848484] group-hover:text-[#4B51C8] text-md font-medium pl-1.5 pt-2 cursor-pointer flex justify-center items-center gap-4 transition-colors" onClick={() => {
                      setisReferal(true)
                    }}>
                      <span className="mb-0.5 md:mb-0 inline-block w-2.5 h-2.5 rounded-full bg-[#4B51C8]"></span>
                      {/* <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#4B51C8]"></span> */}
                      Continue with Reference Code
                    </button>
                    <span className="text-gray-400 text-lg absolute right-0 top-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="6" viewBox="0 0 14 6" fill="none"> <path d="M9.74 5.8C9.87333 5.45333 10.02 5.13333 10.18 4.84C10.34 4.53333 10.52 4.24667 10.72 3.98H1.19209e-07V2.34H10.72C10.5333 2.07333 10.36 1.79333 10.2 1.5C10.04 1.19333 9.89333 0.866666 9.76 0.519999H11.28C12.1067 1.49333 13.0133 2.23333 14 2.74V3.6C13.0133 4.08 12.1067 4.81333 11.28 5.8H9.74Z" fill="#4F535C" /></svg>
                    </span>
                  </div>
                </div>
              </div>

              {/* Get Reference Code */}
              <div className="mt-4 border border-[#D1D5D5] hover:border-[#7E88E4] hover:bg-[#EAEDFB] rounded-xl p-5 hover:shadow-md transition cursor-pointer group" onClick={() => setIsReview(true)}>
                <div className="flex justify-between items-center relative">
                  <div className="text-left">
                    <h4 className="text-base font-semibold text-[20px] flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                        className="transition-colors group-hover:fill-[#4B51C8] mt-1">
                        <g fill="#636363" className="group-hover:fill-[#4B51C8]">
                          <path d="M7 18h10v-2H7zm10-4H7v-2h10zM7 10h4V8H7z" />
                          <path fillRule="evenodd" d="M6 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V9a7 7 0 0 0-7-7zm0 2h7v5h6v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m9 .1A5.01 5.01 0 0 1 18.584 7H15z" clipRule="evenodd" />
                        </g>
                      </svg>
                      Get Reference Code
                    </h4>
                    <p className="text-[#374151] pl-8 font-bold text-sm mt-1">
                      Don’t have a Reference Code ? Upload Your details and our recruitment
                      team will review your application.
                    </p>
                    <button

                      className="text-[#848484] group-hover:text-[#4B51C8] text-md font-medium pl-1.5 pt-2 cursor-pointer flex justify-center items-center gap-4 transition-colors"
                    >
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#4B51C8]"></span>
                      Submit for Review
                    </button>

                    <span className="text-gray-400 text-lg absolute right-0 top-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="6" viewBox="0 0 14 6" fill="none"> <path d="M9.74 5.8C9.87333 5.45333 10.02 5.13333 10.18 4.84C10.34 4.53333 10.52 4.24667 10.72 3.98H1.19209e-07V2.34H10.72C10.5333 2.07333 10.36 1.79333 10.2 1.5C10.04 1.19333 9.89333 0.866666 9.76 0.519999H11.28C12.1067 1.49333 13.0133 2.23333 14 2.74V3.6C13.0133 4.08 12.1067 4.81333 11.28 5.8H9.74Z" fill="#4F535C" /> </svg>
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>)}

      {isReferal && (<ReferenceCode back={setisReferal} redirect={setIsReview}/>)}

      {isReview && <ReviewProcess back={setIsReview}  />}

      <Footer />
    </div>
  )
}

export default NewUserSignup;