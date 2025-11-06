import React, { useState, useEffect, useRef } from "react";
import axiosInstance from "../../../config/axiosConfig";
import { Pencil, Eye, SquarePen } from "lucide-react"; // Assuming lucide-react is installed for the dropdown menu
import BulkEditModal from "./BulkEdit";
// import ViewDetailsModal from "./ViewDetailsModel";
import StatewiseViewModal from "./ViewDetailsModel";
import StateEdit from "./StateEdit";
import { toast } from 'react-toastify';
// --- HELPER COMPONENTS ---

// ProgressBar Component
export const ProgressBar = ({ percentage }) => {
  let barColorClass;
  if (percentage >= 70) {
    barColorClass = "bg-green-500"; // Green for >= 70%
  } else if (percentage >= 50) {
    barColorClass = "bg-blue-500"; // Blue for >= 50%
  } else {
    barColorClass = "bg-blue-300"; // Lighter blue for < 50%
  }

  return (
    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
      <div
        className={`h-1.5 rounded-full ${barColorClass}`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

// Icon Components (as defined in your original code)
export const UsersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2DC966"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const UserCheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2DC966"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <polyline points="16 11 18 13 22 9" />
  </svg>
);

export const UserXIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#EF4444"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="17" y1="8" x2="22" y2="13" />
    <line x1="22" y1="8" x2="17" y2="13" />
  </svg>
);

// Dropdown Menu for each row
function ThreeDotMenu({ onEditClick, onViewClick, isLastRow = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // This useEffect hook is for closing the dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 rounded-full hover:bg-gray-100 cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* The cx values are now the same, and cy values are different */}
          <circle cx="12" cy="12" r="1" />
          <circle cx="12" cy="5" r="1" />
          <circle cx="12" cy="19" r="1" />
        </svg>
      </button>
      {isOpen && (
        <div className={`absolute right-0 mt-2 w-102px h-72px bg-white z-10 shadow-lg rounded-md ${isLastRow ? 'bottom-full mb-2' : 'top-full mt-2'}`}>
          {/* --- CHANGE #2: The Edit button now calls the onEditClick function from props --- */}
          <button
            onClick={onEditClick}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
          >
            <SquarePen className="h-4 w-4 mr-2 text-gray-500" />
            Edit
          </button>
          <button
            onClick={onViewClick}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
          >
            <Eye className="h-4 w-4 mr-2 text-gray-500" />
            View
          </button>
        </div>
      )}
    </div>
  );
}

// --- MAIN COMPONENT ---
const StateRevenueTargets = ({ transactions }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingState, setEditingState] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [stateTargets, setStateTargets] = useState([]);
  const [hasInitialized, setHasInitialized] = useState(false);

  // Function to fetch state targets (can be called to refresh data)
  const fetchStateTargets = async () => {
    try {
      const response = await axiosInstance.get("/api/state-targets");
      const stateTargets = response.data;
      setStateTargets(stateTargets.data);
      // console.log("Fetched state targets:", stateTargets.data);
    } catch (error) {
      // console.error("Error fetching state targets:", error);
    }
  };

  useEffect(() => {
    fetchStateTargets();
  }, []);

  useEffect(() => {
    const createMissingStateTargets = async () => {
      try {
        // Only proceed if we have both transactions and state targets data
        if (!transactions || transactions.length === 0) {
          console.log("No transactions available");
          return;
        }

        // Wait for state targets to be fetched first
        if (stateTargets === null || stateTargets === undefined) {
          console.log("State targets not yet loaded");
          return;
        }

        // Prevent running multiple times during initialization
        if (hasInitialized) {
          return;
        }

        // console.log("State targets:", stateTargets);
        // console.log("Transactions:", transactions.length);

        const transactionStates = [...new Set(transactions.map((tx) => tx.state))].filter(Boolean);
        // console.log("Transaction states:", transactionStates);

        let hasCreatedNewTargets = false;

        for (const state of transactionStates) {
          const existingTarget = stateTargets.find((target) => target.state === state);
          if (!existingTarget) {
            // console.log(`Creating state target for ${state}`);
            try {
              const response = await axiosInstance.post("/api/state-targets", {
                state: state,
                target: 1000000, // Default target value
                targetDate: new Date(),
                startDate: new Date(),
                targetUsers: 1000, // Default target users
              });
              // console.log(`Successfully created target for ${state}:`, response.data);
              hasCreatedNewTargets = true;
            } catch (postError) {
              if (postError.response?.status === 409) {
                // console.log(`State target already exists for ${state}`);
              } else {
                console.error(`Error creating state target for ${state}:`, postError);
              }
            }
          }
        }

        // Only refetch if we actually created new targets
        if (hasCreatedNewTargets) {
          // console.log("Refetching state targets after creating new ones");
          fetchStateTargets();
        }

        // Mark as initialized to prevent running again
        setHasInitialized(true);
      } catch (error) {
        console.error("Error creating missing state targets:", error);
      }
    };

    createMissingStateTargets();
  }, [transactions, stateTargets, hasInitialized]);

  useEffect(() => {
    const updateRevenueData = async () => {
      try {

        

        const transactionStates = [...new Set(transactions.map((tx) => tx.state))];
        
        const filteredStateTargets = stateTargets.filter((target) =>
          transactionStates.includes(target.state)
        );

        // Deduplicate state targets - keep only the latest entry for each state
        const uniqueStateTargets = {};
        filteredStateTargets.forEach((target) => {
          if (!uniqueStateTargets[target.state] || 
              new Date(target.createdAt || target.targetDate) > new Date(uniqueStateTargets[target.state].createdAt || uniqueStateTargets[target.state].targetDate)) {
            uniqueStateTargets[target.state] = target;
          }
        });
        const deduplicatedStateTargets = Object.values(uniqueStateTargets);
        // console.log("Deduplicated state targets:", deduplicatedStateTargets);

        const updatedRevenueData = deduplicatedStateTargets.map((target) => {
          const totalRevenue = transactions
            .filter((tx) => tx.state === target.state)
            .reduce((sum, tx) => {
              const amount = Number(tx.amount?.split("₹")[1]?.replace(/,/g, "") || 0);
              return sum + amount;
            }, 0);

          const progress = Math.min((totalRevenue / target.target) * 100, 100);
          return {
            id: target._id,
            state: target.state,
            target: target.target.toLocaleString(),
            targetDate: new Date(target.targetDate).toISOString(),
            currentRevenue: totalRevenue.toLocaleString(),
            progress: Math.round(progress),
            targetUsers: target.targetUsers.toLocaleString(),
            registeredUsers: transactions.filter((tx) => tx.state === target.state).length.toLocaleString(),
            nonRegisteredUsers: (target.targetUsers - transactions.filter((tx) => tx.state === target.state).length).toLocaleString(),
          };
        });

        setRevenueData(updatedRevenueData);
      } catch (error) {
        console.error("Error updating revenue data:", error);
      }
    };

    updateRevenueData();
  }, [transactions, stateTargets]);

  // --- CHANGE #2: Create a handler for the "Select All" checkbox ---
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      // If checked, select all rows by adding all their IDs to the state
      const allRowIds = revenueData.map((row) => row.id);
      setSelectedRows(allRowIds);
    } else {
      // If unchecked, clear the selection
      setSelectedRows([]);
    }
  };

  // --- CHANGE #3: Create a handler for individual row checkboxes ---
  const handleRowSelect = (e, rowId) => {
    if (e.target.checked) {
      // If a row is checked, add its ID to the existing array of selected rows
      setSelectedRows([...selectedRows, rowId]);
    } else {
      // If a row is unchecked, remove its ID from the array
      setSelectedRows(selectedRows.filter((id) => id !== rowId));
    }
  };

  const handleRowEdit = (stateData) => {
    console.log(stateData)
    setEditingState({ states: [stateData.state], rowData: stateData }); // Set the state to be edited as array for consistency
    setIsModalOpen(true); // Open the modal
  };

  const handleCloseModal = (shouldRefresh = false) => {
    setIsModalOpen(false);
    setEditingState(null); // Clear the editing state when modal closes
    
    // Refresh data if the modal was closed after a successful update
    if (shouldRefresh) {
      fetchStateTargets();
    }
  };
  const handleBulkEdit = () => {


          const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const Analytics = subAdminData.moduleAccess.analytics;

                            
             // Example usage
             if (Analytics.view && Analytics.edit) {
                // Both view and edit are true → allow action
                 if (selectedRows.length === 0) {
                  console.warn("No states selected for bulk edit.");
                  return;
                  }

                  const selectedStates = revenueData
                    .filter((row) => selectedRows.includes(row.id))
                    .map((row) => row.state);

                  setEditingState({ states: selectedStates }); // Pass selected states to the modal
                  setIsModalOpen(true);
                } else if (Analytics.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
                if (selectedRows.length === 0) {
                  toast.warn("No states selected for bulk edit.");
                  console.warn("No states selected for bulk edit.");
                  return;
                }

                const selectedStates = revenueData
      .filter((row) => selectedRows.includes(row.id))
      .map((row) => row.state);

    setEditingState({ states: selectedStates }); // Pass selected states to the modal
    setIsModalOpen(true);
     setSelectedRows([]);
            }


    

    
    // console.log("Bulk editing states:", selectedStates);
  };
  // const handleStateEdit = () => {
  //   // Implementation here
  // };

  // --- CHANGE #5: Add handlers for the View Modal ---
  const handleRowView = (rowData) => {
    setEditingState(rowData); // Set the selected row data for viewing
    setIsViewModalOpen(true);
  };
  const handleCloseViewModal = () => {
    setIsViewModalOpen(false);
    setEditingState(null); // Clear the selected row data when modal closes
  };

  const modalTitle = editingState?.states
    ? editingState.states.length === 1 
      ? `Edit ${editingState.states[0]}` // Single state edit
      : `Bulk Edit – ${editingState.states.join(", ")}` // Multiple states bulk edit
    : "Edit State";

  // const modalStates = editingState
  //   ? revenueData.filter((row) => row.state === editingState)
  //   : [];

  return (
    <div className="bg-white px-8 pt-5 font-poppins rounded-2xl shadow-xl border border-gray-100">
      <BulkEditModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onUpdate={() => fetchStateTargets()} // Use onUpdate prop that the modal expects
        title={modalTitle}
        selectedStates={editingState?.states || []} // Pass selected states to the modal
        rowData={editingState?.rowData} // Pass individual row data if available
      />
      <StatewiseViewModal
        isOpen={isViewModalOpen}
        onClose={handleCloseViewModal}
        data={revenueData}
        selectedRowData={editingState} // Pass the selected row data
        onDataUpdate={() => fetchStateTargets()} // Add refresh callback
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#2F58C5] rounded-lg flex items-center justify-center">
            {/* Placeholder for Stairs.png */}
            <svg
              width="29"
              height="29"
              viewBox="0 0 29 29"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.01343 22.8561H7.26679V18.6014C7.26679 18.0816 7.68971 17.6586 8.2105 17.6586H12.4639V13.4039C12.4639 12.8817 12.8868 12.4574 13.4076 12.4574H17.6609V8.20394C17.6609 7.68177 18.0839 7.25872 18.6059 7.25872H22.858V3.00523C22.858 2.48306 23.2809 2.06001 23.8029 2.06001H28.0563C28.5759 2.06001 29 2.48306 29 3.00523V28.0548C29 28.5769 28.5771 29 28.0551 29H3.01343C2.88925 29.0003 2.76623 28.9761 2.65145 28.9287C2.53666 28.8813 2.43236 28.8117 2.34456 28.7239C2.25675 28.636 2.18716 28.5317 2.13978 28.4169C2.09241 28.3021 2.06819 28.179 2.06851 28.0548V23.8001C2.06851 23.2803 2.49143 22.8561 3.01343 22.8561ZM0.207661 19.248C0.0746956 19.115 0 18.9345 0 18.7464C0 18.5583 0.0746956 18.3778 0.207661 18.2448L18.2482 0.198577C18.382 0.069596 18.5611 -0.0016967 18.7469 3.06727e-05C18.9327 0.00175805 19.1105 0.0763676 19.2419 0.207814C19.3733 0.33926 19.4479 0.517042 19.4496 0.702927C19.4513 0.888811 19.38 1.06795 19.2511 1.20182L1.21058 19.248C0.932666 19.526 0.48558 19.526 0.207661 19.248Z"
                fill="white"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              State-wise Revenue Targets
            </h2>
            <p className="text-md text-gray-500 mt-1">
              Track progress against annual revenue targets by state
            </p>
          </div>
        </div>
        <button
          onClick={handleBulkEdit}
          className="flex items-center gap-2 text-md font-semibold text-gray-800 cursor-pointer"
        >
          {/* Placeholder for Edit.png */}
          <SquarePen className="h-4 w-4 mr-2 text-gray-500"/>
          Edit
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-8 ">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#F9FAFB] text-gray-500">
              <th className="p-3 text-left w-10">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 cursor-pointer"
                  onChange={handleSelectAll}
                  checked={
                    selectedRows.length === revenueData.length &&
                    revenueData.length > 0
                  }
                />
              </th>
              <th className="p-3 text-centre font-medium">S. No.</th>
              <th className="p-3 text-centre font-medium">State</th>
              <th className="p-3 text-centre font-medium">Target(₹)</th>
              <th className="p-3 text-centre font-medium">Target Date</th>
              <th className="p-3 text-centre font-medium">Current Revenue</th>
              <th className="p-3 text-centre font-medium w-40">Progress</th>
              <th className="p-3 text-centre font-medium">Target Users</th>
              <th className="p-3 text-centre font-medium">Registered Users</th>
              <th className="p-3 text-centre font-medium">
                Remaining Users
              </th>
              <th className="p-3 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {revenueData.map((row, index) => (
              <tr key={row.id} className="border-b border-gray-100">
                <td className="p-3">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 cursor-pointer"
                    checked={selectedRows.includes(row.id)}
                    onChange={(e) => handleRowSelect(e, row.id)}
                  />
                </td>
                <td className="p-3 text-gray-700 text-center">{index + 1}.</td>
                <td className="p-3 text-center font-medium text-gray-900">
                  {row.state}
                </td>
                <td className="p-3 text-center text-gray-700 text-nowrap">
                  ₹ {row.target}
                </td>
                <td className="p-3 text-gray-700 text-center">
                  {new Date(row.targetDate).toLocaleDateString("en-IN")}
                </td>
                <td className="p-3 text-gray-700 text-center">
                  ₹ {row.currentRevenue}
                </td>
                <td className="p-3">
                  <div>
                    <span className="font-medium text-gray-700">
                      {row.progress}%
                    </span>
                    <ProgressBar percentage={row.progress} />
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex text-center justify-center items-center">
                    <UsersIcon />
                    <span className="ml-2 font-medium text-gray-900">
                      {row.targetUsers}
                    </span>
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center text-center justify-center">
                    <UserCheckIcon />
                    <span className="ml-2 font-medium text-gray-900">
                      {row.registeredUsers}
                    </span>
                  </div>
                </td>
                <td className="p-3 text-center">
                  <div className="flex items-center text-center justify-center">
                    <UserXIcon />
                    <span className="ml-2 font-medium  text-gray-900">
                      {row.nonRegisteredUsers}
                    </span>
                  </div>
                </td>
                <td className="p-3 text-right">
                  <ThreeDotMenu
                    onEditClick={() => { 

                      const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                        if (subAdminData && subAdminData.moduleAccess) {
                            // Extract ticketsRaised module
                            const Analytics = subAdminData.moduleAccess.analytics;

                                        
                        // Example usage
                        if (Analytics.view && Analytics.edit) {
                            // Both view and edit are true → allow action
                            handleRowEdit(row)
                            } else if (Analytics.view) {
                                // Only view is true → deny edit
                                toast.error("Access Denied");
                            } else {
                                // Neither view nor edit → deny access
                                toast.error("Access Denied");
                            }
                        }else{
                            handleRowEdit(row)
                        }
                      
                    }}
                    onViewClick={() => { 

                      const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                      if (subAdminData && subAdminData.moduleAccess) {
                          // Extract ticketsRaised module
                          const Analytics = subAdminData.moduleAccess.analytics;

                                      
                      // Example usage
                      if (Analytics.view && Analytics.edit) {
                          // Both view and edit are true → allow action
                          handleRowView(row)
                          } else if (Analytics.view) {
                              // Only view is true → deny edit
                              toast.error("Access Denied");
                          } else {
                              // Neither view nor edit → deny access
                              toast.error("Access Denied");
                          }
                      }else{
                          handleRowView(row)
                      }
                      
                      }}
                    isLastRow={index === revenueData.length - 1}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StateRevenueTargets;
