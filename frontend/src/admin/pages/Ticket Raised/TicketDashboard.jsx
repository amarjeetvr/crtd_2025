import React, { useState, useEffect } from "react";
// import pending from "../../assets/TicketManagement/pendingStatus.svg";
// import inProgress from "../../assets/TicketManagement/inProgress.svg";
// import completed from "../../assets/TicketManagement/completed.svg";
// import tickethighlight from "../../assets/TicketManagement/tickethighlight.svg";
// import ticketprogress from "../../assets/TicketManagement/ticketprogress.svg";
// import ticketraised from "../../assets/TicketManagement/ticketraised.svg";
// import ticketsolved from "../../assets/TicketManagement/ticketsolved.svg";
import ticketpending from "../../../assets/TicketManagement/ticketpending.svg";
// import TicketComponent from "../TicketComponent";
import TicketTable from "./TicketTable";
import axiosInstance from "../../../config/axiosConfig";
import {toast} from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const TicketDashboard = () => {
  // ticket data and pagination (handled inside TicketTable)
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState();

  // const [completedTickets, setcompletedTickets] = useState()
  // const [inProcessTickets, setinProcessTickets] = useState()
  // const [totalTicketsValue, settotalTickets] = useState()
  const [pendingTicketsValue, setpendingTickets] = useState()


  // const [completedTicketsComp, setcompletedTicketsComp] = useState()
  // const [inProcessTicketsComp, setinProcessTicketsComp] = useState()
  // const [totalTicketsValueComp, settotalTicketsComp] = useState()
  const [pendingTicketsValueComp, setpendingTicketsComp] = useState()


  const [editModalOpen] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [entries, setEntries] = useState(10);
  const [statusFilter] = useState("All");


  // handleCloseModal removed - modal state managed in TicketTable if needed

  // onSubmitData handled in TicketTable (if needed)


  useEffect(() => {
    const getData = async () => {


      try {
        const params = new URLSearchParams();
        params.append('page', currentPage);
        params.append('limit', entries);
  if (statusFilter && statusFilter !== 'All') params.append('status', statusFilter);

        const response = await axiosInstance.get(
          `/api/careerGuidence/getAllCareerGuidence?${params.toString()}`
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
  setTotalPages(response.data.totalPages || 1); // backend totalPages

        const responsetwo = await axiosInstance.get(
          "/api/careerGuidence/getTicketHighlights"
        );

        console.log(responsetwo.data.data);
        // setcompletedTickets(responsetwo.data.data.completedTickets.count)
        // setinProcessTickets(responsetwo.data.data.inProcessTickets.count)
        // settotalTickets(responsetwo.data.data.totalTickets.count)
        setpendingTickets(responsetwo.data.data.pendingTickets.count)


        // setcompletedTicketsComp(
        //   Math.floor(parseFloat(responsetwo.data.data.completedTickets.comparison))
        // );
        // setinProcessTicketsComp(
        //   Math.floor(parseFloat(responsetwo.data.data.inProcessTickets.comparison))
        // );        
        // settotalTicketsComp(
        //   Math.floor(parseFloat(responsetwo.data.data.totalTickets.comparison))
        // );
        setpendingTicketsComp(
          Math.floor(parseFloat(responsetwo.data.data.pendingTickets.comparison))
        );


      } catch (error) {
        console.log(error);
      }
    };


    // Debounce search/status changes to avoid too many requests
    const timeout = setTimeout(() => { getData(); }, 250);
    return () => clearTimeout(timeout);
  }, [currentPage, entries, editModalOpen, statusFilter]);

  // When user changes search or status filter, reset to first page
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, entries]);



  return (
    <div className="relative bg-white ">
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
      <div className="w-full p-6">
        {/* <div className="bg-white h-[280px] max-w-7xl mx-auto rounded-[15px] shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)]  "> */}
        <div className="bg-white w-auto rounded-2xl shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)] p-4 sm:p-5 flex flex-col gap-6 ">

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
              // {
              //   title: "Total Ticket Raised",
              //   value: totalTicketsValue,
              //   comp: totalTicketsValueComp,
              //   icon: ticketraised,
              //   bg: "bg-[rgba(200,212,255,1)]",
              // },
              // {
              //   title: "Total Ticket Solved",
              //   value: completedTickets,
              //   comp: completedTicketsComp,
              //   icon: ticketsolved,
              //   bg: "bg-[rgba(224,253,235,1)]",
              // },
              {
                title: "Total Pending Tickets",
                value: pendingTicketsValue,
                comp: pendingTicketsValueComp,
                icon: ticketpending,
                bg: "bg-[rgba(255,235,235,1)]",
              },
              // {
              //   title: "Total Ticket Progress",
              //   value: inProcessTickets,
              //   comp: inProcessTicketsComp,
              //   icon: ticketprogress,
              //   bg: "bg-[rgba(243,234,255,1)]",
              // },
            ].map(({ title, value, comp, icon, bg }, idx) => (
              <div
                key={idx}
                className={`${bg} rounded-[12px] p-4 shadow-md flex flex-col justify-between min-h-[160px]`}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-600 text-[16px] font-semibold break-words">{title}</p>
                    <p className="mt-4 font-bold text-[32px] font-poppins text-black leading-none">{value}</p>
                  </div>
                  <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center">
                    <img className="w-12 h-12 object-contain" src={icon} alt={title} />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center mt-3">
                  <div
                    className={`px-1.5 flex items-center justify-center w-auto h-6 rounded-[20px] border-[0.25px]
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

        {/* Ticket RaisedSection */}
        <TicketTable />
      </div>
      
      {/* Footer */}
      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </div>
  );
};

export default TicketDashboard;