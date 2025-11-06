import React, { useState, useEffect, useRef } from "react";
import RegistrationRequiredModal from "./registrationRequiredModal";
import useFresherjobs from "../../../hooks/useFresherjobs.jsx"

const JobCards = ({ onPayNow }) => {
  const {freshersjoballdata}=useFresherjobs();
  const [modalOpen, setModalOpen] = useState(false);
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCards = 4;
  const [jobs,setJobs]=useState([]);
const icon=  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="9" viewBox="0 0 15 9" fill="none">
        <g clip-path="url(#clip0_6010_5118)">
          <path d="M10 8.25L13.75 4.5L10 0.75" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M5 0.75L1.25 4.5L5 8.25" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_6010_5118">
            <rect width="15" height="9" fill="white" />
          </clipPath>
        </defs>
      </svg>

  const isMobile = window.innerWidth < 640;
  const cardWidth = isMobile ? window.innerWidth * 0.65 : 258;
  const horizontalPadding = isMobile ? (window.innerWidth - cardWidth) / 2 : 0;

  const cardRefs = useRef([]);
  const scrollToIndex = (index) => {
    const scrollElement = scrollRef.current;
    const el = cardRefs.current[index];
    if (!scrollElement || !el) return;

    scrollElement.scrollTo({
      left: el.offsetLeft - scrollElement.offsetLeft, // ✅ exact card position
      behavior: "smooth",
    });
  };


  const getScrollStep = () => (isMobile ? 1 : visibleCards);

  const handleRight = () => {
    const step = getScrollStep();
    const maxScroll = jobs.length - (isMobile ? 1 : visibleCards);
    const next = Math.min(currentIndex + step, maxScroll);
    setCurrentIndex(next);
    scrollToIndex(next);
  };

  const handleLeft = () => {
    const step = getScrollStep();
    const prev = Math.max(currentIndex - step, 0);
    setCurrentIndex(prev);
    scrollToIndex(prev);
  };

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [modalOpen]);

  useEffect(() => {
    scrollToIndex(currentIndex);
  }, [currentIndex]);

  useEffect(()=>{
    setJobs(freshersjoballdata);
  },[freshersjoballdata])

  return (
    <>
      <div className="relative w-full flex justify-center items-center">
        {currentIndex > 0 && (
          <div
            onClick={handleLeft}
            className="absolute flex items-center justify-center ml-2 cursor-pointer w-9 h-9 z-20 bg-white shadow-md border border-gray-200 rounded-full"
            style={{
              top: "50%",
              left: "1%",
              transform: "translateY(-50%)",
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none">
              <path d="M22 26L13 17.5L22 9" stroke="#2461EA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}

        <div
          className="overflow-x-hidden pr-0 relative"
          style={{
            width: window.innerWidth >= 768 ? "90%" : "100%",
          }}
        >
          <div
            className="no-scrollbar overflow-x-auto py-3"
            ref={scrollRef}
            style={{
              paddingLeft: `${horizontalPadding}px`,
              paddingRight: `${horizontalPadding}px`,
              scrollSnapType: 'x mandatory',
            }}
          >
            
            <div className="flex gap-20 w-max px-3 pr-0 md:gap-5">
              {jobs.map((job, index) => (
                <div
                  key={index}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className=" bg-white p-5  flex flex-col justify-between shadow-[-1px_1px_6px_5px_rgba(0,_0,_0,_0.1)] transition-all rounded-lg"
                  style={{
                    width: `${cardWidth}px`,
                    minWidth: `${cardWidth}px`,
                    maxWidth: `${cardWidth}px`,
                    flexShrink: 0,
                    height: isMobile ? "fit-content" : "auto",
                    scrollSnapAlign: 'center',
       
                  }}
                >
                  {/* Card Content */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-[32px] h-[32px] flex justify-center items-center bg-blue-50 rounded-[5px]">
                        {icon}
                      </div>
                      <div>
                        <h2 className="font-poppins font-normal text-[14px] text-[#111827] leading-[100%] h-[21px]">
                          {job.role}
                        </h2>
                        <p className="font-poppins font-normal text-[12px] text-[#4B5563] leading-[100%]">
                          {job.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm mb-3">
                      {[
                        { label: "Openings", value: `${job.openings}+` },
                        { label: "Client Companies", value: `${job.clientCompanies}+` },
                        { label: "Location", value: job.location },
                        { label: "Package", value: `${job.packageMin}-${job.packageMax} LPA` },
                      ].map(({ label, value }, i) => (
                        <div
                          key={i}
                          className="flex justify-between bg-gray-100 rounded-md items-center px-3 text-[12px]"
                          style={{
                            height: isMobile ? "32px" : "40px",
                          }}
                        >
                          <span className="text-[#4B5563]">{label}</span>
                          <span className="font-medium text-[#111827]">{value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mb-4">
                      <p className="text-[10px] font-medium text-gray-700 mb-1">Required Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {job.requiredSkills.map((skill, i) => (
                          <span key={i} className="bg-blue-50 text-[10px] text-blue-700 px-3 py-1 rounded-md">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-full text-[12px] flex items-center justify-center gap-2 bg-[#2461EA] hover:bg-blue-700 text-white py-2 cursor-pointer rounded-md"
                  >
                    Apply Now
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24">
                      <path
                        fill="none"
                        stroke="#fff"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeMiterlimit="10"
                        strokeWidth="1.5"
                        d="M8 10V7c0-2.21 1.79-4 4-4s4 1.79 4 4v3m-4 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m0 0v3m-5.4-8h10.8c.88 0 1.6.72 1.6 1.6v7c0 1.32-1.08 2.4-2.4 2.4H7.4C6.08 21 5 19.92 5 18.6v-7c0-.88.72-1.6 1.6-1.6"
                      />
                    </svg>
                  </button>
                </div>
              ))}
              <div style={{ minWidth: `${horizontalPadding}px` }}></div>
            </div>
          </div>

          <style>{`
      
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .no-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>
        </div>

        {currentIndex < jobs.length - (isMobile ? 1 : visibleCards) && (
          <div
            onClick={handleRight}
            className="absolute flex items-center justify-center cursor-pointer w-9 h-9 z-20 bg-white shadow-md border border-gray-200 rounded-full"
            style={{
              top: "50%",
              right: "1%",
              transform: "translateY(-50%)",
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none">
              <path d="M13 9L22 17.5L13 26" stroke="#2461EA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}
      </div>

      {modalOpen && (
        <RegistrationRequiredModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onRegister={() => {
            setModalOpen(false);
            if (onPayNow) {
              onPayNow();
            }
          }}
        />
      )}
    </>
  );
};

export default JobCards;




// import React, { useState, useEffect, useRef } from "react";
// import RegistrationRequiredModal from "./registrationRequiredModal";

// const JobCards = () => {
//   const [modalOpen, setModalOpen] = useState(false);
//   const scrollRef = useRef(null);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const visibleCards = 4;
//   const jobs = [
//     {
//       title: "Frontend Developer",
//       subtitle: "Frontend Development",
//       icon: (<svg xmlns="http://www.w3.org/2000/svg" width="15" height="9" viewBox="0 0 15 9" fill="none">
//         <g clip-path="url(#clip0_6010_5118)">
//           <path d="M10 8.25L13.75 4.5L10 0.75" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M5 0.75L1.25 4.5L5 8.25" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round" />
//         </g>
//         <defs>
//           <clipPath id="clip0_6010_5118">
//             <rect width="15" height="9" fill="white" />
//           </clipPath>
//         </defs>
//       </svg>),
//       openings: "1,000+",
//       companies: "25+",
//       location: "Pan India",
//       package: "3.5-6.0 LPA",
//       skills: ["HTML", "CSS", "JavaScript", "React"],
//     },
//     {
//       title: "Backend Developer",
//       subtitle: "Backend Development",
//       icon: (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
//         <g clip-path="url(#clip0_6010_1753)">
//           <path d="M15 1.5H3C2.17157 1.5 1.5 2.17157 1.5 3V6C1.5 6.82843 2.17157 7.5 3 7.5H15C15.8284 7.5 16.5 6.82843 16.5 6V3C16.5 2.17157 15.8284 1.5 15 1.5Z" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M15 10.5H3C2.17157 10.5 1.5 11.1716 1.5 12V15C1.5 15.8284 2.17157 16.5 3 16.5H15C15.8284 16.5 16.5 15.8284 16.5 15V12C16.5 11.1716 15.8284 10.5 15 10.5Z" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M4.5 4.5H4.50744" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M4.5 13.5H4.50744" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//         </g>
//         <defs>
//           <clipPath id="clip0_6010_1753">
//             <rect width="18" height="18" fill="white" />
//           </clipPath>
//         </defs>
//       </svg>),
//       openings: "800+",
//       companies: "20+",
//       location: "Pan India",
//       package: "4.0-7.0 LPA",
//       skills: ["Node.js", "Python", "Java", "SQL"],
//     },
//     {
//       title: "Mobile App Developer",
//       subtitle: "Mobile Development",
//       icon: (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
//         <path d="M14.166 1.66602H5.83268C4.91221 1.66602 4.16602 2.41221 4.16602 3.33268V16.666C4.16602 17.5865 4.91221 18.3327 5.83268 18.3327H14.166C15.0865 18.3327 15.8327 17.5865 15.8327 16.666V3.33268C15.8327 2.41221 15.0865 1.66602 14.166 1.66602Z" stroke="#9333EA" stroke-linecap="round" stroke-linejoin="round" />
//         <path d="M10 15H10.0088" stroke="#9333EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
//       </svg>),
//       openings: "500+",
//       companies: "15+",
//       location: "Pan India",
//       package: "4.0-6.5 LPA",
//       skills: ["React Native", "Flutter", "Android", "iOS"],
//     },
//     {
//       title: "Full Stack Developer",
//       subtitle: "Full Stack Development",
//       icon: (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
//         <g clip-path="url(#clip0_6010_1841)">
//           <path d="M9.99935 18.3327C14.6017 18.3327 18.3327 14.6017 18.3327 9.99935C18.3327 5.39698 14.6017 1.66602 9.99935 1.66602C5.39698 1.66602 1.66602 5.39698 1.66602 9.99935C1.66602 14.6017 5.39698 18.3327 9.99935 18.3327Z" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M9.99935 1.66602C7.85954 3.91281 6.66602 6.89663 6.66602 9.99935C6.66602 13.1021 7.85954 16.0859 9.99935 18.3327C12.1392 16.0859 13.3327 13.1021 13.3327 9.99935C13.3327 6.89663 12.1392 3.91281 9.99935 1.66602Z" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M1.66602 10H18.3327" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//         </g>
//         <defs>
//           <clipPath id="clip0_6010_1841">
//             <rect width="20" height="20" fill="white" />
//           </clipPath>
//         </defs>
//       </svg>),
//       openings: "750+",
//       companies: "30+",
//       location: "Pan India",
//       package: "5.0-8.0 LPA",
//       skills: ["MERN Stack", "DevOps", "Cloud", "Database"],
//     },

//     {
//       title: "Java Developer",
//       subtitle: "Java Developer",
//       icon: (<svg xmlns="http://www.w3.org/2000/svg" width="15" height="9" viewBox="0 0 15 9" fill="none">
//         <g clip-path="url(#clip0_6010_5118)">
//           <path d="M10 8.25L13.75 4.5L10 0.75" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M5 0.75L1.25 4.5L5 8.25" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round" />
//         </g>
//         <defs>
//           <clipPath id="clip0_6010_5118">
//             <rect width="15" height="9" fill="white" />
//           </clipPath>
//         </defs>
//       </svg>),
//       openings: "1000+",
//       companies: "25+",
//       location: "Pan India",
//       package: "3.5-6.0 LPA",
//       skills: ["HTML", "CSS", "JavaScript", "React"],
//     },
//     {
//       title: "Python Developer",
//       subtitle: "Python Development",
//       icon: (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
//         <g clip-path="url(#clip0_6010_1753)">
//           <path d="M15 1.5H3C2.17157 1.5 1.5 2.17157 1.5 3V6C1.5 6.82843 2.17157 7.5 3 7.5H15C15.8284 7.5 16.5 6.82843 16.5 6V3C16.5 2.17157 15.8284 1.5 15 1.5Z" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M15 10.5H3C2.17157 10.5 1.5 11.1716 1.5 12V15C1.5 15.8284 2.17157 16.5 3 16.5H15C15.8284 16.5 16.5 15.8284 16.5 15V12C16.5 11.1716 15.8284 10.5 15 10.5Z" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M4.5 4.5H4.50744" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M4.5 13.5H4.50744" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//         </g>
//         <defs>
//           <clipPath id="clip0_6010_1753">
//             <rect width="18" height="18" fill="white" />
//           </clipPath>
//         </defs>
//       </svg>),
//       openings: "800+",
//       companies: "20+",
//       location: "Pan India",
//       package: "4.0-7.0 LPA",
//       skills: ["Node.js", "Python", "Java", "SQL"],
//     },
//     {
//       title: "UI Developer",
//       subtitle: "Mobile Development",
//       icon: (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
//         <path d="M14.166 1.66602H5.83268C4.91221 1.66602 4.16602 2.41221 4.16602 3.33268V16.666C4.16602 17.5865 4.91221 18.3327 5.83268 18.3327H14.166C15.0865 18.3327 15.8327 17.5865 15.8327 16.666V3.33268C15.8327 2.41221 15.0865 1.66602 14.166 1.66602Z" stroke="#9333EA" stroke-linecap="round" stroke-linejoin="round" />
//         <path d="M10 15H10.0088" stroke="#9333EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
//       </svg>),
//       openings: "500+",
//       companies: "15+",
//       location: "Pan India",
//       package: "4.0-6.5 LPA",
//       skills: ["React Native", "Flutter", "Android", "iOS"],
//     },
//     {
//       title: "Data Analyst",
//       subtitle: "Full Stack Development",
//       icon: (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
//         <g clip-path="url(#clip0_6010_1841)">
//           <path d="M9.99935 18.3327C14.6017 18.3327 18.3327 14.6017 18.3327 9.99935C18.3327 5.39698 14.6017 1.66602 9.99935 1.66602C5.39698 1.66602 1.66602 5.39698 1.66602 9.99935C1.66602 14.6017 5.39698 18.3327 9.99935 18.3327Z" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M9.99935 1.66602C7.85954 3.91281 6.66602 6.89663 6.66602 9.99935C6.66602 13.1021 7.85954 16.0859 9.99935 18.3327C12.1392 16.0859 13.3327 13.1021 13.3327 9.99935C13.3327 6.89663 12.1392 3.91281 9.99935 1.66602Z" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//           <path d="M1.66602 10H18.3327" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
//         </g>
//         <defs>
//           <clipPath id="clip0_6010_1841">
//             <rect width="20" height="20" fill="white" />
//           </clipPath>
//         </defs>
//       </svg>),
//       openings: "750+",
//       companies: "30+",
//       location: "Pan India",
//       package: "5.0-8.0 LPA",
//       skills: ["MERN Stack", "DevOps", "Cloud", "Database"],
//     },
//   ]
//   const scrollToIndex = (index) => {
//     const scrollElement = scrollRef.current;
//     if (!scrollElement) return; // ✅ Prevents null error

//     const cardWidth = window.innerWidth < 640
//       ? 239 + 2 * (0.05 * window.innerWidth)
//       : 255;

//     scrollElement.scrollTo({
//       left: index * cardWidth,
//       behavior: "smooth",
//     });
//   };


//   const getScrollStep = () => (window.innerWidth < 640 ? 1 : visibleCards);

//   const handleRight = () => {
//     const step = getScrollStep();
//     const maxScroll = jobs.length - (window.innerWidth < 640 ? 1 : visibleCards);
//     const next = Math.min(currentIndex + step, maxScroll);
//     setCurrentIndex(next);
//     scrollToIndex(next);
//   };

//   const handleLeft = () => {
//     const step = getScrollStep();
//     const prev = Math.max(currentIndex - step, 0);
//     setCurrentIndex(prev);
//     scrollToIndex(prev);
//   };

//   useEffect(() => {
//     document.body.style.overflow = modalOpen ? "hidden" : "auto";
//     return () => {
//       document.body.style.overflow = "auto";
//     };
//   }, [modalOpen]);

//   return (
//     <>
//       <div className="relative w-full flex justify-center items-center">
//         {/* Left Arrow (outside) */}
//         {currentIndex > 0 && (
//           <div
//             onClick={handleLeft}
//             className="absolute flex items-center justify-center cursor-pointer w-9 h-9 z-20 bg-white shadow-md border border-gray-200 rounded-full"
//             style={{
//               top: '50%',
//               left: '1%',
//               transform: 'translateY(-50%)',
//             }}
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none">
//               <path d="M22 26L13 17.5L22 9" stroke="#2461EA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         )}

//         {/* Scrollable Cards */}
//         <div
//           className="overflow-x-hidden relative"
//           style={{
//             width: window.innerWidth >= 768 ? '90%' : '100%',
//             marginLeft: window.innerWidth < 640 ? '8px' : undefined,
//           }}
//         >
//           <div className="px-4 py-3 overflow-x-auto no-scrollbar" ref={scrollRef}>
//             <div
//               className="flex gap-5 w-max"
//               style={{
//                 minWidth:
//                   window.innerWidth >= 640
//                     ? `${visibleCards * 270 + (visibleCards - 1) * 24 + 60}px`
//                     : `${jobs.length * 270 + (jobs.length - 1) * 24 + 60}px`,
//               }}
//             >
//               {jobs.map((job, index) => (
//                 <div
//                   key={index}
//                   className="bg-white p-5 flex flex-col justify-between shadow-[-1px_1px_6px_5px_rgba(0,_0,_0,_0.1)] transition-all"
//                   style={{
//                     width: window.innerWidth >= 640 ? '310px' : '239px',
//                     height: window.innerWidth < 640 ? '420px' : 'auto',
//                     minWidth: window.innerWidth >= 640 ? '310px' : '239px',
//                     maxWidth: window.innerWidth >= 640 ? '300px' : '239px',
//                   }}
//                 >
//                   {/* Card content */}
//                   <div>
//                     <div className="flex items-center gap-3 mb-4">
//                       <div className="w-[32px] h-[32px] flex justify-center items-center bg-blue-50 rounded-[5px]">
//                         {job.icon}
//                       </div>
//                       <div>
//                         <h2 className="font-poppins font-normal text-[14px] text-[#111827] leading-[100%] h-[21px]">
//                           {job.title}
//                         </h2>
//                         <p className="font-poppins font-normal text-[12px] text-[#4B5563] leading-[100%]">
//                           {job.subtitle}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="space-y-2 text-sm mb-3 w-[208px]">
//                       {[
//                         { label: "Openings", value: job.openings },
//                         { label: "Client Companies", value: job.companies },
//                         { label: "Location", value: job.location },
//                         { label: "Package", value: job.package },
//                       ].map(({ label, value }, i) => (
//                         <div
//                           key={i}
//                           className="flex justify-between bg-gray-100 rounded-md items-center px-3 text-[12px]"
//                           style={{
//                             width: window.innerWidth >= 640 ? '260px' : '208px',
//                             height: window.innerWidth >= 640 ? '40px' : '32px',
//                           }}
//                         >
//                           <span className="text-[#4B5563]">{label}</span>
//                           <span className="font-medium text-[#111827]">{value}</span>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="mb-4">
//                       <p className="text-[10px] font-medium text-gray-700 mb-1">Required Skills:</p>
//                       <div className="flex flex-wrap gap-2">
//                         {job.skills.map((skill, i) => (
//                           <span key={i} className="bg-blue-50 text-[10px] text-blue-700 px-3 py-1 rounded-md">
//                             {skill}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>

//                   <button
//                     onClick={() => setModalOpen(true)}
//                     className="w-full text-[12px] flex items-center justify-center gap-2 bg-[#2461EA] hover:bg-blue-700 text-white py-2 rounded-md"
//                   >
//                     Apply Now
//                     <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24">
//                       <path
//                         fill="none"
//                         stroke="#fff"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeMiterlimit="10"
//                         strokeWidth="1.5"
//                         d="M8 10V7c0-2.21 1.79-4 4-4s4 1.79 4 4v3m-4 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m0 0v3m-5.4-8h10.8c.88 0 1.6.72 1.6 1.6v7c0 1.32-1.08 2.4-2.4 2.4H7.4C6.08 21 5 19.92 5 18.6v-7c0-.88.72-1.6 1.6-1.6"
//                       />
//                     </svg>
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Hide scrollbar CSS */}
//           <style>{`
//             .no-scrollbar::-webkit-scrollbar {
//               display: none;
//             }
//             .no-scrollbar {
//               -ms-overflow-style: none;
//               scrollbar-width: none;
//             }
//           `}</style>
//         </div>

//         {/* Right Arrow (outside) */}
//         {currentIndex < jobs.length - (window.innerWidth < 640 ? 1 : visibleCards) && (
//           <div
//             onClick={handleRight}
//             className="absolute flex items-center justify-center cursor-pointer w-9 h-9 z-20 bg-white shadow-md border border-gray-200 rounded-full"
//             style={{
//               top: '50%',
//               right: '1%',
//               transform: 'translateY(-50%)',
//             }}
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none">
//               <path d="M13 9L22 17.5L13 26" stroke="#2461EA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         )}
//       </div>

//       {/* Modal */}
//       {modalOpen && (
//         <RegistrationRequiredModal
//           open={modalOpen}
//           onClose={() => setModalOpen(false)}
//           onRegister={() => setModalOpen(false)}
//         />
//       )}
//     </>
//   );
// };

// export default JobCards;
