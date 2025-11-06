import React, { useState, useEffect } from "react";
import { userManagementAPI } from "../../../services/userManagementAPI"; // importing required axios-api
import material from "../../assets/Dashboard/material-symbols_bigtop-updates.svg";
import simple_icons from "../../assets/Dashboard/simple-icons_levelsdotfyi.svg";
import uli from "../../assets/Dashboard/uil_calender.svg";
import line_md from "../../assets/Dashboard/line-md_person-add-filled.svg";
import puzzle from "../../assets/Dashboard/tabler_puzzle.svg";
import api from '../ApplicationAPI'; // Import your generic axios instance

const DashboardHighlight = () => {
  const [todaySignups, setTodaySignups] = useState(0);
  const [todayActivations, setTodayActivations] = useState(0);
  const [todayPendingInterviews, setTodayPendingInterviews] = useState(0);
  const [pendingTicketsValue, setPendingTicketsValue] = useState(0);
  // loading state removed from visible UI; fetches will be silent
  const [error, setError] = useState(null);

  // Fetch highlight data (users, tickets, interviews)
  // Accept a param to distinguish manual vs auto refresh
  const fetchTodayData = async () => {
    try {
      // silent fetch; UI not affected here
      setError(null);
      // Get today's date in the required format
      const today = new Date();
      const startOfDay = new Date(today.setHours(0, 0, 0, 0));
      const endOfDay = new Date(today.setHours(23, 59, 59, 999));

      // Fetch all users using your API function
      const usersResponse = await userManagementAPI.getAllUsers();
      const allUsers = usersResponse.data.users;
      // Filter users created today
      const todaysSignups = allUsers.filter(user => {
        if (user.createdAt) {
          const createdAt = new Date(user.createdAt);
          return createdAt >= startOfDay && createdAt <= endOfDay;
        }
        return false;
      });
      setTodaySignups(todaysSignups.length);
  try { localStorage.setItem('dh_todaySignups', String(todaysSignups.length)); } catch { /* ignore localStorage errors */ }

      // Fetch registered users (active subscriptions)
      const registeredResponse = await userManagementAPI.getRegisteredUsers();
      const registeredUsers = registeredResponse.data.users;
      // Filter users activated today
      const todaysActivations = registeredUsers.filter(user => {
        if (user.startDate) {
          const activationDate = new Date(user.startDate);
          return activationDate >= startOfDay && activationDate <= endOfDay;
        }
        return false;
      });
      setTodayActivations(todaysActivations.length);
  try { localStorage.setItem('dh_todayActivations', String(todaysActivations.length)); } catch { /* ignore localStorage errors */ }

      // Fetch today's pending interview applications

      const applicationsResponse = await api.get('/api/jobs/applicationsAdmin');

      // normalize response to an array of applications
      let applications = [];
      if (Array.isArray(applicationsResponse?.data)) {
        applications = applicationsResponse.data;
      } else if (Array.isArray(applicationsResponse?.data?.applications)) {
        applications = applicationsResponse.data.applications;
      } else if (Array.isArray(applicationsResponse?.data?.data)) {
        applications = applicationsResponse.data.data;
      } else if (Array.isArray(applicationsResponse?.data?.result)) {
        applications = applicationsResponse.data.result;
      }

      const todaysPendingInterviews = applications.filter(app => {
        // Determine status value from possible fields
        const rawStatus = (app.applicationStatus || app.status || app.interviewStatus || '').toString().toLowerCase();
        // Treat both explicit 'pending' and backend 'Applied' as pending-for-interview
        const isPending = rawStatus === 'pending' || rawStatus === 'applied';

        // Determine date field: prefer appliedDate, fallback to createdAt
        const dateStr = app.appliedDate || app.createdAt || app.appliedOn || app.date;
        if (!isPending || !dateStr) return false;
        const d = new Date(dateStr);
        if (Number.isNaN(d.getTime())) return false;
        return d >= startOfDay && d <= endOfDay;
      });
      setTodayPendingInterviews(todaysPendingInterviews.length);
  try { localStorage.setItem('dh_todayPendingInterviews', String(todaysPendingInterviews.length)); } catch { /* ignore localStorage errors */ }

      // Fetch all tickets and filter for today's pending tickets
      try {
        const ticketRes = await api.get('/api/careerGuidence/getAllCareerGuidence?limit=1000');
        const tickets = Array.isArray(ticketRes.data?.data) ? ticketRes.data.data : [];
        // Compare only date part (DD/MM/YYYY)
        const todayStr = new Date().toLocaleDateString('en-GB'); // '10/09/2025'
        const todaysPendingTickets = tickets.filter(ticket => {
          const status = (ticket.status || '').toLowerCase();
          if (status !== 'pending') return false;
          // Use dateOfTicketRaised if available, else createdAt
          const dateStr = ticket.dateOfTicketRaised || ticket.createdAt;
          if (!dateStr) return false;
          // Normalize to DD/MM/YYYY
          let ticketDateStr = dateStr;
          // If ISO format, convert to DD/MM/YYYY
          if (/\d{4}-\d{2}-\d{2}/.test(ticketDateStr)) {
            const d = new Date(ticketDateStr);
            ticketDateStr = d.toLocaleDateString('en-GB');
          }
          return ticketDateStr === todayStr;
        });
        setPendingTicketsValue(todaysPendingTickets.length);
  try { localStorage.setItem('dh_pendingTicketsValue', String(todaysPendingTickets.length)); } catch { /* ignore localStorage errors */ }
      } catch {
        setPendingTicketsValue(0);
      }
  // silent fetch: do not toggle visible loading state
    } catch (err) {
      console.error("Error fetching today's data:", err);
      setError("Failed to load today's data");
  // keep loading false for silent UX
    }
  };

  useEffect(() => {
    // Load cached counts first so cards show immediately while we refresh in background
    try {
      const s = localStorage.getItem('dh_todaySignups'); if (s != null) setTodaySignups(Number(s));
      const a = localStorage.getItem('dh_todayActivations'); if (a != null) setTodayActivations(Number(a));
      const p = localStorage.getItem('dh_todayPendingInterviews'); if (p != null) setTodayPendingInterviews(Number(p));
      const t = localStorage.getItem('dh_pendingTicketsValue'); if (t != null) setPendingTicketsValue(Number(t));
  } catch { /* ignore localStorage read errors */ }

    // Initial silent fetch and periodic silent refreshes
    fetchTodayData();
    const interval = setInterval(() => {
      fetchTodayData(); // silent auto-refresh
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const highlights = [
    {
      icon: line_md,
      heading: "New Account Sign-Ups",
      users: todaySignups?.toLocaleString() ?? 0,
      subheading: "New users registered today",
      bgicon: "bg-[#A867FE]",
      bgcard: "bg-[#F7F4FF]",
    },
    {
      icon: line_md,
      heading: "Registered Users",
      users: todayActivations?.toLocaleString() ?? 0,
      subheading: "Users with active subscriptions activated today",
      bgicon: "bg-[#00FF60]",
      bgcard: "bg-[#EEFEF4]",
    },
    {
      icon: simple_icons,
      heading: "New Ticket Raised",
      users: pendingTicketsValue?.toLocaleString() ?? 0,
      subheading: "New ticket raised today",
      bgicon: "bg-[#00AEFF]",
      bgcard: "bg-[#ECF9FF]",
    },
    {
      icon: puzzle,
      heading: "Today's New Application For Interview",
      users: todayPendingInterviews?.toLocaleString() ?? 0,
      subheading: "Users applied for job today",
      bgicon: "bg-[#FF0404]",
      bgcard: "bg-[#FFEBEB]",
    },
  ];


  return (
    <section className="px-4 py-6 m-6 rounded-lg" style={{ boxShadow: '0px 2px 10.2px -1px #00000040' }}>
      <div className="flex gap-4 items justify-between mb-8">
        <div className="flex gap-4 items-center-safe justify-center align-top">
          <div className="p-2.5 rounded-lg bg-[#0035FF] relative">
            <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
            <img
              src={uli}
              alt="Calendar Icon"
              className="w-6 h-6 filter brightness-0 invert"
            />
          </div>
          <div>
            <h1 className="flex items-center text-2xl font-bold text-gray-900 ">
              Today's Highlights
            </h1>
            <h2 className="text-[20px] font-medium text-gray-500">
              Real Time Activity Summary
            </h2>
          </div>
        </div>
        <button
          type="button"
          className="flex h-12 gap-2 items-center bg-gradient-to-l from-purple-600 to-blue-600 px-4 py-1 border rounded-full text-white focus:outline-none focus:ring-2 focus:ring-blue-400 relative overflow-hidden"
          onClick={() => fetchTodayData()}
          title="Refresh dashboard highlights"
        >
          {/* <div className="relative flex items-center justify-center">
            {!loading ? (
              <img
                src={material}
                alt="tower Icon"
                className="w-6 h-6 filter brightness-0 invert"
              />
            ) : (
              <span className="relative flex">
                <span className="absolute inline-flex h-6 w-6 rounded-full bg-white opacity-20 animate-ping"></span>
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-white opacity-10 animate-ping"></span>
                <div className="relative flex items-center justify-center">
                  {loading && (
                    <span className="absolute w-10 h-10 rounded-full border-2 border-white opacity-30 animate-ping"></span>
                  )}
                  <img
                    src={material}
                    alt="tower Icon"
                    className={`w-6 h-6 relative ${loading
                        ? "animate-pulse text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400"
                        : "filter brightness-0 invert"
                      }`} />
                </div>


              </span>
            )}
          </div> */}

          <div className="relative flex items-center justify-center">
            <span className="relative flex">
              {/* Outer pulsing rings */}
              <span className="absolute inline-flex h-6 w-6 rounded-full bg-white opacity-20 animate-ping"></span>
              <span className="absolute inline-flex h-8 w-8 rounded-full bg-white opacity-10 animate-ping"></span>
              {/* Static center icon */}
              <div className="relative flex items-center justify-center">
                <span className="absolute w-10 h-10 rounded-full border-2 border-white opacity-30 animate-ping"></span>
                <img
                  src={material}
                  alt="tower Icon"
                  className="w-6 h-6 relative animate-pulse text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400"
                />
              </div>
            </span>
          </div>

          <h1 className="text-base lg:text-lg font-medium">Live Updates</h1>
        </button>

      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
          {error}
        </div>
      )}

      <div className="flex justify-between gap-3">
        {highlights.map((highlight, index) => {
          return (
            <div
              key={index}
              className={`${highlight.bgcard} rounded-[10px] px-4 py-2.5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-5`}
              style={{ width: '100%', height: '167px' }}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className={`${highlight.bgicon} p-2 rounded-xl relative`}>
                    <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
                    <img
                      src={highlight.icon}
                      alt={highlight.heading}
                      className="w-6 h-6 filter brightness-0 invert"
                    />
                  </div>
                </div>
                <div className="flex flex-col h-20 justify-center gap-1.5">
                  <h4 className="text-[14px] py-05 font-semibold text-[#626262] line-clamp-2">
                    {highlight.heading}
                  </h4>
                  <h3 className="text-3xl font-extrabold text-gray-800">
                    {highlight.users}
                  </h3>
                </div>
              </div>
              <p className="text-[12px] pt-1 font-medium text-[#909090] mt-auto line-clamp-2">
                {highlight.subheading}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default DashboardHighlight;