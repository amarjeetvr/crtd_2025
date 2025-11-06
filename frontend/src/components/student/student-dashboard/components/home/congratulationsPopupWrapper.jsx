import React, { useState } from 'react';
import CongratulationsPopup from './congratulationsPopup';

const CongratulationsPopupWrapper = () => {
  const [showCongratulations, setShowCongratulations] = useState(false);

  // Example login handler
  const handleLogin = async (credentials) => {
    try {
      const response = await fetch('http://localhost:3000/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await response.json();

      // Show popup only if isFirstLogin is true
      if (data.isFirstLogin) {
        setShowCongratulations(true);
      }

      // ... handle login, store token, redirect, etc.
    } catch (error) {
      // Handle error
      console.error(error);
    }
  };

  const handleContinue = () => {
    setShowCongratulations(false);
    // ...any additional logic after popup
  };

  return (
    <>
      {/* Replace below with your actual login form and pass handleLogin */}
      {/* <LoginForm onSubmit={handleLogin} /> */}

      {showCongratulations && <CongratulationsPopup onContinue={handleContinue} />}
    </>
  );
};

export default CongratulationsPopupWrapper;