import React, { useState } from "react";
import { FaUser, FaMapMarkerAlt, FaHome } from "react-icons/fa";
import { toast } from "react-toastify";
import { userManagementAPI } from "../../services/userManagementAPI";

const UserProfile = ({ setIsOpen, userData, loading }) => {
  // State for feedback modal
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [currentFeedback, setCurrentFeedback] = useState('');
  const [editingFeedback, setEditingFeedback] = useState(false);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  // Use provided userData or loading message
  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full border-blue-600 border-t-transparent"></div>
          <p className="mt-2 text-gray-600">Loading user details...</p>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No user data available</p>
          <button 
            onClick={() => setIsOpen(false)}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const user = userData;

  // Initials निकालना (जैसे KK)
  const getInitials = (name) => {
    if (!name) return "";
    return name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="w-full h-screen overflow-y-auto">
  <div className="shadow-md  bg-white  ">
        {/* Header */}
        <div className="bg-blue-600 text-white shadow-md p-7 py-4 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <button
              className="text-white -mt-2 -ml-[5.7px] cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>

            <h2 className="text-2xl font-semibold mb-2">User Profile</h2>

            {loading && (
              <div className="text-blue-100 text-sm">Loading user details...</div>
            )}

            {/* Created & Verified */}
            <div className="flex items-center gap-4 text-sm">
              {/* Created */}
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="white"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 
                          0-2 .9-2 2v14c0 1.1.9 2 
                          2 2h14c1.1 0 2-.9 
                          2-2V6c0-1.1-.9-2-2-2zm0 
                          16H5V9h14v11z"/>
                </svg>
                <span>Created: {user.created}</span>
              </div>

              {/* Dot separator */}
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>

              {/* Verified */}
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="white"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 
                          12s4.48 10 10 10 10-4.48 
                          10-10S17.52 2 12 2zm-1 
                          15l-5-5 1.41-1.41L11 
                          14.17l7.59-7.59L20 
                          8l-9 9z"/>
                </svg>
                <span>Verified: {user.verified}</span>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-4 md:mt-0">
            <button 
              className="flex items-center gap-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-700 cursor-pointer"
              onClick={() => {
                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));
                
                if (subAdminData && subAdminData.moduleAccess) {
                const UserManagement = subAdminData.moduleAccess.userManagement;
                if (UserManagement.view && UserManagement.edit) {
                    // Both view and edit are true → allow action
                    setCurrentFeedback(userData?.feedback || '');
                    setShowFeedbackModal(true);
                    } else if (UserManagement.view) {
                        // Only view is true → deny edit
                        toast.error("Access Denied");
                    } else {
                        // Neither view nor edit → deny access
                        toast.error("Access Denied");
                    }
                }else{
                    setCurrentFeedback(userData?.feedback || '');
                    setShowFeedbackModal(true);
                }
              }}
            >
              {/* Pencil Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" 
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-pen-icon lucide-square-pen">
              <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>
              </svg>
              Edit Feedback
            </button>
            <button 
              className="flex items-center gap-2 bg-gray-100 text-blue-600 px-3 py-1 rounded hover:bg-gray-200 cursor-pointer"
              onClick={() => {
                try {
                  if (userData?.resumeUrl) {
                    console.log('Opening resume URL:', userData.resumeUrl);
                    
                    if (userData.resumeUrl.includes('cloudinary.com')) {
                      window.open(userData.resumeUrl, '_blank');
                    } else {
                      // For other URLs, you might want to check accessibility first
                      window.open(userData.resumeUrl, '_blank');
                    }
                  } else {
                    toast.error('No resume available for this user');
                  }
                } catch (error) {
                  console.error('Error accessing resume:', error);
                  toast.error('Failed to access resume file');
                }
              }}
            >
              {/* View Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye-icon lucide-eye"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
              View Resume
            </button>
          </div>
        </div>

        {/* Profile Info */}
        <div className="mx-auto p-4">
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-white rounded-2xl shadow-sm p-5">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl bg-blue-600 text-white font-bold text-lg">
                {getInitials(user.name)}
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">{user.name}</h2>
                <p className="text-sm text-gray-600">MS ID: {user.misId}</p>

                <div className="flex items-center gap-2 mt-2">
                  {/* Verification badge - green if paid, red if not */}
                  {user.membershipStatus === "Active" ? (
                    <span className="flex items-center gap-1 bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-green-600" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-5-5 1.41-1.41L11 14.17l7.59-7.59L20 8l-9 9z"/>
                      </svg>
                      Verified
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 stroke-red-600" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="m15 9-6 6"/>
                        <path d="m9 9 6 6"/>
                      </svg>
                      Not Verified
                    </span>
                  )}
                  
                  {user.gender && user.gender !== "N/A" && (
                    <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                      {user.gender}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex flex-col gap-2 text-sm text-gray-700">
              <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-gray-600" viewBox="0 0 24 24" > <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/> </svg>
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-gray-600" viewBox="0 0 24 24" > <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1v3.5c0 .55-.45 1-1 1C10.29 22 2 13.71 2 3.5c0-.55.45-1 1-1H6.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/> </svg>
                <span>{user.phone}</span>
              </div>
              <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-4 h-4 fill-gray-600" > <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.81.73 5.57 2.12 7.98L.5 31.5l7.73-2.06A15.43 15.43 0 0 0 16 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.22c-2.56 0-5.05-.68-7.23-1.96l-.52-.31-4.59 1.22 1.23-4.48-.34-.55a12.25 12.25 0 0 1-1.88-6.55c0-6.78 5.52-12.3 12.33-12.3 3.29 0 6.38 1.28 8.71 3.6a12.2 12.2 0 0 1 3.61 8.7c0 6.78-5.52 12.3-12.32 12.3zm7.22-9.19c-.39-.2-2.32-1.15-2.68-1.29-.36-.13-.62-.2-.89.2s-1.02 1.28-1.25 1.55c-.23.26-.46.3-.85.1-.39-.2-1.65-.61-3.14-1.95-1.16-1.04-1.94-2.33-2.16-2.72-.23-.39-.02-.6.18-.8.19-.19.43-.5.64-.75.21-.25.28-.42.42-.71.14-.3.07-.56-.03-.76-.1-.2-.89-2.14-1.22-2.94-.32-.77-.65-.67-.89-.68-.23-.01-.5-.02-.77-.02s-.7.1-1.07.5c-.36.39-1.41 1.38-1.41 3.35 0 1.97 1.45 3.87 1.65 4.14.2.26 2.86 4.36 6.92 6.11.97.42 1.73.67 2.32.86.97.31 1.86.27 2.56.16.78-.12 2.32-.95 2.65-1.87.33-.92.33-1.71.23-1.87-.1-.16-.36-.26-.75-.46z"/> </svg>
                <span>{user.whatsApp || user.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-5 mt-6">
          {/* Personal Info */}
          <div className="bg-white rounded-2xl shadow-lg    flex flex-col h-full">
            <h4 className="bg-red-600 text-white rounded-t-2xl px-4 w-full h-15  font-bold mb-5 flex items-center gap-3 text-lg">
              <FaUser className="w-5 h-5" /> Personal Information
            </h4>
            <div className="flex flex-col gap-4 px-6 text-gray-700  mb-5 text-sm flex-1">
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500  font-medium">Full Name</p>
                <p className="font-semibold mt-1 text-gray-900">{user.name}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">Email ID</p>
                <p className="font-semibold mt-1 text-gray-900">{user.email}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">Date of Birth</p>
                <p className="font-semibold mt-1 text-gray-900">{user.dob}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">Father's Name</p>
                <p className="font-semibold mt-1 text-gray-900">{user.fatherName}</p>
              </div>
            </div>
          </div>

          {/* Current Address */}
          <div className="bg-white rounded-2xl shadow-lg   flex flex-col h-full">
            <h4 className="bg-green-600 text-white rounded-t-2xl px-6 w-full h-15 font-bold mb-5 flex items-center gap-3 text-lg">
              <FaMapMarkerAlt className="w-5 h-5" /> Current Address
            </h4>
            <div className="flex flex-col gap-4 px-6 text-gray-700 text-sm flex-1">
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">State</p>
                <p className="font-semibold mt-1 text-gray-900">{user.currentAddress?.currentState || "N/A"}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">City</p>
                <p className="font-semibold mt-1 text-gray-900">{user.currentAddress?.city || user.city}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">Pin Code</p>
                <p className="font-semibold mt-1 text-gray-900">{user.currentAddress?.pincode || user.pin}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">Address</p>
                <p className="font-semibold mt-1 text-gray-900">{user.currentAddress?.address || user.address}</p>
              </div>
            </div>
          </div>

          {/* Permanent Address */}
          <div className="bg-white rounded-2xl shadow-lg      flex flex-col h-full">
            <div className="text-white w-full h-15 bg-purple-500 rounded-t-2xl px-6 font-bold mb-5 flex items-center gap-3 text-lg">
              <FaHome className="w-5 h-5" /> Permanent Address
            </div>
            <div className="flex flex-col gap-4 text-gray-700 px-6 text-sm flex-1">
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">State</p>
                <p className="font-semibold mt-1 text-gray-900">{user.permanentAddress?.birthState || "N/A"}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">City</p>
                <p className="font-semibold mt-1 text-gray-900">{user.permanentAddress?.city || "N/A"}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">Pin Code</p>
                <p className="font-semibold mt-1 text-gray-900">{user.permanentAddress?.pincode || "N/A"}</p>
              </div>
              <div className="w-full h-20 rounded-2xl px-6 py-4 bg-gray-100">
                <p className="text-gray-500 font-medium">Address</p>
                <p className="font-semibold mt-1 text-gray-900">{user.permanentAddress?.address || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Education Info */}
        <div className="bg-white shadow-lg  mt-10  px-5  overflow-hidden  ">
          <div className="bg-gradient-to-r from-purple-800 to-violet-600 text-white rounded-t-2xl flex items-center gap-5 px-8 py-7">
            
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" > <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-7-9v2a9 9 0 0018 0v-2" /> </svg><h2 className="text-2xl font-semibold">Education Information</h2>
          </div>

          <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-blue-50 rounded-xl px-4 h-25 py-4 shadow-sm">
              <p className="text-xs font-semibold uppercase text-blue-700 mb-1">
                Highest Qualification
              </p>
              <p className="text-md font-bold  text-gray-900">{user.education?.degree || "N/A"}</p>
            </div>
            <div className="bg-green-50 rounded-xl px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold uppercase text-green-700 mb-1">
                Skills
              </p>
              <p className="text-md font-bold text-gray-900">
                {user.education?.skills && user.education.skills.length > 0 
                  ? user.education.skills.join(", ") 
                  : "N/A"}
              </p>
            </div>
            <div className="bg-orange-50 rounded-xl px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold uppercase text-orange-700 mb-1">
                Marks/CGPA
              </p>
              <p className="text-md font-bold text-gray-900">{user.education?.percentage || "N/A"}</p>
            </div>
            <div className="bg-purple-50 rounded-xl px-4 h-25 py-4 shadow-sm">
              <p className="text-xs font-semibold uppercase text-purple-700 mb-1">
                College State
              </p>
              <p className="text-md font-bold text-gray-900">{user.education?.collageState || user.collegeState || "N/A"}</p>
            </div>
            <div className="bg-gray-50 rounded-xl px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold uppercase text-gray-500 mb-1">
                College/University Name
              </p>
              <p className="text-md font-bold text-gray-900">{user.education?.college || "N/A"}</p>
            </div>
            <div className="bg-yellow-50 rounded-xl px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold uppercase text-yellow-700 mb-1">
                Year of Passing
              </p>
              <p className="text-md font-bold text-gray-900">{user.education?.yearOfPassing || user.passingYear || "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-opacity-50 backdrop-brightness-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                User Feedback
              </h3>
              <button
                onClick={() => {
                  setShowFeedbackModal(false);
                  setEditingFeedback(false);
                }}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Feedback for {userData?.name || 'User'}
              </label>
              {editingFeedback ? (
                <textarea
                  value={currentFeedback}
                  onChange={(e) => setCurrentFeedback(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg "
                  rows="6"
                  placeholder="Enter feedback for this user..."
                />
              ) : (
                <div className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 min-h-[120px]">
                  {currentFeedback ? (
                    <p className="text-gray-800">{currentFeedback}</p>
                  ) : (
                    <p className="text-gray-500 italic">No feedback available for this user.</p>
                  )}
                </div>
              )}
            </div>
            
            <div className="flex gap-3 justify-end">
              {editingFeedback ? (
                <>
                  <button
                    onClick={() => {
                      setCurrentFeedback(userData?.feedback || '');
                      setEditingFeedback(false);
                    }}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors cursor-pointer"
                    disabled={feedbackLoading}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        setFeedbackLoading(true);
                        const userId = userData?.id || userData?._id;
                        console.log('Saving feedback for user ID:', userId);
                        await userManagementAPI.addUserFeedback(
                          userId, 
                          currentFeedback
                        );
                        toast.success('Feedback saved successfully!');
                        setEditingFeedback(false);
                        // Update the userData feedback
                        if (userData) {
                          userData.feedback = currentFeedback;
                        }
                      } catch (error) {
                        console.error('Error saving feedback:', error);
                        toast.error('Failed to save feedback: ' + (error.response?.data?.message || error.message));
                      } finally {
                        setFeedbackLoading(false);
                      }
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer"
                    disabled={feedbackLoading}
                  >
                    {feedbackLoading ? 'Saving...' : 'Save Feedback'}
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setEditingFeedback(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Edit Feedback
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;