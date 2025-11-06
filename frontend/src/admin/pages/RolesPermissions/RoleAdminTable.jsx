import React, { useState, useEffect } from 'react';
import axiosInstance from "../../../config/axiosConfig";
import { toast } from 'react-toastify';
import Rolenewuser from "./Rolenewuser";

const RoleAdminTable = ({ refreshTrigger }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalSuperAdmins, setTotalSuperAdmins] = useState(0);

  // Fetch super-admins data
  const fetchSuperAdmins = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(
        `/api/rolesAndPermission/getAllSuperAdmin?page=${page}&limit=${rowsPerPage}`
      );

      if (response.data.success) {
        setUsers(response.data.superAdmins);
        setTotalPages(response.data.totalPages);
        setTotalSuperAdmins(response.data.totalSuperAdmins);
      } else {
        toast.error("Failed to fetch super-admins");
      }
    } catch (error) {
      console.error("Error fetching super-admins:", error);
      toast.error("Failed to load super-admins data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuperAdmins();
  }, [page, rowsPerPage, refreshTrigger]);

  // Format date to readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB"); // DD/MM/YYYY format
  };

  const tableHeaders = [
    "S. No.",
    "Name",
    "Email ID",
    "Role",
    "Designation",
    "Created At",
  ];

  // Utility function to create rowsPerPage
  const getRowsPerPageOptions = () => {
    return [5, 10, 15, 20];
  };


  return (
    <div className="mt-6">
      <h1 className="px-6 py-1 text-2xl text-blue-800 text-shadow-md font-bold rounded-md">
        Super Admins
      </h1>
      <div className="bg-white p-5 font-sans">
        <div className="bg-white shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full whitespace-nowrap">
              <thead className="bg-[#F5F5F7] text-[#7C7F88] font-semibold border-b border-gray-200">
                <tr>
                  {tableHeaders.map((header, index) => (
                    <th
                      key={index}
                      scope="col"
                      className="px-4 py-4 text-sm text-center tracking-wider"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-4 py-6 text-center text-gray-500 italic"
                    >
                      Loading super-admins...
                    </td>
                  </tr>
                ) : users.map((user, index) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-400/20 hover:bg-gray-50 transition"
                  >
                    {/* Dynamic S. No */}
                    <td className="px-4 py-3 text-[#7C7F85] text-center text-sm font-medium">
                      {(page - 1) * rowsPerPage + index + 1}.
                    </td>
                    <td className="px-4 py-3 text-sm text-center font-medium text-gray-800">
                      {user.fullName}
                    </td>
                    <td className="px-4 py-3 text-[#7C7F85] text-sm text-center font-medium">
                      {user.email}
                    </td>
                    <td className="px-4 py-3 text-sm text-center text-gray-500">
                      <span className="px-4 py-0.5 text-xs font-semibold rounded-full bg-orange-400 text-white">
                        Super-Admin
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-center text-[#7C7F85] font-medium">
                      {user.designation}
                    </td>
                    <td className="px-4 py-3 text-sm text-center text-[#7C7F85] font-medium">
                      {formatDate(user.createdAt)}
                    </td>
                  </tr>
                ))}
                {!loading && users.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-4 py-6 text-center text-gray-500 italic"
                    >
                      No super-admins available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center text-sm p-4">
            <div className="flex items-center gap-2">
              <span>Show</span>
              <select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(1);
                }}
                className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                {getRowsPerPageOptions(totalSuperAdmins).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <span>Entries</span>
            </div>
           <div className="flex items-center justify-center gap-1 rounded-xl border border-gray-300 h-9 mt-2 mr-4 sm:mt-0 bg-white shadow-md">
            
              {/* <span className="text-sm text-gray-600 mr-2">
                Showing {(page - 1) * rowsPerPage + 1} to{" "}
                {Math.min(page * rowsPerPage, totalSuperAdmins)} of{" "}
                {totalSuperAdmins} entries
              </span> */}
              <button
                // className={`border border-gray-300 rounded-l-md ${page === 1
                //     ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                //     : "hover:bg-gray-100"
                //   }`}
                  className="px-4 h-full text-sm border-transparent text-gray-600 hover:bg-gray-100 disabled:opacity-40"
            
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>

                {Array.from({ length: totalPages }).map((_, index) => {
              const p = index + 1;

              // Show only current, previous, next, and first/last if needed
              if (
                p === 1 ||
                p === totalPages ||
                Math.abs(page - p) <= 1
              ) {
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-3 h-full text-sm border-transparent ${page === p
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-blue-600 hover:bg-gray-100"
                      }`}
                  >
                    {p}
                  </button>
                );
              }

              // Ellipsis logic
              if (
                (p === page - 2 || p === page + 2) &&
                totalPages > 4
              ) {
                return (
                  <span key={p} className="px-2 text-sm text-gray-500">
                    ...
                  </span>
                );
              }

              return null;
            })}


              <button
                // className={`px-3 py-1 border border-gray-300 rounded-r-md ${page === totalPages || totalPages === 0
                //     ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                //     : "hover:bg-gray-100"
                //   }`}
                  className="px-4 h-full text-sm border-transparent text-gray-600 hover:bg-gray-100 disabled:opacity-40"
            
                disabled={page === totalPages || totalPages === 0}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* View Modal */}
        {viewOpen && (
          <Rolenewuser
            setIsOpen={setViewOpen}
            userData={selectedUser}
            isViewMode={true}
          />
        )}
      </div>
    </div>
  );
};

export default RoleAdminTable;
