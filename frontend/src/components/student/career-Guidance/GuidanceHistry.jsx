import React, { useState, useEffect } from "react";
import Requist from "./New-Guidance";
import api from "../../../utils/axiosInstance";

// const GuidanceHistryData = [
//   {
//     id: 1,
//     subject: "Career Planning",
//     createdOn: "24-09-2025",
//     preferredTime: "Morning (10:00 AM – 12:00 PM)",
//     scheduled: "kjjga",
//     status: "Pending",
//     mentor: "CRTD Group Mentor, Career Mentor",
//     description:
//       "Need guidance on career planning after graduationCareer planning is the process of setting professional goals, identifying skills, and creating a structured path to achieve them. It involves assessing your strengths, interests, and values, exploring career options, and aligning them with long-term aspirations. Through effective career planning, you gain clarity on your direction, improve decision-making, and stay prepared for new opportunities. It helps in building the right skills, advancing in your chosen field, and achieving personal as well as professional growth.",
//   },
//   {
//     id: 2,
//     subject: "Interview Preparation",
//     createdOn: "24/09/2025",
//     preferredTime: "Morning (10:00 AM – 12:00 PM)",
//     scheduled: "TBD",
//     status: "Pending",
//     mentor: "CRTD Group Mentor, Career Mentor",
//     description: "jihaiuwhqw",
//   },
//   {
//     id: 3,
//     subject: "Interview Preparation",
//     createdOn: "24/09/2025",
//     preferredTime: "Morning (10:00 AM – 12:00 PM)",
//     scheduled: "TBD",
//     status: "Completed",
//     mentor: "CRTD Group Mentor, Career Mentor",
//     description: "jihaiuwhqw",
//   },
//   {
//     id: 4,
//     subject: "Interview Preparation",
//     createdOn: "24/09/2025",
//     preferredTime: "Morning (10:00 AM – 12:00 PM)",
//     scheduled: "TBD",
//     status: "Completed",
//     mentor: "CRTD Group Mentor, Career Mentor",
//     description: "jihaiuwhqw",
//   },
//   {
//     id: 5,
//     subject: "Interview Preparation",
//     createdOn: "24/09/2025",
//     preferredTime: "Morning (10:00 AM – 12:00 PM)",
//     scheduled: "TBD",
//     status: "Completed",
//     mentor: "CRTD Group Mentor, Career Mentor",
//     description: "jihaiuwhqw",
//   },
//   {
//     id: 6,
//     subject: "Interview Preparation",
//     createdOn: "24/09/2025",
//     preferredTime: "Morning (10:00 AM – 12:00 PM)",
//     scheduled: "TBD",
//     status: "Completed",
//     mentor: "CRTD Group Mentor, Career Mentor",
//     description: "jihaiuwhqw",
//   },
// ];

const GuidanceHistry = ({isHistoryOpen}) => {
  const [requests,setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [showForm, setShowForm] = useState(false);
  
  const filteredRequests =
    activeTab === "all"
      ? requests
      : requests.filter(
          (req) => req.status.toLowerCase() === activeTab.toLowerCase()
        );

        useEffect(() => {
          // Fetch guidance history data from API or context
          const fetchData = async () => {
            try {
              const response = await api.get("/api/careerGuidence/getCareerGuidenceinfo");
              // console.log("Fetched guidance history:", response.data);
              setRequests(response.data.data);
            } catch (error) {
              console.error("Error fetching guidance history:", error);
            }
          };

          fetchData();
        }, []);

  // If user clicks "+ Request New Guidance", show the form
  if (showForm) {
    return (
   
  <div className="fixed  top-0 right-0 bottom-0  left-0 md:left-[250px] flex items-center justify-center bg-opacity-40 z-50">
    <div className="bg-white max-h-[100vh] rounded-xl shadow-lg w-full md:ml-14.5 min-h-screen overflow-y-auto p-6 relative">
        

      {/* Yahan NewGuidance component render hoga */}
      <Requist /> 

      {/* ✅ Fixed Left Arrow Close */}
      <button
        onClick={() => setShowForm(false)}
         className="absolute top-5 left-5 text-gray-700 hover:text-gray-900"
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
    );
  }

  return (
    
    <div className="mx-auto px-4 sm:px-6 md:px-8 py-8 h-lvh max-w-5xl">
      {/* Header */}
      <button
                      onClick={() => isHistoryOpen(false)}
                      className="absolute top-8 mx-1 md:ml-[-50px] md:pt-8 sm: text-black  mb-5 font-bold cursor-pointer"
                    >
                      <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /> {/* left arrow */}
              </svg>
                    </button>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">
            Career Guidance
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Get personalized career advice from industry experts
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-700 text-white px-4 py-2 sm:py-3 text-sm sm:text-base rounded-xl hover:bg-blue-800 transition duration-300 cursor-pointer"
        >
          + Request New Guidance
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white  border border-gray-300 rounded-lg overflow-hidden">
        <div className="border-b border-gray-300 px-4 sm:px-6 py-3">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            My Guidance Requests
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-4 px-4 sm:px-6 py-3 border-b border-gray-300">
          {["all", "pending", "completed"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-3 rounded-xl font-medium cursor-pointer text-sm sm:text-base transition ${
                activeTab === tab
                  ? "bg-blue-200 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Scrollable Requests */}
        <div className="max-h-[500px] sm:max-h-[600px] overflow-y-auto px-4 sm:px-6 py-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
          {filteredRequests.length === 0 && (
            <p className="text-gray-500 text-center py-10 text-sm sm:text-base">
              No {activeTab === "all" ? "" : activeTab} requests found.
            </p>
          )}

          {filteredRequests.map((req) => (
            <div
              key={req.id}
              className="bg-gray-50 p-4 sm:p-5 mb-5 rounded-xl shadow-sm border border-gray-200 transition hover:shadow-md"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                  {req.subject}
                </h3>
                <span
                  className={`text-xs sm:text-sm font-semibold px-2 sm:px-3 py-1 rounded-full ${
                    req.status === "Pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : req.status === "Completed"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {req.status}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 text-gray-600 text-[12px] sm:text-[13px] mb-3">
                {/* Created On */}
                <div className="flex items-center gap-1 sm:gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2"></rect>
                    <line x1="16" y1="3" x2="16" y2="7"></line>
                    <line x1="8" y1="3" x2="8" y2="7"></line>
                    <line x1="3" y1="11" x2="21" y2="11"></line>
                  </svg>
                  {(new Date(req.createdAt).toLocaleDateString("en-IN").split("/").join("-"))}
                </div>

                {/* Preferred Time */}
                <div className="flex items-center gap-1 sm:gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  {req.preferredTime.split(" ")[0] + " (" + req.preferredTime.split(" ")[1] + ")" || ""}
                </div>
              </div>

              <p className="text-gray-700 text-[12px] sm:text-[13px] mb-2">
                <span className="font-medium">Assigned Mentor:</span>{" "}
                {req.mentor}
              </p>
              <p className="text-gray-700 text-[12px] sm:text-[13px]">
                <span className="font-medium">Description:</span>{" "}
                {req.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="h-10 lg:h-14"></div>
    </div>
  );
};

export default GuidanceHistry;
