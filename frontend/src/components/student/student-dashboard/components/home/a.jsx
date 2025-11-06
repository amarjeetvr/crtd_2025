import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const a = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const profileCompletion = Number(localStorage.getItem('profileCompletion'));
    if (profileCompletion === 100) {
      navigate('/newpage'); // Change '/newpage' to your desired route
    }
  }, [navigate]);

  return (
    <div>a</div>
  );
}
