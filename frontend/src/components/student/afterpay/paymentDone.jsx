import React from 'react'
import { FiHeadphones, FiLock } from 'react-icons/fi';
import RegistrationCompleteBanner from './registrationCompleteBanner';
import JobBoardCard from './jobBoardCard';
import CareerGuidanceCard from './careerGuidanceCard';
import WhiteShadowCard from './whiteShadowCard';
import WhiteShadowCard2 from './whiteShadowCard2';
import ResourcesTipsCard from './resourcesTipsCard';
import CareerGuidanceNavbar from '../../studentSideNavBar';

import { useEffect } from 'react';
import api from '../../../utils/axiosInstance';
import { useState } from 'react';


const PaymentDone = () => {
  const [userName, setUserName] = useState('');

  const [memberShipValid, setMemberShipValid] = useState(false);

  useEffect(() => {
  localStorage.setItem('unlock', JSON.stringify(true));

    const userData = JSON.parse(localStorage.getItem("user")); 

     if (userData && (userData.fullName || userData.username)) {
     
      setUserName(userData.fullName || userData.username);
    } else {
      
      setUserName('User');
    }
    const email = userData?.email; 
    const token = localStorage.getItem("token"); 
    
   


  const fetchMembership = async () => {
    try {
    // ✅ Corrected: Just call the endpoint. The interceptor does the rest.
    const res = await api.get(`/api/user/membership?email=${email}`);
    
    const createdAt = res.data.createdAt;

      // Convert to Date object
      const createdDate = new Date(createdAt);

      // Add 1 year
      createdDate.setFullYear(createdDate.getFullYear() + 1);

      // Format as YYYY-MM-DD
      const year = createdDate.getFullYear();
      const month = String(createdDate.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
      const day = String(createdDate.getDate()).padStart(2, '0');

      const expiryDate = `${year}-${month}-${day}`;

      setMemberShipValid(expiryDate);
      
            
      // Do something with res.data here
    } catch (err) {
      console.error("Error fetching membership:", err);
    }
  };



  fetchMembership(); // Call the async function
}, []); // Empty dependency array means it runs once on mount


  return (
  
    <div className='flex flex-col md:flex-row h-screen bg-gray-50 w-full px-4 md:px-0 mt-0'>
      {/* Sidebar */}
      <div className="md:w-72 w-full">
        <CareerGuidanceNavbar />
      </div>
      
      <div className='w-full md:w-[78%]  md:pl-16 py-4 overflow-y-auto flex-1 pt-14 pb-0'>
        <div className='hidden md:block text-[24px] font-semibold'>
          Welcome, {userName}!
        </div>
        <div className='pt-4 w-full'>
          <RegistrationCompleteBanner validate ={memberShipValid} />
        </div>
          
          <div className='w-full sm:flex md:flex gap-4 pt-7 '>
              <JobBoardCard />
              <CareerGuidanceCard />
          </div>

          <div className='pt-4'>
              <div><WhiteShadowCard validate ={memberShipValid} /></div>
          </div>

          <div className='pt-4'>
             <div><WhiteShadowCard2 /></div>
          </div>

          <div className='pt-4'>
            <div><ResourcesTipsCard /></div> 
          </div>

          

        <div>
          {/* <p className="text-sm mt-4 text-center text-gray-500">
            © 2025 CRTD Technologies. All rights reserved.
          </p> */}
          <p className="text-center text-gray-400 text-base font-normal p-[24px] font-poppins mt-6">
              © 2025 CRTD Technologies. All rights reserved.
          </p>
        </div>
       
      </div>
    </div>
  );

}

export default PaymentDone