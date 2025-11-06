import React from "react";
import { useEffect,useState } from "react";
import axiosInstance from "../../../config/axiosConfig";

// IST Utility Functions (exact same as payment page)
// Get current IST date object
const getCurrentISTDate = () => {
  const now = new Date();
  // Convert to IST by adding the difference between UTC and IST
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  return new Date(utc + (5.5 * 60 * 60 * 1000));
};

// Extract date string from transaction regDate (format: "YYYY-MM-DD HH:mm:ss")
const extractDateString = (regDate) => {
  return regDate?.split(" ")[0]; // Returns YYYY-MM-DD part
};

const DashboardCards = () => {

  const [tickets, setTickets] = useState([]);
  const [totalTickets, setTotalTickets] = useState([]);
  const [completedTickets, setCompletedTickets] = useState([]);
  const [pendingTickets, setPendingTickets] = useState([]);
  
  useEffect(()=>{
      const fetchData = async () => {
        try {
          const res = await axiosInstance.get(`/api/careerGuidence/getDashboardData`);
          setTickets(res.data.data);
          setTotalTickets(res.data.data.length);
          setCompletedTickets(res.data.data.filter(ticket => ticket.status === "Completed"));
          setPendingTickets(res.data.data.filter(ticket => ticket.status === "Pending"));
          // console.log(res.data.data);
        } catch (error) {
          console.error("Error fetching career guidance data:", error);
        }
      };
      fetchData();
    },[]);

    const thisMonthTickets = tickets.filter(ticket => {
      if (!ticket.createdAt) return false;
      const ticketDateStr = extractDateString(ticket.createdAt); // Get YYYY-MM-DD part
      if (!ticketDateStr) return false;
      
      const now = getCurrentISTDate();
      const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      return ticketDateStr.startsWith(currentYearMonth);
    });

    const lastMonthTickets = tickets.filter(ticket => {
      if (!ticket.createdAt) return false;
      const ticketDateStr = extractDateString(ticket.createdAt); // Get YYYY-MM-DD part
      if (!ticketDateStr) return false;
      
      const now = getCurrentISTDate();
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const lastYearMonth = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;
      return ticketDateStr.startsWith(lastYearMonth);
    });

    // Calculate the percentage change
    const percentageChange =  lastMonthTickets.length === 0 ? 100 : ((thisMonthTickets.length - lastMonthTickets.length) / lastMonthTickets.length) * 100;
    const completedTicketsCount = completedTickets.length;
    
    const completedThisMonthTickets = completedTickets.filter(ticket => {
      if (!ticket.createdAt) return false;
      const ticketDateStr = extractDateString(ticket.createdAt); // Get YYYY-MM-DD part
      if (!ticketDateStr) return false;
      
      const now = getCurrentISTDate();
      const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      return ticketDateStr.startsWith(currentYearMonth);
    });

    const completedLastMonthTickets = completedTickets.filter(ticket => {
      if (!ticket.createdAt) return false;
      const ticketDateStr = extractDateString(ticket.createdAt); // Get YYYY-MM-DD part
      if (!ticketDateStr) return false;
      
      const now = getCurrentISTDate();
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const lastYearMonth = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;
      return ticketDateStr.startsWith(lastYearMonth);
    });

    const completedPercentageChange =  completedLastMonthTickets.length === 0 ? 100 : ((completedThisMonthTickets.length - completedLastMonthTickets.length) / completedLastMonthTickets.length) * 100;

    const pendingTicketsCount = pendingTickets.length;
    const pendingThisMonthTickets = pendingTickets.filter(ticket => {
      if (!ticket.createdAt) return false;
      const ticketDateStr = extractDateString(ticket.createdAt); // Get YYYY-MM-DD part
      if (!ticketDateStr) return false;
      
      const now = getCurrentISTDate();
      const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      return ticketDateStr.startsWith(currentYearMonth);
    });
    
    const pendingLastMonthTickets = pendingTickets.filter(ticket => {
      if (!ticket.createdAt) return false;
      const ticketDateStr = extractDateString(ticket.createdAt); // Get YYYY-MM-DD part
      if (!ticketDateStr) return false;
      
      const now = getCurrentISTDate();
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const lastYearMonth = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;
      return ticketDateStr.startsWith(lastYearMonth);
    });
    
    const pendingPercentageChange =  pendingLastMonthTickets.length === 0 ? 100 : ((pendingThisMonthTickets.length - pendingLastMonthTickets.length) / pendingLastMonthTickets.length) * 100;

    const totalRevenue = tickets.reduce((sum, ticket) => sum + (ticket.amount || 0), 0);
    const thisMonthRevenue = thisMonthTickets.reduce((sum, ticket) => sum + (ticket.amount || 0), 0);
    const lastMonthRevenue = lastMonthTickets.reduce((sum, ticket) => sum + (ticket.amount || 0), 0);
    const revenuePercentageChange = lastMonthRevenue === 0 ? 100 : ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100;

  const data = [
    {
      title: "Total Tickets",
      value: `${totalTickets}`,
      change: `${percentageChange.toFixed(0)}% from last month`,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="#2563EB"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20h5V10a2 2 0 00-2-2h-5V6a2 2 0 00-2-2h-4a2 2 0 00-2 2v2H4a2 2 0 00-2 2v10h5m10 0V10m0 10h-6"
          />
        </svg>
      ),
      bg: "bg-blue-500",
    },
    {
      title: "Completed",
      value: `${completedTicketsCount}`,
      change: `${completedPercentageChange.toFixed(0)}% from last month`,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="#22C55E"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12.75l6 6 9-13.5"
          />
        </svg>
      ),
      bg: "bg-green-500",
    },
    {
      title: "Pending",
      value: `${pendingTicketsCount}`,
      change: `${pendingPercentageChange.toFixed(0)}% from last month`,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="#D97706"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      bg: "bg-yellow-500",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue}`,
      change: `${revenuePercentageChange.toFixed(0)}% from last month`,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6 text-purple-600"
        >
          <path
            d="M12 2c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
            fill="#F5F3FF"
          />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="22"
            fontWeight="bold"
            fill="#9333EA"
          >
            ₹
          </text>
        </svg>
      ),
      bg: "bg-purple-500",
    },
  ];

  return (
    <div className="p-4">
      {/* Header with Filter Button */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-semibold text-gray-700">
          Dashboard Summary
        </h2>
        
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map((item, index) => (
          <div
            key={index}
            className={`p-5 rounded-xl shadow-md flex justify-between items-center text-white ${item.bg}`}
          >
            <div>
              <p className="text-sm opacity-90">{item.title}</p>
              <h2 className="text-2xl font-bold">{item.value}</h2>
              <p className="text-sm opacity-90">{item.change}</p>
            </div>
            <div className="bg-white p-3 rounded-lg flex items-center justify-center shadow">
              {item.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardCards;
