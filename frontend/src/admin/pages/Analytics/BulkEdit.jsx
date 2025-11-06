import axiosInstance from "../../../config/axiosConfig";
import React, { useEffect, useState } from "react";
import { toast } from 'react-toastify';

// Helper Icon components for the modal
const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-gray-500"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

const BulkEditModal = ({ isOpen, onClose, title, selectedStates = [], onUpdate, rowData }) => {
  const [target, setTarget] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [targetUsers, setTargetUsers] = useState("");
  const [err,setErr]=useState("");

  useEffect(() => {
    const fetchStateTargets = async () => {
      setErr("");
      if (isOpen && selectedStates.length === 1) {
        try {
          console.log("Fetching data for single state:", selectedStates[0]);
          
          // Use rowData if available for single edit
          if (rowData) {
            console.log("Using rowData:", rowData);
            setTarget(rowData.target?.toString().replace(/,/g, "") || "1000000");
            setTargetDate(new Date(rowData.targetDate).toISOString().split("T")[0]);
            setStartDate(new Date().toISOString().split("T")[0]); // Default to today if not available
            setTargetUsers(rowData.targetUsers?.toString().replace(/,/g, "") || "1000");
            return;
          }

          // Fallback to API call
          const state = selectedStates[0];
          const response = await axiosInstance.get(`/api/state-targets/by-state/${state}`);
          console.log("API response for state:", response.data);
          
          if (response.data && response.data.data) {
            const { target, targetDate, startDate, targetUsers } = response.data.data;
            setTarget(target?.toString() || "1000000");
            setTargetDate(new Date(targetDate).toISOString().split("T")[0]);
            setStartDate(new Date(startDate).toISOString().split("T")[0]);
            setTargetUsers(targetUsers?.toString() || "1000");
          }
        } catch (error) {
          console.error("Error fetching state target data:", error);
          // Set default values if fetch fails
          setTarget("1000000");
          setTargetDate(new Date().toISOString().split("T")[0]);
          setStartDate(new Date().toISOString().split("T")[0]);
          setTargetUsers("1000");
        }
      } else if (isOpen && selectedStates.length > 1) {
        // For bulk edit, set default values
        setTarget("1000000");
        setTargetDate(new Date().toISOString().split("T")[0]);
        setStartDate(new Date().toISOString().split("T")[0]);
        setTargetUsers("1000");
      }
    };

    fetchStateTargets();
  }, [isOpen, selectedStates, rowData]);

  if (!isOpen) {
    return null;
  }

  console.log("Selected states for bulk edit:", selectedStates);

  const handleUpdate = async () => {
    if(targetDate<=startDate){
      setErr("Target date must be after start date");
      return;
    }
    setErr("");
    try {
      console.log("Starting bulk update for states:", selectedStates);
      console.log("Update data:", {
        target: Number(target.replace(/,/g, "")),
        targetDate,
        startDate,
        targetUsers: Number(targetUsers.replace(/,/g, ""))
      });

      // Validate data
      const numericTarget = Number(target.replace(/,/g, ""));
      const numericTargetUsers = Number(targetUsers.replace(/,/g, ""));
      
      if (isNaN(numericTarget) || isNaN(numericTargetUsers)) {
        throw new Error("Target and Target Users must be valid numbers");
      }

      const updateData = {
        target: numericTarget,
        targetDate: new Date(targetDate).toISOString(),
        startDate: new Date(startDate).toISOString(),
        targetUsers: numericTargetUsers
      };

      // Check if we can use bulk update endpoint (all states must exist)
      const stateCheckPromises = selectedStates.map(async (state) => {
        try {
          const response = await axiosInstance.get(`/api/state-targets/by-state/${state}`);
          return { state, exists: true, id: response.data.data._id };
        } catch {
          return { state, exists: false, id: null };
        }
      });

      const stateChecks = await Promise.all(stateCheckPromises);
      const existingStates = stateChecks.filter(check => check.exists);
      const missingStates = stateChecks.filter(check => !check.exists);

      console.log("Existing states:", existingStates);
      console.log("Missing states:", missingStates);

      const results = [];

      // Update existing states using bulk endpoint if multiple exist
      if (existingStates.length > 1) {
        try {
          console.log("Using bulk update for existing states");
          const bulkUpdates = existingStates.map(stateCheck => ({
            id: stateCheck.id,
            ...updateData
          }));

          const bulkResponse = await axiosInstance.put('/api/state-targets/bulk', bulkUpdates);
          console.log("Bulk update response:", bulkResponse.data);
          
          existingStates.forEach(stateCheck => {
            results.push({ state: stateCheck.state, success: true, action: 'bulk_updated' });
          });
        } catch (bulkError) {
          console.error("Bulk update failed, falling back to individual updates:", bulkError);
          // Fallback to individual updates
          for (const stateCheck of existingStates) {
            try {
              const updateResponse = await axiosInstance.put(`/api/state-targets/${stateCheck.id}`, updateData);
              console.log(`Successfully updated ${stateCheck.state}:`, updateResponse.data);
              results.push({ state: stateCheck.state, success: true, action: 'updated' });
            } catch (error) {
              console.error(`Error updating ${stateCheck.state}:`, error.response?.data || error.message);
              results.push({ state: stateCheck.state, success: false, error: error.response?.data || error.message });
            }
          }
        }
      } else if (existingStates.length === 1) {
        // Single update
        try {
          const stateCheck = existingStates[0];
          const updateResponse = await axiosInstance.put(`/api/state-targets/${stateCheck.id}`, updateData);
          console.log(`Successfully updated ${stateCheck.state}:`, updateResponse.data);
          results.push({ state: stateCheck.state, success: true, action: 'updated' });
        } catch (error) {
          console.error(`Error updating ${existingStates[0].state}:`, error.response?.data || error.message);
          results.push({ state: existingStates[0].state, success: false, error: error.response?.data || error.message });
        }
      }

      // Create missing states
      for (const stateCheck of missingStates) {
        try {
          console.log(`Creating new state target for ${stateCheck.state}`);
          const createResponse = await axiosInstance.post(`/api/state-targets`, {
            state: stateCheck.state,
            ...updateData
          });
          console.log(`Successfully created ${stateCheck.state}:`, createResponse.data);
          results.push({ state: stateCheck.state, success: true, action: 'created' });
        } catch (error) {
          console.error(`Error creating ${stateCheck.state}:`, error.response?.data || error.message);
          results.push({ state: stateCheck.state, success: false, error: error.response?.data || error.message });
        }
      }

      // Check results
      const failedUpdates = results.filter(result => !result.success);
      
      if (failedUpdates.length > 0) {
        console.error("Some operations failed:", failedUpdates);
        toast.error(`Failed to process ${failedUpdates.length} states. Please check console for details.`);
      } else {
        console.log("All operations successful:", results);
        const successCount = selectedStates.length;
        if (successCount === 1) {
          toast.success('State target updated successfully!');
        } else {
          toast.success(`Successfully updated ${successCount} states!`);
        }
      }

      console.log('Bulk operation completed');

      // Trigger the parent component's update callback
      if (onUpdate) {
        console.log("Calling onUpdate callback");
        onUpdate();
      }

      onClose();
    } catch (error) {
      console.error('Error in bulk operation for state targets:', error);
      toast.error(`Error: ${error.message}`);
    }
  };

  return (
    <div className="fixed inset-0 backdrop-brightness-50 bg-opacity-50 z-40 flex justify-center items-center font-poppins">
      {/* --- FIX #1: Removed p-4, added overflow-hidden --- */}
      <div className="bg-white p-4 rounded-lg shadow-2xl w-[873px] overflow-hidden">
        
        {/* --- FIX #2: Created a padded header section --- */}
        <div className="flex justify-between items-start p-4">
          <h2 className="text-xl font-bold text-gray-800">
            {title}
          </h2>
          <button onClick={onClose} className="p-1 cursor-pointer">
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
                    onChange={(e) => {
                      const value = e.target.value;
                      // Only allow numbers and decimal point (no special characters)
                      if (value === '' || /^\d*\.?\d*$/.test(value)) {
                        setTarget(value);
                      }
                    }}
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
                        onChange={(e) =>{ if(e.target.value<=startDate){ 
                          setErr("Target date must be after start date");
                         }
                         else{
                          setErr("");
                         }
                          setTargetDate(e.target.value)}}
                        className="w-full pl-3 pr-2 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 appearance-none"
                    />
                    {err && <p className="text-red-500 text-sm mt-1">{err}</p>}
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
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ""); // Remove non-digits
                  setTargetUsers(value);
                }}
                inputMode="numeric"
                pattern="[0-9]*"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
            </div>
        </div>
        <div className="border-b border-gray-200 w-full mt-4"/>
        {/* --- FIX #5: Created a padded footer section for the buttons --- */}
        <div className="flex justify-end gap-4 p-4 bg-white">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={handleUpdate}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none cursor-pointer"
          >
            Update Details
          </button>
        </div>

      </div>
    </div>
  );
};

// Corrected typo in export name
export default BulkEditModal;