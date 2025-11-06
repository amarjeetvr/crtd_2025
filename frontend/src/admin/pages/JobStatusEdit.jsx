import React from "react";
import { X } from "lucide-react";
import pending from "../../assets/TicketManagement/pending.svg";
import { useState } from "react";
import { useEffect } from "react";

const JobStatusEdit = ({

  editingApplicant,
  editFormData,
  availableSkills = [],
  onClose,
  onSave,
  onInputChange,
  onSkillToggle
}) => {

  const [statusValue , setStatusValue] = useState("")


 useEffect(() => {
  setStatusValue(""); // reset when modal opens
}, [editingApplicant]);

  if (!editingApplicant) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#262626]/30 backdrop">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-[#0552FB] flex justify-center items-center gap-4">
            Job Status Edit

           <p className="text-[16px] text-gray-500 bg-gray-200 px-2 py-2 rounded-lg">
            {editingApplicant.adminStatusChanges === "Pending" ? (
              <span className="text-yellow-500">Pending</span>
            ) : (
              <>
                Done /{" "}
                <span
                  className={
                    editFormData.status === "Pending"
                      ? "text-red-500"
                      : "text-green-500"
                  }
                >
                  {editFormData.status === "Pending" ? "Rejected" : "Selected"}
                </span>
              </>
            )}
          </p>
          </h2>
          
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              {/* User Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  User name
                </label>
                <input
                  type="text"
                  value={editFormData.name || ""}
                  onChange={(e) => onInputChange("name", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 bg-gray-50"
                  readOnly
                />
              </div>

              {/* Job Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Title
                </label>
                <input
                  type="text"
                  value={editFormData.jobTitle || ""}
                  onChange={(e) => onInputChange("jobTitle", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 bg-gray-50"
                  readOnly
                />
              </div>

              {/* Skills Section */}
              <div className="">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Skills
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableSkills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => onSkillToggle(skill)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${editFormData.skills?.includes(skill)
                          ? "bg-blue-500 text-white"
                          : "bg-blue-500 text-white"
                        }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience */}
              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience
                </label>
                <input
                  type="text"
                  value={editFormData.experience || ""}
                  onChange={(e) => onInputChange("experience", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div> */}
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={editFormData.email || ""}
                  onChange={(e) => onInputChange("email", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 bg-gray-50"
                  readOnly
                />
              </div>

              {/* Applied Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Applied Date
                </label>
                <input
                  type="text"
                  value={editFormData.appliedDate || ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Only allow numbers, forward slashes, hyphens, and spaces for date formatting
                    if (value === '' || /^[\d/\-\s]*$/.test(value)) {
                      onInputChange("appliedDate", value);
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* Status */}
              <div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Interview Status
                  </label>
                  <div className="relative">
                  <select
                    name="status"
                    value={statusValue || ""}
                    onChange={(e) => {
                      setStatusValue(e.target.value)
                      onInputChange("status", e.target.value)}}
                    className="block w-44 appearance-none rounded-md border border-gray-300 bg-white px-3 py-2 pr-10 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500 cursor-pointer"
                  >
                    <option value="" >
                       Select Status
                    </option>
                    <option value="Done">✓ Select</option>
                    <option value="Pending">🗙 Reject</option>
                    
                  </select>
                    <span className="absolute inset-y-0 right-[128px] flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24">
                      <path fill="#7f7f7f" d="m8.71 11.71l2.59 2.59c.39.39 1.02.39 1.41 0l2.59-2.59c.63-.63.18-1.71-.71-1.71H9.41c-.89 0-1.33 1.08-.7 1.71" />
                    </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-[#0E0E0E] rounded-lg hover:bg-gray-50 transition font-poppins font-medium text-[18px] leading-[100%] tracking-[0%] cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 bg-[#095EFC] text-white rounded-lg hover:bg-[#0047CC] transition font-poppins font-medium text-[18px] leading-[100%] tracking-[0%] cursor-pointer"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobStatusEdit;