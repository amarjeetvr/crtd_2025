import React, { useState } from "react";
import pending from "../../assets/TicketManagement/pendingStatus.svg";
import inProgress from "../../assets/TicketManagement/inProgress.svg";
import completed from "../../assets/TicketManagement/completed.svg";
import tickethighlight from "../../assets/TicketManagement/tickethighlight.svg";
import ticketpending from "../../assets/TicketManagement/ticketpending.svg";
import ticketprogress from "../../assets/TicketManagement/ticketprogress.svg";
import ticketraised from "../../assets/TicketManagement/ticketraised.svg";
import ticketsolved from "../../assets/TicketManagement/ticketsolved.svg";
import TicketComponent from "./TicketComponent";
import { useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const TicketDashboard = () => {
  // for search functionality
  const [searchTerm, setSearchTerm] = useState("");
  const [showData, setShowData] = useState(false)
  const [tickets, setTickets] = useState([])
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPageslist, setTotalPages] = useState()

  const [completedTickets, setcompletedTickets] = useState()
  const [inProcessTickets, setinProcessTickets] = useState()
  const [pendingTicketsValue, setpendingTickets] = useState()
  const [totalTicketsValue, settotalTickets] = useState()



  const [completedTicketsComp, setcompletedTicketsComp] = useState()
  const [inProcessTicketsComp, setinProcessTicketsComp] = useState()
  const [pendingTicketsValueComp, setpendingTicketsComp] = useState()
  const [totalTicketsValueComp, settotalTicketsComp] = useState()


  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editTicket, setEditTicket] = useState(null);
  const [entries, setEntries] = useState(10);
  const [statusFilter, setStatusFilter] = useState("All");


  const handleCloseModal = () => {
    setEditModalOpen(false);
    setEditTicket(null);
  };

  const onSubmitData = async (e) => {
    e.preventDefault();

    // Prepare payload
    const payload = {
      ticketId: editTicket?.ticketId,
      status: editTicket?.status,
    };

    console.log("Submitting:", payload);



    const cleanTicketId = payload.ticketId.replace(/^#/, ""); // removes '#' only from start

    await axios.put("/api/careerGuidence/updateStatus", {
      ticketId: cleanTicketId,
      status: payload.status
    });

    toast.success("Status Changed Successfully")

    handleCloseModal();
  }


  useEffect(() => {
    const getData = async () => {


      try {
        const response = await axios.get(
          `/api/careerGuidence/getAllCareerGuidence?page=${currentPage}&limit=${entries}`
        );

        const formattedData = response.data.data.map((item) => ({
          description: item.description || "",
          dateOfTicketRaised: item.createdAt || " ",
          status: item.status,
          ticketId: `#${item.ticketId}`,
          title: item.Title || "",
          user: item.fullName || "Unknown",
        }));




        setTickets(formattedData);
        setTotalPages(response.data.totalPages); // ✅ backend totalPages

        const responsetwo = await axios.get(
          "/api/careerGuidence/getTicketHighlights"
        );

        console.log(responsetwo.data.data);
        setcompletedTickets(responsetwo.data.data.completedTickets.count)
        setinProcessTickets(responsetwo.data.data.inProcessTickets.count)
        setpendingTickets(responsetwo.data.data.pendingTickets.count)
        settotalTickets(responsetwo.data.data.totalTickets.count)


        setcompletedTicketsComp(
          Math.floor(parseFloat(responsetwo.data.data.completedTickets.comparison))
        );
        setinProcessTicketsComp(
          Math.floor(parseFloat(responsetwo.data.data.inProcessTickets.comparison))
        );
        setpendingTicketsComp(
          Math.floor(parseFloat(responsetwo.data.data.pendingTickets.comparison))
        );
        settotalTicketsComp(
          Math.floor(parseFloat(responsetwo.data.data.totalTickets.comparison))
        );



      } catch (error) {
        console.log(error);
      }
    };


    getData();
  }, [currentPage, entries, editModalOpen]);





  // Filter tickets based on search term

 const filteredTickets = tickets.filter((ticket) => {
  const matchesSearch = Object.values(ticket)
    .join(" ")
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === "All" ? true : ticket.status === statusFilter;

  return matchesSearch && matchesStatus;
});





  const totalPages = totalPageslist


  const currentData = filteredTickets;


  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Edit modal state

  const handleEditClick = (ticket) => {

    setEditTicket(ticket);
    setEditModalOpen(true);
  };





  return (
    <div className="relative bg-white">
      <div className="p-6 w-full">
        {/* <div className="bg-white h-[280px] max-w-7xl mx-auto rounded-[15px] shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)]  "> */}
        <div className="bg-white w-auto mx-auto rounded-2xl shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)] p-4 sm:p-5 flex flex-col gap-6">

          
          {/* Ticket's Highlights */}
          <div className='flex gap-2'>
            <div className='pt-2'>
              <div className='bg-[#0035FF] h-[43px] w-[46px] flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]'>
                <svg xmlns="http://www.w3.org/2000/svg" width="29" height="29" viewBox="0 0 29 29" fill="none">
                  <path d="M22.9596 4.83854H20.543V3.63021C20.543 3.30974 20.4157 3.00239 20.1891 2.77579C19.9625 2.54918 19.6551 2.42188 19.3346 2.42188C19.0142 2.42188 18.7068 2.54918 18.4802 2.77579C18.2536 3.00239 18.1263 3.30974 18.1263 3.63021V4.83854H10.8763V3.63021C10.8763 3.30974 10.749 3.00239 10.5224 2.77579C10.2958 2.54918 9.98844 2.42188 9.66797 2.42188C9.3475 2.42188 9.04015 2.54918 8.81355 2.77579C8.58694 3.00239 8.45963 3.30974 8.45963 3.63021V4.83854H6.04297C5.08156 4.83854 4.15953 5.22046 3.47971 5.90028C2.79989 6.5801 2.41797 7.50213 2.41797 8.46354V22.9635C2.41797 23.9249 2.79989 24.847 3.47971 25.5268C4.15953 26.2066 5.08156 26.5885 6.04297 26.5885H22.9596C23.921 26.5885 24.8431 26.2066 25.5229 25.5268C26.2027 24.847 26.5846 23.9249 26.5846 22.9635V8.46354C26.5846 7.50213 26.2027 6.5801 25.5229 5.90028C24.8431 5.22046 23.921 4.83854 22.9596 4.83854ZM24.168 22.9635C24.168 23.284 24.0407 23.5914 23.8141 23.818C23.5875 24.0446 23.2801 24.1719 22.9596 24.1719H6.04297C5.7225 24.1719 5.41515 24.0446 5.18855 23.818C4.96194 23.5914 4.83464 23.284 4.83464 22.9635V14.5052H24.168V22.9635ZM24.168 12.0885H4.83464V8.46354C4.83464 8.14307 4.96194 7.83573 5.18855 7.60912C5.41515 7.38251 5.7225 7.25521 6.04297 7.25521H8.45963V8.46354C8.45963 8.78401 8.58694 9.09136 8.81355 9.31796C9.04015 9.54457 9.3475 9.67187 9.66797 9.67187C9.98844 9.67187 10.2958 9.54457 10.5224 9.31796C10.749 9.09136 10.8763 8.78401 10.8763 8.46354V7.25521H18.1263V8.46354C18.1263 8.78401 18.2536 9.09136 18.4802 9.31796C18.7068 9.54457 19.0142 9.67187 19.3346 9.67187C19.6551 9.67187 19.9625 9.54457 20.1891 9.31796C20.4157 9.09136 20.543 8.78401 20.543 8.46354V7.25521H22.9596C23.2801 7.25521 23.5875 7.38251 23.8141 7.60912C24.0407 7.83573 24.168 8.14307 24.168 8.46354V12.0885Z" fill="white" />
                </svg>
                <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
              </div>
            </div>

            <div className='ml-2'>
              <p className='font-bold text-[24px]'>Ticket's Highlights</p>
              <p className='text-[rgb(145,142,142,1)] font-medium text-[18px] -mt-1'>Real Time Activity Summary</p>
            </div>
          </div>

          {/* Ticket Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Common Card Style */}
            {[
              {
                title: "Total Ticket Raised",
                value: totalTicketsValue,
                comp: totalTicketsValueComp,
                icon: ticketraised,
                bg: "bg-[rgba(200,212,255,1)]",
              },
              {
                title: "Total Ticket Solved",
                value: completedTickets,
                comp: completedTicketsComp,
                icon: ticketsolved,
                bg: "bg-[rgba(224,253,235,1)]",
              },
              {
                title: "Total Pending Tickets",
                value: pendingTicketsValue,
                comp: pendingTicketsValueComp,
                icon: ticketpending,
                bg: "bg-[rgba(255,235,235,1)]",
              },
              {
                title: "Total Ticket Progress",
                value: inProcessTickets,
                comp: inProcessTicketsComp,
                icon: ticketprogress,
                bg: "bg-[rgba(243,234,255,1)]",
              },
            ].map(({ title, value, comp, icon, bg }, idx) => (
              <div
                key={idx}
                className={`${bg} rounded-[12px] p-4 shadow-md flex flex-col justify-between min-h-[160px]`}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-600 text-[16px] font-semibold break-words">{title}</p>
                    <p className="font-bold text-[32px] font-poppins text-black leading-none">{value}</p>
                  </div>
                  <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center">
                    <img className="w-12 h-12 object-contain" src={icon} alt={title} />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center mt-3">
                  <div
                    className={`flex items-center justify-center w-16 h-7 rounded-[20px] border-[0.25px]
            ${comp > 0
                        ? "bg-[rgba(226,232,255,1)] border-[rgba(172,189,251,1)]"
                        : comp < 0
                          ? "bg-[rgba(222,254,234,1)] border-[rgba(121,255,143,1)]"
                          : "bg-gray-100 border-gray-300"
                      }`}
                  >
                    {comp > 0 ? (
                      // ✅ Positive Arrow
                      <svg width="13" height="8" viewBox="0 0 13 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.33398 0.968994H11.6981V4.33315" stroke="#00702C" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M11.6972 0.968994L6.94531 5.72087C6.8667 5.79792 6.76102 5.84108 6.65095 5.84108C6.54088 5.84108 6.43519 5.79792 6.35658 5.72087L4.42219 3.78648C4.34359 3.70943 4.2379 3.66627 4.12783 3.66627C4.01776 3.66627 3.91207 3.70943 3.83347 3.78648L0.763672 6.85627" stroke="#00702C" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : comp < 0 ? (
                      // 🔻 Negative Arrow
                      <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.16406 6.91382L12.8783 6.91382V3.48525" stroke="#EE0909" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M12.8781 6.91382L7.63164 2.07096C7.54485 1.99244 7.42817 1.94845 7.30664 1.94845C7.18511 1.94845 7.06843 1.99244 6.98164 2.07096L4.84593 4.04239C4.75914 4.12092 4.64245 4.1649 4.52093 4.1649C4.3994 4.1649 4.28271 4.12092 4.19593 4.04239L0.806641 0.913818" stroke="#EE0909" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : null}

                    <span
                      className={`ml-1 flex items-center font-poppins font-semibold text-[12px]
              ${comp > 0
                          ? "text-[rgba(0,112,44,1)]"
                          : comp < 0
                            ? "text-[rgba(238,9,9,1)]"
                            : "text-gray-600"
                        }`}
                    >
                      {comp > 0 ? `+${comp}%` : `${comp}%`}
                    </span>
                  </div>

                  <p className="ml-4 text-[rgba(108,107,107,1)] font-[500] text-[13px]">vs last month</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* You can keep the ticket table below here */}

        {/* Ticket RaisedSection */}
                <div className="bg-white w-auto mx-auto rounded-[15px] shadow-[4px_4px_20px_0px_rgba(0,0,0,0.25)] pb-4 mt-6 sm:p-5 flex flex-col gap-6">

          {/* Header and Search */}
          <div className="flex justify-between items-center mb-4 px-6 py-6">
            <h3 className="text-[24px] font-bold font-poppins">
              Total Ticket Raised
            </h3>

            {/* <div className="flex gap-3 items-center"> */}
    {/* ✅ Status Dropdown */}
    <div className="relative w-[200px] border border-[rgba(205,215,229,1)] rounded-lg shadow-sm">
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-full pl-3 pr-8 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 rounded-lg appearance-none"
      >
        <option value="All">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
        <option value="In Process">In Progress</option>
      </select>

      {/* Custom Arrow */}
      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
        <svg
          className="w-4 h-4 text-gray-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>

            <div className="relative w-[460px] border border-[rgba(205,215,229,1)] rounded-lg shadow-sm">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2"
                width="16"
                height="16"
                viewBox="0 0 17 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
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

          {/* Table */}
          <div className="overflow-x-auto bg-white rounded-[12px]">
            <table className="min-w-full text-sm text-left text-gray-500 font-poppins">
              <thead className="bg-[#F9FAFC] text-[13px] text-[#7C7F86] font-semibold text-left ">
                <tr className="text-center">
                  <th className="px-4 py-2 rounded-tl-lg">Ticket Id</th>
                  <th className="px-18 py-2">Title</th>
                  <th className="px-10 py-2">Description</th>
                  <th className="px-4 py-2">Date of Ticket Raised</th>
                  <th className="px-15 py-2">User</th>
                  <th className="px-9 py-2">Status</th>
                  <th className="px-4 py-2   rounded-tr-lg text-center"></th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F5F7F6] text-[13px] font-medium text-[rgba(17,24,39,1)] text-center">
                {currentData.map((ticket) => (
                  <tr
                    key={ticket.ticketId}
                    className="hover:bg-[#F9FAFB] transition-all"
                  >
                    <td className="px-4 py-2 text-[rgba(124,127,134,1)] align-middle">
                      {ticket.ticketId}
                    </td>
                    <td className="px-4 py-2  text-[rgba(124,127,134,1)] align-middle">
                      {ticket.title}
                    </td>
                    <td className="px-4 py-2 text-[rgba(124,127,134,1)] align-middle">


                      <button


                        className="cursor-pointer  text-[10px] hover:bg-gray-300 text-blue-500 bg-gray-200 px-4 py-2 rounded-xl pl-4"
                        onClick={() => {
                          setShowData(true);
                          setSelectedTicket(ticket);
                        }}
                      > view

                      </button>
                    </td>
                    <td className="px-4 py-2 text-[rgba(124,127,134,1)] align-middle">
                      {ticket.dateOfTicketRaised}
                    </td>
                    <td className="px-4 py-2 text-[rgba(17,24,39,1)] align-middle">
                      {ticket.user}
                    </td>


                    {/* Status with colored indicators */}
                    <td className="px-4 py-2 text-center">
                      {ticket.status === "Pending" && (
                        <div className="inline-flex items-center gap-2 bg-red-100 text-red-500 font-medium text-xs px-3 py-1 rounded-full">
                          <img src={pending} alt="Pending" className="w-3 h-3" />
                          <span>Pending</span>
                        </div>
                      )}
                      {ticket.status === "Completed" && (
                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-600 font-medium text-xs px-3 py-1 rounded-full">
                          <img src={completed} alt="Completed" className="w-3 h-3" />
                          <span>Completed</span>
                        </div>
                      )}
                      {ticket.status === "In Process" && (

                        <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-600 font-medium text-xs px-3 py-1 rounded-full">
                          <img src={inProgress} alt="In Progress" className="w-3 h-3" />
                          <span>In Progress</span>

                        </div>
                      )}
                    </td>


                    {/* Eye / Edit Icon */}
                    <td className="px-4 py-4 text-center">
                      <button
                        onClick={() => handleEditClick(ticket)}
                        className="p-2 rounded hover:bg-gray-100 focus:outline-none"
                        title="Edit Ticket"
                      >
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 17 17"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M4.95703 12.0494L8.08291 12.0388L14.9056 5.28132C15.1733 5.01357 15.3207 4.65798 15.3207 4.27973C15.3207 3.90148 15.1733 3.5459 14.9056 3.27815L13.7822 2.15473C13.2467 1.61923 12.3124 1.62207 11.7811 2.15261L4.95703 8.91153V12.0494ZM12.7806 3.15632L13.9061 4.27761L12.7749 5.39819L11.6515 4.27548L12.7806 3.15632ZM6.3737 9.50228L10.6449 5.2714L11.7684 6.39482L7.49782 10.6243L6.3737 10.6278V9.50228Z"
                            fill="#697381"
                          />
                          <path
                            d="M3.54167 14.875H13.4583C14.2396 14.875 14.875 14.2396 14.875 13.4583V7.3185L13.4583 8.73517V13.4583H5.77858C5.76017 13.4583 5.74104 13.4654 5.72263 13.4654C5.69925 13.4654 5.67587 13.459 5.65179 13.4583H3.54167V3.54167H8.39162L9.80829 2.125H3.54167C2.76037 2.125 2.125 2.76037 2.125 3.54167V13.4583C2.125 14.2396 2.76037 14.875 3.54167 14.875Z"
                            fill="#697381"
                          />
                        </svg>
                      </button>
                    </td>
                    {/* Edit Ticket Modal */}



                    {showData && (<TicketComponent description={selectedTicket.description} showbox={setShowData} />)}

                    {editModalOpen && (
                      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/5 ">
                        <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg relative">
                          <div className="pt-4 border-b border-gray-400">
                            <button
                              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-4xl font-normal"
                              onClick={handleCloseModal}
                              aria-label="Close "
                            >
                              &times;
                            </button>
                            <h2 className="text-xl flex items-start pl-6 font-bold mb-4">
                              Ticket Status Edit
                            </h2>
                          </div>

                          {/* Form Start */}
                          <form
                            onSubmit={onSubmitData}
                            className="p-6"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                              <div>
                                <label className="text-sm font-semibold text-gray-700 items-start flex mb-2 ml-1">
                                  Ticket Id
                                </label>
                                <input
                                  type="text"
                                  className="w-full border border-gray-200 rounded-md px-3 py-2 bg-gray-100 text-gray-700 placeholder-gray-400"
                                  value={editTicket?.ticketId || ""}
                                  disabled
                                />
                              </div>

                              <div>
                                <label className="text-sm font-semibold text-gray-700 items-start flex mb-2 ml-1">
                                  Status
                                </label>
                            <div className="relative w-full">
                                  <select
                                    className="w-full border border-gray-400 rounded-md px-3 py-2 bg-white text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={editTicket?.status || ""}
                                    onChange={(e) =>
                                      setEditTicket((prev) => ({ ...prev, status: e.target.value }))
                                    }
                                  >
                                    <option value="">Select</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Pending">Pending</option>
                                    <option value="In Process">In Progress</option>
                                  </select>

                                  {/* Custom Arrow */}
                                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                                    <svg
                                      className="w-4 h-4 text-gray-600"
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                  </div>
                                </div>

                              </div>
                            </div>

                            {/* Buttons */}
                            <div className="mt-8 flex justify-end gap-3">
                              <button
                                type="button"
                                className="px-5 py-2 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                                onClick={handleCloseModal}
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
                              >
                                Update Ticket
                              </button>
                            </div>
                          </form>
                          {/* Form End */}
                        </div>
                      </div>

                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* Bottom Controls: Show Entries & Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-10 ml-5 gap-2 text-sm">
          {/* Show Entries */}
          <div className="flex items-center space-x-2">
            <label htmlFor="entries" className="text-gray-600">
              Show
            </label>
            <select
              id="entries"
              value={entries}
              onChange={(e) => {
                setEntries(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-md py-1 focus:outline-none text-gray-600"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span className="text-gray-600">Entries</span>
          </div>

          {/* Pagination */}
          {/* Pagination */}
          <div className="flex items-center justify-center gap-1 rounded-xl border border-gray-300 h-9 mt-2 mr-4 sm:mt-0 bg-white shadow-md">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 h-full text-sm border-transparent text-gray-600 hover:bg-gray-100 disabled:opacity-40"
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, index) => {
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
                    className={`px-3 h-full text-sm border-transparent ${currentPage === page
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
              className="px-4 h-full text-sm border-transparent text-gray-600 hover:bg-gray-100 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
      {/* Footer */}
      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26.3px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </div>
  );
};

export default TicketDashboard;