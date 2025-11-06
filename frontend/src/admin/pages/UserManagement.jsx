import React, { useState, useMemo, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

import { useOutletContext } from "react-router-dom";
import { userManagementAPI } from "../../services/userManagementAPI";
import { filterOptions } from "./notifications/dummyData";
import Highlights from "../../assets/TicketManagement/heighlight.svg";
import add from "../../assets/card_icon/add_user.svg";
import grad from "../../assets/card_icon/grad_cap.svg";
import loc_pin from "../../assets/card_icon/loc.svg";
import not_regis from "../../assets/card_icon/not_reg.svg";
import user from "../../assets/card_icon/user.svg";
import UserIco from "../../assets/small_icon/user_ico.svg";
import UserIco2 from "../../assets/small_icon/user_ico2.svg";
import AddIco from "../../assets/small_icon/add_ico.svg";
import AddIco2 from "../../assets/small_icon/add_ico2.svg";
import GradIco from "../../assets/small_icon/grad_ico.svg";
``;
import GradIco2 from "../../assets/small_icon/grad_ico2.svg";
import NotIco from "../../assets/small_icon/not_ico.svg";
import NotIco2 from "../../assets/small_icon/not_ico2.svg";
import LocIco from "../../assets/small_icon/loc_pin.svg";
import LocIco2 from "../../assets/small_icon/loc_pin2.svg";
import {
  Search,
  Filter,
  Download,
  ChevronDown,
  MoreHorizontal,
  Edit,
  Trash2,
  Ban,
  MoreVertical,
  ListFilter,
  ChartCandlestick,
  CandlestickChart,
  AlertTriangle,
} from "lucide-react";
import { toast } from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import UserProfile from "./Userprofile";
// Helper to get unique ID for any row
const getRowId = (row) => {
  // For state data
  if (row.state) {
    return `state-${row.state}`;
  }
  // For user data with _id
  if (row._id) {
    return row._id;
  }
  // For user data with id
  if (row.id) {
    return row.id;
  }
  // Fallback: create a unique ID based on available data
  if (row.email) {
    return `email-${row.email}`;
  }
  if (row.name && row.phone) {
    return `user-${row.name}-${row.phone}`;
  }
  // Last resort: use index (not ideal but prevents errors)
  return `fallback-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const UserManagement = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [showActionDropdown, setShowActionDropdown] = useState(false);
  const actionDropdownRef = useRef(null);
  
  // Refs for dropdown positioning
  const yearButtonRef = useRef(null);
  const birthStateButtonRef = useRef(null);
  const collegeStateButtonRef = useRef(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  
  const [trasfer , setTraster] = useState(false)
   const [deleting, setDeleting] = useState(false);
   const [showDeleteModal, setShowDeleteModal] = useState(false);
   const [userToDelete, setUserToDelete] = useState(null);
   const [selectedUserData, setSelectedUserData] = useState(null);
   const [loadingUserData, setLoadingUserData] = useState(false);
   const { setShowTopbar } = useOutletContext();
  // Close action dropdown when clicking outside
  useEffect(() => {
    if (!showActionDropdown) return;
    function handleClickOutside(event) {
      if (
        actionDropdownRef.current &&
        !actionDropdownRef.current.contains(event.target)
      ) {
        setShowActionDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showActionDropdown]);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const filterDropdownRef = useRef(null);
  // Close filter dropdown when clicking outside
  useEffect(() => {
    if (!showFilterDropdown) return;
    function handleClickOutside(event) {
      if (
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(event.target)
      ) {
        setShowFilterDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showFilterDropdown]);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(5);
  const [filterColumns, setFilterColumns] = useState({
    name: true,
    email: true,
    contact: true,
    msId: true,
    passingYear: true,
    collegeState: true,
    birthState: true,
    status: true,
    totalUsers: true,
    registered: true,
    nonRegistered: true,
    expired: true,
    registrationId: true,
    startDate: true,
    endDate: true,
  });
  const [selectAll, setSelectAll] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiData, setApiData] = useState({
    allUsers: [],
    registeredUsers: [],
    nonRegisteredUsers: [],
    expiredUsers: [],
    usersByState: {},
  });

  // New filter states
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedBirthState, setSelectedBirthState] = useState('');
  const [selectedCollegeState, setSelectedCollegeState] = useState('');
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [showMonthFilter, setShowMonthFilter] = useState(false);
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [showBirthStateDropdown, setShowBirthStateDropdown] = useState(false);
  const [showCollegeStateDropdown, setShowCollegeStateDropdown] = useState(false);
  
  // Separate state for registered table dropdowns
  const [showYearDropdownRegistered, setShowYearDropdownRegistered] = useState(false);
  const [showBirthStateDropdownRegistered, setShowBirthStateDropdownRegistered] = useState(false);
  
  // Separate state for non-registered table dropdowns
  const [showYearDropdownNonRegistered, setShowYearDropdownNonRegistered] = useState(false);
  const [showBirthStateDropdownNonRegistered, setShowBirthStateDropdownNonRegistered] = useState(false);

  // Filter options
  const months = useMemo(() => [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ], []);

  // Fetch data based on active tab
  // Loading few data first, then secondary data
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      try {
        // Loading few data first for fast fetching
        const [allUsersRes, stateRes , collageStateRes] = await Promise.all([
          userManagementAPI.getAllUsers(),
          userManagementAPI.getUsersByState(),
          userManagementAPI.getUsersByCollegeState(),
        ]);

       
        
     
        

        setApiData((prev) => {
  const collegeStates =
    collageStateRes?.data?.collegeStates && typeof collageStateRes.data.collegeStates === "object"
      ? collageStateRes.data.collegeStates
      : {};

  // ✅ Filter out "Unknown" safely
  const filteredCollegeStates = Object.fromEntries(
    Object.entries(collegeStates).filter(([key]) => key !== "Unknown")
  );

  return {
    ...prev,
    allUsers: allUsersRes?.data?.users || [],
    usersByState: stateRes?.data?.states || {},
    usersByCollegeState: filteredCollegeStates,
  };
});

        // loading secondary data in background
        Promise.all([
          userManagementAPI.getRegisteredUsers(),
          userManagementAPI.getNonRegisteredUsers(),
          userManagementAPI.getExpiredUsers(),
        ]).then(([registeredRes, nonRegisteredRes, expiredRes]) => {
          setApiData((prev) => ({
            ...prev,
            registeredUsers: registeredRes.data.users || [],
            nonRegisteredUsers: nonRegisteredRes.data.users || [],
            expiredUsers: expiredRes.data.users || [],
          }));
        });
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to fetch data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  console.log(apiData);
  

  const cardCounts = useMemo(() => {
    const allUsersCount = apiData.allUsers.length;
    const registeredUsersCount = apiData.registeredUsers.length;
    const nonRegisteredUsersCount = apiData.nonRegisteredUsers.length;
    const expiredUsersCount = apiData.expiredUsers.length;

    // Count unique states from usersByState
    const statesCount = Object.keys(apiData.usersByState).length;
  const collegestatesCount = Object.keys(apiData.usersByCollegeState ?? {}).length;

    return {
      allUsers: allUsersCount,
      registered: registeredUsersCount,
      nonRegistered: nonRegisteredUsersCount,
      expired: expiredUsersCount,
      collegeStates:  collegestatesCount,
      birthStates: statesCount, 
    };
  }, [apiData]);

  const tabs = [
    {
      id: "all",
      label: "All Users",
      icon: UserIco,
      iconWhite: UserIco2,
      color: "bg-blue-600",
      lightColor: "bg-blue-100",
    },
    {
      id: "registered",
      label: "Registered",
      icon: AddIco,
      iconWhite: AddIco2,
      color: "bg-green-600",
      lightColor: "bg-green-100",
    },
    {
      id: "nonRegistered",
      label: "Non-Registered",
      icon: NotIco,
      iconWhite: NotIco2,
      color: "bg-red-400",
      lightColor: "bg-red-100",
    },
    {
      id: "expired",
      label: "Expired",
      icon: NotIco,
      iconWhite: NotIco2,
      color: "bg-yellow-600",
      lightColor: "bg-yellow-100",
    },
    {
      id: "collegeState",
      label: "College State",
      icon: GradIco,
      iconWhite: GradIco2,
      color: "bg-purple-500",
      lightColor: "bg-purple-100",
    },
    {
      id: "birthState",
      label: "Birthplace State",
      icon: LocIco,
      iconWhite: LocIco2,
      color: "bg-orange-400",
      lightColor: "bg-orange-100",
    },
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click is inside any dropdown
      if (!event.target.closest('.dropdown-container')) {
        setShowYearDropdown(false);
        setShowBirthStateDropdown(false);
        setShowCollegeStateDropdown(false);
        setShowYearDropdownRegistered(false);
        setShowBirthStateDropdownRegistered(false);
        setShowYearDropdownNonRegistered(false);
        setShowBirthStateDropdownNonRegistered(false);
        setShowDateFilter(false);
        setShowMonthFilter(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // Calculate dropdown position relative to button
  const calculateDropdownPosition = (buttonRef) => {
    if (!buttonRef.current) return { top: 0, left: 0 };
    
    const rect = buttonRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
    
    return {
      top: rect.bottom + scrollTop + 4, // 4px margin below button
      left: rect.left + scrollLeft
    };
  };

  // Enhanced dropdown handlers with positioning
  const handleYearDropdownToggle = (e) => {
    e.stopPropagation();
    if (!showYearDropdown) {
      const position = calculateDropdownPosition(yearButtonRef);
      setDropdownPosition(position);
    }
    setShowYearDropdown(!showYearDropdown);
  };

  const handleBirthStateDropdownToggle = (e) => {
    e.stopPropagation();
    if (!showBirthStateDropdown) {
      const position = calculateDropdownPosition(birthStateButtonRef);
      setDropdownPosition(position);
    }
    setShowBirthStateDropdown(!showBirthStateDropdown);
  };

  const handleCollegeStateDropdownToggle = (e) => {
    e.stopPropagation();
    if (!showCollegeStateDropdown) {
      const position = calculateDropdownPosition(collegeStateButtonRef);
      setDropdownPosition(position);
    }
    setShowCollegeStateDropdown(!showCollegeStateDropdown);
  };

  const filteredData = useMemo(() => {
    const getCurrentData = () => {
      switch (activeTab) {
        case "all":
          return apiData.allUsers;
        case "registered":
          return apiData.registeredUsers;
        case "nonRegistered":
          return apiData.nonRegisteredUsers;
        case "expired":
          return apiData.expiredUsers;
        case "collegeState":
          return Object.entries(apiData.usersByCollegeState || {}).map(
            ([state, data], index) => ({
              id: index + 1,
              state,
              totalUsers: data.total,
              registered: data.registered,
              nonRegistered: data.nonRegistered,
            })
          );
        case "birthState":
          return Object.entries(apiData.usersByState || {}).map(
            ([state, data], index) => ({
              id: index + 1,
              state,
              totalUsers: data.total,
              registered: data.registered,
              nonRegistered: data.nonRegistered,
            })
          );
        default:
          return [];
      }
    };

    let data = getCurrentData();
    console.log('Initial data:', data.length);
    
    const term = searchTerm.toLowerCase();

    // Apply advanced filters first
    if (activeTab !== "collegeState" && activeTab !== "birthState") {
      // Apply date range filter
      if (dateRange.startDate || dateRange.endDate) {
        console.log('Applying date range filter:', dateRange);
        data = data.filter((user) => {
          const userDate = new Date(user.createdAt || user.registrationDate);
          // console.log('User date for filtering:', userDate.);
          // Normalize dates to avoid timezone issues
          const normalizeDate = (dateStr) => {
            const date = new Date(dateStr);
            return new Date(date.getFullYear(), date.getMonth(), date.getDate());
          };
          
          const normalizedUserDate = new Date(userDate.getFullYear(), userDate.getMonth(), userDate.getDate());
          const startDate = dateRange.startDate ? normalizeDate(dateRange.startDate) : null;
          const endDate = dateRange.endDate ? normalizeDate(dateRange.endDate) : null;
          
          console.log('User date:', normalizedUserDate, 'Range:', startDate, 'to', endDate);
          
          if (startDate && normalizedUserDate < startDate) return false;
          if (endDate && normalizedUserDate > endDate) return false;
          return true;
        });
        console.log('After date filter:', data.length);
      }

      // Apply monthly filter
      if (selectedMonth) {
        console.log('Applying monthly filter:', selectedMonth);
        data = data.filter((user) => {
          const userDate = new Date(user.createdAt || user.registrationDate);
          const userMonth = userDate.getMonth() + 1; // getMonth() returns 0-11
          const monthIndex = months.indexOf(selectedMonth) + 1; // Convert month name to number
          return userMonth === monthIndex;
        });
        console.log('After month filter:', data.length);
      }

      // Apply passing year filter
      if (selectedYear) {
        console.log('Applying year filter:', selectedYear);
        data = data.filter((user) => {
          return user.passingYear?.toString() === selectedYear;
        });
        console.log('After year filter:', data.length);
      }

      // Apply birth state filter
      if (selectedBirthState) {
        console.log('Applying birth state filter:', selectedBirthState);
        data = data.filter((user) => {
          return user.state === selectedBirthState;
        });
        console.log('After birth state filter:', data.length);
      }

      // Apply college state filter
      if (selectedCollegeState) {
        console.log('Applying college state filter:', selectedCollegeState);
        data = data.filter((user) => {
          return user.collageState === selectedCollegeState;
        });
        console.log('After college state filter:', data.length);
      }
    }

    // Apply search term filter
    if (!term) {
      console.log('Final filtered data:', data.length);
      return data;
    }

    if (activeTab === "collegeState" || activeTab === "birthState") {
      return data.filter((item) => {
        return (
          (filterColumns[
            activeTab === "collegeState" ? "collegeState" : "birthState"
          ] &&
            item.state?.toLowerCase().includes(term)) ||
          (filterColumns.totalUsers &&
            item.totalUsers?.toString().includes(term)) ||
          (filterColumns.registered &&
            item.registered?.toString().includes(term)) ||
          (filterColumns.nonRegistered &&
            item.nonRegistered?.toString().includes(term))
        );
      });
    }

    // Filter for user data
      return data.filter((user) => {
        return (
          (filterColumns.name && user.name?.toLowerCase().includes(term)) ||
          (filterColumns.email && user.email?.toLowerCase().includes(term)) ||
          (filterColumns.contact && user.phone?.toString().includes(term)) ||
          (filterColumns.msId && user.misId?.toString().toLowerCase().includes(term)) ||
          (filterColumns.passingYear && user.passingYear?.toString().includes(term)) ||
          (filterColumns.collegeState && user.collegeState?.toLowerCase().includes(term)) ||
          (filterColumns.birthState && user.state?.toLowerCase().includes(term)) ||
          (filterColumns.status && user.status?.toLowerCase().includes(term)) ||
          // (filterColumns.registrationId && user.registrationId?.toLowerCase().includes(term)) ||
          (filterColumns.startDate && user.startDate?.toString().includes(term)) ||
          (filterColumns.endDate && user.endDate?.toString().includes(term))
        );
      });
  }, [activeTab, searchTerm, filterColumns, apiData, dateRange, selectedMonth, selectedYear, selectedBirthState, selectedCollegeState, months]);

  //Deletion Handling
  const handleDeleteUser = async (user) => {
  const toastId = toast.loading("Deleting user...");

  try {
    const userId = user._id || user.id;
    await userManagementAPI.deleteUser(userId);

    setApiData((prev) => {
      const newData = { ...prev };

      // Remove from all users
      newData.allUsers = prev.allUsers.filter(
        (u) => u._id !== userId && u.id !== userId
      );

      // Remove from registered / nonRegistered as well
      newData.registeredUsers = prev.registeredUsers.filter(
        (u) => u._id !== userId && u.id !== userId
      );
      newData.nonRegisteredUsers = prev.nonRegisteredUsers.filter(
        (u) => u._id !== userId && u.id !== userId
      );

      return newData;
    });

    toast.update(toastId, {
      render: "User deleted successfully!",
      type: "success",
      isLoading: false,
      autoClose: 2000,
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    toast.update(toastId, {
      render: "Failed to delete user. Please try again.",
      type: "error",
      isLoading: false,
      autoClose: 2000,
    });
  }
};

// Modal handling functions
const openDeleteModal = (user) => {
  setUserToDelete(user);
  setShowDeleteModal(true);
};

const closeDeleteModal = () => {
  setShowDeleteModal(false);
  setUserToDelete(null);
};

const confirmDelete = async () => {
  if (userToDelete) {
    await handleDeleteUser(userToDelete);
    closeDeleteModal();
  }
};

// Function to fetch complete user data for profile modal
const fetchUserData = async (user) => {
  try {
    setLoadingUserData(true);
    
    const userId = user.id || user._id;
    console.log('Fetching complete profile for user ID:', userId);
    
    // Use single aggregated API call instead of multiple calls
    const response = await userManagementAPI.getCompleteUserProfile(userId);
    
    if (response.data.success) {
      const completeUserData = response.data.data;
      console.log('Fetched complete user data:', completeUserData);
      
      setSelectedUserData(completeUserData);
      return completeUserData;
    } else {
      throw new Error(response.data.message || 'Failed to fetch user data');
    }
  } catch (error) {
    console.error("Error fetching user data:", error);
    toast.error("Failed to fetch user details");
    return null;
  } finally {
    setLoadingUserData(false);
  }
};

// Function to handle view button click
const handleViewUser = async (user) => {
  // const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

  // if (subAdminData && subAdminData.moduleAccess) {
  //   const UserManagement = subAdminData.moduleAccess.userManagement;

  //   if (UserManagement.view && UserManagement.edit) {
  //     // Fetch user data and open modal
  //     const userData = await fetchUserData(user);
  //     if (userData) {
  //       setIsOpen(true);
  //       setShowTopbar(false);
  //     }
  //   } else if (UserManagement.view) {
  //     toast.error("Access Denied");
  //   } else {
  //     toast.error("Access Denied");
  //   }
  // } else {
    // No restrictions, fetch data and open modal
    const userData = await fetchUserData(user);
    if (userData) {
      setIsOpen(true);
      setShowTopbar(false);
    }
  // }
};

useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

//   useEffect(() => {
//   if (currentPage > totalPages) {
//     setCurrentPage(1);
//   }
// }, [filteredData, totalPages, currentPage]);

useEffect(() => {
  setCurrentPage(1);
}, [selectedYear, selectedBirthState, selectedCollegeState, dateRange, selectedMonth]);


  // Update the placeholder text based on active tab
  const getSearchPlaceholder = () => {
    switch (activeTab) {
      case "all":
        return "Search all users...";
      case "registered":
        return "Search registered users...";
      case "nonRegistered":
        return "Search non-registered users...";
      case "expired":
        return "Search expired users...";
      case "collegeState":
        return "Search college states...";
      case "birthState":
        return "Search user states...";
      default:
        return "Search...";
    }
  };



  const totalPages = Math.ceil(filteredData.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + entriesPerPage
  );

  const isAllOnPageSelected =
    paginatedData.length > 0 &&
    paginatedData.every((row) => selectedUsers.includes(getRowId(row)));

  // Select All for current page only
  const handleSelectAll = () => {
    if (isAllOnPageSelected) {
      // Deselect only current page's rows
      setSelectedUsers((prev) =>
        prev.filter((id) => !paginatedData.map(getRowId).includes(id))
      );
    } else {
      // Select all current page's rows
      setSelectedUsers((prev) => {
        const pageIds = paginatedData.map(getRowId);
        return [...prev, ...pageIds.filter((id) => !prev.includes(id))];
      });
    }
  };

  // Single row selection (toggle only one)
  const handleUserSelect = (row) => {
    try {
      const id = getRowId(row);
      setSelectedUsers((prev) =>
        prev.includes(id)
          ? prev.filter((userId) => userId !== id)
          : [...prev, id]
      );
    } catch (error) {
      console.error("Error selecting row:", error, row);
    }
  };

  // Portal Dropdown Component
  const PortalDropdown = ({ isOpen, position, children, onClose }) => {
    if (!isOpen) return null;
    
    return createPortal(
      <div 
        className="fixed bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] py-1 min-w-[150px] max-h-60 overflow-y-auto"
        style={{
          top: `${position.top}px`,
          left: `${position.left}px`,
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>,
      document.body
    );
  };

  const renderUserTable = () => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead className="bg-gray-100">
            <tr className="text-left text-gray-500  text-sm font-medium">
              
              <th className="pb-4 pt-4 px-2 text-center w-16 whitespace-nowrap">
                S. No.
              </th>
              {filterColumns.name && (
                <th className="pb-4 pt-4 px-3 text-center w-40 whitespace-nowrap">
                  Name
                </th>
              )}
              {filterColumns.email && (
                <th className="pb-4 pt-4 px-3 text-center w-60 whitespace-nowrap">
                  Email ID
                </th>
              )}
              {filterColumns.contact && (
                <th className="pb-4 pt-4 px-3 text-center w-36 whitespace-nowrap">
                  Contact Number
                </th>
              )}
              {filterColumns.msId && (
                <th className="pb-4 pt-4 px-3 text-center w-32 whitespace-nowrap">
                  MS ID
                </th>
              )}
              {filterColumns.passingYear && (
                <th className="pb-4 pt-4 px-3 text-center w-28 whitespace-nowrap relative">
                  <div className="flex items-center justify-center gap-2 dropdown-container">
                    <span className={`transition-colors duration-200 ${
                      selectedYear ? 'text-blue-600 font-semibold' : 'text-gray-700'
                    }`}>
                      Passing Year
                    </span>
                    <div className="relative">
                      <button
                        ref={yearButtonRef}
                        onClick={handleYearDropdownToggle}
                        className={`flex items-center justify-center w-6 h-6 rounded-md transition-all duration-200 hover:bg-gray-200 ${
                          selectedYear ? 'bg-blue-100 hover:bg-blue-200' : ''
                        }`}
                      >
                        <ChevronDown 
                          size={14} 
                          className={`transition-colors duration-200 ${
                            selectedYear ? 'text-blue-600' : 'text-gray-500'
                          }`} 
                        />
                      </button>
                      {selectedYear && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
                      )}
                    </div>
                  </div>
                </th>
              )}
              {filterColumns.birthState && (
                <th className="pb-4 pt-4 px-3 text-center w-40 whitespace-nowrap relative">
                  <div className="flex items-center justify-center gap-2 dropdown-container">
                    <span className={`transition-colors duration-200 ${
                      selectedBirthState ? 'text-blue-600 font-semibold' : 'text-gray-700'
                    }`}>
                      Birthplace State
                    </span>
                    <div className="relative">
                      <button
                        ref={birthStateButtonRef}
                        onClick={handleBirthStateDropdownToggle}
                        className={`flex items-center justify-center w-6 h-6 rounded-md transition-all duration-200 hover:bg-gray-200 ${
                          selectedBirthState ? 'bg-blue-100 hover:bg-blue-200' : ''
                        }`}
                      >
                        <ChevronDown 
                          size={14} 
                          className={`transition-colors duration-200 ${
                            selectedBirthState ? 'text-blue-600' : 'text-gray-500'
                          }`} 
                        />
                      </button>
                      {selectedBirthState && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
                      )}
                    </div>
                  </div>
                </th>
              )}
              {filterColumns.collegeState && (
                <th className="pb-4 pt-4 px-3 text-center w-40 whitespace-nowrap relative">
                  <div className="flex items-center justify-center gap-2 dropdown-container">
                    <span className={`transition-colors duration-200 ${
                      selectedCollegeState ? 'text-blue-600 font-semibold' : 'text-gray-700'
                    }`}>
                      College State
                    </span>
                    <div className="relative">
                      <button
                        ref={collegeStateButtonRef}
                        onClick={handleCollegeStateDropdownToggle}
                        className={`flex items-center justify-center w-6 h-6 rounded-md transition-all duration-200 hover:bg-gray-200 ${
                          selectedCollegeState ? 'bg-blue-100 hover:bg-blue-200' : ''
                        }`}
                      >
                        <ChevronDown 
                          size={14} 
                          className={`transition-colors duration-200 ${
                            selectedCollegeState ? 'text-blue-600' : 'text-gray-500'
                          }`} 
                        />
                      </button>
                      {selectedCollegeState && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
                      )}
                    </div>
                  </div>
                </th>
              )}
              {filterColumns.status && (
                <th className="pb-4 pt-4 px-3 text-center w-36 whitespace-nowrap">
                  Status
                </th>
              )}
              <th className="pb-4  pt-4 px-3 text-center w-16 whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td 
                  colSpan={Object.values(filterColumns).filter(Boolean).length + 2} 
                  className="py-8 px-4 text-center text-gray-500"
                >
                  No data available
                </td>
              </tr>
            ) : (
              paginatedData.map((user, index) => (
                <tr
                  key={user._id || user.id || index}
                  className="border-t border-gray-100 hover:bg-gray-50 "
                >
                
                <td className="py-4 px-2 text-center text-gray-600 align-middle">
                  {startIndex + index + 1}.
                </td>
                {filterColumns.name && (
                  <td className="py-4 px-3 text-sm font-medium text-center whitespace-nowrap">
                    {user.name}
                  </td>
                )}
                {filterColumns.email && (
                  <td
                    className="py-4 px-3 text-sm text-gray-600 text-center truncate max-w-xs"
                    title={user.email}
                  >
                    {user.email}
                  </td>
                )}
                {filterColumns.contact && (
                  <td className="py-4 px-3 text-sm text-gray-600 text-center whitespace-nowrap">
                    {user.phone}
                  </td>
                )}
                {filterColumns.msId && (
                  <td className="py-4 px-3 text-sm text-gray-600 text-center whitespace-nowrap">
                    {user.misId && user.misId !== null ? user.misId : "-"}
                  </td>
                )}
                {filterColumns.passingYear && (
                  <td className="py-4 px-3 text-sm text-gray-600 text-center">
                    {user.passingYear}
                  </td>
                )}
                {filterColumns.birthState && (
                  <td className="py-4 px-3 text-sm text-gray-600 text-center">
                    {user.state}
                  </td>
                )}
                {filterColumns.collegeState && (
                  <td className="py-4 px-3 text-sm text-gray-600 text-center">
                    {user.collageState}
                  </td>
                )}
                {filterColumns.status && (
                  <td className="py-4 px-3 text-center whitespace-nowrap">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center text-center justify-center gap-1 ${
                        user.status === "Expired"
                          ? "bg-yellow-100 text-yellow-600"
                          : user.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {user.status === "Expired" ? (
                        <>
                          <AlertTriangle size={14} className="text-yellow-500 mr-1" />
                          Expired
                        </>
                      ) : user.status === "Active"
                        ? "✓ Registered"
                        : "✗ Non-Registered"}
                    </span>
                  </td>
                )}
                <td className='p-3 mt-2 flex justify-center gap-4'>
                  {/* Edit SVG */}
                  <button
                    className="text-gray-500 cursor-pointer"
                    onClick={() => handleViewUser(user)}
                    >
                    <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M14.4999 7.99969L14.9149 7.79169V7.78969L14.9119 7.78669L14.9059 7.77469L14.8849 7.73469L14.8049 7.59069C14.7073 7.42229 14.6035 7.25752 14.4939 7.09669C14.128 6.55964 13.7074 6.06198 13.2389 5.61169C12.1129 4.53169 10.3799 3.42969 7.99989 3.42969C5.62189 3.42969 3.88789 4.53069 2.76189 5.61169C2.29335 6.06198 1.87277 6.55964 1.50689 7.09669C1.35843 7.31573 1.22092 7.54201 1.09489 7.77469L1.08889 7.78669L1.08689 7.78969V7.79069C1.08689 7.79069 1.08589 7.79169 1.50089 7.99969L1.08589 7.79069C1.0538 7.85551 1.03711 7.92686 1.03711 7.99919C1.03711 8.07152 1.0538 8.14287 1.08589 8.20769L1.08489 8.20969L1.08789 8.21269L1.09389 8.22469C1.12507 8.28717 1.15842 8.34854 1.19389 8.40869C1.62449 9.1361 2.15124 9.8021 2.75989 10.3887C3.88689 11.4687 5.61989 12.5687 7.99989 12.5687C10.3789 12.5687 12.1129 11.4687 13.2399 10.3877C13.7076 9.93686 14.1278 9.43926 14.4939 8.90269C14.6341 8.69624 14.7646 8.48334 14.8849 8.26469L14.9059 8.22469L14.9119 8.21269L14.9139 8.20969V8.20869C14.9139 8.20869 14.9149 8.20769 14.4999 7.99969ZM14.4999 7.99969L14.9149 8.20869C14.947 8.14387 14.9637 8.07251 14.9637 8.00019C14.9637 7.92786 14.947 7.85651 14.9149 7.79169L14.4999 7.99969ZM7.93989 6.46369C7.53252 6.46369 7.14183 6.62552 6.85377 6.91357C6.56572 7.20163 6.40389 7.59231 6.40389 7.99969C6.40389 8.40706 6.56572 8.79775 6.85377 9.0858C7.14183 9.37386 7.53252 9.53569 7.93989 9.53569C8.34726 9.53569 8.73795 9.37386 9.026 9.0858C9.31406 8.79775 9.47589 8.40706 9.47589 7.99969C9.47589 7.59231 9.31406 7.20163 9.026 6.91357C8.73795 6.62552 8.34726 6.46369 7.93989 6.46369ZM5.47789 7.99969C5.47789 7.34619 5.73749 6.71947 6.19958 6.25738C6.66167 5.79529 7.28839 5.53569 7.94189 5.53569C8.59538 5.53569 9.22211 5.79529 9.6842 6.25738C10.1463 6.71947 10.4059 7.34619 10.4059 7.99969C10.4059 8.65318 10.1463 9.27991 9.6842 9.742C9.22211 10.2041 8.59538 10.4637 7.94189 10.4637C7.28839 10.4637 6.66167 10.2041 6.19958 9.742C5.73749 9.27991 5.47789 8.65318 5.47789 7.99969Z"
                            fill="#7C7F86"
                          />
                        </svg>
                  </button>

            {/* Modal */}
            
                  {/* Delete SVG */}
                  <button
                  onClick={() => {

                    const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                      if (subAdminData && subAdminData.moduleAccess) {
                          // Extract ticketsRaised module
                          const UserManagement = subAdminData.moduleAccess.userManagement;

                                      
                      // Example usage
                      if (UserManagement.view && UserManagement.edit) {
                          // Both view and edit are true → allow action
                          openDeleteModal(user)
                          } else if (UserManagement.view) {
                              // Only view is true → deny edit
                              toast.error("Access Denied");
                          } else {
                              // Neither view nor edit → deny access
                              toast.error("Access Denied");
                          }
                      }else{
                          openDeleteModal(user)
                      }
    
                    
                    
                  }}
                    className='hover:text-red-700 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed'
                    disabled={deleting || activeTab === "collegeState" || activeTab === "birthState"}
                    title={activeTab === "collegeState" || activeTab === "birthState" ? "Cannot delete state data" : "Delete user"}
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="14" viewBox="0 0 11 14" fill="none">
                      <path d="M8.64286 4.66667V12.4444H2.35714V4.66667H8.64286ZM7.46429 0H3.53571L2.75 0.777778H0V2.33333H11V0.777778H8.25L7.46429 0ZM10.2143 3.11111H0.785714V12.4444C0.785714 13.3 1.49286 14 2.35714 14H8.64286C9.50714 14 10.2143 13.3 10.2143 12.4444V3.11111Z" fill="#697381"/>
                    </svg>
                  </button>
                </td>
              </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  };

  const renderRegisteredTable = () => (
    <div className="overflow-x-auto">
      <table className="w-full table-auto">
        <thead className="bg-gray-100">
          <tr className="text-left text-gray-500 text-sm font-medium">
            {/* <th className="pb-4 pt-4.5 px-4 text-center w-8">
              <input
                type="checkbox"
                checked={isAllOnPageSelected}
                onChange={handleSelectAll}
                className="rounded border-gray-300"
              />
            </th> */}
            <th className="pb-4 pt-4 px-2 text-center w-16 whitespace-nowrap">
              S. No.
            </th>
            {filterColumns.name && (
              <th className="pb-4 px-3 pt-4 text-center w-40 whitespace-nowrap">
                Name
              </th>
            )}
            {filterColumns.email && (
              <th className="pb-4 pt-4 px-3 text-center w-60 whitespace-nowrap">
                Email ID
              </th>
            )}
            {filterColumns.contact && (
              <th className="pb-4 px-3 pt-4 text-center w-36 whitespace-nowrap">
                Contact Number
              </th>
            )}
            {filterColumns.msId && (
              <th className="pb-4 pt-4 px-3 text-center w-32 whitespace-nowrap">
                MS ID
              </th>
            )}
            {filterColumns.passingYear && (
              <th className="pb-4 pt-4 px-3 text-center w-24 whitespace-nowrap relative">
                <div 
                  className="flex items-center justify-center cursor-pointer hover:text-blue-600 text-gray-800 font-bold dropdown-container"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowYearDropdownRegistered(!showYearDropdownRegistered);
                  }}
                >
                  Passing Year
                  <ChevronDown size={16} className="ml-1" />
                </div>
                {showYearDropdownRegistered && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] py-1 min-w-[150px] max-h-60 overflow-y-auto dropdown-container">
                    <div className="flex flex-col">
                      <div 
                        className={`w-full text-left px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 border-b border-gray-100 block ${!selectedYear ? 'bg-blue-50 text-blue-600' : ''}`}
                        onClick={() => {
                          setSelectedYear('');
                          setShowYearDropdownRegistered(false);
                        }}
                      >
                        All Years
                      </div>
                      {filterOptions.years.filter(year => year !== "All Year").map(year => (
                        <div 
                          key={year}
                          className={`w-full text-left px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 block ${selectedYear === year ? 'bg-blue-50 text-blue-600' : ''}`}
                          onClick={() => {
                            setSelectedYear(year);
                            setShowYearDropdownRegistered(false);
                          }}
                        >
                          {year}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </th>
            )}
            {filterColumns.startDate && (
              <th className="pb-4 px-3 pt-4 text-center w-32 whitespace-nowrap">
                Start Date
              </th>
            )}
            {filterColumns.endDate && (
              <th className="pb-4 pt-4 px-3 text-center w-32 whitespace-nowrap">
                End Date
              </th>
            )}
            <th className="pb-4 pt-4 px-3 text-center w-16 whitespace-nowrap">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.length === 0 ? (
            <tr>
              <td 
                colSpan={Object.values(filterColumns).filter(Boolean).length + 3} 
                className="py-8 px-4 text-center text-gray-500"
              >
                No data available
              </td>
            </tr>
          ) : (
            paginatedData.map((user, index) => (
              <tr
                key={user._id || user.id || index}
                className="border-t border-gray-100 hover:bg-gray-50"
              >
                {/* <td className="py-4 px-2 w-6 text-center align-middle">
                  <input
                  type="checkbox"
                  checked={selectedUsers.includes(getRowId(user))}
                  onChange={() => handleUserSelect(user)}
                  className="rounded border-gray-300"
                />
              </td> */}
              <td className="py-4 px-2 text-center text-gray-600 align-middle">
                {startIndex + index + 1}.
              </td>
              {filterColumns.name && (
                <td className="py-4 px-3 text-sm font-medium text-center whitespace-nowrap">
                  {user.name}
                </td>
              )}
              {filterColumns.email && (
                <td
                  className="py-4 px-3 text-sm text-gray-600 text-center truncate max-w-xs"
                  title={user.email}
                >
                  {user.email}
                </td>
              )}
              {filterColumns.contact && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center whitespace-nowrap">
                  {user.phone}
                </td>
              )}
              {filterColumns.msId && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center whitespace-nowrap">
                  {user.misId && user.misId !== null ? user.misId : "-"}
                </td>
              )}
              {filterColumns.passingYear && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center">
                  {user.passingYear}
                </td>
              )}
              {filterColumns.startDate && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center whitespace-nowrap">
                  {user.startDate
                    ? new Date(user.startDate).toLocaleDateString()
                    : "N/A"}
                </td>
              )}
              {filterColumns.endDate && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center whitespace-nowrap">
                  {user.endDate
                    ? new Date(user.endDate).toLocaleDateString()
                    : "N/A"}
                </td>
              )}
              <td className='p-3 mt-2 flex justify-center gap-4'>
                  {/* View SVG */}
                  <button  
                    className="text-gray-500 cursor-pointer"
                    onClick={() => handleViewUser(user)}
                  >
                    <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M14.4999 7.99969L14.9149 7.79169V7.78969L14.9119 7.78669L14.9059 7.77469L14.8849 7.73469L14.8049 7.59069C14.7073 7.42229 14.6035 7.25752 14.4939 7.09669C14.128 6.55964 13.7074 6.06198 13.2389 5.61169C12.1129 4.53169 10.3799 3.42969 7.99989 3.42969C5.62189 3.42969 3.88789 4.53069 2.76189 5.61169C2.29335 6.06198 1.87277 6.55964 1.50689 7.09669C1.35843 7.31573 1.22092 7.54201 1.09489 7.77469L1.08889 7.78669L1.08689 7.78969V7.79069C1.08689 7.79069 1.08589 7.79169 1.50089 7.99969L1.08589 7.79069C1.0538 7.85551 1.03711 7.92686 1.03711 7.99919C1.03711 8.07152 1.0538 8.14287 1.08589 8.20769L1.08489 8.20969L1.08789 8.21269L1.09389 8.22469C1.12507 8.28717 1.15842 8.34854 1.19389 8.40869C1.62449 9.1361 2.15124 9.8021 2.75989 10.3887C3.88689 11.4687 5.61989 12.5687 7.99989 12.5687C10.3789 12.5687 12.1129 11.4687 13.2399 10.3877C13.7076 9.93686 14.1278 9.43926 14.4939 8.90269C14.6341 8.69624 14.7646 8.48334 14.8849 8.26469L14.9059 8.22469L14.9119 8.21269L14.9139 8.20969V8.20869C14.9139 8.20869 14.9149 8.20769 14.4999 7.99969ZM14.4999 7.99969L14.9149 8.20869C14.947 8.14387 14.9637 8.07251 14.9637 8.00019C14.9637 7.92786 14.947 7.85651 14.9149 7.79169L14.4999 7.99969ZM7.93989 6.46369C7.53252 6.46369 7.14183 6.62552 6.85377 6.91357C6.56572 7.20163 6.40389 7.59231 6.40389 7.99969C6.40389 8.40706 6.56572 8.79775 6.85377 9.0858C7.14183 9.37386 7.53252 9.53569 7.93989 9.53569C8.34726 9.53569 8.73795 9.37386 9.026 9.0858C9.31406 8.79775 9.47589 8.40706 9.47589 7.99969C9.47589 7.59231 9.31406 7.20163 9.026 6.91357C8.73795 6.62552 8.34726 6.46369 7.93989 6.46369ZM5.47789 7.99969C5.47789 7.34619 5.73749 6.71947 6.19958 6.25738C6.66167 5.79529 7.28839 5.53569 7.94189 5.53569C8.59538 5.53569 9.22211 5.79529 9.6842 6.25738C10.1463 6.71947 10.4059 7.34619 10.4059 7.99969C10.4059 8.65318 10.1463 9.27991 9.6842 9.742C9.22211 10.2041 8.59538 10.4637 7.94189 10.4637C7.28839 10.4637 6.66167 10.2041 6.19958 9.742C5.73749 9.27991 5.47789 8.65318 5.47789 7.99969Z"
                            fill="#7C7F86"
                          />
                        </svg>
                  </button>
                  {/* Delete SVG */}
                  <button 
                   onClick={() =>  { 
                    
                    const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                      if (subAdminData && subAdminData.moduleAccess) {
                          // Extract ticketsRaised module
                          const UserManagement = subAdminData.moduleAccess.userManagement;

                                      
                      // Example usage
                      if (UserManagement.view && UserManagement.edit) {
                          // Both view and edit are true → allow action
                          openDeleteModal(user)
                          } else if (UserManagement.view) {
                              // Only view is true → deny edit
                              toast.error("Access Denied");
                          } else {
                              // Neither view nor edit → deny access
                              toast.error("Access Denied");
                          }
                      }else{
                          openDeleteModal(user)
                      }
              
                    
                    
                    }}
                  className='hover:text-red-700 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed'
                  disabled={deleting || activeTab === "collegeState" || activeTab === "birthState"}
                  title={activeTab === "collegeState" || activeTab === "birthState" ? "Cannot delete state data" : "Delete user"}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="14" viewBox="0 0 11 14" fill="none">
                      <path d="M8.64286 4.66667V12.4444H2.35714V4.66667H8.64286ZM7.46429 0H3.53571L2.75 0.777778H0V2.33333H11V0.777778H8.25L7.46429 0ZM10.2143 3.11111H0.785714V12.4444C0.785714 13.3 1.49286 14 2.35714 14H8.64286C9.50714 14 10.2143 13.3 10.2143 12.4444V3.11111Z" fill="#697381"/>
                    </svg>
                  </button>
                </td>
            </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  const renderNonRegisteredTable = () => (
    <div className="overflow-x-auto">
      <table className="w-full table-auto">
        <thead className="bg-gray-100 ">
          <tr className="text-left text-gray-500 text-sm font-medium">
            {/* <th className="pb-4 pt-5 px-2 text-center w-12">
              <input
                type="checkbox"
                checked={isAllOnPageSelected}
                onChange={handleSelectAll}
                className="rounded border-gray-300"
              />
            </th> */}
            <th className="pb-4 pt-4 px-2 text-center w-16 whitespace-nowrap">
              S. No.
            </th>
            {filterColumns.name && (
              <th className="pb-4 pt-4 px-3 text-center w-40 whitespace-nowrap">
                Name
              </th>
            )}
            {filterColumns.email && (
              <th className="pb-4 pt-4 px-3 text-center w-60 whitespace-nowrap">
                Email ID
              </th>
            )}
            {filterColumns.contact && (
              <th className="pb-4 pt-4 px-3 text-center w-36 whitespace-nowrap">
                Contact Number
              </th>
            )}
            {filterColumns.msId && (
              <th className="pb-4 pt-4 px-3 text-center w-32 whitespace-nowrap">
                MS ID
              </th>
            )}
            {filterColumns.passingYear && (
              <th className="pb-4 pt-4 px-3 text-center w-28 whitespace-nowrap relative">
                <div 
                  className="flex items-center justify-center cursor-pointer hover:text-blue-600 dropdown-container text-gray-800 font-bold"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowYearDropdownNonRegistered(!showYearDropdownNonRegistered);
                  }}
                >
                  Passing Year
                  <ChevronDown size={16} className="ml-1" />
                </div>
                {showYearDropdownNonRegistered && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] py-1 min-w-[150px] max-h-60 overflow-y-auto dropdown-container">
                    <div className="flex flex-col">
                      <div 
                        className={`w-full text-left px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 border-b border-gray-100 block ${!selectedYear ? 'bg-blue-50 text-blue-600' : ''}`}
                        onClick={() => {
                          setSelectedYear('');
                          setShowYearDropdownNonRegistered(false);
                        }}
                      >
                        All Years
                      </div>
                      {filterOptions.years.filter(year => year !== "All Year").map(year => (
                        <div 
                          key={year}
                          className={`w-full text-left px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 block ${selectedYear === year ? 'bg-blue-50 text-blue-600' : ''}`}
                          onClick={() => {
                            setSelectedYear(year);
                            setShowYearDropdownNonRegistered(false);
                          }}
                        >
                          {year}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </th>
            )}
            {filterColumns.birthState && (
              <th className="pb-4 pt-4 px-3 text-center w-40 whitespace-nowrap relative">
                <div 
                  className="flex items-center justify-center cursor-pointer hover:text-blue-600 dropdown-container text-gray-800 font-bold"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowBirthStateDropdownNonRegistered(!showBirthStateDropdownNonRegistered);
                  }}
                >
                  Birthplace State
                  <ChevronDown size={16} className="ml-1" />
                </div>
                {showBirthStateDropdownNonRegistered && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] py-1 min-w-[200px] max-h-60 overflow-y-auto dropdown-container">
                    <div className="flex flex-col">
                      <div 
                        className={`w-full text-left px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 border-b border-gray-100 block ${!selectedBirthState ? 'bg-blue-50 text-blue-600' : ''}`}
                        onClick={() => {
                          setSelectedBirthState('');
                          setShowBirthStateDropdownNonRegistered(false);
                        }}
                      >
                        All States
                      </div>
                      {filterOptions.states.filter(state => state !== "All States").map(state => (
                        <div 
                          key={state}
                          className={`w-full text-left px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 block ${selectedBirthState === state ? 'bg-blue-50 text-blue-600' : ''}`}
                          onClick={() => {
                            setSelectedBirthState(state);
                            setShowBirthStateDropdownNonRegistered(false);
                          }}
                        >
                          {state}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </th>
            )}
            <th className="pb-4 pt-4 px-3 text-center w-16 whitespace-nowrap">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.length === 0 ? (
            <tr>
              <td 
                colSpan={Object.values(filterColumns).filter(Boolean).length + 3} 
                className="py-8 px-4 text-center text-gray-500"
              >
                No data available
              </td>
            </tr>
          ) : (
            paginatedData.map((user, index) => (
              <tr
                key={user._id || user.id || index}
                className="border-t border-gray-100 hover:bg-gray-50"
              >
                {/* <td className="py-4 px-2 text-center align-middle">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(getRowId(user))}
                    onChange={() => handleUserSelect(user)}
                    className="rounded border-gray-300"
                  />
                </td> */}
              <td className="py-4 px-2 text-center text-gray-600 align-middle">
                {startIndex + index + 1}.
              </td>
              {filterColumns.name && (
                <td className="py-4 px-3 text-sm font-medium text-center whitespace-nowrap">
                  {user.name}
                </td>
              )}
              {filterColumns.email && (
                <td
                  className="py-4 px-3 text-sm text-gray-600 text-center truncate max-w-xs"
                  title={user.email}
                >
                  {user.email}
                </td>
              )}
              {filterColumns.contact && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center whitespace-nowrap">
                  {user.phone}
                </td>
              )}
              {filterColumns.msId && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center whitespace-nowrap">
                  {user.misId && user.misId !== null ? user.misId : "-"}
                </td>
              )}
              {filterColumns.passingYear && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center">
                  {user.passingYear}
                </td>
              )}
              {filterColumns.birthState && (
                <td className="py-4 px-3 text-sm text-gray-600 text-center">
                  {user.state}
                </td>
              )}
              <td className='p-3 mt-2 flex justify-center gap-4'>
                  {/* View SVG */}
                  <button  
                    className="text-gray-500 cursor-pointer"
                    onClick={() => handleViewUser(user)}
                  >
                    <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M14.4999 7.99969L14.9149 7.79169V7.78969L14.9119 7.78669L14.9059 7.77469L14.8849 7.73469L14.8049 7.59069C14.7073 7.42229 14.6035 7.25752 14.4939 7.09669C14.128 6.55964 13.7074 6.06198 13.2389 5.61169C12.1129 4.53169 10.3799 3.42969 7.99989 3.42969C5.62189 3.42969 3.88789 4.53069 2.76189 5.61169C2.29335 6.06198 1.87277 6.55964 1.50689 7.09669C1.35843 7.31573 1.22092 7.54201 1.09489 7.77469L1.08889 7.78669L1.08689 7.78969V7.79069C1.08689 7.79069 1.08589 7.79169 1.50089 7.99969L1.08589 7.79069C1.0538 7.85551 1.03711 7.92686 1.03711 7.99919C1.03711 8.07152 1.0538 8.14287 1.08589 8.20769L1.08489 8.20969L1.08789 8.21269L1.09389 8.22469C1.12507 8.28717 1.15842 8.34854 1.19389 8.40869C1.62449 9.1361 2.15124 9.8021 2.75989 10.3887C3.88689 11.4687 5.61989 12.5687 7.99989 12.5687C10.3789 12.5687 12.1129 11.4687 13.2399 10.3877C13.7076 9.93686 14.1278 9.43926 14.4939 8.90269C14.6341 8.69624 14.7646 8.48334 14.8849 8.26469L14.9059 8.22469L14.9119 8.21269L14.9139 8.20969V8.20869C14.9139 8.20869 14.9149 8.20769 14.4999 7.99969ZM14.4999 7.99969L14.9149 8.20869C14.947 8.14387 14.9637 8.07251 14.9637 8.00019C14.9637 7.92786 14.947 7.85651 14.9149 7.79169L14.4999 7.99969ZM7.93989 6.46369C7.53252 6.46369 7.14183 6.62552 6.85377 6.91357C6.56572 7.20163 6.40389 7.59231 6.40389 7.99969C6.40389 8.40706 6.56572 8.79775 6.85377 9.0858C7.14183 9.37386 7.53252 9.53569 7.93989 9.53569C8.34726 9.53569 8.73795 9.37386 9.026 9.0858C9.31406 8.79775 9.47589 8.40706 9.47589 7.99969C9.47589 7.59231 9.31406 7.20163 9.026 6.91357C8.73795 6.62552 8.34726 6.46369 7.93989 6.46369ZM5.47789 7.99969C5.47789 7.34619 5.73749 6.71947 6.19958 6.25738C6.66167 5.79529 7.28839 5.53569 7.94189 5.53569C8.59538 5.53569 9.22211 5.79529 9.6842 6.25738C10.1463 6.71947 10.4059 7.34619 10.4059 7.99969C10.4059 8.65318 10.1463 9.27991 9.6842 9.742C9.22211 10.2041 8.59538 10.4637 7.94189 10.4637C7.28839 10.4637 6.66167 10.2041 6.19958 9.742C5.73749 9.27991 5.47789 8.65318 5.47789 7.99969Z"
                            fill="#7C7F86"
                          />
                        </svg>
                  </button>
                  {/* Delete SVG */}
                  <button 
                  onClick={() => {
                    const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                      if (subAdminData && subAdminData.moduleAccess) {
                          // Extract ticketsRaised module
                          const UserManagement = subAdminData.moduleAccess.userManagement;

                                      
                      // Example usage
                      if (UserManagement.view && UserManagement.edit) {
                          // Both view and edit are true → allow action
                          openDeleteModal(user)
                          } else if (UserManagement.view) {
                              // Only view is true → deny edit
                              toast.error("Access Denied");
                          } else {
                              // Neither view nor edit → deny access
                              toast.error("Access Denied");
                          }
                      }else{
                          openDeleteModal(user)
                      }
    
                    
                    
                    
                    }}
                  className='hover:text-red-700 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed'
                  disabled={deleting || activeTab === "collegeState" || activeTab === "birthState"}
                  title={activeTab === "collegeState" || activeTab === "birthState" ? "Cannot delete state data" : "Delete user"}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="14" viewBox="0 0 11 14" fill="none">
                      <path d="M8.64286 4.66667V12.4444H2.35714V4.66667H8.64286ZM7.46429 0H3.53571L2.75 0.777778H0V2.33333H11V0.777778H8.25L7.46429 0ZM10.2143 3.11111H0.785714V12.4444C0.785714 13.3 1.49286 14 2.35714 14H8.64286C9.50714 14 10.2143 13.3 10.2143 12.4444V3.11111Z" fill="#697381"/>
                    </svg>
                  </button>
                </td>
            </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  const renderStateTable = () => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 ">
            <tr className="text-left text-gray-500 text-sm font-medium ">
              {/* <th className="pb-4 px-4 pt-4.5 pr-4">
                <input
                  type="checkbox"
                  checked={isAllOnPageSelected}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300"
                />
              </th> */}
              <th className="pb-4 pr-4 pt-4 w-30 text-center whitespace-nowrap">
                S. No.
              </th>
              <th className="pb-4 pt-4 w-56 text-center whitespace-nowrap">State</th>
              {filterColumns.totalUsers && (
                <th className="pb-4 pt-4 w-56 text-center whitespace-nowrap">
                  Total Users
                </th>
              )}
              {filterColumns.registered && (
                <th className="pb-4 pt-4 w-56 text-center whitespace-nowrap">
                  Registered
                </th>
              )}
              {filterColumns.nonRegistered && (
                <th className="pb-4 pt-4 w-56 text-center whitespace-nowrap">
                  Non Registered
                </th>
              )}
              {/* <th className="pb-4 pt-4 px-3">Actions</th> */}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td 
                  colSpan={Object.values(filterColumns).filter(Boolean).length + 2} 
                  className="py-8 px-4 text-center text-gray-500"
                >
                  No data available
                </td>
              </tr>
            ) : (
              paginatedData.map((state, index) => (
                <tr
                  key={state.id || index}
                  className="border-t border-gray-100"
                >
                {/* <td className="py-4 px-4 pr-4">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(getRowId(state))}
                    onChange={() => handleUserSelect(state)}
                    className="rounded border-gray-300"
                  />
                </td> */}
                <td className="py-4  text-gray-600 pr-4 text-sm text-center">
                  {startIndex + index + 1}.
                </td>
                <td className="py-4 w-56 text-sm font-medium text-center">
                  {state.state}
                </td>
                {filterColumns.totalUsers && (
                  <td className="py-4 w-56 text-sm text-gray-600 text-center">
                    {state.totalUsers}
                  </td>
                )}
                {filterColumns.registered && (
                  <td className="py-4 w-56 text-sm text-gray-600 text-center">
                    {state.registered}
                  </td>
                )}
                {filterColumns.nonRegistered && (
                  <td className="py-4 w-56 text-sm text-gray-600 text-center">
                    {state.nonRegistered}
                  </td>
                )}
                {/* <td className="py-4">
                  <button className="text-gray-400 w-16 flex justify-center items-center  hover:text-gray-600">
                    <MoreVertical size={20} />
                  </button>
                </td> */}
              </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  };

  const renderTable = () => {
    if (loading) {
      return <div className="text-center py-8">Loading...</div>;
    }

    if (error) {
      return <div className="text-center py-8 text-red-500">{error}</div>;
    }

    // Always render the appropriate table, let each table handle empty state
    switch (activeTab) {
      case "registered":
        return renderRegisteredTable();
      case "nonRegistered":
        return renderNonRegisteredTable();
      case "collegeState":
      case "birthState":
        return renderStateTable();
      default:
        return renderUserTable();
    }
  };

  const getPaginationNumbers = () => {
    const numbers = [];
    for (let i = 1; i <= totalPages; i++) {
      numbers.push(i);
    }
    return numbers;
  };

  return (
    <div className="bg-white  font-sans w-full mx-auto min-h-screen">
       <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 9999 }}
      />
      <div className={`${!isOpen ? "p-4" : ""} lg:pl-6`}>
      {/* Highlights Section */}
      {!isOpen && (<section className="bg-white p-3 sm:p-4 md:p-4 rounded-2xl shadow-[0_0_10px_rgba(0,0,0,0.1)] w-full mb-6">
        <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
          <img
            src={Highlights}
            alt="Highlights"
            className="w-[30px] sm:w-[36px] md:w-[46px] h-[28px] sm:h-[34px] md:h-[43px]"
          />
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black leading-6">
              Total Highlights
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#918E8E] leading-6">
              Real Time Activity Summary
            </p>
          </div>
        </div>

        {/* Stats Cards - Horizontal Layout */}
        <div className="flex justify-between ">
          {/* All Users Card */}
          <div className="flex-2 min-w-0 h-[80px] bg-[#E3F2FD] rounded-2xl shadow-sm flex items-center px-4 relative mx-2 ">
            <div className="w-[68px] h-[68px] rounded-2xl flex items-center justify-center  pt-1">
              <img src={user} alt="all_user"  />
              <div className="w-[22px] h-[22px] rounded opacity-80"></div>
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold text-black">
                {cardCounts.allUsers}
              </div>
              <div className="text-sm text-[#626262] font-medium whitespace-nowrap">
                All Users
              </div>
            </div>
          </div>

          {/* Registered Card */}
          <div className="flex-2 min-w-0 h-[80px] bg-[#E8F5E8] rounded-2xl shadow-sm flex items-center px-4 relative mx-2">
            <div className="w-[65px] h-[65px] rounded-2xl flex items-center justify-center pt-1">
              <img src={add} alt="add_user" />
              <div className="w-[22px] h-[22px]  rounded opacity-80"></div>
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold text-black">
                {cardCounts.registered}
              </div>
              <div className="text-sm text-[#626262] font-medium whitespace-nowrap">
                Registered
              </div>
            </div>
          </div>

          {/* Non-Registered Card */}
          <div className="flex-2 min-w-0 h-[80px] bg-[#FFEBEE] rounded-2xl shadow-sm flex items-center px-4 relative mx-2">
            <div className="w-[65px] h-[65px] rounded-2xl flex items-center justify-center pt-1">
              <img src={not_regis} alt="non_user" />
              <div className="w-[22px] h-[22px]  rounded opacity-80"></div>
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold text-black">
                {cardCounts.nonRegistered}
              </div>
              <div className="text-sm text-[#626262] font-medium whitespace-nowrap">
                Non-Registered
              </div>
            </div>
          </div>

          {/* College States Card */}
          <div className="flex-2 min-w-0 h-[80px] bg-[#F3E5F5] rounded-2xl shadow-sm flex items-center px-4 relative mx-2">
            <div className="w-[65px] h-[65px] rounded-2xl flex items-center justify-center pt-1">
              <img
                src={grad}
                alt="grad_cap"
              />
              <div className="w-[22px] h-[22px] rounded opacity-80"></div>
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold text-black">
                {cardCounts.collegeStates}
              </div>
              <div className="text-sm text-[#626262] font-medium whitespace-nowrap">
                College States
              </div>
            </div>
          </div>

          {/* Birth State Card */}
          <div className="flex-2 min-w-0 h-[80px] bg-[#FFF3E0] rounded-2xl shadow-sm flex items-center px-4 relative mx-2">
            <div className="w-[65px] h-[65px] rounded-2xl flex items-center justify-center pt-1">
              <img src={loc_pin} alt="birth_user" />
              <div className="w-[22px] h-[22px] rounded opacity-80"></div>
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold text-black">
                {cardCounts.birthStates}
              </div>
              <div className="text-sm text-[#626262] font-medium whitespace-nowrap">
                Birthplace State
              </div>
            </div>
          </div>
        </div>
      </section>)}

      {!isOpen && (<div className="bg-white rounded-2xl shadow-md border border-gray-200 py-5">
        {/* Tab Navigation */}
        <div className="flex flex-wrap px-5 gap-4 mb-6 justify-start">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            
            
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setCurrentPage(1);
                  setSelectedUsers([]);
                  setSelectAll(false);

                  if (tab.id === "collegeState") {
                  setTraster(true);
                } else {
                  setTraster(false);
                }
                }}
                className={` relative flex items-center gap-2 pr-2 pl-2 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer 
                  ${
                    isActive
                      ? `${tab.color} text-white`
                      : `${tab.lightColor} text-gray-800 hover:opacity-90`
                  }
                `}
                >
                <div className="w-[22px] h-[22px] ">
                  <img
                    src={isActive ? tab.iconWhite : tab.icon}
                    alt={tab.label}
                    className="w-full h-full object-contain"
                  />
                </div>
                {tab.label}{isActive && 
                  <>
                    <div className="rounded-full bg-blue-100 w-5 h-5 opacity-20 absolute right-0 top-0">

                    </div>
                  </>
                }
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex px-5 items-center justify-start mb-6">
          <div className="flex items-center gap-4">
            {/* Action Dropdown */}
            {/* <div className="relative">
              <button
                onClick={() => setShowActionDropdown(!showActionDropdown)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
              >
                Action
                <ChevronDown size={16} />
              </button>
              {showActionDropdown && (
                <div
                  ref={actionDropdownRef}
                  className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[120px]"
                >
                  <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                    <Edit size={14} />
                    Edit
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                    <Trash2 size={14} />
                    Delete
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                    <Ban size={14} />
                    Block
                  </button>
                </div>
              )}
            </div> */}
          </div>

          {/* Filter Controls - Only show for user data tabs */}
          {(activeTab === "all" || activeTab === "registered" || activeTab === "nonRegistered") && (
            <div className="flex items-center gap-4 px-5 mb-4 pl-0">
              {/* Clear All Filters Button */}
              <button
                onClick={() => {
                  // Reset all filter states
                  setDateRange([null, null]);
                  setSelectedMonth('');
                  setSelectedYear('');
                  setSelectedBirthState('');
                  setSelectedCollegeState('');
                  setSearchTerm('');
                  console.log('All filters cleared');
                }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
                Clear All Filters
              </button>
              
              {/* Date Range Filter */}
              <div className="relative dropdown-container">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDateFilter(!showDateFilter);
                }}
                className={`flex items-center gap-3 px-4 py-2.5 border rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md relative ${
                  (dateRange.startDate || dateRange.endDate) 
                    ? 'border-blue-300 bg-blue-50 text-blue-700 shadow-sm' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5a2.25 2.25 0 002.25-2.25m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5a2.25 2.25 0 012.25 2.25v7.5" />
                </svg>
                Date Range
                <ChevronDown size={16} className="cursor-pointer ml-1" />
                {(dateRange.startDate || dateRange.endDate) && (
                  <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
                )}
              </button>
              {showDateFilter && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-4 min-w-[300px] dropdown-container">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                      <input
                        type="date"
                        value={dateRange.startDate}
                        onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
                        className="w-full date-input px-3 py-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                      <input
                        type="date"
                        value={dateRange.endDate}
                        onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
                        className="date-input w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setDateRange({ startDate: '', endDate: '' });
                          setShowDateFilter(false);
                        }}
                        className="cursor-pointer px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300"
                      >
                        Clear
                      </button>
                      <button
                        onClick={() => setShowDateFilter(false)}
                        className="px-3 cursor-pointer py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

  <style>
        {`
          .date-input {
            cursor: text; /* normal cursor for input */
          }
          .date-input::-webkit-calendar-picker-indicator {
            cursor: pointer; /* pointer only for calendar icon */
          }
        `}
      </style>

            {/* Monthly Filter */}
            <div className="relative dropdown-container">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMonthFilter(!showMonthFilter);
                }}
                className={`flex items-center gap-3 px-4 py-2.5 border rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md relative ${
                  selectedMonth 
                    ? 'border-blue-300 bg-blue-50 text-blue-700 shadow-sm' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5a2.25 2.25 0 002.25-2.25m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5a2.25 2.25 0 012.25 2.25v7.5" />
                </svg>
                {selectedMonth || 'Select Month'}
                <ChevronDown size={16} className="ml-1 cursor-pointer" />
                {selectedMonth && (
                  <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
                )}
              </button>
              {showMonthFilter && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-2 min-w-[200px] max-h-60 overflow-y-auto dropdown-container">
                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        setSelectedMonth('');
                        setShowMonthFilter(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded"
                    >
                      All Months
                    </button>
                    {months.map((month) => (
                      <button
                        key={month}
                        onClick={() => {
                          setSelectedMonth(month);
                          setShowMonthFilter(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded ${
                          selectedMonth === month ? 'bg-blue-100 text-blue-700' : ''
                        }`}
                      >
                        {month}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          )}

          <div className="flex items-center gap-4 px-10 mb-4 pl-0">
            {/* Search */}
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder={getSearchPlaceholder()}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            {/* <div className="relative">
              <button
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
              >
                <ListFilter size={20} />
                Filter
              </button>
              {showFilterDropdown && (
                <div ref={filterDropdownRef} className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[200px] p-4">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={Object.values(filterColumns).every(
                          (val) => val
                        )}
                        onChange={handleSelectAllFilters}
                        className="rounded border-gray-300"
                      />
                      Select All
                    </label>
                    <hr className="my-2" />
                    {Object.entries(filterColumns).map(([key, value]) => {
                      let label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, " $1");
                      if (key === 'totalUsers') label = 'Total Users';
                      if (key === 'registered') label = 'Registered';
                      if (key === 'nonRegistered') label = 'Non Registered';
                      if (key === 'msId') label = 'MS ID';
                      return (
                        <label
                          key={key}
                          className="flex items-center gap-2 text-sm"
                        >
                          <input
                            type="checkbox"
                            checked={value}
                            onChange={() => handleFilterChange(key)}
                            className="rounded border-gray-300"
                          />
                          {label}
                        </label>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setShowFilterDropdown(false)}
                    className="w-full mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div> */}

            {/* Export */}
            {/* <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
              <Download size={16} />
              Export
            </button> */}
          </div>
        </div>

        {/* Table */}
        {renderTable()}
      </div>)}
      <div>
        {/* Pagination */}
        {!isOpen && (<div className="flex items-center justify-between mt-6 px-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => {
                setEntriesPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="text-gray-700  py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-gray-600">Entries</span>
          </div>

          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border-y border-l border-gray-300 rounded-l-md cursor-pointer hover:bg-gray-50 disabled:opacity-55 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {getPaginationNumbers().map((number) => (
              <button
                key={number}
                onClick={() => setCurrentPage(number)}
                className={`px-2 py-1 text-sm border-y ${
                  currentPage === number
                    ? "bg-blue-500 text-white border-blue-500"
                    : "border-gray-300 hover:bg-gray-50"
                } cursor-pointer`}
              >
                {number}
              </button>
            ))}

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
              className="px-3 text-[#007BFF] py-1 text-sm border-r border-y border-gray-300 rounded-r-md hover:bg-gray-50 cursor-pointer disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>)}
        </div>
      </div>



      
       {!isOpen && (<p className="h- border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] mt-4 font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>)}
      {isOpen && (
              <div className=" flex items-center justify-center  ">
                <div className="     w-full ">
                  <UserProfile 
                    setIsOpen={setIsOpen} 
                    userData={selectedUserData}
                    loading={loadingUserData}
                  /> 
                  
                  
                </div>
              </div>
            )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-opacity-50 backdrop-brightness-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                <svg
                  className="h-6 w-6 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Delete User
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete {userToDelete?.name}? This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={closeDeleteModal}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portal Dropdowns */}
      <PortalDropdown 
        isOpen={showYearDropdown} 
        position={dropdownPosition}
        onClose={() => setShowYearDropdown(false)}
      >
        <div className="flex flex-col">
          <button
            onClick={() => {
              setSelectedYear('');
              setShowYearDropdown(false);
            }}
            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 border-b border-gray-100 block"
          >
            All Years
          </button>
          {filterOptions.years.filter(year => year !== "All Year").map((year) => (
            <button
              key={year}
              onClick={() => {
                setSelectedYear(year);
                setShowYearDropdown(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 block ${
                selectedYear === year ? 'bg-blue-100 text-blue-700' : ''
              }`}
            >
              {year}
            </button>
          ))}
        </div>
      </PortalDropdown>

      <PortalDropdown 
        isOpen={showBirthStateDropdown} 
        position={dropdownPosition}
        onClose={() => setShowBirthStateDropdown(false)}
      >
        <div className="flex flex-col">
          <button
            onClick={() => {
              setSelectedBirthState('');
              setShowBirthStateDropdown(false);
            }}
            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 border-b border-gray-100 block"
          >
            All States
          </button>
          {filterOptions.states.filter(state => state !== "All States").map((state) => (
            <button
              key={state}
              onClick={() => {
                setSelectedBirthState(state);
                setShowBirthStateDropdown(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 block ${
                selectedBirthState === state ? 'bg-blue-100 text-blue-700' : ''
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </PortalDropdown>

      <PortalDropdown 
        isOpen={showCollegeStateDropdown} 
        position={dropdownPosition}
        onClose={() => setShowCollegeStateDropdown(false)}
      >
        <div className="flex flex-col">
          <button
            onClick={() => {
              setSelectedCollegeState('');
              setShowCollegeStateDropdown(false);
            }}
            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 border-b border-gray-100 block"
          >
            All States
          </button>
          {filterOptions.states.filter(state => state !== "All States").map((state) => (
            <button
              key={state}
              onClick={() => {
                setSelectedCollegeState(state);
                setShowCollegeStateDropdown(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 block ${
                selectedCollegeState === state ? 'bg-blue-100 text-blue-700' : ''
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </PortalDropdown>

    </div>
  );
};

export default UserManagement;
