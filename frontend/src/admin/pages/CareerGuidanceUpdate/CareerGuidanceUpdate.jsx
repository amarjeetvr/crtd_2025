import React from 'react'
import DashboardCards from './DashboardCards'
import CareerGuidance from './CareerGuidance'
import Dashboard from './Dashboard'
import CareerGuidanceTickets from './CareerGuidanceTickets'
import {toast} from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CareerGuidanceUpdate = () => {
  return (
    <div className=''>
       <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 9999 }}
      />
      <DashboardCards />
      <CareerGuidance />
      <Dashboard />
      <CareerGuidanceTickets />
      <p className="h- border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] mt-4 font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </div>
  )
}

export default CareerGuidanceUpdate
