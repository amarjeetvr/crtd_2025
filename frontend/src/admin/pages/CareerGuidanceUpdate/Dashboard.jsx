import React, { useState, useEffect } from "react";
import axiosInstance from "../../../config/axiosConfig";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// Add CSS to remove focus outline from recharts components
const chartStyles = `
  .recharts-wrapper {
    outline: none !important;
  }
  .recharts-wrapper * {
    outline: none !important;
  }
  .recharts-pie-sector:focus,
  .recharts-bar-rectangle:focus,
  .recharts-legend-item:focus {
    outline: none !important;
  }
`;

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

const COLORS = ["#f59e0b", "#22c55e"];

export default function Dashboard() {
  const [ticketData, setTicketData] = useState([]);
  const [dailyData, setDailyData] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [yearlyData, setYearlyData] = useState([]);

  // Helper function to generate revenue data (exact same as payment page)
  const generateRevenueData = (tickets) => {
    // Daily data for current week (exact same logic as payment page)
    const today = getCurrentISTDate();
    
    const thisWeekDates = (() => {
      const weeksDates = [];
      const start = new Date(today);
      start.setDate(start.getDate() - start.getDay());
      const end = new Date(today);
      end.setDate(end.getDate() + (6 - end.getDay()));
      
     for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        // Use consistent date formatting to avoid timezone issues
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const dateStr = `${year}-${month}-${day}`; // YYYY-MM-DD format
        
        const name = d.getDay() === 0 ? "Sun" : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay() - 1];
        weeksDates.push({ name, dateStr });
      }
      return weeksDates;
    })();

    const daily = thisWeekDates.map((day) => {
      const txs = tickets.filter((ticket) => ticket.createdAt?.startsWith(day.dateStr));
      const revenue = txs.reduce((sum, ticket) => {
        const amt = Number(ticket.amount) || 0;
        return sum + amt;
      }, 0);
      return { day: day.name, revenue };
    });

    // Weekly data for last 4 weeks (simplified approach)
    const weekly = [];
    for (let week = 0; week <= 3; week++) {
      const endDate = new Date(today);
      endDate.setDate(today.getDate() - (week * 7));
      
      const startDate = new Date(endDate);
      startDate.setDate(endDate.getDate() - 6);

      const weekLabel = `Week ${week + 1}`;

      const weekRevenue = tickets
        .filter(ticket => {
          if (!ticket.createdAt) return false;
          const ticketDateStr = extractDateString(ticket.createdAt); // Get YYYY-MM-DD part
          if (!ticketDateStr) return false;
          
          const ticketDate = new Date(ticketDateStr);
          const startTime = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()).getTime();
          const endTime = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate(), 23, 59, 59).getTime();
          
          return ticketDate.getTime() >= startTime && ticketDate.getTime() <= endTime;
        })
        .reduce((sum, ticket) => sum + (Number(ticket.amount) || 0), 0);

      weekly.push({ week: weekLabel, revenue: weekRevenue });
    }

    // Monthly data for current year (simplified string-based approach)
    const monthly = [];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentYear = today.getFullYear();
    
    for (let month = 0; month < 12; month++) {
      const targetMonth = String(month + 1).padStart(2, '0');
      const targetYearMonth = `${currentYear}-${targetMonth}`;
      
      const monthRevenue = tickets
        .filter(ticket => {
          if (!ticket.createdAt) return false;
          // Check if date starts with YYYY-MM
          return ticket.createdAt.startsWith(targetYearMonth);
        })
        .reduce((sum, ticket) => sum + (Number(ticket.amount) || 0), 0);
      
      monthly.push({ month: monthNames[month], revenue: monthRevenue });
    }

    // Yearly data for last 5 years (simplified string-based approach)
    const yearly = [];
    for (let i = 4; i >= 0; i--) {
      const year = currentYear - i;
      const targetYear = `${year}-`;
      
      const yearRevenue = tickets
        .filter(ticket => {
          if (!ticket.createdAt) return false;
          // Check if date starts with YYYY-
          return ticket.createdAt.startsWith(targetYear);
        })
        .reduce((sum, ticket) => sum + (Number(ticket.amount) || 0), 0);
      
      yearly.push({ year: year.toString(), revenue: yearRevenue });
    }

    return { daily, weekly, monthly, yearly };
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosInstance.get(`/api/careerGuidence/getDashboardData`);
        
        const data = res.data;
        
        const revenueData = generateRevenueData(data.data);
        
        setDailyData(revenueData.daily);
        setWeeklyData(revenueData.weekly);
        setMonthlyData(revenueData.monthly);
        setYearlyData(revenueData.yearly);
        
        setDailyData(revenueData.daily);
        setWeeklyData(revenueData.weekly);
        setMonthlyData(revenueData.monthly);
        setYearlyData(revenueData.yearly);
      
        // Set ticket distribution data
        setTicketData([
          { 
            name: "Pending", 
            value: data.data.length > 0 ? 
              Number((((data.data.filter(ticket => ticket.status === "Pending").length || 0) / data.data.length) * 100).toFixed(2)) : 0
          },
          { 
            name: "Completed", 
            value: data.data.length > 0 ? 
              Number((((data.data.filter(ticket => ticket.status === "Completed").length || 0) / data.data.length) * 100).toFixed(2)) : 0
          },
        ]);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Set empty data on error to prevent crashes
        setDailyData([]);
        setWeeklyData([]);
        setMonthlyData([]);
        setYearlyData([]);
        setTicketData([]);
      }
    };
    fetchData();
  }, []);  const [activeTab, setActiveTab] = useState("Monthly"); // Default Monthly

  const tabs = ["Daily", "Weekly", "Monthly", "Yearly"];

  // Select chart data based on tab
  let chartData = [];
  let xKey = "month";

  if (activeTab === "Daily") {
    chartData = dailyData;
    xKey = "day";
  } else if (activeTab === "Weekly") {
    chartData = weeklyData;
    xKey = "week";
  } else if (activeTab === "Monthly") {
    chartData = monthlyData;
    xKey = "month";
  } else if (activeTab === "Yearly") {
    chartData = yearlyData;
    xKey = "year";
  }

  return (
    <>
      <style>{chartStyles}</style>
      <div className=" bg-white grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      {/* Revenue Chart */}
      <div className="shadow-md rounded-2xl p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{activeTab} Revenue</h2>
          <div className="flex bg-blue-50 rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-md cursor-pointer text-sm font-medium ${
                  activeTab === tab
                    ? "bg-white shadow text-blue-600"
                    : "text-gray-600 hover:text-blue-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300} style={{ outline: 'none' }}>
          <BarChart data={chartData} style={{ outline: 'none' }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip formatter={(value) => `₹${value}`} />
            <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Ticket Status Pie Chart */}
      <div className="shadow-md rounded-2xl p-4">
        <h2 className="text-xl font-semibold mb-4">Ticket Status Distribution</h2>
        <ResponsiveContainer width="100%" height={300} style={{ outline: 'none' }}>
          <PieChart style={{ outline: 'none' }}>
            <Pie
              data={ticketData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              dataKey="value"
              label={({ name, value }) => `${name} ${value}%`}
            >
              {ticketData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
    </>
  );
}
