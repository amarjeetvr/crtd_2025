import React, {useEffect, useState} from "react";

const tips = [
  "Keep your profile updated to increase visibility to employers",
  "Apply for jobs that match your skills for better success rates",
  "Regularly update your resume with new skills and certificates",
];

function useIsMobile(breakpoint = 767) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= breakpoint);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return isMobile;
}

const ResourcesTipsCard = () => {
  const isMobile = useIsMobile();
  return (
    <div
      className="w-full md:w-[1024px] rounded-[15px] bg-[#EFF5FF] border border-[#E3EBF6] 
      px-4 py-4 md:px-[38px] md:py-[28px]  font-poppins flex flex-col"
    >
      <div className="text-[16px] md:text-[18px] font-semibold mb-3 md:mb-[12px] text-[#234686]">
        Resources and Tips
      </div>
      <ul className="list-none m-0 p-0 space-y-[10px] md:space-y-[8px]">
        {tips.map((tip, idx) => (
          <li
            key={idx}
            className="flex items-start text-[14px] md:text-[15.5px] text-[#1D3F8F] leading-[22px]"
          >
            {/* Checkmark icon with blue border */}
            <span className="min-w-[20px] min-h-[20px] mr-[12px] mt-[3px] flex items-center justify-center">

              {isMobile ? (
                <img src="/tips.svg" alt="Resource Icon" className="w-6 h-6 mr-2" />
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="7" cy="7" r="6.41667" stroke="#1B3FAF" stroke-width="1.16667"/>
                <path d="M6.22412 8.8291L9.83805 4.66526" stroke="#1B3FAF" stroke-width="1.16667" stroke-linecap="round"/>
                <path d="M5.08104 6.86107C4.85324 6.63326 4.48389 6.63326 4.25609 6.86107C4.02828 7.08887 4.02828 7.45822 4.25609 7.68603L5.08104 6.86107ZM6.22412 8.8291L6.6366 8.41662L5.08104 6.86107L4.66857 7.27355L4.25609 7.68603L5.81164 9.24158L6.22412 8.8291Z" fill="#1B3FAF"/>
                </svg>
              )}  

            </span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ResourcesTipsCard;
