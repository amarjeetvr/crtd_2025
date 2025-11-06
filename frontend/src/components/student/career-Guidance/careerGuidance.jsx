import CareerGuidanceNavbar from '../../studentSideNavBar';
import React, { useEffect, useState } from 'react';
import { GraduationCap, Clock } from "lucide-react";
import api from '../../../utils/axiosInstance';
import { toast, ToastContainer } from 'react-toastify';
import Showdialog from './Showdialog';
import NewGuidance from './New-Guidance';
import GuidanceHistry from './GuidanceHistry';

const CareerGuidance = () => {
  // States
  const [subject, setSubject] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [description, setDescription] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [status, setStatus] = useState("");
  const [showVal, setShowVal] = useState(true);
  const [careerGuidanceId, setCareerGuidanceId] = useState();
  const [refresh, setRefresh] = useState(false);
  const [dialogbox, setDialogbox] = useState(false);
  


  // ✅ Modal states
  const [isNewRequestOpen, setNewRequestOpen] = useState(false);
  const [isHistoryOpen, setHistoryOpen] = useState(false);

  const handledialog = () => setDialogbox(!dialogbox);

  const handleCancel = async () => {
    // const token = localStorage.getItem("token");
    try {
      const response = await api.delete(
        `/api/careerGuidence/delete-Careerguidence/${careerGuidanceId}`, // ✅ backticks
        // {
        //   headers: { Authorization: `Bearer ${token}` }, // ✅ string interpolation
        // }
      );
  
      toast.error("Career Guidance Deleted");
      setRefresh((prev) => !prev);
  
      return response.data;
    } catch (error) {
      console.error(
        "Error deleting career guidance:",
        error.response?.data || error.message
      );
      throw error.response?.data || { message: "Something went wrong" };
    }
  };
  
  useEffect(() => {
    const dataFetch = async () => {
      // const token = localStorage.getItem("token");
  
      try {
        const response = await api.get(
          '/api/careerGuidence/getCareerGuidenceinfo',
          // {
          //   headers: { Authorization: `Bearer ${token}` }, // ✅ backticks जरूरी
          // }
        );
  
        const data = response?.data?.data || [];
  
        if (!data.length) {
          setShowVal(false);
          return;
        }
  
        // const pendingItems = data.filter(item => item.status === "Pending");
        const lastPendingItem = data[0]; // Get the most recent item
  
        if (lastPendingItem) {
          setSubject(lastPendingItem.subject || "");
          setCreatedAt(new Date(lastPendingItem.createdAt).toLocaleDateString("en-IN").split("/").join("-"));
          // setCreatedAt(lastPendingItem.createdAt || "");
          setDescription(lastPendingItem.description || "");
          setPreferredTime(lastPendingItem.preferredTime.split(" ")[0] + " (" + lastPendingItem.preferredTime.split(" ")[1] + ")" || "");
          setStatus(lastPendingItem.status || "");
          setCareerGuidanceId(lastPendingItem._id);
          setShowVal(true);
        } else {
          setShowVal(false);
        }
      } catch (error) {
        console.error("Error fetching career guidance:", error.response?.data || error.message);
        setShowVal(false);
      }
    };
  
    dataFetch();
  }, [refresh]);
  
  
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-full md:w-[300px] flex-shrink-0">
        <CareerGuidanceNavbar activeTab="careerGuidance" />
      </div>

      {/* Main Content */}
      <div className="w-full md:w-[78%] p-4 overflow-y-auto md:ml-4 pb-0">
        <ToastContainer />

        {/* Header */}
        <div className="w-auto h-auto rounded-2xl text-white py-6 px-10 bg-blue-600 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome to Career Guidance</h1>
          <p>Get personalized career advice from industry experts</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-5">Quick Actions</h2>
{/* Wrapper */}
<div className="flex flex-col sm:flex-row sm:space-x-6 space-y-4 sm:space-y-0 w-full sm:w-auto">

  {/* Create Ticket */}
  <div
    onClick={() => setNewRequestOpen(true)}
    className="rounded-xl w-full sm:w-80 h-44 border border-gray-300 p-6 shadow-sm
               hover:shadow-lg hover:scale-105 transform transition duration-200 cursor-pointer flex flex-col"
  >
    <div className="items-start gap-4">
      <div className="p-3 w-14 h-14 flex justify-center items-center bg-blue-100 rounded-lg mb-1">
        <GraduationCap className="h-7 w-7 text-blue-500" />
      </div>
      <div className="mt-2">
        <h3 className="font-semibold text-lg text-gray-800 py-1">Create Ticket</h3>
        <p className="text-gray-500 text-xs md:text-sm">Book a new guidance session</p>
      </div>
    </div>
  </div>

  {/* View Guidance History */}
  <div
    onClick={() => setHistoryOpen(true)}
    className="rounded-xl w-full sm:w-80 h-44 border border-gray-300 p-6 shadow-sm
               hover:shadow-lg hover:scale-105 transform transition duration-200 cursor-pointer flex flex-col"
  >
    <div className="items-start gap-4">
      <div className="p-3 w-14 h-14 flex justify-center items-center bg-green-100 rounded-lg mb-1">
        <Clock className="h-7 w-7 text-green-500" />
      </div>
      <div className="mt-2">
        <h3 className="font-semibold text-lg text-gray-800 py-1">View Guidance History</h3>
        <p className="text-gray-500 text-xs md:text-sm whitespace-nowrap">Check your past sessions</p>
      </div>
    </div>
  </div>
          </div>
        </div>

        {/* Guidance History Popup */}
        {isHistoryOpen && (
          <div className="fixed top-0 right-0 bottom-0  left-0 md:left-[250px] flex items-center justify-center bg-opacity-40 z-40">
          <div className="bg-gray-50 rounded-xl shadow-lg w-full  sm:ml-14.5 h-auto overflow-y-auto  p-6 relative ">
            
              
              <GuidanceHistry isHistoryOpen={setHistoryOpen}/>
            </div>
          </div>
        )}

        {/* New Guidance Request Popup */}
        {isNewRequestOpen && (

    <div className="fixed top-0 right-0 bottom-0  left-0 md:left-[250px] flex items-center justify-center bg-opacity-40 z-40 ">
    <div className="bg-white rounded-xl shadow-lg w-full md:ml-14.5 h-full overflow-y-auto p-6 relative">
      

      {/* Yahan NewGuidance component render hoga */}
      <NewGuidance />

      {/* ✅ Fixed Left Arrow Close */}
      <button
        onClick={() => setNewRequestOpen(false)} // fix here
        className="absolute top-5 left-5 text-gray-700 hover:text-gray-900 cursor-pointer"

      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-7 h-7"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /> {/* left arrow */}
        </svg>
      </button>
    </div>
  </div>
)}


        {/* Recent Guidance Requests Section */}
{/* Recent Guidance Requests Header */}
<div className="flex flex-col sm:flex-row sm:items-center justify-between mt-10 mb-4">
  <h1 className="text-xl font-bold mb-2 sm:mb-0">Recent Guidance Requests</h1>
 <h3
  onClick={() => setHistoryOpen(true)}
  className="text-sm text-blue-500 cursor-pointer hover:underline flex items-center gap-1"
>
  View All
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-4 h-4 text-blue-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
</h3>
</div>

{/* Recent Guidance Card */}
{
  !subject && 
  <div className="flex flex-col sm:flex-row sm:items-center items-center justify-center gap-4 border border-gray-300 rounded-lg p-4 sm:p-6">
  <p className="text-gray-500 text-center py-10 text-sm sm:text-base">No recent requests found.</p>
</div>
}
{
  subject &&
  <div className="flex flex-col sm:flex-row sm:items-center gap-4 border border-gray-300 rounded-lg p-4 sm:p-6">
  <div className="flex flex-col flex-1">
    <h4 className="text-md font-semibold text-gray-800">Subject: {subject}</h4>
    <h5 className="text-sm text-gray-500 mt-1">Created on: {createdAt}</h5>
  </div>
  <div className="text-sm text-gray-600 flex-1 sm:pt-0 pt-2">
    Preferred Time: {preferredTime}
  </div>
  <div className={`text-sm font-medium ${status === "Completed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"} rounded-full h-8 text-center p-2 flex items-center justify-center whitespace-nowrap`}>
    {status}
  </div>
</div>
}

{/* What You'll Get Section */}
<div className="w-full border border-gray-300 rounded-lg mt-10 p-4 sm:p-6">
  {/* Section Header */}
  <div className="flex items-center gap-2 mb-4">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-blue-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
    </svg>
    <h1 className="text-lg font-semibold text-gray-800">What You'll Get</h1>
  </div>

  {/* Benefits Lists */}
  <div className="flex flex-col sm:flex-row gap-6">
    <ul className="space-y-3 flex-1">
      {[
        "Career path guidance after graduation",
        "Job search strategies for entry-level roles",
        "Interview preparation tips",
      ].map((item, idx) => (
        <li key={idx} className="flex items-start text-gray-500 text-base gap-2">
          <span className="w-2 h-2 bg-blue-500 rounded-full mt-2"></span>
          {item}
        </li>
      ))}
    </ul>

    <ul className="space-y-3 flex-1">
      {[
        "Insights on essential skills",
        "Advice to start your professional journey",
        "Support from industry experts",
      ].map((item, idx) => (
        <li key={idx} className="flex items-start text-gray-500 text-base gap-2">
          <span className="w-2 h-2 bg-blue-500 rounded-full mt-2"></span>
          {item}
        </li>
      ))}
    </ul>
  </div>
</div>

        {/* Footer */}
        <p className="text-center text-gray-400 text-base font-normal p-[24px] font-poppins mt-10">
          © 2025 CRTD Technologies. All rights reserved.
        </p>
      </div>

      {dialogbox && <Showdialog handledialog={handledialog} handleCancel={handleCancel} />}
    </div>
    
  );
};

export default CareerGuidance;