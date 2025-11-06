// components/OTPModal.js
import React, { useEffect, useState, useRef } from 'react';
import { toast } from 'react-toastify';

const OtpInput = ({ size, onSubmit }) => {
  const [inputValues, setInputValues] = useState(() => new Array(size).fill(''));
  const inputRefs = useRef([]);

  const focusNext = (index) => {
    if (index < size - 1) inputRefs.current[index + 1]?.focus();
  };

  const focusPrevious = (index) => {
    if (index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handleChange = (e, index) => {
    const { value } = e.target;
    if (!/^[0-9]?$/.test(value)) return;

    const newValues = [...inputValues];
    newValues[index] = value;
    setInputValues(newValues);

    if (value) focusNext(index);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      if (inputValues[index]) {
        const newValues = [...inputValues];
        newValues[index] = '';
        setInputValues(newValues);
      } else {
        focusPrevious(index);
        const newValues = [...inputValues];
        newValues[index - 1] = '';
        setInputValues(newValues);
      }
    }

    if (e.key === 'ArrowLeft') focusPrevious(index);
    if (e.key === 'ArrowRight') focusNext(index);
  };

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    const isComplete = inputValues.every((val) => val !== '');
    if (isComplete) onSubmit(inputValues);
  }, [inputValues]);

  return (
    <div className="flex justify-center items-center">
      <div className="space-x-3 md:space-x-4">
        {inputValues.map((inputValue, index) => (
          <input
            key={index}
            type="text"
            maxLength={1}
            value={inputValue}
            ref={(el) => (inputRefs.current[index] = el)}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="h-8 w-8 border border-[#CCCBCB] rounded-md text-center text-black md:h-10 md:w-10 lg:w-12 lg:h-12"
          />
        ))}
      </div>
    </div>
  );
};

const OTPModel = ({ email, isOpen, onClose, onVerify, onResend, isLoading }) => {
  const [otp, setOtp] = useState('');
   const [timer, setTimer] = useState(30); // in 30 seconds
  const [canResend, setCanResend] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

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

  // Start timer when modal opens
  useEffect(() => {
    if (isOpen) {
      startTimer();
    }
  }, [isOpen]);


  const handleOtpSubmit = (otpArray) => {
    setOtp(otpArray.join(''));
  };

  const handleVerify = () => {
    if (otp.length !== 5) {
      toast.error('Please enter a complete OTP');
      return;
    }
    onVerify(otp);
  };

  const handleResendOtp = async () => {
    if (!canResend) return; // Prevent resending if timer not finished
    
    setResendLoading(true);
    try {
      await onResend();
      toast.success('OTP resent successfully!');
      startTimer(); // Restart timer after successful resend
    } catch (error) {
      toast.error('Failed to resend OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  const maskEmail = (email) => {
    if (!email) return "******@gmail.com";
    const [name, domain] = email.split("@");
    if (!name || !domain) return email;
    
    if (name.length <= 5) {
      return `${name[0]}******${name[name.length - 1]}@${domain}`;
    }
    
    const start = name.slice(0, 3);
    const end = name.slice(-2);
    return `${start}******${end}@${domain}`;
  };

  const formatTime = (seconds) => {
    return `0:${seconds < 10 ? '0' : ''}${seconds}`;
  };
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white/50 backdrop-transparent-sm flex justify-center items-center z-50">
      <div className="h-auto w-[280px] md:w-[320px] lg:w-[407px] bg-white shadow-[0px_5px_10px_-3px_rgba(0,_0,_0,_0.7)] rounded-[22.92px] p-6">
        <div className="flex flex-col justify-center items-center pt-4">
          <div className="h-[36.55px] w-[36.55px] md:h-[42px] md:w-[42px] lg:w-[56.55px] lg:h-[56px] bg-[#DBEAFE] flex justify-center items-center rounded-[15.28px]">
            <img src="/crtdLogo.png" alt="Logo" className="h-[28px] md:h-[32px] lg:h-[48px]" />
          </div>

          <div className="flex flex-col items-center">
            <p className="font-bold pt-2 md:text-lg lg:text-[18.34px] lg:pt-4">Verify OTP</p>
            <p className="flex flex-col font-bold text-[8px] text-[#868385] md:text-[10px] lg:text-[12.23px] pt-3 text-center">
              An OTP has been sent to your email{' '}
              <span className="text-black inline-block break-words text-center">
                {maskEmail(email)}
              </span>
            </p>
          </div>
        </div>
        
        <div className='flex justify-center items-center pt-2'>
          <p className="font-bold text-[8px] text-[#868385] md:text-[10px] lg:text-[12.23px]">
            Enter OTP to continue
          </p>
        </div>

        <div className="flex justify-center pt-4">
          <OtpInput size={5} onSubmit={handleOtpSubmit} />
        </div>

        <div className="flex justify-center items-center pt-4">
           {!canResend ? (
            <p className="text-black text-[9px] md:text-[11px] lg:text-[12px]">
              Resend OTP available in ({formatTime(timer)})
            </p>
          ) : (
            <p className="text-black text-[9px] md:text-[11px] lg:text-[12px]">
              Didn't receive OTP?{' '}
              <span 
                onClick={handleResendOtp} 
                className={`text-[#2563EB] cursor-pointer ${resendLoading ? 'opacity-50 pointer-events-none' : ''}`}
              >
                {resendLoading ? 'Sending...' : 'Resend OTP'}
              </span>
            </p>
          )}
        </div>

        <div className="flex justify-center items-center pt-4 pb-6 md:pb-8 gap-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer w-[120px] md:w-[140px] h-9 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 text-[10px] md:text-[12px] lg:text-[12.23px]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleVerify}
            disabled={isLoading || otp.length !== 5}
            className={`cursor-pointer w-[120px] md:w-[140px] h-9 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-[10px] md:text-[12px] lg:text-[12.23px] flex justify-center items-center ${isLoading || otp.length !== 5 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoading ? 'Verifying...' : 'Verify'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPModel;