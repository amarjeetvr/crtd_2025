import React, { useEffect, useState } from 'react'
import Otp from '../../components/OtpComponent/Otp';
import Navbar from '../../components/SuperUserComponents/Navbar';
import Footer from '../../../components/crtd_website_page/footer';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from '../../../config/axiosConfig';

function OtpSignin() {
  const [otp, setOtp] = useState([])
  const navigate = useNavigate();
  const [email, setemail] = useState("")
  const [loading, setLoading] = useState(false); // Loader state for verify button
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(30); // in 30 seconds
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    const email = (localStorage.getItem("adminEmail") || "").trim().toLowerCase();
    setemail(email)
    startTimer();
  }, [])

  // Timer effect
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer - 1);
      }, 1000);
    } else {
      setCanResend(true);
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [timer]);

  const startTimer = () => {
    setTimer(30);
    setCanResend(false);
  };

  const handleOtpSubmit = (otp) => {
    setOtp(otp)
    if (otp.length === 6) {
      toast.info("OTP entered. Click Verify to continue.");
    }
  }


  const resendOtp = async () => {
    if (!canResend) return; // Prevent resending if timer not finished
    setResendLoading(true);
    try {
      // Get OTP token from localStorage
      const otpToken = localStorage.getItem("otpToken-admin");
      const email = (localStorage.getItem("adminEmail") || "").trim().toLowerCase();
      if (!email) {
        toast.error("No email found for OTP. Please login again.");
        return;
      }

      // Use the correct admin resend endpoint with token in Authorization header
      const response = await axiosInstance.post("/api/admin/resendAdminOtp", {}, {
        headers: {
          "Authorization": `Bearer ${otpToken}`
        }
      });

      if (response.data.success) {
        toast.success(response.data.message || "OTP resent successfully!");
        startTimer(); // Restart timer after resending
      } else {
        toast.error(response.data.message || "Failed to resend OTP");
      }
    } catch (error) {
      console.error("Error resending OTP:", error);
      toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const otpToken = localStorage.getItem("otpToken-admin");

      if (!otpToken) {
        toast.error("No OTP token found. Please login again.");
        return;
      }

      const response = await axiosInstance.post("/api/admin/verifyAdmin",
        { otp: otp.join("") },
        {
          headers: {
            "Authorization": `Bearer ${otpToken}`
          }
        }
      );

      if (response.data.success) {
        toast.success("OTP verified successfully!");

        // Store access token and refresh token from response
        const { accessToken, refreshToken } = response.data;

        console.log(' Tokens from backend:', {
          hasAccessToken: !!accessToken,
          hasRefreshToken: !!refreshToken,
          accessTokenPreview: accessToken ? accessToken.substring(0, 20) + '...' : 'none',
          refreshTokenPreview: refreshToken ? refreshToken.substring(0, 20) + '...' : 'none'
        });

        if (accessToken) {
          localStorage.setItem("adminToken", accessToken);
          console.log('✅ Stored admin access token:', accessToken.substring(0, 20) + '...');
        } else {
          console.error('❌ No accessToken in response!', response.data);
        }

        if (refreshToken) {
          localStorage.setItem("refreshToken", refreshToken);
          console.log('✅ Stored refresh token:', refreshToken.substring(0, 20) + '...');
        } else {
          console.error('❌ No refreshToken in response!', response.data);
        }

        // Store admin data from response
        if (response.data.data) {
          const { fullName, email, id } = response.data.data;
          localStorage.setItem("adminName", fullName);
          localStorage.setItem("adminEmail", email);
          localStorage.setItem("adminId", id);
        }

        localStorage.setItem("adminAuth", "true");
        localStorage.removeItem("subAdminAuth");
        localStorage.removeItem("subAdminData");
        localStorage.removeItem("subAdmintoken");
        localStorage.removeItem("otpToken-admin"); // Clean up OTP token

        // Verify tokens are stored
        const storedAdminToken = localStorage.getItem("adminToken");
        const storedRefreshToken = localStorage.getItem("refreshToken");
        console.log(' Verifying localStorage after storing:', {
          adminToken: storedAdminToken ? storedAdminToken.substring(0, 20) + '...' : 'NOT FOUND',
          refreshToken: storedRefreshToken ? storedRefreshToken.substring(0, 20) + '...' : 'NOT FOUND'
        });

        console.log('✅ Admin logged in, navigating to dashboard');
        navigate("/admin/dashboard");
      } else {
        toast.error(response.data.message || "OTP verification failed");
      }
    } catch (err) {
      console.error("Error verifying OTP:", err);
      toast.error(err.response?.data?.message || "Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const formatTime = (seconds) => {
    return `0:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className='w-full min-h-screen bg-white'>
      <ToastContainer position="top-right" autoClose={3000} />
      <Navbar />

      <div className='flex justify-center items-center pt-16 pb-16'>
        <div className='h-auto w-[280px] md:w-[320px] lg:w-[407px] bg-white shadow-[0px_5px_10px_-3px_rgba(0,_0,_0,_0.7)]
          rounded-[22.92px] '>
          <div className='flex flex-col justify-center items-center pt-8 '>
            <div className='h-[36.55px] w-[36.55px] md:h-[42px] md:w-[42px] lg:w-[56.55px] lg:h-[56px] bg-[#DBEAFE] flex justify-center items-center rounded-[15.28px] '>
              <img src="/crtdLogo.png" alt="Logo" className="h-[28px] md:h-[32px] lg:h-[48px]" />
            </div>
            <p className='font-bold pt-2 md:text-lg lg:text-[18.34px] lg:pt-4'>Verify OTP</p>
            <div className='flex flex-col justify-center items-center'>
              <p className='font-bold text-[8px] text-[#868385] md:text-[10px] lg:text-[12.23px] pt-3'>
                An OTP sent to your email addresss</p>
              <span className=' text-[#000000] text-[8px] md:text-[10px] lg:text-[12.23px]'> {(() => {
                if (!email) return "";
                const [username, domain] = email.split("@");
                const visiblePart = username.slice(0, 3);
                const maskedPart = ".".repeat(Math.max(username.length - 3, 1));
                return `${visiblePart}${maskedPart}@${domain}`;
              })()}</span>
            </div>

          </div>

          <div className='flex flex-col justify-center items-center pt-2 lg:pt-4'>
            <p className='font-bold text-[8px] text-[#868385] md:text-[10px] lg:text-[12.23px] lg:mx-auto pl-7 md:pl-5'>Enter OTP to continue.</p>
          </div>

          <form >
            <div className='flex gap-2 pt-4 justify-center lg:justify-start lg:pl-6 lg:pt-8 ml-[6px]'>

              <div className='pt-2 md:p-2 lg:pt-1'>
                <Otp onSubmit={handleOtpSubmit} size={6} />
              </div>

            </div>
            <div className='flex justify-center items-center pt-4'>
              {!canResend ? (
                <p className='text-black text-[9px] md:text-[11px] lg:text-[12px]'>
                  Resend OTP available in ({formatTime(timer)})
                </p>
              ) : (
                <p className='text-black text-[9px] md:text-[11px] lg:text-[12px]'>
                  Didn't received OTP?{' '}
                  <span
                    onClick={resendOtp}
                    className={`text-[#2563EB] cursor-pointer ${resendLoading ? 'opacity-50 pointer-events-none' : ''}`}
                  >
                    {resendLoading ? 'Sending...' : 'Resend OTP'}
                  </span>
                </p>
              )}
            </div>
            <div className='flex justify-center items-center mb-6 pt-4 lg:pt-5'>
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading || otp.length !== 6}
                className="cursor-pointer lg:w-[362.2px] w-[250px] md:w-[280px] lg:h-[42.03px] bg-blue-600 text-white py-2 font-bold rounded-lg hover:bg-blue-700 text-[10px] md:text-[12px] flex justify-center items-center gap-2 lg:text-[12.23px] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verifying...
                  </>
                ) : (
                  "Verify"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default OtpSignin
