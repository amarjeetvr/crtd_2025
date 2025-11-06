import axiosInstance from "../../../config/axiosConfig";
import React, { useState } from "react";

// IST timezone helper functions to avoid UTC conversion bugs
const getCurrentISTDate = () => {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
  const istTime = new Date(now.getTime() + istOffset);
  return istTime.toISOString().split('T')[0]; // YYYY-MM-DD format for input
};

const convertDateToISTString = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
  const istTime = new Date(date.getTime() + istOffset);
  return istTime.toISOString().split('T')[0]; // YYYY-MM-DD format for input
};

const convertInputDateToUTC = (inputDateStr) => {
  if (!inputDateStr) return '';
  // Input is in YYYY-MM-DD format, treat as IST date
  const [year, month, day] = inputDateStr.split('-');
  const istDate = new Date(year, month - 1, day, 0, 0, 0); // month is 0-indexed
  // Subtract IST offset to get UTC
  const istOffset = 5.5 * 60 * 60 * 1000;
  const utcDate = new Date(istDate.getTime() - istOffset);
  return utcDate.toISOString();
};

// Helper Icon components for the modal
const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-gray-500"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

const StateEdit = ({ isOpen, onClose, title, selectedStates = [], onUpdate, rowData }) => {
  const [target, setTarget] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [targetUsers, setTargetUsers] = useState("");
  const [loading, setLoading] = useState(false);

  // Initialize form data when modal opens or rowData changes
  React.useEffect(() => {
    if (isOpen && rowData) {
      // console.log("Initializing StateEdit with rowData:", rowData);
      setTarget(rowData.target?.toString().replace(/,/g, "") || "");
      
      // Handle date conversion from DD/MM/YYYY to YYYY-MM-DD
      if (rowData.targetDate) {
        const dateStr = rowData.targetDate;
        if (dateStr.includes('/')) {
          const [day, month, year] = dateStr.split('/');
          setTargetDate(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`);
        } else {
          setTargetDate(convertDateToISTString(dateStr));
        }
      }
      
      setStartDate(getCurrentISTDate()); // Default to today in IST
      setTargetUsers(rowData.targetUsers?.toString().replace(/,/g, "") || "");
    }
  }, [isOpen, rowData]);

  if (!isOpen) {
    return null;
  }

  const handleUpdate = async () => {
    if (!rowData || !rowData.id) {
      console.error("No row data or ID available for update");
      return;
    }

    setLoading(true);
    try {
      // console.log("Updating state target with ID:", rowData.id);
      // console.log("Update data:", {
      //   target: Number(target.replace(/,/g, "")),
      //   targetDate: new Date(targetDate).toISOString(),
      //   startDate: new Date(startDate).toISOString(),
      //   targetUsers: Number(targetUsers.replace(/,/g, ""))
      // });

      const updateData = {
        target: Number(target.replace(/,/g, "")),
        targetDate: convertInputDateToUTC(targetDate),
        startDate: convertInputDateToUTC(startDate),
        targetUsers: Number(targetUsers.replace(/,/g, ""))
      };

      // Use PUT request with the state target ID
      const response = await axiosInstance.put(`/api/state-targets/${rowData.id}`, updateData);

      // console.log("Update successful:", response.data);
      // alert("State target updated successfully!");

      // Trigger the parent component's update callback
      if (onUpdate) {
        // console.log("Calling onUpdate callback");
        onUpdate();
      }

      onClose();
    } catch (error) {
      console.error("Error updating state target:", error);
      alert(`Error updating state target: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 backdrop-brightness-50 bg-opacity-50 z-40 flex justify-center items-center font-poppins">
      {/* --- FIX #1: Removed p-4, added overflow-hidden --- */}
      <div className="bg-white p-4 rounded-lg shadow-2xl w-[843px]  overflow-hidden">
        
        {/* --- FIX #2: Created a padded header section --- */}
        <div className="flex justify-between items-start p-4">
          <h2 className="text-xl font-bold text-gray-800">
            {title}
          </h2>
          <button onClick={onClose} className="p-1">
            <CloseIcon />
          </button>
        </div>

        {/* --- FIX #3: Border now sits between sections and takes full width naturally --- */}
        <div className="border-b border-gray-200 w-full"/>
        
        {/* --- FIX #4: Created a padded body section for the form content --- */}
        <div className="p-2">
           <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Annual Revenue Target
            </h3>
            <p className="text-gray-600 mb-6">
            By changing the target, target date, start date and target user, the
            selected states will update accordingly.
            </p>
            
           

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                <label htmlFor="target" className="block text-sm font-medium text-gray-700 mb-1">
                State
                </label>
                <div className="relative">

                <input
                    type="text"
                    id="target" 
                    value={selectedStates}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
                </div>
            </div>
            <div>
                <label htmlFor="target" className="block text-sm font-medium text-gray-700 mb-1">
                Target
                </label>
                <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    ₹
                </span>
                <input
                    type="text"
                    id="target"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
                </div>
            </div>

            <div>
                <label htmlFor="target-date" className="block text-sm font-medium text-gray-700 mb-1">
                Target Date
                </label>
                <div className="relative ">
                    <input
                        type="date"
                        id="target-date"
                        value={targetDate}
                        onChange={(e) => setTargetDate(e.target.value)}
                        className="w-full pl-3 pr-2 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 appearance-none"
                    />
                </div>
            </div>
            
            <div>
                <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
                </label>
                <div className="relative">
                    <input
                        type="date"
                        id="start-date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full pl-3 pr-2 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 appearance-none"
                    />
                </div>
            </div>

            <div>
                <label htmlFor="target-users" className="block text-sm font-medium text-gray-700 mb-1">
                Target Users
                </label>
                <input
                type="text"
                id="target-users"
                value={targetUsers}
                onChange={(e) => setTargetUsers(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
            </div>
        </div>
        <div className="border-b border-gray-200 mt-4 w-full"/>
        {/* --- FIX #5: Created a padded footer section for the buttons --- */}
        <div className="flex justify-end gap-4 p-4 bg-white">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none"
          >
            Close
          </button>
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Updating..." : "Update Details"}
          </button>
        </div>

      </div>
    </div>
  );
};

// Corrected typo in export name
export default StateEdit;