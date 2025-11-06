import React, { useState } from "react";
import RegisterDiv from "./registerDiv";
import RegistrationFeeModal from "./registrationFeeModal";
import CareerSupportModal from "./careerSupportModal";
import JobAlertsModal from "./jobAlertsModal";

const HowItWorks = () => {
  const [showRegister, setShowRegister] = useState(false);
  const handleOpenRegister = () => setShowRegister(true);
  const handleCloseRegister = () => setShowRegister(false);
  const handleRegisterNow = () => {
    setShowRegister(false);
  };

  const [isOpen, setIsOpen] = useState(false);
  const handleRegister = () => {
    alert("Registration initiated!");
    setIsOpen(false);
  };

  const [isCareerOpen, setIsCareerOpen] = useState(false);
  const [isJobAlertsOpen, setIsJobAlertsOpen] = useState(false);

  // Data for the How It Works cards
  const howItWorksCards = [
    {
      id: "register",
      number: "01",
      title: "Register",
      description: "Create your profile and sign up on our platform. It's a quick and easy process designed to get you started on your career journey with minimal effort. You'll provide basic information to set up your account. We guide you through each step for a smooth onboarding.", // Extended description
      icon: "addUser.png",
      onClick: handleOpenRegister,
      modal: showRegister && (
        <RegisterDiv
          onClose={handleCloseRegister}
          onRegister={handleRegisterNow}
          className="animate-slide-up"
        />
      ),
    },
    {
      id: "registration-fee",
      number: "02",
      title: "Registration Fee",
      description: "Pay the one-time registration fee to activate your access to premium features and job opportunities. This fee helps us maintain the quality of our services and verify company listings, ensuring a secure and valuable experience for all users. It's a small investment for a big career leap.", // Extended description
      icon: "cash.png",
      onClick: () => setIsOpen(true),
      modal: isOpen && (
        <RegistrationFeeModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          onRegister={handleRegister}
          className="animate-slide-up"
        />
      ),
    },
    {
      id: "career-support",
      number: "03",
      title: "Career Support",
      description: "Receive expert guidance on resumes, interviews, and career planning. Our dedicated team provides personalized advice, mock interviews, and workshops to boost your confidence and prepare you for real-world challenges in the job market, ensuring you stand out. We cover everything from building a compelling resume to mastering interview techniques.", // Extended description
      icon: "support.png",
      onClick: () => setIsCareerOpen(true),
      modal: isCareerOpen && (
        <CareerSupportModal
          isOpen={isCareerOpen}
          onClose={() => setIsCareerOpen(false)}
          className="animate-slide-up"
        />
      ),
    },
    {
      id: "job-alerts",
      number: "04",
      title: "Job Alerts",
      description: "Get direct updates on verified job opportunities tailored for freshers. Our system matches your profile with relevant openings, sending you timely notifications so you never miss a chance to apply for your dream job. Stay ahead with personalized alerts and direct connections.", // Extended description
      icon: "job.png",
      onClick: () => setIsJobAlertsOpen(true),
      modal: isJobAlertsOpen && (
        <JobAlertsModal
          isOpen={isJobAlertsOpen}
          onClose={() => setIsJobAlertsOpen(false)}
          className="animate-slide-up"
        />
      ),
    },
  ];

  return (
    <>
      <section
        className="text-white py-8 md:py-12 pb-16 md:pb-28 mt-4 md:mt-6 howitworks-gradient"
        style={{
          background: "linear-gradient(180deg, #1E3C8F -4.7%, #2152DA 100%)",
        }}
      >
        <h2 className="text-2xl md:text-4xl text-center font-bold mb-8 md:mb-20">
          How It Works
        </h2>

        <div className="flex flex-col items-center md:flex-row  md:justify-center md:items-stretch gap-6 md:gap-14 px-4 sm:px-8 md:px-12 lg:px-28">
          {howItWorksCards.map((card) => (
            <div
              key={card.id}
              className="rounded-xl md:rounded-2xl shadow flex flex-col gap-2 md:gap-2 px-2 py-5 md:px-6 md:py-4 border-3 md:border-4 border-white cursor-pointer transition transform duration-300 
             hover:scale-105 hover:shadow-2xl 
             hover:bg-gradient-to-r hover:from-[#3b82f6] hover:to-[#60a5fa]
             focus:bg-gradient-to-r focus:from-[#3b82f6] focus:to-[#60a5fa]
             active:bg-gradient-to-r active:from-[#2563eb] active:to-[#3b82f6]
             w-[240px] min-w-[240px]  md:w-[calc(25%-1.05rem)] lg:w-[calc(25%-1.05rem)] xl:w-[calc(25%-1.05rem)]"
              style={{ minHeight: '260px', height: 'auto', overflow: 'hidden' }} // Added overflow:hidden to the card
              onClick={card.onClick}
            >
              {/* This inner div will be our main content wrapper for flex-col */}
              <div className="flex flex-col flex-1"> {/* Added flex-col and flex-1 here */}
                <div className="flex  justify-between items-center pt-4 pl-2 md:pt-1 mt-8 md:pl-1 ">
                  <h3 className="text-6xl md:text-6xl font-semibold md:font-bold italic">
                    {card.number}
                  </h3>
                  <div className="bg-gray-300 overflow-hidden rounded-full h-14 w-14  mr-2 md:mr-0 md:h-16 md:w-16 p-2 md:p-2">
                    <img src={card.icon} alt={card.title} className="object-cover" />
                  </div>
                </div>
                <p className="text-left text-2xl pt-4 mt-7 pl-2 md:pt-1 md:pl-1 md:text-[26px] font-semibold">
                  {card.title}
                </p>
                {/* Scrollable description area */}
                {/* <div
                  className="text-left md:text-[16px] font-normal mt-2 flex-grow overflow-y-auto pr-1 how-it-works-scroll custom-scroll-bar"
                  style={{
                    maxHeight: '90px', // Adjusted for slightly more visible text by default
                  }}
                >
                  {card.description}
                </div> */}
              </div>
            </div>
          ))}
        </div>

        {/* Render Modals (outside the map loop) */}
        {howItWorksCards.map((card) => card.modal)}
      </section>

      <style jsx global>{`
* {
  -webkit-tap-highlight-color: transparent;
}


        @media (max-width: 767px) {
          .howitworks-gradient {
            background: linear-gradient(
              180deg,
              #27408b 0%,
              #1a2340 100%
            ) !important;
          }
        }
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out forwards;
        }

        /* --- Custom scrollbar styling (consistent with Testimonials) --- */
        /* Base styles for the scrollbar thumb and track */
        .custom-scroll-bar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scroll-bar::-webkit-scrollbar-thumb {
          /* Default for light backgrounds (like Testimonials) */
          background-color: rgba(0, 0, 0, 0.2);
          border-radius: 3px;
        }
        .custom-scroll-bar::-webkit-scrollbar-track {
          background-color: rgba(0, 0, 0, 0.05);
        }

        /* Specific override for dark backgrounds (like HowItWorks) */
        .how-it-works-scroll.custom-scroll-bar::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.3); /* Lighter thumb for dark background */
        }
        .how-it-works-scroll.custom-scroll-bar::-webkit-scrollbar-track {
          background-color: rgba(255, 255, 255, 0.1); /* Lighter track for dark background */
        }
      `}</style>
    </>
  );
};

export default HowItWorks;