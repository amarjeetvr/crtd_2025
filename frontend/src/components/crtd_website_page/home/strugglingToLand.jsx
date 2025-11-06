import React from "react";
import { useNavigate } from "react-router-dom";

const StrugglingToLand = () => {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col lg:flex-row gap-6 p-6 lg:p-12 lg:pl-8 bg-[#fafbff]">
      <div className="text-left lg:basis-[58%] order-2 lg:order-1">
        <div>
          <h2 className="text-[1.3rem] lg:text-4xl lg:w-150 font-bold mb-2 lg:mb-9 leading-[2rem] lg:leading-[3.7rem] ">
            Struggling to Land Your First Job?{" "}
            <span className="text-blue-400  lg:inline">You're Not Alone</span>
          </h2>

          <p className="text-gray-800 font-medium md:font-medium text-base lg:text-lg">
            Breaking into the professional world alone can be more challenging. Countless applications, limited
            responses, and constant rejections can be disheartening and demotivating. Together at
            <b class = "text-blue-500"> CRTD Technologies</b>, we understand the unique obstacles freshers face in their job search.
            Here's what we offer to support you:
          </p>
        </div>






<ul className="mb-4 mt-8 lg:mt-10 text-gray-700 font-[600] space-y-2 list-none">
  {/* Box 1 */}
  <li className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 bg-white p-4 sm:p-5 rounded-lg my-3 sm:my-5 relative hover:shadow-md hover:translate-x-2 hover:-translate-y-1 transition-all duration-500">
    <div className="bg-blue-100 rounded-[5px] flex items-center justify-center w-14 h-14 sm:w-14 sm:h-14">
      <svg width="32" height="30" viewBox="0 0 25 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M17.7654 1.37158V4.56647C17.7654 6.22332 19.1086 7.56647 20.7654 7.56647H23.9603M7.23413 18.7173L8.82974 20.3129C10.0013 21.4845 11.9008 21.4845 13.0724 20.3129L18.3849 15.0003M4.65845 28.6291H20.9603C22.6172 28.6291 23.9603 27.286 23.9603 25.6291V6.95065C23.9603 6.155 23.6443 5.39193 23.0817 4.82933L20.5026 2.25026C19.94 1.68765 19.1769 1.37158 18.3813 1.37158H4.65652C2.99956 1.37158 1.65637 2.71489 1.65652 4.37186L1.65846 25.6294C1.65861 27.2861 3.0017 28.6291 4.65845 28.6291Z"
          stroke="#5A8BF1"
          strokeWidth="2"
        />
      </svg>
    </div>
    <div className="leading-[1.5rem] sm:leading-[2rem] flex-1">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
        <h2 className="text-black font-poppins font-semibold text-[16px] leading-[16px]">Curated Opportunities</h2>
        <p className="text-blue-500 flex justify-center items-center bg-blue-100 px-2 sm:px-3 rounded-xl font-poppins font-medium text-[14px] leading-[17px] h-5 w-fit">
          Freshers Focused
        </p>
      </div>
      <p className="text-black/70 font-poppins font-medium text-[14px] leading-[17px] mt-1">
        Explore job roles designed specifically for freshers. No prior experience required.
      </p>
    </div>
  </li>

  {/* Box 2 */}
  <li className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 bg-white p-4 sm:p-5 rounded-lg my-3 sm:my-5 relative hover:shadow-md hover:translate-x-2 hover:-translate-y-1 transition-all duration-500">
    <div className="bg-[rgba(176,248,234,1)] rounded-[5px] flex items-center justify-center w-14 h-14 sm:w-14 sm:h-14">
      <svg width="32" height="27" viewBox="0 0 32 27" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M1.14249 6.72174C0.800294 6.88268 0.510969 7.13769 0.308315 7.45695C0.105661 7.77622 -0.00195313 8.14657 -0.00195312 8.52472C-0.00195313 8.90287 0.105661 9.27322 0.308315 9.59249C0.510969 9.91175 0.800294 10.1668 1.14249 10.3277L3.99455 11.674V19.4922C3.99455 20.9721 4.47522 22.6235 5.87732 23.6407C7.6444 24.9171 10.8634 26.4728 15.9692 26.4728C21.075 26.4728 24.2861 24.9072 26.0612 23.6407C27.4633 22.6275 27.9439 20.9881 27.9439 19.4922V11.674L29.9384 10.7306V19.4862C29.9384 19.7507 30.0435 20.0044 30.2305 20.1914C30.4175 20.3784 30.6711 20.4835 30.9356 20.4835C31.2001 20.4835 31.4538 20.3784 31.6408 20.1914C31.8278 20.0044 31.9328 19.7507 31.9328 19.4862V8.51674C31.9329 8.13903 31.8258 7.76906 31.6238 7.44988C31.4218 7.13069 31.1334 6.87542 30.792 6.71376L19.3838 1.32874C18.3175 0.824514 17.1527 0.562988 15.9732 0.562988C14.7938 0.562988 13.629 0.824514 12.5627 1.32874L1.15445 6.71376L1.14249 6.72174ZM5.98901 19.4862V12.6054L12.5508 15.7167C13.617 16.2209 14.7818 16.4825 15.9613 16.4825C17.1407 16.4825 18.3055 16.2209 19.3718 15.7167L25.9335 12.6054V19.4862C25.9335 20.5951 25.5745 21.5006 24.8765 21.9992C23.4325 23.0423 20.6283 24.4724 15.9613 24.4724C11.2943 24.4724 8.48207 23.0523 7.04607 21.9992C6.35 21.4966 5.98901 20.5852 5.98901 19.4862ZM13.4084 3.13172C14.2063 2.75373 15.0783 2.55765 15.9613 2.55765C16.8442 2.55765 17.7162 2.75373 18.5142 3.13172L29.9224 8.51674L18.5142 13.9018C17.7162 14.2798 16.8442 14.4758 15.9613 14.4758C15.0783 14.4758 14.2063 14.2798 13.4084 13.9018L2.0001 8.51674L13.4084 3.13172Z"
          fill="#2FA99D"
        />
      </svg>
    </div>
    <div className="leading-[1.5rem] sm:leading-[2rem] flex-1">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
        <h2 className="text-black font-poppins font-semibold text-[16px] leading-[16px]">Complete Support</h2>
        <p className="text-[#39938B] flex justify-center items-center bg-[#CCFBF1] px-2 sm:px-3 rounded-xl font-poppins font-medium text-[14px] leading-[17px] h-5 w-fit">
          Free Guidance
        </p>
      </div>
      <p className="text-black/70 font-poppins font-medium text-[14px] leading-[17px] mt-1">
        Get expert help with resume building, interview preparation, and career planning at no cost.
      </p>
    </div>
  </li>

  {/* Box 3 */}
  <li className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 bg-white p-4 sm:p-5 rounded-lg my-3 sm:my-5 relative hover:shadow-md hover:translate-x-2 hover:-translate-y-1 transition-all duration-500">
    <div className="bg-[#f0deff] rounded-[5px] flex items-center justify-center w-14 h-14 sm:w-14 sm:h-14">
      <svg width="32" height="23" viewBox="0 0 33 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M22.4061 11.2178C25.1954 11.2178 27.4683 8.73333 27.4683 5.71037C27.4683 2.7218 25.207 0.354492 22.4061 0.354492C19.6285 0.354492 17.3434 2.75677 17.3434 5.73369C17.355 8.74499 19.6285 11.2178 22.4061 11.2178ZM8.90627 11.4754C11.3202 11.4754 13.3005 9.30738 13.3005 6.64751C13.3005 4.04591 11.3435 1.94844 8.90627 1.94844C6.49233 1.94844 4.50034 4.08146 4.512 6.67082C4.52365 9.31962 6.49233 11.4754 8.90627 11.4754ZM22.4061 9.44842C20.695 9.44842 19.2299 7.80785 19.2299 5.73369C19.2299 3.69391 20.6717 2.12444 22.4061 2.12444C24.1522 2.12444 25.5818 3.67118 25.5818 5.70979C25.5818 7.78454 24.1405 9.44842 22.4061 9.44842ZM8.90627 9.72932C7.47667 9.72932 6.25805 8.35859 6.25805 6.67082C6.25805 5.0186 7.46443 3.69449 8.90627 3.69449C10.3825 3.69449 11.5661 4.99528 11.5661 6.64751C11.5661 8.35859 10.3475 9.72932 8.90627 9.72932ZM2.39062 22.2215H11.59C11.0271 21.9051 10.5935 21.2016 10.6756 20.4871H2.09806C1.86378 20.4871 1.74664 20.3939 1.74664 20.1707C1.74664 17.2649 5.06274 14.5461 8.89519 14.5461C10.3714 14.5461 11.6955 14.8975 12.8326 15.5654C13.2097 15.0879 13.656 14.6693 14.1567 14.3235C12.6449 13.3269 10.8289 12.8117 8.89519 12.8117C3.98457 12.8117 0 16.3738 0 20.2762C0 21.577 0.79668 22.2215 2.39062 22.2215ZM15.0466 22.2215H29.7656C31.7104 22.2215 32.6365 21.6358 32.6365 20.3467C32.6365 17.2765 28.7574 12.8345 22.4061 12.8345C16.0426 12.8345 12.1641 17.2765 12.1641 20.3467C12.1641 21.6358 13.0896 22.2215 15.0466 22.2215ZM14.4842 20.4522C14.1794 20.4522 14.0506 20.3706 14.0506 20.1241C14.0506 18.202 17.0269 14.605 22.4061 14.605C27.7737 14.605 30.7494 18.202 30.7494 20.1241C30.7494 20.37 30.6328 20.4522 30.3275 20.4522H14.4842Z"
          fill="#B473F2"
        />
      </svg>
    </div>
    <div className="leading-[1.5rem] sm:leading-[2rem] flex-1">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
        <h2 className="text-black font-poppins font-semibold text-[16px] leading-[16px]">Community Driven</h2>
        <p className="flex justify-center items-center text-[#852ED1] bg-[#f6edff] px-2 sm:px-3 rounded-xl font-poppins font-medium text-[14px] leading-[17px] h-5 w-fit">
          Success Together
        </p>
      </div>
      <p className="text-black/70 font-poppins font-medium text-[14px] leading-[17px] mt-1">
        Join a supportive network of freshers helping each other grow and succeed in their careers.
      </p>
    </div>
  </li>
</ul>




        <button
          onClick={() => navigate("/newUserRegistration")}
          className="group relative bg-gradient-to-r from-[#2D6FEE] to-[#2D94DA] text-white pr-1 pl-3 rounded mt-2 flex items-center justify-between gap-2 lg:gap-4 overflow-hidden border border-transparent hover:pr-0 hover:pl-3 lg:hover:pl-6 hover:border-2 hover:border-r-4 hover:border-blue-400 group-hover:text-blue-400 transition-all duration-500 w-full lg:w-auto"
        >
          <p className="cursor-pointer font-bold text-white group-hover:text-blue-400 text-[14px] lg:text-xl z-10 py-2">
            Register now and start your journey
            <span className="hidden lg:inline"> </span>
          </p>
          <div className="bg-white px-2 lg:px-3 py-2 lg:py-3 cursor-pointer rounded-sm z-10">
            <svg
              width="17"
              height="17"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6.72391 0.321468C7.15253 -0.107156 7.84747 -0.107156 8.27609 0.321468L14.6785 6.72391C14.8844 6.92974 15 7.20891 15 7.5C15 7.79109 14.8844 8.07026 14.6785 8.27609L8.27609 14.6785C7.84747 15.1072 7.15253 15.1072 6.72391 14.6785C6.29528 14.2499 6.29528 13.555 6.72391 13.1263L11.2527 8.59756H1.09756C0.491395 8.59756 0 8.10617 0 7.5C0 6.89383 0.491395 6.40244 1.09756 6.40244H11.2527L6.72391 1.87365C6.29528 1.44503 6.29528 0.750092 6.72391 0.321468Z"
                fill="url(#paint0_linear_1610_3466)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_1610_3466"
                  x1="0"
                  y1="7.5"
                  x2="15"
                  y2="7.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#2D6FEE" />
                  <stop offset="1" stopColor="#2D94DA" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="absolute inset-0 bg-white scale-x-0 origin-right transition-transform duration-500 group-hover:scale-x-100 z-0 rounded" />
        </button>
      </div>

      {/* Image Container - Order changes on mobile */}


      <div className="relative lg:basis-[42%] h-[350px] lg:h-[600px] overflow-hidden rounded-3xl order-1 lg:order-2">
        <img
          src="/handshak.svg"
          alt="Handshake"
          className="absolute  inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default StrugglingToLand;
