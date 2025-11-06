import React, { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../config/axiosConfig";

// Format date for display (from YYYY-MM-DD HH:mm:ss to readable format)
const formatDisplayDate = (dateString) => {
  if (!dateString) return "N/A";
  
  try {
    // dateString is in format "YYYY-MM-DD HH:mm:ss" (IST)
    const datePart = dateString.split(" ")[0]; // Get only the date part
    const [year, month, day] = datePart.split("-");
    
    if (!year || !month || !day) return dateString;
    
    // Create a display format: DD/MM/YYYY (no time)
    const displayDate = `${day}/${month}/${year}`;
    return displayDate;
  } catch (error) {
    console.warn("Error formatting date:", dateString, error);
    return dateString;
  }
};


// Icons
const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10m-11 8h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A8.962 8.962 0 0112 15c2.21 0 4.21.803 5.879 2.134M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 8h18a2 2 0 002-2V8a2 2 0 00-2-2H3a2 2 0 00-2 2v6a2 2 0 002 2z" />
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2l2 4-2 2a16 16 0 006 6l2-2 4 2v2a2 2 0 01-2 2h-2c-7.18 0-13-5.82-13-13V5z" />
    </svg>
);

// Small chevron down icon used by date filter button
const ChevronDown = ({ size = 18 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="inline-block">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
    </svg>
);

// Modal Component
const TicketModal = ({ ticket, onClose, onSave }) => {
    const [status, setStatus] = useState(ticket?.status || "Pending");

    if (!ticket) return null;

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-3">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6 relative">
                {/* Close button */}
                <button
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
                    onClick={onClose}
                >
                    ✕
                </button>

                {/* Header */}
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                    Ticket Details
                </h2>

                {/* Grid Info */}
                <div className="grid grid-rows-4 grid-cols-2 gap-4 text-sm">
                    <div>
                        <span className="block font-semibold text-gray-700">Ticket ID</span>
                        <p className="text-gray-600">{ticket.id}</p>
                    </div>

                    <div className="">
                        <span className="block font-semibold text-gray-700">Assigned Mentor</span>
                        <p className="text-gray-600">{ticket.mentor}</p>
                    </div>

                    <div>
                        <span className="block font-semibold text-gray-700">Student Name</span>
                        <p className="text-gray-600">{ticket.student.name}</p>
                    </div>

                    <div>
                        <span className="block font-semibold text-gray-700">Email</span>
                        <p className="text-gray-600 break-all">{ticket.student.email}</p>
                    </div>

                    <div>
                        <span className="block font-semibold text-gray-700">Subject</span>
                        <p className="text-gray-600">{ticket.subject}</p>
                    </div>

                    <div>
                        <span className="block font-semibold text-gray-700">Created On</span>
                        <p className="text-gray-600">{formatDisplayDate(ticket.dateCreated)}</p>
                    </div>

                    <div>
                        <span className="block font-semibold text-gray-700">Preferred Time</span>
                        <p className="text-gray-600">{ticket.time}</p>
                    </div>

                    <div>
                        <span className="block font-semibold text-gray-700 mb-1">Status</span>
                        <div className="flex flex-wrap gap-2">
                            {["Pending", "Completed"].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setStatus(s)}
                                    className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${status === s
                                        ? s === "Pending"
                                            ? "bg-yellow-100 text-yellow-800 ring-2 ring-yellow-300"
                                            : "bg-green-100 text-green-800 ring-2 ring-green-300"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="sm:col-span-2">
                        <span className="block font-semibold text-gray-700 mb-1">Description</span>
                        <textarea
                            value={
                                ticket.description || "Need guidance on career planning after graduation"
                            }
                            readOnly
                            rows={3}
                            className="w-full rounded-md border border-gray-300 bg-gray-50 p-2 text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">
                    <button
                        type="button"
                        className="px-5 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                        onClick={() => onSave(status)}
                    >
                        Save Status
                    </button>
                </div>
            </div>
        </div>
    );

};

const TicketsTable = () => {
    const [tickets, setTickets] = useState([]);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [loading, setLoading] = useState(false);

    // Date filter state
    const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
    const [showDateFilter, setShowDateFilter] = useState(false);

    // Search & Pagination state
    const [searchTerm, setSearchTerm] = useState("");
    const [entries, setEntries] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Fetch tickets from API with pending filter
    const fetchTickets = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                page: currentPage,
                limit: entries,
                status: 'Pending' // Only fetch pending tickets
            });

            if (searchTerm) {
                params.append('search', searchTerm);
            }

            if (dateRange.startDate) {
                params.append('startDate', dateRange.startDate);
            }

            if (dateRange.endDate) {
                params.append('endDate', dateRange.endDate);
            }

            const response = await axiosInstance.get(`/api/careerGuidence/getAllCareerGuidence?${params.toString()}`);
            const data = response.data;

            if (data.success) {
                // Transform API data to match expected format
                const transformedTickets = data.data.map(ticket => ({
                    id: ticket.ticketId,
                    membershipId: ticket.msId || ticket.ticketId,
                    dateCreated: ticket.createdAt,
                    student: {
                        name: ticket.fullName,
                        email: ticket.email,
                        phone: ticket.phone,
                    },
                    subject: ticket.Title,
                    time: ticket.preferredTime,
                    status: ticket.status,
                    description: ticket.description,
                    mentor: ticket.mentor
                }));

                setTickets(transformedTickets);
                setTotalPages(data.totalPages);
            }
        } catch (error) {
            console.error('Error fetching tickets:', error);
        } finally {
            setLoading(false);
        }
    }, [currentPage, entries, searchTerm, dateRange]);

    // Fetch tickets when component mounts or dependencies change
    useEffect(() => {
        fetchTickets();
    }, [fetchTickets]);

    // Since we're getting filtered data from API, we don't need client-side filtering
    // Just use tickets directly for the table display
    const paginatedTickets = tickets;

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
        // scroll to top of list for better UX
        try {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (e) {
            // ignore scrolling errors in non-browser environments
            void e;
        }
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

    const handleSaveStatus = async (ticketId, newStatus) => {
        try {
            // Clean the ticket ID (remove # if present)
            const cleanTicketId = String(ticketId).replace(/^#/, "");
            
            const response = await axiosInstance.put('/api/careerGuidence/updateStatus', {
                ticketId: cleanTicketId,
                status: newStatus
            });

            const data = response.data;

            if (data.success) {
                // If ticket is no longer pending, remove it from the list
                if (newStatus !== 'Pending') {
                    setTickets(prevTickets => 
                        prevTickets.filter(ticket => 
                            ticket.id !== ticketId && ticket.membershipId !== ticketId
                        )
                    );
                } else {
                    // Update the ticket status
                    setTickets(prevTickets => 
                        prevTickets.map(ticket => 
                            (ticket.id === ticketId || ticket.membershipId === ticketId) 
                                ? { ...ticket, status: newStatus }
                                : ticket
                        )
                    );
                }
                
                setSelectedTicket(null); // Close modal
                toast.success('Status updated successfully!');
            } else {
                console.error('Failed to update status:', data.message);
                toast.error('Failed to update status: ' + data.message);
            }
        } catch (err) {
            console.error('Error updating status:', err);
            toast.error('Failed to update status. Please try again.');
        }
    };

    return (
        <div className="mt-7 rounded-2xl">
            <div className="bg-white rounded-2xl shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)] overflow-hidden">
                <div className="py-8 px-6 flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-gray-700">Total Ticket Raised</h2>
                    <div className="flex flex-row gap-4">
                        {/* Date Range Filter */}
                        <div className="relative dropdown-container">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowDateFilter(!showDateFilter);
                                }} rounded-lg shadow-sm
                                className={`flex items-center gap-3 px-4 py-[8px] border rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md relative ${(dateRange.startDate || dateRange.endDate)
                                    ? 'border-blue-300 bg-blue-50 text-blue-700 shadow-sm'
                                    : 'border-[rgba(205,215,229,1)] shadow-sm text-gray-400'
                                    }
                                    ${showDateFilter ? 'ring-2 ring-blue-100' : 'hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-100'}
                                    `}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5a2.25 2.25 0 002.25-2.25m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5a2.25 2.25 0 012.25 2.25v7.5" />
                                </svg>
                                Date Range
                                <ChevronDown size={16} className="ml-1" />
                                {(dateRange.startDate || dateRange.endDate) && (
                                    <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
                                )}
                            </button>
                            {showDateFilter && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setShowDateFilter(false)}></div>
                                    <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-4 min-w-[300px] dropdown-container">
                                        <div className="space-y-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                                                <input
                                                    type="date"
                                                    value={dateRange.startDate}
                                                    onChange={(e) => {
                                                        const newStartDate = e.target.value;
                                                        setDateRange(prev => {
                                                            // If end date exists and is before new start date, clear it
                                                            if (prev.endDate && prev.endDate < newStartDate) {
                                                                return { startDate: newStartDate, endDate: '' };
                                                            }
                                                            return { ...prev, startDate: newStartDate };
                                                        });
                                                    }}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                                                <input
                                                    type="date"
                                                    value={dateRange.endDate}
                                                    min={dateRange.startDate || undefined}
                                                    onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                                />
                                            </div>
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => {
                                                        setDateRange({ startDate: '', endDate: '' });
                                                        setShowDateFilter(false);
                                                    }}
                                                    className="px-3 py-1 cursor-pointer bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300"
                                                >
                                                    Clear
                                                </button>
                                                <button
                                                    onClick={() => setShowDateFilter(false)}
                                                    className="px-3 py-1 cursor-pointer bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                                                >
                                                    Apply
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </>

                            )}
                        </div>

                        {/* Search Box */}
                        <div className="relative w-[300px] border border-[rgba(205,215,229,1)] rounded-lg shadow-sm">
                            <svg
                                className="absolute left-3 top-1/2 -translate-y-1/2"
                                width="16"
                                height="16"
                                viewBox="0 0 17 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <title>Search by MS ID, student name/email/phone, or subject</title>
                                <path
                                    d="M12.0281 10.3421C12.9963 9.02083 13.43 7.38264 13.2424 5.7553C13.0547 4.12796 12.2595 2.63149 11.0158 1.56528C9.77217 0.499068 8.1718 -0.0582491 6.53489 0.00482408C4.89798 0.0678972 3.34524 0.746709 2.18732 1.90545C1.02941 3.0642 0.351705 4.61742 0.289803 6.25438C0.227901 7.89134 0.786363 9.49131 1.85346 10.7342C2.92056 11.9771 4.4176 12.7712 6.04507 12.9577C7.67255 13.1442 9.31044 12.7094 10.6311 11.7401H10.6301C10.6594 11.7801 10.6921 11.8185 10.7281 11.8551L14.5781 15.7051C14.7656 15.8928 15.0199 15.9983 15.2852 15.9983C15.5505 15.9984 15.8049 15.8932 15.9926 15.7056C16.1802 15.5181 16.2857 15.2638 16.2858 14.9985C16.2859 14.7332 16.1806 14.4788 15.9931 14.2911L12.1431 10.4411C12.1073 10.4049 12.0689 10.3725 12.0281 10.3421ZM12.2861 6.49815C12.2861 7.22042 12.1438 7.93562 11.8674 8.60291C11.591 9.2702 11.1859 9.87651 10.6751 10.3872C10.1644 10.898 9.5581 11.3031 8.89081 11.5795C8.22352 11.8559 7.50832 11.9981 6.78605 11.9981C6.06378 11.9981 5.34859 11.8559 4.6813 11.5795C4.014 11.3031 3.40769 10.898 2.89697 10.3872C2.38624 9.87651 1.98112 9.2702 1.70472 8.60291C1.42832 7.93562 1.28605 7.22042 1.28605 6.49815C1.28605 5.03946 1.86552 3.64051 2.89697 2.60906C3.92842 1.57761 5.32736 0.998147 6.78605 0.998147C8.24474 0.998147 9.64369 1.57761 10.6751 2.60906C11.7066 3.64051 12.2861 5.03946 12.2861 6.49815Z"
                                    fill="#CDD7E5"
                                />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search user..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 rounded-lg"
                            />
                        </div>
                    </div>
                </div>

                <table className="min-w-full table-auto text-sm text-left">
                    <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                        <tr className="font-bold text-base">
                            <th className="px-4 py-2">S. No.</th>
                            <th className="px-4 py-2">MS ID</th>
                            <th className="px-4 py-2">Date Created</th>
                            <th className="px-4 py-2">Student Details</th>
                            {/* <th className="px-4 py-2">Amount</th>  */}
                            <th className="px-4 py-2">Subject</th>
                            <th className="px-4 py-2">Status</th>
                            <th className="px-4 py-2">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {loading ? (
                            <tr>
                                <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                                    Loading tickets...
                                </td>
                            </tr>
                        ) : paginatedTickets.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                                    No pending tickets found
                                </td>
                            </tr>
                        ) : (
                            paginatedTickets.map((ticket, index) => (
                            <tr key={ticket.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3">{(currentPage - 1) * entries + index + 1}.</td>
                                <td className="px-4 py-3 font-medium ">{ticket.membershipId}</td>
                                <td className="px-4 py-3 ">
                                    <div className="flex items-center gap-2">
                                        <CalendarIcon />
                                        <span className="text-sm text-gray-600">{formatDisplayDate(ticket.dateCreated)}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-start gap-2">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <UserIcon />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-800">{ticket.student.name}</p>
                                            <p className="text-xs text-gray-500 flex items-center gap-1">
                                                <MailIcon /> <span>{ticket.student.email}</span>
                                            </p>
                                            <p className="text-xs text-gray-500 flex items-center gap-1">
                                                <PhoneIcon /> <span>{ticket.student.phone}</span>
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                {/* 👇 Amount column after Student Details */}
                                {/* <td className="px-4 py-3">₹100</td> */}

                                <td className="px-4 py-3">
                                    <p className="font-medium text-gray-800">{ticket.subject}</p>
                                    <p className="text-xs text-gray-500">{ticket.time}</p>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`${getStatusClasses(ticket.status)} text-xs px-3 py-1 rounded-full font-medium`}>
                                        {ticket.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3 ">
                                    <button
                                        onClick={() => {
                                           
                                            
                                            const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                                            if (subAdminData && subAdminData.moduleAccess) {
                                                // Extract ticketsRaised module
                                                const JobManagement = subAdminData.moduleAccess.ticketsRaised;
                                                                            
                                            // Example usage
                                            if (JobManagement.view && JobManagement.edit) {
                                                // Both view and edit are true → allow action
                                                setSelectedTicket(ticket)
                                                } else if (JobManagement.view) {
                                                    // Only view is true → deny edit
                                                    toast.error("Access Denied");
                                                } else {
                                                    // Neither view nor edit → deny access
                                                    toast.error("Access Denied");
                                                }
                                            }else{
                                                setSelectedTicket(ticket)
                                            }
                                            

                                            }}
                                        className="text-gray-500 hover:text-blue-800 ml-5 cursor-pointer"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <title>View Ticket Details</title>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </button>
                                </td>
                            </tr>
                            ))
                        )}
                    </tbody>
                </table>
                {/* Bottom Controls: Show Entries & Pagination */}
                <div className="border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between py-10 px-6 gap-2 text-sm">
                    {/* Show Entries */}
                    <div className="flex items-center space-x-2">
                        <label htmlFor="entries" className="text-gray-600 ">
                            Show
                        </label>
                        <select
                            id="entries"
                            value={entries}
                            onChange={(e) => {
                                setEntries(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="border border-gray-300 rounded-md py-1 focus:outline-none text-gray-600 cursor-pointer"
                        >
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="25">25</option>
                            <option value="50">50</option>
                        </select>
                        <span className="text-gray-600">Entries</span>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-center gap-1 rounded-xl border border-gray-300 h-9 mt-2 sm:mt-0 bg-white shadow-md">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-4 h-full text-sm border-transparent text-gray-600 cursor-pointer hover:bg-gray-100 disabled:opacity-40"
                        >
                            Previous
                        </button>

                        {Array.from({ length: totalPages }).map((_, index) => {
                            const page = index + 1;

                            // Show only current, previous, next, and first/last if needed
                            if (
                                page === 1 ||
                                page === totalPages ||
                                Math.abs(currentPage - page) <= 1
                            ) {
                                return (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={`px-3 cursor-pointer h-full text-sm border-transparent ${currentPage === page
                                            ? "bg-blue-600 text-white shadow-md"
                                            : "text-blue-600 hover:bg-gray-100"
                                            }`}
                                    >
                                        {page}
                                    </button>
                                );
                            }

                            // Ellipsis logic
                            if (
                                (page === currentPage - 2 || page === currentPage + 2) &&
                                totalPages > 4
                            ) {
                                return (
                                    <span key={page} className="px-2 text-sm text-gray-500">
                                        ...
                                    </span>
                                );
                            }

                            return null;
                        })}

                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="px-4 h-full text-sm cursor-pointer border-transparent text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal Open */}
            {selectedTicket && (
                <TicketModal
                    ticket={selectedTicket}
                    onClose={() => setSelectedTicket(null)}
                    onSave={(newStatus) => handleSaveStatus(selectedTicket.id || selectedTicket.membershipId, newStatus)}
                />
            )}
        </div>
    );
};

export default TicketsTable;
