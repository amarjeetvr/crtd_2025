import React, { useState, useMemo, useEffect,  useRef } from 'react';
import axiosInstance from '../../../config/axiosConfig';
import { toast } from 'react-toastify';
import completed from "../../../assets/TicketManagement/completed.svg";
import { MoreVertical, Eye, Trash2 } from 'lucide-react';
import Rolenewuser from "./Rolenewuser";
import ConfirmDelete from './ConfirmDelete.jsx';

// Function to convert 24-hour time to 12-hour format with AM/PM
const formatTimeTo12Hour = (timeString) => {
  if (!timeString) return 'N/A';

  try {
    // Split the time string into hours and minutes
    const [hours, minutes] = timeString.split(':').map(Number);

    // Determine AM/PM
    const period = hours >= 12 ? 'PM' : 'AM';

    // Convert hours to 12-hour format
    const hours12 = hours % 12 || 12;

    // Format with leading zero for minutes if needed
    const formattedMinutes = minutes.toString().padStart(2, '0');

    return `${hours12}:${formattedMinutes} ${period}`;
  } catch (error) {
    console.error('Error formatting time:', error);
    return timeString; // Return original if formatting fails
  }
};

// Component to display permissions with truncation and tooltip
const PermissionDisplay = ({ permissionExcess }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  if (!permissionExcess) return <span>None</span>;

  const enabledPermissions = Object.entries(permissionExcess)
    .filter(([_, perms]) => perms.view || perms.edit) // ✅ keep only if any true
    .map(([key]) => {
      // Convert camelCase to readable format
      return key.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase());
    });

  if (enabledPermissions.length === 0) return <span>None</span>;

  const firstFourPermissions = enabledPermissions.slice(0, 4);
  const remainingPermissions = enabledPermissions.slice(4);
  const hasMorePermissions = remainingPermissions.length > 0;

  return (
    <div className="relative inline-block">
      <span
        className="cursor-default"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {firstFourPermissions.join(", ")}
        {hasMorePermissions && <span className="text-gray-500">, ...</span>}
      </span>

      {showTooltip && hasMorePermissions && (
        <div className="absolute z-50 left-0 bottom-full p-1 bg-gray-800 text-white text-xs rounded shadow-lg whitespace-nowrap">
          {enabledPermissions.join(", ")}
        </div>
      )}
    </div>
  );
};

// Badge for Admin/Sub-Admin roles
const RoleBadge = ({ role }) => {
  const baseClasses = "px-4 py-0.5 text-xs font-semibold rounded-full";
  const styles = {
    SuperAdmin: "bg-orange-400 text-white",
    'Sub-Admin': "bg-yellow-500 text-white",
  };
  return <span className={`${baseClasses} ${styles[role] || ''}`}>{role}</span>;
};

// Status indicator for Online/Offline
const LoginStatus = ({ status }) => {
  const isOnline = status === 'Online';
  const baseClasses = "inline-flex items-center flex-center justify-center px-2 py-1 text-xs font-medium rounded-full";
  const onlineClasses = "bg-green-100 text-green-700 ";
  const offlineClasses = "bg-red-100 text-red-600";

  return (
    <span className={`${baseClasses} ${isOnline ? onlineClasses : offlineClasses}`}>
      {isOnline && <img src={completed} alt="Completed" className="w-4 h-4" />}
      {status}
    </span>
  );
};

const RolesTable = ({ refreshTrigger, onDeleteSuccess, onUpdateSuccess, searchQuery, filterType }) => {
  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]); // Store all users for client-side filtering
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalSubAdmins, setTotalSubAdmins] = useState(0);
  const [filteredTotal, setFilteredTotal] = useState(0); 



    const openModal = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

   const confirmDelete = (userToDelete) => {
    handleDelete(userToDelete._id);
  };

   const tableRef = useRef(null);
   const initialLoad = useRef(true); // Track initial load
  const prevRowsPerPage = useRef(rowsPerPage);

  useEffect(() => {
  setPage(1);
}, [searchQuery, filterType]);




  // Fetch sub-admins data
const fetchSubAdmins = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(
        `/api/rolesAndPermission/getAllSubAdmin?page=${page}&limit=${rowsPerPage}&search=${searchQuery}&filterType=${filterType}`
      );

      if (response.data.success) {
        setUsers(response.data.subAdmins);
        setTotalPages(response.data.totalPages);
        setTotalSubAdmins(response.data.totalSubAdmins);
        
        // Calculate filtered total based on current filter
        const now = new Date();
        let filteredCount = response.data.subAdmins.length;
        
        if (filterType !== 'all') {
          filteredCount = response.data.subAdmins.filter(user => {
            switch(filterType) {
              case 'active':
                return user.status === 'Active' && new Date(user.accessEndDate) >= now;
              case 'inactive':
                return user.status === 'Inactive';
              case 'expired':
                return new Date(user.accessEndDate) < now;
              case 'sub':
                return user.role === 'Sub-Admin';
              case 'super':
                return user.role === 'SuperAdmin';
              default:
                return true;
            }
          }).length;
        }
        
        setFilteredTotal(filteredCount);
      } else {
        toast.error("Failed to fetch sub-admins");
      }
    } catch (error) {
      console.error("Error fetching sub-admins:", error);
      toast.error("Failed to load sub-admins data");
    } finally {
      setLoading(false);
    }
  };

  // Update useEffect to include filterType
  useEffect(() => {
    fetchSubAdmins();
  }, [page, rowsPerPage, refreshTrigger, searchQuery, filterType]); // Add filterType


  // const filteredUsers = useMemo(() => { //for search
  //   if (!searchQuery) return users;

  //   return users.filter(user =>
  //     user.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  //   );
  // }, [users, searchQuery]);

  // Add filtering logic
  const filterUsers = (users, filter) => {
    const now = new Date();
    
    switch(filter) {
      case 'active':
        return users.filter(user => 
          user.status === 'Active' && new Date(user.accessEndDate) >= now
        );
      case 'inactive':
        return users.filter(user => user.status === 'Inactive');
      case 'expired':
        return users.filter(user => new Date(user.accessEndDate) < now);
      case 'sub':
        return users.filter(user => user.role === 'Sub-Admin');
      case 'super':
        return users.filter(user => user.role === 'SuperAdmin');
      default:
        return users;
    }
  };

   // Apply filters to users
  // const filteredUsers = useMemo(() => {
  //   let result = users;
    
  //   // Apply card filter
  //   result = filterUsers(result, filterType);
    
  //   // Apply search filter
  //   if (searchQuery) {
  //     result = result.filter(user =>
  //       user.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  //     );
  //   }
    
  //   return result;
  // }, [users, filterType, searchQuery]);

  useEffect(() => {
    // Scroll the table into view only when rowsPerPage changes (not on initial load)
    if (!initialLoad.current && prevRowsPerPage.current !== rowsPerPage) {
      if (tableRef.current) {
        tableRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    
    // Update the previous rowsPerPage value
    prevRowsPerPage.current = rowsPerPage;
    
    // Mark initial load as complete after first render
    if (initialLoad.current) {
      initialLoad.current = false;
    }
  }, [rowsPerPage]);

  // Delete user function
  const handleDelete = async (id) => {
    try {
      const response = await axiosInstance.delete(`/api/rolesAndPermission/deleteSubAdmin/${id}`);

      if (response.data.success) {
        toast.success("Sub-Admin deleted successfully");
        fetchSubAdmins(); // Refresh the list
        if (onDeleteSuccess) onDeleteSuccess();
      } else {
        toast.error(response.data.message || "Failed to delete sub-admin");
      }
    } catch (error) {
      console.error("Error deleting sub-admin:", error);
      toast.error(error.response?.data?.message || "Failed to delete sub-admin");
    }
    setOpenMenu(null);
  };

  // Calculate days left until access end date
  const calculateDaysLeft = (accessEndDate) => {
    const endDate = new Date(accessEndDate);
    const today = new Date();
    const timeDiff = endDate - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    return daysLeft > 0 ? `${daysLeft} days left` : 'Expired';
  };

  // Format date to DD-MM-YYYY
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB'); // DD/MM/YYYY format
  };

  // Get enabled permissions as string
  // const getEnabledPermissions = (permissionExcess) => {
  //   if (!permissionExcess) return 'None';

  //   const enabledPermissions = Object.entries(permissionExcess)
  //     .filter(([_, enabled]) => enabled)
  //     .map(([key]) => {
  //       // Convert camelCase to readable format
  //       return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  //     });

  //   return enabledPermissions.length > 0 ? enabledPermissions.join(', ') : 'None';
  // };

  // Check if user is currently online (within login time and not expired)
  const checkLoginStatus = (user) => {
    
    
    const now = new Date();
    const accessEndDate = new Date(user.accessEndDate);

    // Check if expired
    if (now > accessEndDate) {
      return 'Offline';
    }

    // Parse login times
    const loginStart = user.loginStartTime || '00:00';
    const loginEnd = user.loginEndTime || '23:59';

    // Convert current time to minutes since midnight
    const currentTime = now.getHours() * 60 + now.getMinutes();

    // Convert login times to minutes since midnight
    const startTime = parseInt(loginStart.split(':')[0]) * 60 + parseInt(loginStart.split(':')[1]);
    const endTime = parseInt(loginEnd.split(':')[0]) * 60 + parseInt(loginEnd.split(':')[1]);

    // Check if within login time
    if (currentTime >= startTime && currentTime <= endTime) {
      return 'Online';
    }

    // Calculate time since last login period ended
    let hoursSinceLastLogin;
    if (currentTime < startTime) {
      // Before today's login time - calculate from yesterday's end time
      hoursSinceLastLogin = Math.floor((currentTime + (24 * 60) - endTime) / 60);
    } else {
      // After today's login time - calculate from today's end time
      hoursSinceLastLogin = Math.floor((currentTime - endTime) / 60);
    }

    return `Last seen ${hoursSinceLastLogin} ${hoursSinceLastLogin === 1 ? 'hr' : 'hrs'}`;
  };

  const tableHeaders = [
    "S. No.", "Name", "Email ID", "Role", "Permission excess", "Expiry Date",
    "Birth place State", "College State", "Passing Year", "Login Time", "Login Status", "Actions"
  ];

  // Utility function to create rowsPerPage options dynamically
  const getRowsPerPageOptions = () => {
    return [5, 10, 15, 20];
  };
     const [isModalOpen, setIsModalOpen] = useState(false);


  return (
    <div className="bg-white p-5 font-sans"  ref={tableRef}>
      <div className="bg-white shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap">
            <thead className="bg-[#F5F5F7] text-[#7C7F88] font-semibold border-b border-gray-200">
              <tr>
                {tableHeaders.map((header, index) => (
                  <th key={index} scope="col" className="px-4 py-4 text-sm text-center tracking-wider">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="12" className="px-4 py-6 text-center text-gray-500 italic">
                    Loading sub-admins...
                  </td>
                </tr>
              ) :  users.map((user, index) => (
                <tr key={user._id} className="border-b border-gray-400/20 hover:bg-gray-50 transition">
                  {/* Dynamic S. No */}
                  <td className="px-4 py-3 text-[#7C7F85] text-center text-sm font-medium">
                    {(page - 1) * rowsPerPage + index + 1}.
                  </td>
                  <td className="px-4 py-3 text-sm text-center font-medium text-gray-800">{user.fullName}</td>
                  <td className="px-4 py-3 text-[#7C7F85] text-sm text-center font-medium">{user.email}</td>
                  <td className="px-4 py-3 text-sm text-center text-gray-500"><RoleBadge role={user.role} /></td>
                  <td className="px-4 py-3 text-sm font-bold text-center text-gray-700">
                    <PermissionDisplay permissionExcess={user.permissionExcess} />
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-[#7C7F85] font-medium">
                    <div>{formatDate(user.accessEndDate)}</div>
                    <div>{calculateDaysLeft(user.accessEndDate)}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-[#7C7F85] font-medium">
                    {Array.isArray(user.birthPlaceState) && user.birthPlaceState.length > 0
                      ? user.birthPlaceState.map((state, idx) => (
                          <span key={idx}>
                            {state}
                            {idx < user.birthPlaceState.length - 1 && ", "}
                          </span>
                        ))
                      : "All"}
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-[#7C7F85] font-medium">
                    {Array.isArray(user.collegeStates) && user.collegeStates.length > 0
                      ? user.collegeStates.map((state, idx) => (
                          <span key={idx}>
                            {state}
                            {idx < user.collegeStates.length - 1 && ", "}
                          </span>
                        ))
                      : "All"}
                  </td>
                                  <td className="px-4 py-3 text-sm text-center text-[#7C7F85] font-medium">
                  {Array.isArray(user.passingYear)
                    ? user.passingYear.length > 0
                      ? user.passingYear.join(", ")
                      : "All"
                    : user.passingYear || "All"}
                </td>
                  <td className="px-4 py-3 text-sm text-center text-[#7C7F85] font-medium">
                    {formatTimeTo12Hour(user.loginStartTime)} - {formatTimeTo12Hour(user.loginEndTime)}
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-500">
                    <LoginStatus status={checkLoginStatus(user)} />
                  </td>
                  <td className="px-4 py-3 text-sm font-medium relative text-center">
                    <button
                      className="p-2 rounded-full hover:bg-gray-100"
                      onClick={() => setOpenMenu(openMenu === user._id ? null : user._id)}
                    >
                      <MoreVertical size={18} className="text-gray-600" />
                    </button>
                    {openMenu === user._id && (
                      <div className="absolute right-15 bottom-0 mt-2 w-28 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                        <button
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => {
                            setSelectedUser(user);
                            setViewOpen(true);
                            setOpenMenu(null);
                          }}
                        >
                          <Eye size={16} /> View
                        </button>
                        <button
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                           onClick={() => openModal(user)}
                        >
                          <Trash2 size={16} /> Delete
                        </button>

                        {isModalOpen && (
                        <ConfirmDelete
                          isOpen={isModalOpen}
                          onClose={closeModal}
                          onConfirm={confirmDelete}
                          deletedData={selectedUser}
                        />
                      )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {!loading && users.length === 0 && (
  <tr>
    <td colSpan="12" className="px-4 py-6 text-center text-gray-500 italic">
      {searchQuery ? `No sub-admins found for "${searchQuery}"` : "No sub-admins available"}
    </td>
  </tr>
)}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
         {!searchQuery && (
            <div className="flex justify-between items-center text-sm p-4">
              <div className="flex items-center gap-2">
                <span>Show</span>
                <select
                  value={rowsPerPage}
                  onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(1); }}
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  {getRowsPerPageOptions().map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <span>Entries</span>
              </div>
              <div className="flex items-center">
                {/* <span className="text-sm text-gray-600 mr-2">
                  Showing {filteredTotal === 0 ? 0 : (page - 1) * rowsPerPage + 1} to {Math.min(page * rowsPerPage, filteredTotal)} of {filteredTotal} entries
                </span> */}
                <button
                  className={`px-3 py-1 border border-gray-300 rounded-l-md ${page === 1 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "hover:bg-gray-100"}`}
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >Previous</button>
                <span className="px-3 py-1 border-t border-b border-gray-300 bg-blue-500 text-white font-medium">{page}</span>
                <button
                  className={`px-3 py-1 border border-gray-300 rounded-r-md ${page === totalPages || totalPages === 0 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "hover:bg-gray-100"}`}
                  disabled={page === totalPages || totalPages === 0}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >Next</button>
              </div>
            </div>
          )}
      </div>

      {/* View Modal */}
      {viewOpen && (
        <Rolenewuser
          setIsOpen={setViewOpen}
          userData={selectedUser}
          isViewMode={true}
          refreshList={fetchSubAdmins}
           onUpdateSuccess={onUpdateSuccess} 
        />
      )}
    </div>
  );
};

export default RolesTable;