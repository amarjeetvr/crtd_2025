import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import calendar from "../../assets/Payment/calendar.svg";
import cc from "../../assets/Payment/lucide_credit-card.svg";
import currency from "../../assets/Payment/mdi_currency-inr.svg";
import up from "../../assets/Payment/trending-up.svg";
import down from "../../assets/Payment/trending-down.svg";
import trending from "../../assets/Payment/trending.svg";

// IST Utility Functions
// Get current IST date as YYYY-MM-DD string
const getCurrentISTDateString = () => {
  const now = new Date();
  // Convert to IST by adding the difference between UTC and IST
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const istDate = new Date(utc + (5.5 * 60 * 60 * 1000));
  
  // Extract date components manually to avoid toISOString() UTC conversion
  const year = istDate.getFullYear();
  const month = String(istDate.getMonth() + 1).padStart(2, '0');
  const day = String(istDate.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`; // Returns YYYY-MM-DD in IST
};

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

// Note: transactionsData received as props should already have IST-converted regDate and endDate

const PaymentDashboardOne = ({ transactionsData }) => {
  const [activeTab, setActiveTab] = useState("Daily");

  const thisWeekDates = (() => {
    const weeksDates = [];
    const today = getCurrentISTDate();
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
      // console.log("Date String (IST):", dateStr, "Day:", name);
      weeksDates.push({ name, dateStr });
    }
    return weeksDates;
  })();

  const dailyData = thisWeekDates.map((day) => {
    const txs = transactionsData.filter((tx) => tx.regDate?.startsWith(day.dateStr));
    const revenue = txs.reduce((sum, tx) => {
      const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
      return sum + amt;
    }, 0);
    return { name: day.name, revenue };
  });

  // Get week ranges for current month
  const thisMonthWeeks = (() => {
    const weeks = [];
    const now = getCurrentISTDate();
    const year = now.getFullYear();
    const month = now.getMonth();
    const lastDay = new Date(year, month + 1, 0).getDate();

    const weekStarts = [1, 8, 15, 22];
    for (let i = 0; i < weekStarts.length; i++) {
      const startDay = weekStarts[i];
      // Last week ends on lastDay, others end on (next start - 1)
      const endDay = (i < weekStarts.length - 1) ? weekStarts[i + 1] : lastDay;
      const start = new Date(year, month, startDay);
      const end = new Date(year, month, endDay);
      weeks.push({
        start,
        end,
        name: `Week ${i + 1}`,
        label: `${startDay}/${month + 1} - ${endDay}/${month + 1}`
      });
    }
    return weeks;
  })();


  // Compute weeklyData for current month
  const weeklyData = thisMonthWeeks.map(week => {
    const txs = transactionsData.filter(tx => {
      const txDateStr = extractDateString(tx.regDate); // Get YYYY-MM-DD part
      if (!txDateStr) return false;
      const txDate = new Date(txDateStr);
      return txDate >= week.start && txDate <= week.end;
    });
    const revenue = txs.reduce((sum, tx) => {
      const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
      return sum + amt;
    }, 0);
    return { name: week.name, label: week.label, revenue };
  });


  const thisYearMonths = ["Jan", "Feb", "Mar", "April", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"];
  const monthlyData = thisYearMonths.map(month => {
    const monthIndex = thisYearMonths.indexOf(month);
    const currentYear = getCurrentISTDate().getFullYear();
    
    const txs = transactionsData.filter(tx => {
      const txDateStr = extractDateString(tx.regDate); // Get YYYY-MM-DD part
      if (!txDateStr) return false;
      const txDate = new Date(txDateStr);
      return txDate.getFullYear() === currentYear && txDate.getMonth() === monthIndex;
    });
    const revenue = txs.reduce((sum, tx) => {
      const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
      return sum + amt;
    }, 0);
    return { name: month, revenue };
  });

  const Previous6Years = (() => {
    const prevYears = [];
    const thisYear = getCurrentISTDate().getFullYear();
    for (let i = thisYear; i >= thisYear - 5; i--) {
      prevYears.push({ name: i.toString()});
    }
    return prevYears;
  })()

  const yearlyData = Previous6Years.map(year => {
    const targetYear = Number(year.name);
    const txs = transactionsData.filter(tx => {
      const txDateStr = tx.regDate?.split(" ")[0]; // Get YYYY-MM-DD part
      if (!txDateStr) return false;
      const txDate = new Date(txDateStr);
      return txDate.getFullYear() === targetYear;
    });
    const revenue = txs.reduce((sum, tx) => {
      const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
      return sum + amt;
    }, 0);
    return { name: year.name, revenue };
  });

  const getData = () => {
    switch (activeTab) {
      case "Weekly":
        return weeklyData;
      case "Monthly":
        return monthlyData;
      case "Yearly":
        return yearlyData;
      default:
        return dailyData;
    }
  };

  const getDateRange = () => {
    switch (activeTab) {
      case "Daily":
        return (() => {
          const today = getCurrentISTDate();
          const thisWeekStart = new Date(today);
          thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay());
          const thisWeekEnd = new Date(today);
          thisWeekEnd.setDate(thisWeekEnd.getDate() + (6 - thisWeekEnd.getDay()));
          // Format dates in IST timezone
          const startIST = new Date(thisWeekStart.getTime() + (5.5 * 60 * 60 * 1000));
          const endIST = new Date(thisWeekEnd.getTime() + (5.5 * 60 * 60 * 1000));
          return `${startIST.toLocaleDateString("en-GB")} - ${endIST.toLocaleDateString("en-GB")}`;
        })();
      case "Weekly":
        return (() => {
          const today = getCurrentISTDate();
          const thisMonthStart = new Date(today);
          thisMonthStart.setDate(1);
          const thisMonthEnd = new Date(today);
          thisMonthEnd.setMonth(thisMonthEnd.getMonth() + 1);
          thisMonthEnd.setDate(0);
          // Format dates in IST timezone
          const startIST = new Date(thisMonthStart.getTime() + (5.5 * 60 * 60 * 1000));
          const endIST = new Date(thisMonthEnd.getTime() + (5.5 * 60 * 60 * 1000));
          return `${startIST.toLocaleDateString("en-GB")} - ${endIST.toLocaleDateString("en-GB")}`;
        })();
      default:
        return "";
    }
  };

  const todayDateStr = getCurrentISTDateString(); // Get today's date as YYYY-MM-DD string
  // console.log("Today's Date String:", todayDateStr);
  const todayTxs = transactionsData.filter((tx) => tx.regDate?.startsWith(todayDateStr));

  const todayRevenue = todayTxs.reduce((sum, tx) => {
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0; //remove commas
    return sum + amt;
  }, 0);

    // Group transactions by date and sum revenue for each day
  const dailyRevenueMap = {};
  transactionsData.forEach(tx => {
    const date = extractDateString(tx.regDate); // Get YYYY-MM-DD part (consistent format)
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    if (!dailyRevenueMap[date]) dailyRevenueMap[date] = 0;
    dailyRevenueMap[date] += amt;
  });
  
  // Convert to array of { date, revenue }
  // Use the same todayDateStr already declared above for consistency
  // console.log("Today's Date String (IST):", todayDateStr);
  const dailyRevenueArr = Object.entries(dailyRevenueMap)
    .filter(([date]) => date !== todayDateStr)
    .map(([date, revenue]) => ({ date, revenue }));

    // Find the maximum daily revenue excluding today
  const maxDailyRevenue = dailyRevenueArr.reduce((max, curr) => curr.revenue > max ? curr.revenue : max, 0);
  console.log("Max Daily Revenue (excl. today):", maxDailyRevenue);

  // Calculate maximum weekly revenue excluding current week
  const weekRevenueMap = {};
  const now = getCurrentISTDate();
  const currentYear = now.getFullYear();
  const firstJan = new Date(currentYear, 0, 1);
  const daysSinceJan = Math.floor((now - firstJan) / (24 * 60 * 60 * 1000));
  const currentWeek = Math.ceil((daysSinceJan + firstJan.getDay() + 1) / 7);
  const currentWeekKey = `${currentYear}-W${currentWeek}`;

  transactionsData.forEach(tx => {
    const txDateStr = tx.regDate?.split(" ")[0]; // Get YYYY-MM-DD part  
    if (!txDateStr) return;
    const txDate = new Date(txDateStr);
    const year = txDate.getFullYear();
    const firstJan = new Date(year, 0, 1);
    const days = Math.floor((txDate - firstJan) / (24 * 60 * 60 * 1000));
    const week = Math.ceil((days + firstJan.getDay() + 1) / 7);
    const weekKey = `${year}-W${week}`;
    if (weekKey === currentWeekKey) return; // Exclude current week
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    if (!weekRevenueMap[weekKey]) weekRevenueMap[weekKey] = 0;
    weekRevenueMap[weekKey] += amt;
  });

  const weeklyRevenueArr = Object.entries(weekRevenueMap).map(([week, revenue]) => ({ week, revenue }));
  const maxWeeklyRevenue = weeklyRevenueArr.reduce((max, curr) => curr.revenue > max ? curr.revenue : max, 0);

  // Calculate monthly revenues and find the maximum (excluding current month)
  const monthRevenueMap = {};
  const currentMonth = getCurrentISTDate().getMonth();
  const currentYearForMonth = getCurrentISTDate().getFullYear();
  transactionsData.forEach(tx => {
    const txDateStr = tx.regDate?.split(" ")[0]; // Get YYYY-MM-DD part
    if (!txDateStr) return;
    const txDate = new Date(txDateStr);
    const year = txDate.getFullYear();
    const month = txDate.getMonth();
    // Exclude current month of current year
    if (year === currentYearForMonth && month === currentMonth) return;
    const monthKey = `${year}-${month+1}`; // month+1 for 1-based month
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    if (!monthRevenueMap[monthKey]) monthRevenueMap[monthKey] = 0;
    monthRevenueMap[monthKey] += amt;
  });

  const monthlyRevenueArr = Object.entries(monthRevenueMap).map(([month, revenue]) => ({ month, revenue }));
  // console.log("Monthly Revenues (excl. current month):", monthlyRevenueArr);
  const maxMonthlyRevenue = monthlyRevenueArr.reduce((max, curr) => curr.revenue > max ? curr.revenue : max, 0);

  // Calculate yearly revenues and find the maximum (excluding current year)
  const yearRevenueMap = {};
  const currentYearForYear = getCurrentISTDate().getFullYear();
  transactionsData.forEach(tx => {
    const txDateStr = tx.regDate?.split(" ")[0]; // Get YYYY-MM-DD part
    if (!txDateStr) return;
    const txDate = new Date(txDateStr);
    const year = txDate.getFullYear();
    if (year === currentYearForYear) return; // Exclude current year
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    if (!yearRevenueMap[year]) yearRevenueMap[year] = 0;
    yearRevenueMap[year] += amt;
  });

  const yearlyRevenueArr = Object.entries(yearRevenueMap).map(([year, revenue]) => ({ year, revenue }));
  const maxYearlyRevenue = yearlyRevenueArr.reduce((max, curr) => curr.revenue > max ? curr.revenue : max, 0);

  // console.log("Max Monthly Revenue (excl. current month):", maxMonthlyRevenue);


  const thisWeekTxs = transactionsData.filter((tx) => {
    const txDateStr = tx.regDate?.split(" ")[0]; // Get YYYY-MM-DD part
    if (!txDateStr) return false;
    const txDate = new Date(txDateStr);
    const today = getCurrentISTDate();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    const endOfWeek = new Date(today);
    endOfWeek.setDate(endOfWeek.getDate() + (6 - endOfWeek.getDay()));
    endOfWeek.setHours(23, 59, 59, 999);
    return txDate >= startOfWeek && txDate <= endOfWeek;
  });

  const thisWeekRevenue = thisWeekTxs.reduce((sum, tx) => {
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    return sum + amt;
  }, 0);

  const thisMonth = getCurrentISTDate().getMonth(); // 0-11
  const thisYear = getCurrentISTDate().getFullYear(); 
  
  const thisMonthTxs = transactionsData.filter((tx)=>{
    const txDateStr = tx.regDate?.split(" ")[0]; // Get YYYY-MM-DD part
    if (!txDateStr) return false;
    const txDate = new Date(txDateStr);
    return txDate.getMonth() === thisMonth && txDate.getFullYear() === thisYear;
  });

  const thisMonthRevenue = thisMonthTxs.reduce((sum, tx) => {
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    return sum + amt;
  }, 0);

  const thisYearTxs = transactionsData.filter((tx)=>{
    const txDateStr = tx.regDate?.split(" ")[0]; // Get YYYY-MM-DD part
    if (!txDateStr) return false;
    const txDate = new Date(txDateStr);
    return txDate.getFullYear() === thisYear;
  })

  const thisYearRevenue = thisYearTxs.reduce((sum, tx) => {
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    return sum + amt;
  }, 0);

  const totalRevenue = transactionsData.reduce((sum,tx)=>{
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    return sum + amt;
  }, 0);

  const lastYearRevenue = transactionsData.filter((tx) => {
    const txDateStr = tx.regDate?.split(" ")[0]; // Get YYYY-MM-DD part
    if (!txDateStr) return false;
    const txDate = new Date(txDateStr);
    const today = getCurrentISTDate();
    const lastYear = today.getFullYear() - 1;
    return txDate.getFullYear() === lastYear;
  }).reduce((sum, tx) => {
    const amt = Number(tx.amount?.replace(/[^\d]/g, "")) || 0;
    return sum + amt;
  }, 0);

  const todaysChange = (maxDailyRevenue == 0) ? 100 : (((todayRevenue - maxDailyRevenue) / (maxDailyRevenue)) * 100).toFixed(0);
  const thisWeeksChange = (maxWeeklyRevenue == 0) ? 100 : (((thisWeekRevenue - maxWeeklyRevenue) / (maxWeeklyRevenue)) * 100).toFixed(0);
  const thisMonthsChange = (maxMonthlyRevenue == 0) ? 100 : (((thisMonthRevenue - maxMonthlyRevenue) / (maxMonthlyRevenue)) * 100).toFixed(0);
  const thisYearsChange = (maxYearlyRevenue == 0) ? 100 : (((thisYearRevenue - maxYearlyRevenue) / (maxYearlyRevenue)) * 100).toFixed(0);
  const totalRevenueChange =
  lastYearRevenue === 0
    ? 100
    : (((thisYearRevenue - lastYearRevenue) / lastYearRevenue) * 100).toFixed(0);


  const stats = [
  {
    label: "Today's Revenue",
    amount: `₹${todayRevenue.toLocaleString("en-IN")}`,
    transactions: todayTxs.length,
    max: 20,
    change: `${todaysChange.toLocaleString("en-IN")}%`,
    bg: "bg-[rgba(236,254,236,1)]",
    icon: currency,
    cardStyle:
    "bg-[rgba(49,163,83,1)] shadow-[3.05px_3.05px_7.62px_rgba(129,133,131,0.43)] w-12",
    trend: todaysChange > 0 ? up : down,
    percentChangeStyle: todaysChange > 0 ? "text-[#00702C] font-semibold border-[#11A3498F]" : "text-[#700000] font-semibold border-[#A311118F]",
    progress_color: "bg-[rgba(62,143,94,1)]",
  },
  {
    label: "This Week",
    amount: `₹${thisWeekRevenue.toLocaleString("en-IN")}`,
    transactions: thisWeekTxs.length,
    max: 50,
    change: `${thisWeeksChange.toLocaleString("en-IN")}%`,
    bg: "bg-[rgba(246,232,255,1)]",
    icon: calendar,
    cardStyle:
    "bg-[rgba(123,59,206,1)] shadow-[3.05px_3.05px_7.62px_rgba(129,133,131,0.43)]",
    trend: thisWeeksChange > 0 ? up : down,
    percentChangeStyle: thisWeeksChange > 0 ? "text-[#00702C] font-semibold border-[#11A3498F]" : "text-[#700000] font-semibold border-[#A311118F]",
    progress_color: "bg-[rgba(126,85,179,1)]",
  },
  {
    label: "This Month",
    amount: `₹${thisMonthRevenue.toLocaleString("en-IN")}`,
    transactions: thisMonthTxs.length,
    max: 100,
    change: `${thisMonthsChange.toLocaleString("en-IN")}%`,
    bg: "bg-[rgba(238,243,255,1)]",
    icon: cc,
    cardStyle:
    "bg-[rgba(53,90,164,1)] shadow-[3.05px_3.05px_7.62px_rgba(129,133,131,0.43)]",
    trend: thisMonthsChange > 0 ? up : down,
    percentChangeStyle: thisMonthsChange > 0 ? "text-[#00702C] font-semibold border-[#11A3498F]" : "text-[#700000] font-semibold border-[#A311118F]",
    progress_color: "bg-[rgba(73,105,170,1)]",
  },
  {
    label: "This Year",
    amount: `₹${thisYearRevenue.toLocaleString("en-IN")}`,
    transactions: thisYearTxs.length,
    max: 200,
    change: `${thisYearsChange.toLocaleString("en-IN")}%`,
    bg: "bg-[rgba(255,247,237,1)]",
    icon: trending,
    cardStyle:
    "bg-[rgba(213,151,59,1)] shadow-[3.05px_3.05px_7.62px_rgba(129,133,131,0.43)]",
    trend: thisYearsChange > 0 ? up : down,
    percentChangeStyle: thisYearsChange > 0 ? "text-[#00702C] font-semibold border-[#11A3498F]" : "text-[#700000] font-semibold border-[#A311118F]",
    progress_color: "bg-[rgba(213,151,59,1)]",
  },
  {
    label: "Total Revenue",
    amount: `₹${totalRevenue.toLocaleString("en-IN")}`,
    transactions: transactionsData.length,
    max: 1000,
     change:  `${totalRevenueChange > 0 ? "" : ""}${totalRevenueChange}%`,
    bg: "bg-[rgba(224,251,255,1)]",
    icon: currency,
    cardStyle:
      "bg-[rgba(45,183,196,1)] shadow-[3.05px_3.05px_7.62px_rgba(129,133,131,0.43)] w-10",
    trend: totalRevenueChange>0?up:down,
    percentChangeStyle: totalRevenueChange > 0 ? "text-[#00702C] font-semibold border-[#11A3498F] pr-2" : "text-[#700000] font-semibold border-[#A311118F]",
    progress_color: "bg-[rgba(62,120,143,1)]",
  },
];

  return (
    <div className="pt-8">
      {/* Stat Cards */}
      <div className="flex gap-7 mb-8 mx-auto max-w-fit">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`flex flex-col justify-between border-[0.38px] border-[rgba(166,172,190,1)] rounded-[8px] p-4 w-44 shadow-[0_2px_12px_rgba(0,0,0,0.1)] ${stat.bg}`}
          >
            <div className="flex gap-6 items-center">
              <div
                className={`w-10 h-10 rounded-md flex items-center justify-center ${stat.cardStyle}`}
              >
                <img src={stat.icon} alt="icon"  className={`w-5 h-5 ${stat.iconClass}`} />
              </div>
              {stat.percentChangeStyle && (<div
                className={`flex items-center gap-1 px-3 rounded-2xl text-sm h-7 ${stat.percentChangeStyle} border-[0.76px] border-solid`}
              >
                <img src={stat.trend} alt="trend" className="w-4 h-4" />
                <span>{stat.change}</span>
              </div>)}
            </div>
            <p className="text-[rgba(75,85,99,1)] text-[13px] font-[600] mt-3 text-left">
              {stat.label}
            </p>
            <p className="text-[20px] font-bold text-left">{stat.amount}</p>
            <p className="text-[12px] font-medium text-[rgba(86,92,100,1)] text-left">
              {stat.transactions} transactions
            </p>
            <div className="h-1.5 w-full bg-[rgba(219,219,219,0.76)] rounded mt-2 overflow-hidden">
              <div
                className={`h-full w-[50%] rounded ${stat.progress_color}`}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-xl px-6 py-4 shadow-sm w-4xl mx-auto border-[0.38px] border-solid border-[rgba(166,172,190,1)]">
        <div className="-mt-4 -mx-6 px-6 py-4 flex justify-between items-center mb-4 bg-[linear-gradient(90deg,_#F0F6FF_32.21%,_#FFFFFF_62.5%)] border-b border-gray-200 rounded-t-xl">
          <div>
            <h4 className="text-xl font-semibold text-gray-800">
              Revenue Trend Analysis
            </h4>
            <p className="text-base text-gray-500">
              Track revenue performance over time
            </p>
          </div>
          <div className="flex gap-2 py-1 px-1 bg-[rgba(240,246,255,1)] rounded-md shadow-sm">
            {["Daily", "Weekly", "Monthly", "Yearly"].map((label) => (
              <button
                key={label}
                onClick={() => setActiveTab(label)}
                className={`px-2 py-1.5 bg-transparent text-sm font-medium text-[#4B4A4A] transition ${
                  activeTab === label
                    ? "bg-white rounded-md shadow-sm cursor-default"
                    : "cursor-pointer"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {getDateRange() && (
          <p className="text-right text-sm font-medium text-[rgba(75,85,99,1)] mt-6">
            {getDateRange()}
          </p>
        )}

        <div className="w-full px-6 md:px-20 lg:px-24">
          <ResponsiveContainer width="100%" height={360}>
            <BarChart
              data={getData()}
              barCategoryGap="25%"
              margin={{ top: 10, right: 10, left: 15, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="10 5" vertical={false} />

              <XAxis
                dataKey="name"
                style={{ fontSize: 14, fontWeight: 400, fill: "#4B5563" }}
                padding={{ left: 40, right: 0 }}
                tickLine={false}
                axisLine={{ stroke: "#DDDDDD" }}
              />
              <YAxis
                tickFormatter={(value) =>
                  new Intl.NumberFormat("en-IN").format(value)
                }
                style={{ fontSize: 14, fontWeight: 400, fill: "#4B5563" }}
                tickLine={false}
                axisLine={{ stroke: "#DDDDDD" }}
                // domain={[0, 100]} // change it to 3000000 in prod
              />

              {/* ✅ Tooltip without hover flicker */}
              <Tooltip
                cursor={{ fill: "transparent" }}
                wrapperStyle={{ pointerEvents: "none" }} // prevent flicker
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white border-[0.78px] border-[rgba(11,41,113,1)] rounded-[7px] shadow-md px-3 py-2 text-sm leading-snug">
                        <p className="font-semibold text-sm text-[rgba(60,59,59,1)]">
                          {label}
                        </p>
                        <p className="text-[rgba(22,105,168,1)] font-semibold text-[13px]">
                          Revenue:
                          {new Intl.NumberFormat("en-IN").format(
                            payload[0].value
                          )}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />

              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1D44B5" />
                  <stop offset="50%" stopColor="#3073F1" />
                  <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
              </defs>

              {/* ✅ No hover scale class now */}
              <Bar
                dataKey="revenue"
                fill="url(#barGradient)"
                radius={[8, 8, 0, 0]}
                barSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PaymentDashboardOne;
