import React, { useState, useEffect } from "react";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const ITEMS_PER_PAGE_DESKTOP = 4;
const ITEMS_PER_PAGE_TABLET = 2;
const ITEMS_PER_PAGE_MOBILE = 1;

function getItemsPerPage() {
  if (typeof window === "undefined") return ITEMS_PER_PAGE_DESKTOP;
  if (window.innerWidth < 640) return ITEMS_PER_PAGE_MOBILE;
  if (window.innerWidth < 1024) return ITEMS_PER_PAGE_TABLET;
  return ITEMS_PER_PAGE_DESKTOP;
}
import axios from "axios";
const Testimonials = () => {

  const [testimonialsData, setTestimonialsData] = useState([]);

  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage());

  useEffect(() => {
    function handleResize() {
      setItemsPerPage(getItemsPerPage());
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function handlePrev() {
    setAnimate(true);
    setTimeout(() => {
      setCurrent((prev) => {
        if (testimonialsData.length <= itemsPerPage) return 0;
        return (prev + itemsPerPage) % testimonialsData.length;
      });
      setAnimate(false);
    }, 350);
  }

  function handleNext() {
    setAnimate(true);
    setTimeout(() => {
      if (testimonialsData.length <= itemsPerPage) return 0;
      setCurrent((prev) => (prev + itemsPerPage) % testimonialsData.length);
      setAnimate(false);
    }, 350);
  }

  // const visibleTestimonials = Array(itemsPerPage)
  //   .fill(0)
  //   .map(
  //     (_, idx) =>
  //       testimonialsData[(current + idx) % testimonialsData.length]
  //   );

  let visibleTestimonials = [];
  if (testimonialsData.length > 0) {
    if (testimonialsData.length <= itemsPerPage) {
      visibleTestimonials = [...testimonialsData];
    } else {
      visibleTestimonials = testimonialsData.slice(current, current + itemsPerPage);
      if (visibleTestimonials.length < itemsPerPage) {
        visibleTestimonials = [
          ...visibleTestimonials,
          ...testimonialsData.slice(0, itemsPerPage - visibleTestimonials.length),
        ];
      }
    }
  }

  useEffect(() => {
    const gettesti = async () => {
      try {
        const response = await axios.get('/api/webUpdate/get-all-testimonials-by-status/');
        const data = response.data.data;
        setTestimonialsData(data);

      } catch (error) {
        console.error('Error fetching testimonials:', error);
      }
    }
    gettesti();
  }, []);

  return (
    <div className="w-full py-8 md:py-16 bg-[#FFFFFF]">
      <div className="text-center mb-5 md:mb-10">

        <div className="text-gray-700 font-bold m-4 text-[37px]">
          Success Stories
        </div>
        <h1 className="font-semibold text-[30px] text-[#13397F] mt-2">
          <span className="text-[#4a74c4]">Our Stars Who Shine Bright</span>
        </h1>
      </div>
      <div className="flex items-center justify-center relative w-full">
        <button
          aria-label="Previous testimonials"
          onClick={handlePrev}
          className="group z-10 bg-transparent hover:bg-[#13397F] text-[#13397F] rounded-full 
     p-1 sm:p-2 md:p-0.5 transition-all duration-200 focus:outline-none cursor-pointer flex items-center justify-center"
        // style={{ top: "50%", transform: "translateY(-50%)" }}
        >
          <svg
            className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
            viewBox="0 0 51 51"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="25" cy="25" r="25"
              className="fill-[url(#paint0_linear_prev)] group-hover:fill-white transition-all duration-200"
            />
            <path
              d="M31.7646 39.2497C31.9977 39.0134 32.1827 38.7327 32.3089 38.4238C32.435 38.1148 32.5 37.7836 32.5 37.4491C32.5 37.1146 32.435 36.7833 32.3089 36.4744C32.1827 36.1654 31.9977 35.8847 31.7646 35.6484L22.0075 25.7385L31.7646 15.8286C32.2348 15.3511 32.4989 14.7033 32.4989 14.028C32.4989 13.3526 32.2348 12.7049 31.7646 12.2273C31.2944 11.7498 30.6567 11.4815 29.9917 11.4815C29.3268 11.4815 28.689 11.7498 28.2188 12.2273L16.6763 23.9506C16.4432 24.1869 16.2582 24.4676 16.132 24.7766C16.0058 25.0856 15.9409 25.4168 15.9409 25.7513C15.9409 26.0858 16.0058 26.417 16.132 26.726C16.2582 27.035 16.4432 27.3156 16.6763 27.5519L28.2188 39.2752C29.1744 40.2458 30.7838 40.2458 31.7646 39.2497Z"
              className="fill-white group-hover:fill-[#13397F] transition-all duration-200"
            />
            <defs>
              <linearGradient
                id="paint0_linear_prev"
                x1="28.3333"
                y1="25"
                x2="6.25"
                y2="40.8333"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#023D8D" />
                <stop offset="1" />
              </linearGradient>
            </defs>
          </svg>
        </button>

        {/* Cards */}
        <div
          className={`flex gap-2 md:gap-8 w-full max-w-xs md:max-w-screen-xl px-2 md:px-8  transition-transform duration-300 ${animate ? "animate-slide" : ""
            }`}
          style={{
            justifyContent: "center",
          }}
        >
          {visibleTestimonials.map((t, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl bg-white w-full max-w-[300px] min-w-[200px] md:min-w-[240px] md:max-w-[330px] mx-auto"
              style={{
                // minHeight: 250,
                position: "relative",
                overflow: "hidden",
                boxShadow: "5px -5px 10px rgba(0,0,0,0.25), 0 5px 10px rgba(0,0,0,0.25)",
                transition: "box-shadow 0.3s",
              }}
            >
              {/* Left Accent Bar */}
              <div
                className="absolute left-0 top-0 h-full"
                style={{
                  width: "16px",
                  background:
                    "linear-gradient(180deg, #13397F 0%, #3669c9 100%)",
                  borderTopLeftRadius: "16px",
                  borderBottomLeftRadius: "16px",
                }}
              ></div>
              <div className="flex-1 flex flex-col gap-4 md:gap-6 md:justify-between px-4 py-4 pl-7 z-10">
                <div className="text-[15px] md:text-[1rem] font-normal text-gray-800">
                  {t.feedback}
                </div>
                <div className="flex flex-col md:gap-3">
                  <div className="font-medium text-[18px] text-[#023D8D] mb-1">
                    {t.jobTitle}-{t.companyName}
                  </div>
                  <div className="font-bold text-[18px] text-[#023D8D]">
                    {t.userName}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Next Button */}
        <button
          aria-label="Next testimonials"
          onClick={handleNext}
          className="group z-10 bg-transparent hover:bg-[#13397F] text-[#13397F] rounded-full 
             p-1 sm:p-2 md:p-0.5 transition-all duration-200 focus:outline-none flex items-center cursor-pointer justify-center"
        // style={{ top: "50%", transform: "translateY(-50%)" }}
        >
          <svg
            className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
            viewBox="0 0 51 51"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="25" cy="25" r="25"
              className="fill-[url(#paint0_linear_10870_109)] group-hover:fill-white transition-all duration-200"
            />
            <path
              d="M18.2354 10.7503C18.0023 10.9866 17.8173 11.2673 17.6911 11.5762C17.565 11.8852 17.5 12.2164 17.5 12.5509C17.5 12.8854 17.565 13.2167 17.6911 13.5256C17.8173 13.8346 18.0023 14.1153 18.2354 14.3516L27.9925 24.2615L18.2354 34.1714C17.7652 34.6489 17.5011 35.2967 17.5011 35.972C17.5011 36.6474 17.7652 37.2951 18.2354 37.7727C18.7056 38.2502 19.3433 38.5185 20.0083 38.5185C20.6732 38.5185 21.311 38.2502 21.7812 37.7727L33.3237 26.0494C33.5568 25.8131 33.7418 25.5324 33.868 25.2234C33.9942 24.9144 34.0591 24.5832 34.0591 24.2487C34.0591 23.9142 33.9942 23.583 33.868 23.274C33.7418 22.965 33.5568 22.6844 33.3237 22.4481L21.7812 10.7248C20.8256 9.7542 19.2162 9.7542 18.2354 10.7503Z"
              className="fill-white group-hover:fill-[#13397F] transition-all duration-200"
            />
            <defs>
              <linearGradient
                id="paint0_linear_10870_109"
                x1="28.3333"
                y1="25"
                x2="6.25"
                y2="40.8333"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#023D8D" />
                <stop offset="1" />
              </linearGradient>
            </defs>
          </svg>
        </button>

      </div>

      {/* Animation style */}
      <style>{`
        .animate-slide {
          animation: slideX .35s cubic-bezier(.22,.68,.5,1.71);
        }
        @keyframes slideX {
          from { transform: translateX(100px); opacity: 0.7; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Testimonials;