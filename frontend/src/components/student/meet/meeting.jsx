import React, { useState, useEffect } from 'react';

import PaymentPendingBanner from '../payment/paymentPendingBanner';
import RegistrationPendingCard from '../payment/registrationPendingCard';
import TechCareerSection from './techCareerSection';
import JobCards from './jobCards';
import JobBoardCard from './jobBoardCard';
import CareerGuidanceCard from './careerGuidanceCard';
import All from './all';
import PremiumMembershipCard from '../payment/premiumMembershipCard';
import CompleteMembershipHeader from '../payment/completeMembershipHeader';
import InactiveAccountNotice from '../payment/inactiveAccountNotice';
import PaymentDone from '../afterpay/paymentDone';
import { useLocation } from "react-router-dom";

// import PaymentModal from '../payment/paymentModal';

const Meeting = () => {
  // const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const location = useLocation()
  const [user, setUser] = useState({
    name: 'User',
    email: '',
    mobile: ''
  });


  const openPremium = () => {
    window.history.pushState({ premiumOpen: true }, ""); // add fake history entry
    setShowPremium(true);
  };

  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state?.premiumOpen) {
        setShowPremium(false); // just close premium
      } else {
        console.log("hey (real back navigation)");
        // let the browser go back normally
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser({
        name: storedUser.fullName || storedUser.username || 'User',
        email: storedUser.email || 'user@example.com',
        mobile: storedUser.phone || 'userPhoneNumber'
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white pt-6">
      {showPremium ? (
        <div className="pl-4 md:pl-16 pb-5 pr-5 mx-auto space-y-6">
          <CompleteMembershipHeader />
          <PremiumMembershipCard />
          <InactiveAccountNotice />

          <div className="w-full">
            <All />
          </div>
        </div>
      ) : (
        <div className="flex flex-col space-y-6 items-center">
          {/* Welcome Text */}
          <div className="w-[90%] text-left font-bold text-black text-[20px] md:text-2xl lg:text-[24px]">
            <p>Welcome, {user.name}!</p>
          </div>

          {paymentDone ? (
            <div className="w-[90%]">
              <PaymentDone />
            </div>
          ) : (
            <>
              {/* Payment Pending Banner */}
              <div className="w-[90%]">
                <PaymentPendingBanner onPayNow={openPremium}/>
              </div>

              {/* Registration Card */}
              {!showPremium && (
                <div className="w-[90%]">
                  <RegistrationPendingCard onPayNow={openPremium} />
                </div>
              )}

              {/* Tech Career Section */}
              <div className="w-[90%]">
                <TechCareerSection  />
              </div>

              {/* Job Cards */}
              <div className="w-full">
                <JobCards onPayNow={openPremium} />
              </div>

              {/* Job Board & Career Guidance */}
              <div className="w-[90%] flex flex-col lg:flex-row gap-6 pt-6">
                <div className="flex-1">
                  <JobBoardCard />
                </div>
                <div className="flex-1">
                  <CareerGuidanceCard />
                </div>
              </div>
            </>
          )}

          {/* All component: full width */}
          <div className="w-full">
            <All />
          </div>
        </div>
      )}
    </div>
  );
};

export default Meeting;


