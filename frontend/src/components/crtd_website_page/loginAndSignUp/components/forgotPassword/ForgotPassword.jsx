import React, { useState, useEffect } from "react";
import { toast,ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from '../../../footer';
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();
 
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

const INFO_TOAST_ID = "forgot-info";

useEffect(() => {
  toast.info("Enter your registered email to receive a reset link", {
    autoClose: 3000,
    toastId: INFO_TOAST_ID, // prevents duplicates
  });
}, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Email is required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/users/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Reset link sent! Check your inbox.", {
          autoClose: 4000,
        });
        setSubmitted(true);
      } else {
        toast.error(data?.message || "Something went wrong. Try again.");
      }
    } catch (error) {
      toast.error("Server error. Please try again later.");
      console.error("Forgot Password Error:", error);
    } finally {
      setLoading(false);
    }
  };
  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
<div >
        <div className='h-fit w-[80vw] md:w-[500px] lg:w-[500px]  bg-white border border-[#E3E3E3] rounded-xl '>
            <div className='flex justify-between items-center px-4 py-6 '>
                <p className='font-bold'>Forgot Password</p>
                <div className='cursor-pointer' onClick={()=>{setSubmitted(false)}}>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1.78922 0.294524L6 4.50513L10.189 0.316341C10.2815 0.217858 10.393 0.139075 10.5167 0.0847163C10.6404 0.0303576 10.7738 0.00154281 10.9089 0C11.1983 0 11.4757 0.114926 11.6803 0.319497C11.8849 0.524067 11.9998 0.801524 11.9998 1.09083C12.0024 1.22457 11.9776 1.35742 11.9269 1.48122C11.8763 1.60502 11.8008 1.71717 11.7053 1.81078L7.46177 5.99957L11.7053 10.2429C11.8851 10.4188 11.9905 10.657 11.9998 10.9083C11.9998 11.1976 11.8849 11.4751 11.6803 11.6796C11.4757 11.8842 11.1983 11.9991 10.9089 11.9991C10.7699 12.0049 10.6312 11.9817 10.5016 11.931C10.3721 11.8803 10.2544 11.8032 10.1562 11.7046L6 7.49401L1.80012 11.6937C1.70795 11.7889 1.59784 11.8649 1.47614 11.9173C1.35444 11.9698 1.22356 11.9976 1.09105 11.9991C0.801736 11.9991 0.524267 11.8842 0.319688 11.6796C0.115109 11.4751 0.000177493 11.1976 0.000177493 10.9083C-0.00236588 10.7746 0.0224482 10.6417 0.0730971 10.5179C0.123746 10.3941 0.199161 10.282 0.294714 10.1884L4.53822 5.99957L0.294714 1.75624C0.114921 1.58035 0.00949316 1.34217 0.000177493 1.09083C0.000177493 0.801524 0.115109 0.524067 0.319688 0.319497C0.524267 0.114926 0.801736 0 1.09105 0C1.35286 0.00327249 1.60377 0.109083 1.78922 0.294524Z" fill="#7F7F7F"/>
                </svg>
                </div>
            </div>
             <hr class="border border-[#E3E3E3]" />
             <div className='px-5 py-2'>
                <p className='text-[15px] px-5 py-2 font-bold'>Check your email address we will send you a link to reset your password</p>
             </div>
             <hr class="border border-[#E3E3E3]" />
             <div>
                <div className='flex justify-end items-center gap-2 px-5 py-4 '>
                    <button onClick={()=>{setSubmitted(false)}} className='border border-[#CBCBCB] rounded-lg text-[9px] px-4 py-1 font-bold cursor-pointer'>Close</button>
                    <button onClick={()=> navigate('/login')} className='bg-[#095EFC] rounded-lg text-[10px] px-4 py-1 text-white font-blod cursor-pointer'>Login</button>
                </div>
             </div>
        </div>
    </div>
      </div>
    );
  }
  return (
    <div className='w-full min-h-screen bg-white relative'>
   <div className='w-[100%] bg-white '>
        <div className='w-full h-28 shadow-md md:relative md:h-24 lg:h-[98px]'>
        <div className='flex justify-center items-center pt-5 md:absolute md:left-4'>
          <img src="/crtdLogo.png" alt="Logo" className="h-13 " />
          <div >
            <p className="font-bold text-xl text-[#0068B2] lg:text-[22px]">CRTD TECHNOLOGIES</p>
          </div>
        </div>
        <div className='flex justify-center items-center md:pt-8'>
          <p className='font-black	 text-[#0068B2] md:text-[18px] lg:text-xl'>Forgot Password</p>
        </div>
      </div>
      </div>

    <div className='flex justify-center items-center pt-16 pb-16'>
        <div className='h-[270px] w-[280px] md:h-[290px] md:w-[320px] lg:w-[407px] lg:h-[350px] bg-white shadow-[0px_5px_10px_-3px_rgba(0,_0,_0,_0.7)]
          rounded-[22.92px] '>
            <div className='flex flex-col justify-center items-center pt-8 '>
              <div className='h-[36.55px] w-[36.55px] md:h-[42px] md:w-[42px] lg:w-[56.55px] lg:h-[56px] bg-[#DBEAFE] flex justify-center items-center rounded-[15.28px] '>
                <img src="/crtdLogo.png" alt="Logo"  className="h-[28px] md:h-[32px] lg:h-[48px]" />
              </div>
              <p className='font-bold pt-2 md:text-lg lg:text-[18.34px] lg:pt-4'>Forgot Password</p>
              <p className='font-bold text-center text-[8px] text-[#868385] md:text-[10px] lg:text-[12.23px] pt-3'>
                Reset your password to continue exploring<br /> career opportunities
              </p>
              
            </div>
            <div className='flex justify-center items-center'>
                <p className='font-bold text-[8px] text-[#868385] md:text-[10px] lg:text-[12.23px] lg:pl-8 '></p>
            </div>

            <div className='flex flex-col gap-2 pl-5'>
                    <p className='text-[10px] font-bold text-start lg:text-[10.7px]'>Email address</p>
                    <div className='relative '>
                      <div>
                        <input
                        type="email"
                        name='email'
                        placeholder="Enter Your Email"
                        value={email}
                        onChange={(e)=> setEmail(e.target.value)}
                        className="w-[240px]  px-3 lg:w-[362.2px] lg:h-[42.03px] py-2 text-[11px] pt-3 lg:pt-2 lg:text-[15px] md:w-[280px] pl-10  border border-[#CCCBCB] placeholder:text-[12px] rounded-lg placeholder:text-[#BEBEBE] focus:outline-none focus:ring-0"
                        required
                      />
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className='absolute top-[11px] left-3'>
                        <path 
                          fill="#CCCBCB" 
                          d="M4.616 19q-.691 0-1.153-.462T3 17.384V6.616q0-.691.463-1.153T4.615 5h14.77q.69 0 1.152.463T21 6.616v10.769q0 .69-.463 1.153T19.385 19zM20 6.885l-7.552 4.944q-.106.055-.214.093q-.109.037-.234.037t-.234-.037t-.214-.093L4 6.884v10.5q0 .27.173.443t.443.173h14.769q.269 0 .442-.173t.173-.443zM12 11l7.692-5H4.308zM4 6.885v.211v-.811v.034V6v.32v-.052v.828zV18z"
                        />
                      </svg>
                      </div>
                    </div>
                    
                  </div>
            
             
           
            <div className='flex justify-center items-center pt-4 lg:pt-5'>
                <button type="submit" disabled={loading} onClick={(e)=> handleSubmit(e)}  className="cursor-pointer lg:w-[362.2px] w-[240px] md:w-[280px] lg:h-[42.03px] bg-blue-600 text-white py-2 font-bold rounded-lg hover:bg-blue-700 text-[10px] md:text-[12px] flex justify-center items-center gap-2 lg:text-[12.23px]" >
                    

              {loading ? "Sending..." : "Forgot password"}
            
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13" fill="none">
                          <path d="M0.867188 6.34326H11.2678" stroke="white" stroke-width="0.76413" stroke-linecap="round" stroke-linejoin="round"/>
                          <path d="M7.4043 9.78195L11.5646 6.34337L7.4043 2.90479" stroke="white" stroke-width="0.76413" stroke-linecap="round" stroke-linejoin="round"/>
                          <path d="M8.50805 0.995052H12.0012C13.2361 0.995052 13.8539 0.995052 14.2373 1.66672C14.6211 2.33763 14.6211 3.41887 14.6211 5.57983V7.10809C14.6211 9.26905 14.6211 10.3503 14.2373 11.0212C13.8539 11.6929 13.2361 11.6929 12.0012 11.6929H8.50805" stroke="white" stroke-width="1.14619" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>
                  
                </button> 
            </div>
        </div>
      </div>
      
    <Footer/>
    </div>
  )
}

export default ForgotPassword;