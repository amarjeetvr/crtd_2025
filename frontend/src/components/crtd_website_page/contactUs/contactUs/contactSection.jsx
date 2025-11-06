import React from "react";
import mail from "../../../../assets/ContactUs/T.svg";
import career from "../../../../assets/ContactUs/T2.svg";
import job from "../../../../assets/ContactUs/T3.svg";

const ContactSection = () => {
  return (
    <div className="w-full min-h-[70vh] bg-gradient-to-b from-[#1E409D] to-[#204CC5] flex justify-center items-center">
<div className="w-full max-w-[1440px] py-12 px-5 md:py-[60px] md:px-[40px] text-center text-white font-['Segoe_UI',_sans-serif] box-border">
        <h1 className="text-3xl mx-auto  max-w-[80vw] sm:max-w-[65%] sm:text-4xl md:text-5xl lg:text-[60px] font-bold m-0 text-white">
          We'd Love <span className="font-bold">To </span>
          <span className="text-[#93C5FD] font-bold">Hear </span>
          <span className="font-bold">From You</span>
        </h1>
        <p
          className="mt-2 md:mt-[10px] text-sm sm:text-base md:text-[18px] font-normal"
          style={{ color: "#FFFFFF" }} 
        >
          We're here to support students, professionals, and businesses
        </p>

         <div className="mt-6 md:mt-12 flex justify-center gap-8 md:gap-[90px] flex-wrap">
          <div className="bg-white text-black rounded-xl md:rounded-[15px] w-full sm:w-[80%] md:w-[316px] h-auto md:h-[182px] p-4 md:p-[20px] text-left shadow-lg md:shadow-[0px_10px_20px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-in-out hover:-translate-y-1 md:hover:-translate-y-[5px]">
            <div className="w-12 h-12 md:w-[60px] md:h-[60px] mb-3 md:mb-[15px]">
              <img src={mail} alt="mail" className="w-full h-full" />
            </div>

            <a
              // href="https://mail.google.com/mail/?view=cm&to=support@crtd.in&su=Hello%20CRTD&body=Hi%20Team,%0A%0AI%20am%20contacting%20you%20regarding%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="block font-medium text-xl md:text-2xl lg:text-[24px] text-black-600 "
            >
              Support
            </a>
            <p className="mt-1 md:mt-[5px] text-gray-500 text-[18px]">
              support@crtd.in
            </p>
          </div>

          <div className="bg-white text-black rounded-xl md:rounded-[15px] w-full sm:w-[80%] md:w-[316px] h-auto md:h-[182px] p-4 md:p-[20px] text-left shadow-lg md:shadow-[0px_10px_20px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-in-out hover:-translate-y-1 md:hover:-translate-y-[5px]">
            <div className="w-12 h-12 md:w-[60px] md:h-[60px] mb-3 md:mb-[15px]">
              <img src={career} alt="career" className="w-full h-full" />
            </div>

            <a
             // href="https://mail.google.com/mail/?view=cm&to=careers@crtd.in&su=Career%20Opportunity%20at%20CRTD&body=Hi%20Team,%0A%0AI%20am%20interested%20in%20career%20opportunities%20at%20CRTD."
              target="_blank"
              rel="noopener noreferrer"
              className="block font-medium text-xl md:text-2xl lg:text-[24px] text-black-600 "
            >
              For students / Careers
            </a>

            <p className="mt-1 md:mt-[5px] text-gray-500 text-[18px]">
              careers@crtd.in
            </p>
          </div>

          <div className="bg-white text-black rounded-xl md:rounded-[15px] w-full sm:w-[80%] md:w-[316px] h-auto md:h-[182px] p-4 md:p-[20px] text-left shadow-lg md:shadow-[0px_10px_20px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-in-out hover:-translate-y-1 md:hover:-translate-y-[5px]">
            <div className="w-12 h-12 md:w-[60px] md:h-[60px] mb-3 md:mb-[15px]">
              <img src={job} alt="job" className="w-full h-full" />
            </div>

            <a
              // href="https://mail.google.com/mail/?view=cm&to=business@crtd.in&su=Business%20Hiring%20Inquiry&body=Hi%20Team,%0A%0AI%20would%20like%20to%20discuss%20business%20hiring%20opportunities%20with%20CRTD."
              target="_blank"
              rel="noopener noreferrer"
              className="block font-medium text-xl md:text-2xl lg:text-[24px] text-black-600 "
            >
              Business Hiring
            </a>

            <p className="mt-1 md:mt-[5px] text-gray-500 text-[18px]">
              business@crtd.in
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
