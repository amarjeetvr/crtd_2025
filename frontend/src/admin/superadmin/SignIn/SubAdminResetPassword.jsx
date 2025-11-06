import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";import React, { useState } from 'react'
import Navbar from '../../components/SuperUserComponents/Navbar';
import Footer from '../../../components/crtd_website_page/footer';
import Alert from '../../components/SuperUserComponents/Alert';

function SubAdminResetPassword() {
    const [email, setEmail] = useState("");
      const [alert , setAlert] = useState(false);
      const [loading, setLoading] = useState(false);
    
     const handleSubmit = async (e) => {
         e.preventDefault();
          setLoading(true);

      try {
        const response = await fetch("/api/subAdminAuth/forget-Password", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        });

        const data = await response.json();

          if (response.ok) {
            toast.success(data.message || "✅ Reset email sent successfully!");
          } else {
            toast.error(data.message || "❌ Failed to send reset email.");
          }
        } catch (error) {
          console.error("❌ Forget password error:", error);
          toast.error("Something went wrong. Please try again.");
        }finally {
          setLoading(false); // Stop loading
        }
        
      }
  return (
   <div className='w-full min-h-screen bg-white relative'>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className='w-[100%] bg-white '>
        <div className='w-full h-28 shadow-md md:relative md:h-24 lg:h-[98px]'>
        <div className='flex justify-center items-center pt-5 md:absolute md:left-4'>
          <img src="/crtdLogo.png" alt="Logo" className="h-13 " />
          <div >
            <p className="font-bold text-xl text-[#0068B2] lg:text-[22px]">CRTD Technologies</p>
          </div>
        </div>
        <div className='flex justify-center items-center md:pt-8'>
          <p className='font-black	 text-[#0068B2] md:text-[18px] lg:text-xl'>Sub Admin</p>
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
              <p className='font-bold text-[8px] text-[#868385] md:text-[10px] lg:text-[12.23px] pt-3'>Reset your password to continue exploring </p>
              
            </div>
            <div className='flex justify-center items-center'>
                <p className='font-bold text-[8px] text-[#868385] md:text-[10px] lg:text-[12.23px] lg:pl-8 '>career opportunities</p>
            </div>

            <div className='flex flex-col gap-2 pl-5'>
                    <p className='text-[10px] font-bold text-start lg:text-[10.7px]'>Email address</p>
                    <div className='relative '>
                      <div>
                        <input
                        type="email"
                        name='email'
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Enter Your Email"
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
                <button 
                            type="submit" 
                            onClick={handleSubmit} 
                            disabled={loading}
                            className="cursor-pointer lg:w-[362.2px] w-[240px] md:w-[280px] lg:h-[42.03px] bg-blue-600 text-white py-2 font-bold rounded-lg hover:bg-blue-700 text-[10px] md:text-[12px] flex justify-center items-center gap-2 lg:text-[12.23px] disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    Forgot password
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13" fill="none">
                                        <path d="M0.867188 6.34326H11.2678" stroke="white" strokeWidth="0.76413" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M7.4043 9.78195L11.5646 6.34337L7.4043 2.90479" stroke="white" strokeWidth="0.76413" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M8.50805 0.995052H12.0012C13.2361 0.995052 13.8539 0.995052 14.2373 1.66672C14.6211 2.33763 14.6211 3.41887 14.6211 5.57983V7.10809C14.6211 9.26905 14.6211 10.3503 14.2373 11.0212C13.8539 11.6929 13.2361 11.6929 12.0012 11.6929H8.50805" stroke="white" strokeWidth="1.14619" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </>
                            )}
                        </button>
            </div>
        </div>
      </div>
      {alert && (<div className='flex justify-center items-center absolute top-60 left-0 right-0 '>
        <Alert close = {setAlert}/>
      </div>)}
    <Footer/>
    </div>
  )
}

export default SubAdminResetPassword