import React, { useState } from "react";
import { useEffect, useCallback } from "react";
import axiosInstance from "../../../config/axiosConfig";

// Icons
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10m-11 8h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A8.962 8.962 0 0112 15c2.21 0 4.21.803 5.879 2.134M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 8h18a2 2 0 002-2V8a2 2 0 00-2-2H3a2 2 0 00-2 2v6a2 2 0 002 2z"/>
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2l2 4-2 2a16 16 0 006 6l2-2 4 2v2a2 2 0 01-2 2h-2c-7.18 0-13-5.82-13-13V5z"/>
  </svg>
);

// Format date for display (from YYYY-MM-DD HH:mm:ss to readable format)
const formatDisplayDate = (dateString) => {
  if (!dateString) return "N/A";
  
  try {
    // dateString is in format "YYYY-MM-DD HH:mm:ss" (IST)
    const [datePart, timePart] = dateString.split(" ");
    const [year, month, day] = datePart.split("-");
    
    if (!year || !month || !day) return dateString;
    
    // Create a display format: DD/MM/YYYY HH:mm
    const displayDate = `${day}/${month}/${year}`;
    // if (timePart) {
    //   const [hours, minutes] = timePart.split(":");
    //   return `${displayDate} ${hours}:${minutes}`;
    // }
    return displayDate;
  } catch (error) {
    console.warn("Error formatting date:", dateString, error);
    return dateString;
  }
};

// Date Filter Component
const DateFilterModal = ({ isOpen, onClose, onApply, currentRange }) => {
  const [startDate, setStartDate] = useState(currentRange.startDate || "");
  const [endDate, setEndDate] = useState(currentRange.endDate || "");

  const handleApply = () => {
    // Validate dates
    if (startDate && endDate && startDate > endDate) {
      alert("Start date cannot be after end date");
      return;
    }
    onApply(startDate, endDate);
  };

  const handleClear = () => {
    setStartDate("");
    setEndDate("");
    onApply("", "");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <button
          className="absolute top-4 right-4 text-gray-800 hover:text-gray-600 cursor-pointer"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">Filter by Date Range</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border cursor-pointer border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border cursor-pointer border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleClear}
              className="flex-1  px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer"
            >
              Clear
            </button>
            <button
              onClick={handleApply}
              className="flex-1  px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer"
            >
              Apply Filter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Pagination Component
const PaginationControls = ({ currentPage, totalPages, itemsPerPage, onPageChange, onPageSizeChange }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white text-gray-600 py-5 px-5 rounded-b-2xl border-t">
      <div className="flex gap-4 items-center justify-center ">
        <p>Show</p>
        <select
          className="cursor-pointer border border-[#BCBCBC] rounded-md px-2 py-1 "
          value={itemsPerPage}
          onChange={(e) => {
            const newSize = Number(e.target.value);
            onPageSizeChange(newSize);
          }}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={15}>15</option>
          <option value={20}>20</option>
          <option value={25}>25</option>
        </select>
        <p>Entries</p>
      </div>

      <div className="flex h-9 justify-center items-center border border-[#BCBCBC] rounded-xl">
        <button
          className="cursor-pointer px-4 h-full border-transparent hover:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </button>
        
        {/* Always show first page */}
        <button
          className={`px-3 text-sm h-full border-transparent cursor-pointer ${
            currentPage === 1
              ? "bg-blue-600 text-white shadow-md"
              : "text-blue-600 hover:bg-gray-100"
          }`}
          onClick={() => onPageChange(1)}
        >
          1
        </button>

        {/* Show ellipsis if there's a gap after page 1 */}
        {currentPage > 3 && (
          <span className="px-2 text-sm text-gray-500">...</span>
        )}

        {/* Show page before current (if not 1 and not adjacent to 1) */}
        {currentPage > 2 && currentPage <= 3 && (
          <button
            className="px-3 text-sm h-full border-transparent text-blue-600 cursor-pointer hover:bg-gray-100"
            onClick={() => onPageChange(currentPage - 1)}
          >
            {currentPage - 1}
          </button>
        )}

        {/* Show current page (if not 1 and not last) */}
        {currentPage > 1 && currentPage < totalPages && (
          <button
            className="px-3 text-sm h-full border-transparent bg-blue-600 cursor-pointer text-white shadow-md"
            onClick={() => onPageChange(currentPage)}
          >
            {currentPage}
          </button>
        )}

        {/* Show page after current (if not last and not adjacent to last) */}
        {currentPage < totalPages - 1 && currentPage >= totalPages - 2 && (
          <button
            className="px-3 text-sm h-full border-transparent text-blue-600 cursor-pointer hover:bg-gray-100"
            onClick={() => onPageChange(currentPage + 1)}
          >
            {currentPage + 1}
          </button>
        )}

        {/* Show ellipsis if there's a gap before last page */}
        {currentPage < totalPages - 2 && totalPages > 3 && (
          <span className="px-2 text-sm text-gray-500">...</span>
        )}

        {/* Always show last page (if different from first page) */}
        {totalPages > 1 && (
          <button
            className={`px-3 text-sm h-full border-transparent cursor-pointer ${
              currentPage === totalPages
                ? "bg-blue-600 text-white shadow-md"
                : "text-blue-600 hover:bg-gray-100"
            }`}
            onClick={() => onPageChange(totalPages)}
          >
            {totalPages}
          </button>
        )}

        <button
          className="cursor-pointer px-4 h-full border-transparent hover:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

// Modal Component
const TicketModal = ({ ticket, onClose }) => {
  if (!ticket) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative">
        {/* Close button */}
        <button
          className="absolute top-4 right-4 text-gray-800 hover:text-gray-600 cursor-pointer"
          onClick={onClose}
        >
          ✕ 
        </button>

        <h2 className="text-xl font-semibold mb-4">Ticket Details</h2>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <p><span className="font-semibold">Ticket ID:</span> {ticket.ticketId}</p>
          <p>
            <span className="font-semibold">Status:</span>{" "}
            <span className={`${ticket.status === "Completed" ? "bg-green-100" : "bg-yellow-100"} ${ticket.status === "Completed" ? "text-green-700" : "text-yellow-700"} px-2 py-0.5 rounded-full text-xs`}>
              {ticket.status}
            </span>
          </p>
          <p><span className="font-semibold">Student Name:</span> {ticket.fullName}</p>
          <p><span className="font-semibold">Email:</span> {ticket.email}</p>
          <p><span className="font-semibold">Subject:</span> {ticket.Title}</p>
          <p><span className="font-semibold">Created On:</span> {formatDisplayDate(ticket.createdAt)}</p>
          <p><span className="font-semibold">Preferred Time:</span> {ticket.preferredTime}</p>
          <p><span className="font-semibold">Amount:</span> {ticket.amount ? `₹${ticket.amount}` : "Free"}</p>
          <p className="col-span-2"><span className="font-semibold">Assigned Mentor:</span> {ticket.mentor}</p>
          <p className="col-span-2"><span className="font-semibold">Description:</span></p>
          <textarea
            value={ticket.description}
            readOnly
            className="col-span-2 border rounded-md p-2 text-sm bg-gray-50 w-full"
          />
        </div>
      </div>
    </div>
  );
};

const CareerGuidanceTickets = () => {
  // const ticketsData = [
  //   {
  //     id: 1,
  //     membershipId: "8430484375",
  //     dateCreated: "24-09-2025",
  //     student: {
  //       name: "Rahul Kumar",
  //       email: "rahulk75078@gmail.com",
  //       phone: "+91 9876543210",
  //     },
  //     subject: "Career Planning",
  //     time: "Morning (10:00 AM – 12:00 PM)",
  //     status: "Completed",
  //   },
  //   {
  //     id: 2,
  //     membershipId: "8430484778",
  //     dateCreated: "24-09-2025",
  //     student: {
  //       name: "Mohan Singh",
  //       email: "john@example.com",
  //       phone: "+91 9876543210",
  //     },
  //     subject: "Career Planning",
  //     time: "Morning (10:00 AM – 12:00 PM)",
  //     status: "Pending",
  //   },
  //   {
  //     id: 3,
  //     membershipId: "8430484389",
  //     dateCreated: "24-09-2025",
  //     student: {
  //       name: "Gopi Chandra",
  //       email: "gopi75078@gmail.com",
  //       phone: "+91 9876543243",
  //     },
  //     subject: "Career Planning",
  //     time: "Morning (10:00 AM – 12:00 PM)",
  //     status: "Pending",
  //   },
  //   {
  //     id: 4,
  //     membershipId: "8430484308",
  //     dateCreated: "24-09-2025",
  //     student: {
  //       name: "Anurag Singh",
  //       email: "anurag78@gmail.com",
  //       phone: "+91 9876543267",
  //     },
  //     subject: "Accounting Planning",
  //     time: "Evening (10:00 AM – 12:00 PM)",
  //     status: "Completed",
  //   },
  // ];

  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: "",
    endDate: ""
  });

  const fetchData = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      let url = `/api/careerGuidence/getAllCareerGuidence?page=${page}&limit=${itemsPerPage}`;
      
      // Add search parameter if search term exists
      if (searchTerm.trim()) {
        url += `&search=${encodeURIComponent(searchTerm.trim())}`;
      }
      
      // Add date range filter if dates are selected
      if (dateRange.startDate || dateRange.endDate) {
        if (dateRange.startDate) {
          url += `&startDate=${dateRange.startDate}`;
        }
        if (dateRange.endDate) {
          url += `&endDate=${dateRange.endDate}`;
        }
      }
      
      
      const res = await axiosInstance.get(url);
      const data = res.data;
      if (data.success) {
        setTickets(data.data);
        setCurrentPage(data.currentPage);
        setTotalPages(data.totalPages);
        setTotalRecords(data.totalRecords);
      }
    } catch (error) {
      console.error('Error fetching tickets:', error);
    } finally {
      setLoading(false);
    }
  }, [itemsPerPage, searchTerm, dateRange.startDate, dateRange.endDate]);

  useEffect(() => {
    fetchData(currentPage);
  }, [fetchData, currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePageSizeChange = (newSize) => {
    setItemsPerPage(newSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleDateFilter = (startDate, endDate) => {
    setDateRange({ startDate, endDate });
    setCurrentPage(1); // Reset to first page when filtering
    setShowDateFilter(false); // Close the date filter
  };

  const clearFilters = () => {
    setSearchTerm("");
    setDateRange({ startDate: "", endDate: "" });
    setCurrentPage(1);
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="p-4">
      <div className="bg-white shadow-xl rounded-lg overflow-hidden">
        <div className="p-4 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-lg font-semibold text-gray-700">Career Guidance Tickets</h2>
            
            {/* Search and Filter Controls */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              {/* Search Bar */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name or MS ID..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
                />
                <svg
                  className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              {/* Filter Button */}
              <button
                onClick={() => setShowDateFilter(true)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 cursor-pointer rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <svg
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 13.414V19a1 1 0 01-.447.894l-4 2.5A1 1 0 018 21.5V13.414L3.293 6.707A1 1 0 013 6V4z"
                  />
                </svg>
                <span>Filter</span>
                {(dateRange.startDate || dateRange.endDate) && (
                  <span className="ml-1 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                    Active
                  </span>
                )}
              </button>

              {/* Clear Filters Button */}
              {(searchTerm || dateRange.startDate || dateRange.endDate) && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 underline"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>

        <table className="min-w-full table-auto text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr className="font-bold text-base">
              <th className="px-4 py-2">S. No.</th>
              <th className="px-4 py-2">MS ID</th>
              <th className="px-4 py-2">Date Created</th>
              <th className="px-4 py-2">Student Details</th>
              <th className="px-4 py-2 text-center">Amount</th> 
              <th className="px-4 py-2">Subject</th>
              <th className="px-4 py-2 text-center">Status</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr>
                <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : tickets.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                  No tickets found
                </td>
              </tr>
            ) : (
              tickets.map((ticket, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                  <td className="px-4 py-3 font-medium">{ticket.msId}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <CalendarIcon /> {formatDisplayDate(ticket.createdAt)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <UserIcon />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{ticket.fullName}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MailIcon /> <span>{ticket.email}</span>
                        </p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <PhoneIcon /> <span>{ticket.phone}</span>
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* 👇 Amount column after Student Details */}
                  <td className="px-4 py-3 text-center">{ticket.amount ? `₹${ticket.amount}` : "Free"}</td>

                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-800">{ticket.Title}</p>
                    <p className="text-xs text-gray-500">{ticket.preferredTime.split(" ")[0] + " (" + ticket.preferredTime.split(" ")[1] + ")"}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`${getStatusClasses(ticket.status)} text-xs px-3 py-1 rounded-full font-medium`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 ">
                    <button
                      onClick={() => setSelectedTicket(ticket)}
                      className="text-gray-500 hover:text-blue-800 ml-5 cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination Controls */}
        {!loading && tickets.length > 0 && (
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            totalRecords={totalRecords}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </div>

      {/* Modal Open */}
      {selectedTicket && (
        <TicketModal ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
      )}

      {/* Date Filter Modal */}
      <DateFilterModal
        isOpen={showDateFilter}
        onClose={() => setShowDateFilter(false)}
        onApply={handleDateFilter}
        currentRange={dateRange}
      />
    </div>
  );
};

export default CareerGuidanceTickets;
