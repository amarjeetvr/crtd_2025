import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
// import LeftMenu from './leftMenu';
import All from './all';
import CareerGuidanceNavbar from '../../studentSideNavBar';
import Meeting from './meeting';


const DashboardLayout = () => {
  const [profileCompletion, setProfileCompletion] = useState(0);

  useEffect(() => {
    const completion = Number(localStorage.getItem('profileCompletion')) || 0;
    setProfileCompletion(completion);
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <CareerGuidanceNavbar />
      <div className="flex-1 flex flex-col p-6">
        {/* Only show Meeting on right if profileCompletion is 100% and current route is dashboard */}
        {profileCompletion === 100 && window.location.pathname === '/dashboard' && <Meeting />}
        {/* Main Content */}
        <div className="flex-1">
          <Outlet />
        </div>
        {/* Footer */}
        <footer className="mt-auto">
          <div style={{ marginTop: '60px', marginRight: '60px' }}>
            <All />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;