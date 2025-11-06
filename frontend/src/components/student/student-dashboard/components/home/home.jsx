import React, { useState, useEffect } from 'react';
import CareerGuidanceNavbar from '../../../../studentSideNavBar';
import ProfileStatus from './profileStatus';
import '../../styles/HomeLayout.css';
import CongratulationsPopup from './congratulationsPopup';
import Meeting from '../../../meet/meeting';
import { useNavigate } from 'react-router-dom';


const StudentHome = () => {
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [profileStatusRatio, setProfileStatusRatio] = useState(0);
  const [educationSubmitted, setEducationSubmitted] = useState(false);
  const [allDetailsComplete, setAllDetailsComplete] = useState(false);
    const navigate =  useNavigate()

  

  useEffect(() => {
    // Wait for membershipStatus to be available
    const checkMembershipStatus = () => {
      const storedActiveState = localStorage.getItem('membershipStatus');
      if (storedActiveState) {
        try {
          const parsed = JSON.parse(storedActiveState);
          

          if (parsed.status === "active") {
            navigate("/payment-done");
          } else {
            navigate("/dashboard");
          }
        } catch (e) {
          console.error("Failed to parse membershipStatus:", e);
          navigate("/dashboard");
        }
        return true; // Found and processed
      }
      return false; // Not found
    };

    // Poll for membershipStatus every 300ms, max 10 tries (3 seconds)
    let attempts = 0;
    const maxAttempts = 10;
    const interval = setInterval(() => {
      const found = checkMembershipStatus();
      attempts++;
      if (found || attempts >= maxAttempts) {
        clearInterval(interval);
        if (!found) {
          console.log("membershipStatus not found after waiting. Navigating to /dashboard");
          navigate("/dashboard");
        }
      }
    }, 300);

    return () => clearInterval(interval); // Clean up
  }, [navigate]);

  useEffect(() => {
    // Remaining logic for congratulations, education info, and detail checks
    const path = window.location.pathname;
    if (path === "/dashboard" || path === "/dashboard/home") {
      if (
        localStorage.getItem("profileCompletion") === "0" &&
        localStorage.getItem("congratulationsShown") !== "true"
      ) {
        localStorage.setItem("showCongratulations", "true");
        localStorage.setItem("congratulationsShown", "true");
      }

      if (localStorage.getItem("showCongratulations") === "true") {
        setShowCongratulations(true);
        localStorage.removeItem("showCongratulations");
      }

      if (localStorage.getItem("educationSubmitted") === "true") {
        setEducationSubmitted(true);
        localStorage.removeItem("educationSubmitted");
      }

      const personal = JSON.parse(localStorage.getItem('personalDetails'));
      const edu = JSON.parse(localStorage.getItem('educationalDetails'));

      const personalComplete = personal &&
        personal.fullName &&
        personal.dob &&
        personal.fathersName &&
        personal.phoneNumber;

      const eduComplete = edu &&
        edu.highestQualification &&
        edu.passingYear;

      setAllDetailsComplete(!!personalComplete && !!eduComplete);
    }
  }, []);

  const handleProfileStatusChange = (ratio) => {
    setProfileStatusRatio(ratio);
  };

  const handleContinue = () => {
    setShowCongratulations(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white w-full h-full">
      {/* Sidebar */}
      <div className="md:w-72 w-full">
        <CareerGuidanceNavbar />
      </div>

      {/* Main content */}
      <div className="w-full md:w-[calc(100%-18rem)] flex-1">
        {!allDetailsComplete && (
          <ProfileStatus onStatusChange={handleProfileStatusChange} />
        )}
        {allDetailsComplete && <Meeting />}
      </div>

      {showCongratulations && (
        <CongratulationsPopup onContinue={handleContinue} />
      )}
    </div>
  );
};


export default StudentHome;