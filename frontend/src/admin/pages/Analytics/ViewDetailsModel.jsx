import React, { useState, useEffect, useRef } from "react";
import { toast } from 'react-toastify';

// IST timezone helper functions to avoid UTC conversion bugs
const getCurrentISTDate = () => {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
  const istTime = new Date(now.getTime() + istOffset);
  return istTime.toISOString().split('T')[0]; // YYYY-MM-DD format for input
};

const getISTDateString = (daysOffset = 0, monthOffset = 0, yearOffset = 0) => {
  const now = new Date();
  now.setDate(now.getDate() + daysOffset);
  now.setMonth(now.getMonth() + monthOffset);
  now.setFullYear(now.getFullYear() + yearOffset);
  const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
  const istTime = new Date(now.getTime() + istOffset);
  return istTime.toISOString().split('T')[0]; // YYYY-MM-DD format for input
};
// We will reuse the helper components by importing them
import {
  ProgressBar,
  UsersIcon,
  UserCheckIcon,
  UserXIcon,
} from "./StateRevenueTable";
// Import BulkEditModal (adjust path as needed)
import BulkEditModal from "./BulkEdit";
// Helper icons updated for the new design
const FilterIcon = () => (
  <svg
    width="20"
    height="9"
    viewBox="0 0 20 9"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M19 1.58824H1C0.734784 1.58824 0.48043 1.50457 0.292893 1.35564C0.105357 1.20672 0 1.00473 0 0.794118C0 0.583505 0.105357 0.381518 0.292893 0.232592C0.48043 0.0836656 0.734784 0 1 0H19C19.2652 0 19.5196 0.0836656 19.7071 0.232592C19.8946 0.381518 20 0.583505 20 0.794118C20 1.00473 19.8946 1.20672 19.7071 1.35564C19.5196 1.50457 19.2652 1.58824 19 1.58824ZM15.6667 5.29412H4.33333C4.06812 5.29412 3.81376 5.21045 3.62623 5.06153C3.43869 4.9126 3.33333 4.71061 3.33333 4.5C3.33333 4.28939 3.43869 4.0874 3.62623 3.93847C3.81376 3.78955 4.06812 3.70588 4.33333 3.70588H15.6667C15.9319 3.70588 16.1862 3.78955 16.3738 3.93847C16.5613 4.0874 16.6667 4.28939 16.6667 4.5C16.6667 4.71061 16.5613 4.9126 16.3738 5.06153C16.1862 5.21045 15.9319 5.29412 15.6667 5.29412ZM11.6667 9H8.33333C8.06812 9 7.81376 8.91633 7.62623 8.76741C7.43869 8.61848 7.33333 8.4165 7.33333 8.20588C7.33333 7.99527 7.43869 7.79328 7.62623 7.64436C7.81376 7.49543 8.06812 7.41177 8.33333 7.41177H11.6667C11.9319 7.41177 12.1862 7.49543 12.3738 7.64436C12.5613 7.79328 12.6667 7.99527 12.6667 8.20588C12.6667 8.4165 12.5613 8.61848 12.3738 8.76741C12.1862 8.91633 11.9319 9 11.6667 9Z"
      fill="black"
    />
  </svg>
);
const CloseIcon = () => (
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
    className="h-6 w-6 text-gray-500"
  >
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);
const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const StatewiseViewModal = ({ isOpen, onClose, data = [], onDataUpdate }) => {
  const [bulkEditOpen, setBulkEditOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [filterCriteria, setFilterCriteria] = useState({
    searchTerm: "",
    dateRange: { from: "", to: "" }
  });

  // Initialize filtered data when data changes
  useEffect(() => {
    setFilteredData(data);
  }, [data]);

  // Update filtered data when filter criteria changes
  useEffect(() => {
    // console.log('useEffect triggered with:', { data, filterCriteria });
    
    if (!data || data.length === 0) {
      console.log('No data available');
      setFilteredData([]);
      return;
    }

    let filtered = [...data];
    // console.log('Starting with data:', filtered);

    // Apply search filter (by state name)
    if (filterCriteria.searchTerm && filterCriteria.searchTerm.trim() !== "") {
      // console.log('Applying search filter for:', filterCriteria.searchTerm);
      filtered = filtered.filter(row => {
        const stateName = row.state || "";
        const matches = stateName.toLowerCase().includes(filterCriteria.searchTerm.toLowerCase());
        // console.log(`Checking ${stateName} against ${filterCriteria.searchTerm}: ${matches}`);
        return matches;
      });
      // console.log('After search filter:', filtered);
    }

    // Apply date filter (by target date) - only if both dates are provided
    if (filterCriteria.dateRange.from && filterCriteria.dateRange.to) {
      // console.log('Applying date filter:', filterCriteria.dateRange);
      const fromDate = new Date(filterCriteria.dateRange.from);
      const toDate = new Date(filterCriteria.dateRange.to);
      // console.log(`Filtering dates between ${fromDate} and ${toDate}`);
      filtered = filtered.filter(row => {
        // console.log('Checking row:',"",row.targetDate)
        if (!row.targetDate) return false;
        const targetDate = new Date(row.targetDate);
        const inRange = targetDate >= fromDate && targetDate <= toDate;
        // console.log(`Date ${targetDate} in range ${fromDate} - ${toDate}: ${inRange}`);
        return inRange;
      });
      // console.log('After date filter:', filtered);
    }

    // console.log('Final filtered data:', filtered);
    setFilteredData(filtered);
  }, [data, filterCriteria]);

  // Handle filter updates from FilterDropdown
  const handleFilter = (newFilterCriteria) => {
    // console.log('New filter criteria received:', newFilterCriteria);
    setFilterCriteria(newFilterCriteria);
  };

  if (!isOpen) {
    return null;
  }

  // Consolidate data by state
  const consolidatedData = data.reduce((acc, row) => {
    if (!acc[row.state]) {
      acc[row.state] = {
        state: row.state,
        target: row.target,
        targetDate: row.targetDate,
        currentRevenue: 0,
        progress: 0,
        targetUsers: row.targetUsers,
        registeredUsers: 0,
        nonRegisteredUsers: Number(row.targetUsers), // Initialize with targetUsers
      };
    }
    acc[row.state].currentRevenue += Number(row.currentRevenue.replace(/,/g, ""));
    acc[row.state].registeredUsers += Number(row.registeredUsers.replace(/,/g, ""));
    // const targetUsers = Number(acc[row.state].targetUsers) || 0;
    // console.log("Target Users:", targetUsers);
    // const registeredUsers = Number(acc[row.state].registeredUsers) || 0;
    // console.log("Registered Users: ", registeredUsers);
    // acc[row.state].nonRegisteredUsers = Number(row.targetUsers);
    acc[row.state].nonRegisteredUsers -= Number(row.registeredUsers.replace(/,/g, "")).toString();

    const currentRevenue = Number(acc[row.state].currentRevenue) || 0;
    const target = Number(acc[row.state].target) || 0;
    acc[row.state].progress = target > 0 ? Math.min((currentRevenue / target) * 100, 100) : 0;
    return acc;
  }, {});

  const displayData = Object.values(consolidatedData);

  // console.log("Consolidated Data for View:", displayData);
  return (
    <div className="fixed inset-0 backdrop-brightness-50 bg-opacity-70 z-40 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-2xl  w-[1218px] h-[532px] flex flex-col">
        {/* Modal Header */}
        <div className="flex justify-between items-center pb-4 pt-4 px-4 flex-shrink-0">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              State-wise Revenue Targets
            </h2>
            {(filterCriteria.searchTerm || (filterCriteria.dateRange.from && filterCriteria.dateRange.to)) && (
              <p className="text-sm text-gray-500 mt-1">
                Showing {filteredData.length} of {data.length} results
                {filterCriteria.searchTerm && ` • Search: "${filterCriteria.searchTerm}"`}
                {filterCriteria.dateRange.from && filterCriteria.dateRange.to && 
                  ` • Date: ${new Date(filterCriteria.dateRange.from).toLocaleDateString("en-IN")} to ${new Date(filterCriteria.dateRange.to).toLocaleDateString("en-IN")}`}
              </p>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-8 text-sm font-medium text-gray-800 text-bold border border-gray-200 rounded-lg p-1 m-1 hover:bg-gray-100"
              >
                <FilterIcon />
                <span>Filter</span>
              </button>
              <FilterDropdown
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                onFilter={handleFilter}
              />
            </div>
            <button onClick={onClose} className="p-1 cursor-pointer">
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* --- SCROLLABLE TABLE CONTAINER ---
            This div grows to fill space and enables vertical scrolling.
        */}
        <div className="border-1 border-gray-100 " />
        <div className="flex-1 overflow-y-auto overflow-x-auto max-h-full ">
          <table className="w-full text-sm ">
            {/* --- STICKY HEADER ---
                'sticky top-0' makes the header stay fixed at the top during scroll.
                'bg-white' prevents the scrolling content from showing through it.
            */}
            <thead className="sticky top-0 bg-white z-10">
              <tr>
                <th></th>
                <th className="p-4 font-normal text-gray-500  whitespace-nowrap">
                  S. No.
                </th>
                <th className="p-4 font-normal text-gray-500 ">State</th>
                <th className="p-4 font-normal text-gray-500 ">Target(₹)</th>
                <th className="p-4 font-normal text-gray-500  whitespace-nowrap">
                  Target Date
                </th>
                <th className="p-4 font-normal text-gray-500  whitespace-nowrap">
                  Current Revenue
                </th>
                <th className="p-4 font-normal text-gray-500  w-40">
                  Progress
                </th>
                <th className="p-4 font-normal text-gray-500  whitespace-nowrap">
                  Target Users
                </th>
                <th className="p-4 font-normal text-gray-500  whitespace-nowrap">
                  Registered Users
                </th>
                <th className="p-4 font-normal text-gray-500  whitespace-nowrap">
                  Non-registered Users
                </th>
                <th className="p-4 font-normal text-gray-500  "></th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, index) => (
                <tr key={index} className="border border-gray-100">
                  <td className="p-3">
                    {/* <input
                      type="checkbox"
                      className="rounded border-gray-300"
                    /> */}
                  </td>
                  <td className="p-4 text-gray-800 text-center">
                    {index + 1}.
                  </td>
                  <td className="p-4 font-medium text-gray-700  text-center">
                    {row.state}
                  </td>
                  <td className="p-4 text-gray-800 text-center">
                    ₹ {row.target}
                  </td>
                  <td className="p-4 text-gray-800 text-center">
                    {new Date(row.targetDate).toLocaleDateString("en-IN")}
                  </td>
                  <td className="p-4 text-gray-800 text-center">
                    ₹ {row.currentRevenue}
                  </td>
                  <td className="p-4">
                    {/* The progress bar is now the only element in this cell */}
                    <div>
                      <span className="font-medium text-gray-700">
                        {row.progress.toFixed(0)}%
                      </span>
                      <ProgressBar percentage={row.progress} />
                    </div>
                  </td>
                  <td className="p-4 font-medium text-gray-800 text-center">
                    <div className="flex text-center justify-center items-center">
                      <UsersIcon />
                      <span className="ml-2 font-medium text-gray-900">
                        {row.targetUsers}
                      </span>
                    </div>
                  </td>
                  {/* --- STYLE CHANGE: User numbers are now red --- */}
                  <td className="p-4 font-medium text-red-600 text-center">
                    <div className="flex items-center text-center justify-center">
                      <UserCheckIcon />
                      <span className="ml-2 font-medium text-gray-900">
                        {row.registeredUsers}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 font-medium text-red-600 text-center">
                    <div className="flex items-center text-center justify-center">
                      <UserXIcon />
                      <span className="ml-2 font-medium  text-gray-900">
                        {row.nonRegisteredUsers}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-500">
                    <button
                      onClick={() => {
                       
                        
                        const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                        if (subAdminData && subAdminData.moduleAccess) {
                            // Extract ticketsRaised module
                            const Analytics = subAdminData.moduleAccess.analytics;

                                        
                        // Example usage
                        if (Analytics.view && Analytics.edit) {
                            // Both view and edit are true → allow action
                              setEditRow(row);
                              setBulkEditOpen(true); // Reuse the modal logic from the revenue table's three dots edit button
                            } else if (Analytics.view) {
                                // Only view is true → deny edit
                                toast.error("Access Denied");
                            } else {
                                // Neither view nor edit → deny access
                                toast.error("Access Denied");
                            }
                        }else{
                            setEditRow(row);
                            setBulkEditOpen(true); // Reuse the modal logic from the revenue table's three dots edit button
                        }


                        
                      }}
                      className="cursor-pointer"
                    >
                      <EditIcon />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* BulkEditModal */}
      {bulkEditOpen && (
        <BulkEditModal
          isOpen={bulkEditOpen}
          onClose={() => setBulkEditOpen(false)}
          onUpdate={() => {
            // Trigger refresh of the parent component
            // console.log("Refreshing data after edit in ViewDetailsModel");
            if (onDataUpdate) {
              onDataUpdate();
            }
          }}
          title={`Edit State – ${editRow?.state}`}
          selectedStates={editRow ? [editRow.state] : []}
          rowData={editRow} // Pass the row data for proper form initialization
        />
      )}
    </div>
  );
};

export default StatewiseViewModal;

// Model for the filter option in the View Details Modal

// --- New Icon Components for the Filter Dropdown ---
const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-400"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const FilterDropdown = ({ isOpen, onClose, onFilter }) => {
  const dropdownRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const clearFilters = () => {
    setSearchTerm("");
    setDateRange({ from: "", to: "" });
    if (onFilter) {
      onFilter({ searchTerm: "", dateRange: { from: "", to: "" } });
    }
  };

  const handlePresetClick = (period) => {
    let from, to;

    switch (period) {
      case "Today":
        from = to = getCurrentISTDate();
        break;
      case "Weekly":
        from = getISTDateString(-7, 0, 0);
        to = getCurrentISTDate();
        break;
      case "Monthly":
        from = getISTDateString(0, -1, 0);
        to = getCurrentISTDate();
        break;
      case "Yearly":
        from = getISTDateString(0, 0, -1);
        to = getCurrentISTDate();
        break;
      default:
        return;
    }

    const newDateRange = { from, to };
    setDateRange(newDateRange);
    if (onFilter) {
      onFilter({ searchTerm, dateRange: newDateRange });
    }
  };

  const handleSearchChange = (event) => {
    const newSearchTerm = event.target.value;
    // console.log('Search term changed:', newSearchTerm);
    setSearchTerm(newSearchTerm);
    if (onFilter) {
      // console.log('Calling onFilter with search term:', newSearchTerm);
      onFilter({ searchTerm: newSearchTerm, dateRange });
    }
  };

  const handleDateChange = (field, value) => {
    const newDateRange = { ...dateRange, [field]: value };
    setDateRange(newDateRange);
    if (onFilter) {
      onFilter({ searchTerm, dateRange: newDateRange });
    }
  };

  const DateInput = ({ label, value, field }) => {
    const inputRef = React.useRef(null);
    
    const handleIconClick = () => {
      if (inputRef.current) {
        inputRef.current.showPicker();
      }
    };

    return (
      <div className="flex-1 min-w-0">
        <label className="text-xs text-gray-500 font-medium block mb-1">{label}</label>
        <div className="relative">
          <div 
            className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer z-10"
            onClick={handleIconClick}
          >
            <CalendarIcon />
          </div>
          <input
            ref={inputRef}
            type="date"
            value={value}
            onChange={(e) => handleDateChange(field, e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-[13px] min-w-0 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-2 [&::-webkit-calendar-picker-indicator]:w-4 [&::-webkit-calendar-picker-indicator]:h-4 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
          />
        </div>
      </div>
    );
  };

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full right-0 w-[350px] bg-white rounded-lg shadow-xl z-30 p-4 font-poppins border"
    >
      {/* Top Section: Data Type and Search */}
      <div className="flex items-center gap-2 mb-4">
        <button className="flex items-center gap-2 bg-[#2563EB] text-white font-semibold px-4 py-2 rounded-md">
          <CalendarIcon />
          <span>Any Date</span>
        </button>
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder="Tamil Nadu"
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border text-gray-500 text-bold border-gray-300 rounded-md"
          />
        </div>
      </div>

      {/* Date Range Section */}
      <div className="flex items-end gap-2 mb-4">
        <DateInput label="From" value={dateRange.from} field="from" />
        <span className="text-gray-400 pb-2">-</span>
        <DateInput label="To" value={dateRange.to} field="to" />
      </div>

      {/* Preset Buttons Section */}
      <div className="flex flex-col gap-1">
        {["Today", "Weekly", "Monthly", "Yearly"].map((period) => (
          <button
            key={period}
            onClick={() => handlePresetClick(period)}
            className="w-full text-center py-2 border border-gray-300 rounded-md hover:bg-gray-100 text-sm"
          >
            {period}
          </button>
        ))}
        <button
          onClick={clearFilters}
          className="w-full text-center py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 text-sm mt-2"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};
