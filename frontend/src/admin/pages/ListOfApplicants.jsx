import React, { useState } from "react";
import { Search, Edit, X } from "lucide-react";
import pending from "../../assets/TicketManagement/pending.svg";
import JobStatusEdit from "./JobStatusEdit";
import { toast } from "react-toastify";
import UserProfile from "./Userprofile";
import { userManagementAPI } from "../../services/userManagementAPI";

const ListOfApplicants = ({

  selectedProfile,
  onClose,
  applicantsData,
  onUpdateApplicant
}) => {
  const [modalSearch, setModalSearch] = useState("");
  const [editingApplicant, setEditingApplicant] = useState(null);
  const [editFormData, setEditFormData] = useState({});
   const [active, setActive] = useState("all");
  // Add these state variables with your other useState declarations
const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);
const [selectedUserData, setSelectedUserData] = useState(null);
const [loadingUserData, setLoadingUserData] = useState(false);


  //  console.log("f",applicantsData);
   
  
  const handleEditApplicant = (applicant) => {
    setEditingApplicant(applicant);
    setEditFormData({
      name: applicant.user?.fullName || applicant.fullName || applicant.name || "Unknown",
      email: applicant.user?.email || applicant.email || "No email",
      jobTitle: applicant.jobTitle || applicant.job?.jobTitle || applicant.jobId?.jobTitle || "Unknown Position",
      appliedDate: applicant.appliedDate || "",
      experience: applicant.experience || "",
      contact: applicant.user?.phone || applicant.phone || applicant.contact || "Not provided",
      status: applicant.status || (applicant.applicationStatus === "Applied" ? "Pending" : "Done"),
      skills: applicant.skills || [],
      
    });
  };

  // Function to fetch complete user data for profile modal (same as UserManagement.jsx)
const fetchUserData = async (applicant) => {
  try {
    setLoadingUserData(true);
    const userId = applicant?.raw.user?._id;
    // console.log("applicant ::: ", applicant);
    // console.log("Fetching complete profile for user ID:", userId);
    
    // Use the same API call as UserManagement.jsx
    const response = await userManagementAPI.getCompleteUserProfile(userId);
    // console.log('Debugging userId:', userId);
    // console.log('API response:', response);
    
    if (response.data.success) {
      const completeUserData = response.data.data;
      // console.log("Fetched complete user data:", completeUserData);
      setSelectedUserData(completeUserData);
      return completeUserData;
    } else {
      throw new Error(response.data.message || "Failed to fetch user data");
    }
  } catch (error) {
    console.error("Error fetching user data:", error);
    toast.error("Failed to fetch user details");
    return null;
  } finally {
    setLoadingUserData(false);
  }
};

// Function to handle view user profile button click (same logic as UserManagement.jsx)
const handleViewUserProfile = async (applicant) => {
  
  // const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));
  
  // if (subAdminData && subAdminData.moduleAccess) {
  //   const UserManagement = subAdminData.moduleAccess.userManagement;
    
  //   if (UserManagement.view && UserManagement.edit) {
  //     // Both view and edit are true → allow action
  //     const userData = await fetchUserData(applicant);
  //     if (userData) {
  //       setIsUserProfileOpen(true);
  //     }
  //   } else if (UserManagement.view) {
  //     // Only view is true → deny edit
  //     toast.error("Access Denied");
  //   } else {
  //     // Neither view nor edit → deny access
  //     toast.error("Access Denied");
  //   }
  // } else {
    // No restrictions, fetch data and open modal
    const userData = await fetchUserData(applicant);
    if (userData) {
      setIsUserProfileOpen(true);
    }
  // }
};



  const closeEditModal = () => {
    setEditingApplicant(null);
    setEditFormData({});
  };
  

  const handleSaveChanges = () => {
    // console.log("Saving changes:", editFormData);


    // Update the applicant data through parent callback
    if (onUpdateApplicant) {
      // Ensure status is mapped to applicationStatus for backend
      const updatePayload = {
        ...editFormData,
        applicationStatus: editFormData.status === "Pending" ? "Applied" : "Done"
      };
      onUpdateApplicant(selectedProfile.id, editingApplicant.id, updatePayload);
    }

    toast.success("Status Changed Successfully")
    closeEditModal();
  };

  const handleInputChange = (field, value) => {
    setEditFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSkillToggle = (skill) => {
    setEditFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  if (!selectedProfile) return null;

  const currentApplicants = applicantsData[selectedProfile.id] || [];
 const filteredApplicants = currentApplicants.filter((applicant) => {
  const name = (applicant.user?.fullName || applicant.name || "").toString().toLowerCase();
  const email = (applicant.user?.email || applicant.email || "").toString().toLowerCase();
  const contact = (applicant.user?.contact || applicant.contact || "").toString().toLowerCase();
   const msId = (applicant.raw?.user?.msId || applicant.user?.msId || "").toString().toLowerCase();
  const q = modalSearch.toLowerCase();

  const matchesSearch = name.includes(q) || email.includes(q) || msId.includes(q) || contact.includes(q)

  // Status filter
  let matchesStatus = true;
  if (active === "pending") {
    matchesStatus = applicant.adminStatusChanges === "Pending";
  } else if (active === "done") {
    matchesStatus =
    applicant.adminStatusChanges === "Selected" ||
    applicant.adminStatusChanges === "Rejected";
  }

  return matchesSearch && matchesStatus;
});

  
  

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#262626]/30 backdrop">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-black">
              List of Applicants
              <p className="text-sm text-gray-400 ">Total Applicants - {filteredApplicants.length}</p>
            </h2>
            <div className="flex items-center gap-4">
               <div className="flex justify-center items-center gap-3 font-bold">
      {/* All */}
      <button
        className={`px-4 py-2 rounded-xl transition-colors cursor-pointer shadow-md ${
          active === "all"
            ? "bg-blue-800 text-white shadow-2xl"
            : "bg-blue-200 text-blue-800 hover:bg-blue-300"
        }`}
        onClick={() => setActive("all")}
      >
        All
      </button>

      {/* Pending Interview */}
      <button
        className={`px-4 cursor-pointer py-2 rounded-xl transition-colors shadow-md ${
          active === "pending"
            ? "bg-red-800 text-white shadow-2xl"
            : "bg-red-400 text-white hover:bg-red-500"
        }`}
        onClick={() => setActive("pending")}
      >
        Pending Interview
      </button>

      {/* Interview Done */}
      <button
        className={`px-4 cursor-pointer py-2 rounded-xl transition-colors shadow-md ${
          active === "done"
            ? "bg-green-800 text-white shadow-2xl"
            : "bg-green-400 text-white hover:bg-green-500"
        }`}
        onClick={() => setActive("done")}
      >
        Interview Done
      </button>
    </div>
              
              {/* Search Bar*/}
              <div className="relative w-[379px] mr-8">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <Search className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search user..."
                  className="w-full pl-9 pr-3 py-1.5 border border-[#CDD7E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                />
              </div>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 transition cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Modal Content */}
          <div className="pt-0 pb-6 px-0 ">
            {/* Applicants Table */}
            <div className="overflow-y-auto max-h-96 mt-0 w-full">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-[#F5F5F7] text-[#7C7F86] font-semibold sticky top-{0}">
                  <tr>
                    <th className="px-4 py-3 text-center">S. No.</th>
                   
                    <th className="px-4 py-3 text-center">Name</th>
                     <th className="px-4 py-3 text-center">Profile</th>
                         <th className="px-4 py-3 text-center">MS Id</th>
                    <th className="px-4 py-3 text-center">Email ID</th>
                    <th className="px-4 py-3 text-center">Contact Number</th>
                    <th className="px-4 py-3 text-center">
                      Interview Result
                    </th>
                    <th className="px-4 py-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="text-[#2A2A2A]">
                  {filteredApplicants.map((applicant, index) => (
                    <tr
                      key={applicant.id}
                      className="border-b border-gray-200 hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3 text-center text-[#7C7F86]">
                        {index + 1}.
                      </td>
                      <td className="px-4 py-3 text-center font-medium">
                        {applicant.user?.fullName || applicant.fullName || applicant.name || "Unknown"}
                      </td>
                      <td className="px-4 py-3 text-center font-medium">
                        {applicant.user?.jobTitle || applicant.jobTitle || applicant.jobTitle || "Unknown"}
                      </td>
                      <td className="px-4 py-3 text-center font-medium">
                      {applicant.raw?.user?.msId || applicant.user?.msId || "-"}
                    </td>
                      <td className="px-4 py-3 text-center">
                        {applicant.user?.email || applicant.email || "No email"}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {applicant.user?.phone || applicant.phone || applicant.contact || "Not provided"}
                      </td>
                                      <td className="px-4 py-3 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium flex items-center justify-center gap-1 ${
                      applicant.adminStatusChanges === "Pending"
                        ? "bg-orange-100 text-orange-700"
                        : applicant.adminStatusChanges === "Selected"
                        ? "bg-green-100 text-green-700"
                        : "bg-[#FFE5E0] text-[#E74F35]"
                    }`}
                  >
                    {applicant.adminStatusChanges === "Pending"
                      ? "Pending"
                      : applicant.adminStatusChanges === "Selected"
                      ? "✓ Selected"
                      : "✗ Rejected"}
                  </span>
                </td>
                      <td className="px-4 py-3 text-center justify-center items-center ">
                        <div className="flex justify-center gap-2">
                          {/* View User Profile Button */}
                          <button
                            className="text-gray-500 hover:text-blue-600 cursor-pointer"
                            onClick={() => handleViewUserProfile(applicant)}
                            title="View User Profile"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                              <path fill="#7f7f7f" d="M12 9a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3m0 8a5 5 0 0 1-5-5a5 5 0 0 1 5-5a5 5 0 0 1 5 5a5 5 0 0 1-5 5m0-12.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5" />
                            </svg>
                          </button>
                          
                          {/* Edit Button */}
                          <Edit
                            className="w-4 h-4 text-blue-600 cursor-pointer hover:text-blue-800 transition mt-0.5"
                            onClick={() => {
                              const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                              if (subAdminData && subAdminData.moduleAccess) {
                                const Applications = subAdminData.moduleAccess.applications;
                                
                                if (Applications.view && Applications.edit) {
                                  handleEditApplicant(applicant);
                                } else if (Applications.view) {
                                  toast.error("Access Denied");
                                } else {
                                  toast.error("Access Denied");
                                }
                              } else {
                                handleEditApplicant(applicant);
                              }
                            }}
                          />
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredApplicants.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No applicants found for this search.
                </div>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end p-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-#232222-700 font-medium rounded-lg hover:bg-gray-50 transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Job Status Edit Modal */}
      <JobStatusEdit
        editingApplicant={editingApplicant}
        editFormData={editFormData}
        availableSkills={editingApplicant?.skills || []}
        onClose={closeEditModal}
        onSave={handleSaveChanges}
        onInputChange={handleInputChange}
        onSkillToggle={handleSkillToggle}
      />

      {/* Add this before the closing fragment or div */}
{isUserProfileOpen && (
  <div style={{ position: 'fixed', top: 0, left: 150, right: 0, bottom: 0, zIndex: 9999, height: '100%', width: '80%' }}>
    <UserProfile
      setIsOpen={setIsUserProfileOpen}
      onClose={() => {
        setIsUserProfileOpen(false);
        setSelectedUserData(null);
      }}
      userData={selectedUserData}
      loading={loadingUserData}
    />
  </div>
)}
{/* {console.log('Rendering UserProfile modal:', isUserProfileOpen, selectedUserData)} */}

    </>
  );
};

export default ListOfApplicants;