import React from 'react';
import { Outlet } from 'react-router-dom';
import CareerGuidanceNavbar from '../studentSideNavBar';

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Fixed Sidebar */}
      <div className="fixed left-0 top-0 h-full w-72 z-10 bg-white shadow-lg">
        <CareerGuidanceNavbar />
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 ml-72">
        <main className="min-h-screen p-4 overflow-auto" data-main-content>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
