// src/components/common/ProtectedRoute.jsx
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {toast} from 'react-toastify';
import axios from 'axios';

const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null);
  const [userData, setUserData] = useState(null);
  const accessToken = localStorage.getItem("accessToken");

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get("/api/auth/verify", {
          headers: { Authorization: `Bearer ${accessToken}` },
          withCredentials: true,
        });
        setUserData(response.data.user);
        setIsAuth(true);
      } catch (err) {
        setIsAuth(false);
      }
    };
    checkAuth();
  }, [accessToken]);

  if (isAuth === null) return <div>Loading...</div>;

  if (!accessToken) {
    useEffect(() => {
      if (!sessionStorage.getItem("loginToastShown")) {
        toast.error("You need to LogIn first");
        sessionStorage.setItem("loginToastShown", "true");
      }
    }, []);
    return <Navigate to="/login" replace />;
  }

  return isAuth
    ? typeof children === 'function'
      ? children(userData)
      : children
    : <Navigate to="/login" />;

};

export default ProtectedRoute;
