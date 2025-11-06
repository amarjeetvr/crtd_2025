import { ChevronDown, Download, DropletIcon, ImportIcon } from "lucide-react";
import React, { useState, useEffect } from "react";

// IST timezone helper functions (similar to PaymentDashboard)
const getCurrentISTDate = () => {
  const now = new Date();
  // Convert to IST by adding the difference between UTC and IST
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  return new Date(utc + (5.5 * 60 * 60 * 1000));
};

const convertUTCToISTDate = (utcTimestamp) => {
  const utcDate = new Date(utcTimestamp);
  const istDate = new Date(utcDate.getTime() + (5.5 * 60 * 60 * 1000)); // Add 5.5 hours for IST
  return istDate;
};

const getISTDateString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
};

// --- SVG Icon Components ---
const StairsIcon = () => (
  <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.01343 22.8561H7.26679V18.6014C7.26679 18.0816 7.68971 17.6586 8.2105 17.6586H12.4639V13.4039C12.4639 12.8817 12.8868 12.4574 13.4076 12.4574H17.6609V8.20394C17.6609 7.68177 18.0839 7.25872 18.6059 7.25872H22.858V3.00523C22.858 2.48306 23.2809 2.06001 23.8029 2.06001H28.0563C28.5759 2.06001 29 2.48306 29 3.00523V28.0548C29 28.5769 28.5771 29 28.0551 29H3.01343C2.88925 29.0003 2.76623 28.9761 2.65145 28.9287C2.53666 28.8813 2.43236 28.8117 2.34456 28.7239C2.25675 28.636 2.18716 28.5317 2.13978 28.4169C2.09241 28.3021 2.06819 28.179 2.06851 28.0548V23.8001C2.06851 23.2803 2.49143 22.8561 3.01343 22.8561ZM0.207661 19.248C0.0746956 19.115 0 18.9345 0 18.7464C0 18.5583 0.0746956 18.3778 0.207661 18.2448L18.2482 0.198577C18.382 0.069596 18.5611 -0.0016967 18.7469 3.06727e-05C18.9327 0.00175805 19.1105 0.0763676 19.2419 0.207814C19.3733 0.33926 19.4479 0.517042 19.4496 0.702927C19.4513 0.888811 19.38 1.06795 19.2511 1.20182L1.21058 19.248C0.932666 19.526 0.48558 19.526 0.207661 19.248Z" fill="white"/>
  </svg>
);
const RupeeIcon = () => (
  <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.51881 3.3125H18.6288L17.6178 5.3345H14.322C14.8072 5.92088 15.1712 6.60836 15.3835 7.3565H18.6288L17.6178 9.3785H15.5958C15.4702 10.6388 14.9226 11.8198 14.0418 12.73C13.1609 13.6402 11.9986 14.2262 10.743 14.3931V14.4335H10.0353L16.1013 21.5105H13.5738L7.50781 14.4335V12.4115H10.0353C11.8147 12.4115 13.2907 11.0972 13.5334 9.3785H7.50781L8.51881 7.3565H13.2301C12.6639 6.16352 11.4507 5.3345 10.0353 5.3345H7.50781L8.51881 3.3125Z" fill="#FDFDFD"/>
  </svg>
);
const TransactionsIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.347 0.65625L16.527 5.11225L18.624 4.39725L20.538 9.99625H21.5V21.9963H0.5V9.99625H1.01V9.98625L1.658 9.99225L13.347 0.65625ZM8.397 9.99625H18.425L17.388 6.96325L15.866 7.45025L8.397 9.99625ZM6.839 8.41325L14.55 5.78625L12.946 3.53625L6.839 8.41325ZM4.5 11.9963H2.5V13.9963C3.03043 13.9963 3.53914 13.7855 3.91421 13.4105C4.28929 13.0354 4.5 12.5267 4.5 11.9963ZM14.5 15.9963C14.5 15.5366 14.4095 15.0815 14.2336 14.6569C14.0577 14.2322 13.7999 13.8464 13.4749 13.5214C13.1499 13.1964 12.764 12.9386 12.3394 12.7627C11.9148 12.5868 11.4596 12.4963 11 12.4963C10.5404 12.4963 10.0852 12.5868 9.66061 12.7627C9.23597 12.9386 8.85013 13.1964 8.52513 13.5214C8.20012 13.8464 7.94231 14.2322 7.76642 14.6569C7.59053 15.0815 7.5 15.5366 7.5 15.9963C7.5 16.9245 7.86875 17.8147 8.52513 18.4711C9.1815 19.1275 10.0717 19.4963 11 19.4963C11.9283 19.4963 12.8185 19.1275 13.4749 18.4711C14.1313 17.8147 14.5 16.9245 14.5 15.9963ZM19.5 19.9963V17.9963C18.9696 17.9963 18.4609 18.207 18.0858 18.582C17.7107 18.9571 17.5 19.4658 17.5 19.9963H19.5ZM17.5 11.9963C17.5 12.5267 17.7107 13.0354 18.0858 13.4105C18.4609 13.7855 18.9696 13.9963 19.5 13.9963V11.9963H17.5ZM2.5 19.9963H4.5C4.5 19.4658 4.28929 18.9571 3.91421 18.582C3.53914 18.207 3.03043 17.9963 2.5 17.9963V19.9963Z" fill="white"/>
  </svg>
);
const GrowthIcon = () => (
  <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.8006 1.29844C13.8006 1.05974 13.8954 0.830824 14.0642 0.662041C14.233 0.493259 14.4619 0.398438 14.7006 0.398438H17.7006C17.9393 0.398438 18.1682 0.493259 18.337 0.662041C18.5058 0.830824 18.6006 1.05974 18.6006 1.29844V4.29844C18.6006 4.53713 18.5058 4.76605 18.337 4.93483C18.1682 5.10362 17.9393 5.19844 17.7006 5.19844C17.4619 5.19844 17.233 5.10362 17.0642 4.93483C16.8954 4.76605 16.8006 4.53713 16.8006 4.29844V3.47044L11.4366 8.83444C11.2678 9.00298 11.0391 9.09765 10.8006 9.09765C10.5621 9.09765 10.3333 9.00298 10.1646 8.83444L7.20057 5.87044L2.13658 10.9344C2.05418 11.0229 1.95482 11.0938 1.84442 11.143C1.73402 11.1922 1.61485 11.2186 1.494 11.2207C1.37316 11.2229 1.25312 11.2007 1.14106 11.1554C1.02899 11.1101 0.927191 11.0427 0.841729 10.9573C0.756266 10.8718 0.688893 10.77 0.643628 10.658C0.598362 10.5459 0.576133 10.4259 0.578265 10.305C0.580397 10.1842 0.606848 10.065 0.656038 9.95459C0.705228 9.84419 0.776151 9.74483 0.864575 9.66244L6.56457 3.96244C6.73332 3.7939 6.96207 3.69923 7.20057 3.69923C7.43908 3.69923 7.66782 3.7939 7.83657 3.96244L10.8006 6.92644L15.5286 2.19844H14.7006C14.4619 2.19844 14.233 2.10362 14.0642 1.93483C13.8954 1.76605 13.8006 1.53713 13.8006 1.29844ZM1.50057 14.7984C1.73927 14.7984 1.96819 14.8933 2.13697 15.062C2.30575 15.2308 2.40057 15.4597 2.40057 15.6984V18.6984C2.40057 18.9371 2.30575 19.1661 2.13697 19.3348C1.96819 19.5036 1.73927 19.5984 1.50057 19.5984C1.26188 19.5984 1.03296 19.5036 0.864179 19.3348C0.695396 19.1661 0.600575 18.9371 0.600575 18.6984V15.6984C0.600575 15.4597 0.695396 15.2308 0.864179 15.062C1.03296 14.8933 1.26188 14.7984 1.50057 14.7984ZM7.20057 12.0984C7.20057 11.8597 7.10575 11.6308 6.93697 11.462C6.76819 11.2933 6.53927 11.1984 6.30057 11.1984C6.06188 11.1984 5.83296 11.2933 5.66418 11.462C5.4954 11.6308 5.40057 11.8597 5.40057 12.0984V18.6984C5.40057 18.9371 5.4954 19.1661 5.66418 19.3348C5.83296 19.5036 6.06188 19.5984 6.30057 19.5984C6.53927 19.5984 6.76819 19.5036 6.93697 19.3348C7.10575 19.1661 7.20057 18.9371 7.20057 18.6984V12.0984ZM11.1006 13.5984C11.3393 13.5984 11.5682 13.6933 11.737 13.862C11.9058 14.0308 12.0006 14.2597 12.0006 14.4984V18.6984C12.0006 18.9371 11.9058 19.1661 11.737 19.3348C11.5682 19.5036 11.3393 19.5984 11.1006 19.5984C10.8619 19.5984 10.633 19.5036 10.4642 19.3348C10.2954 19.1661 10.2006 18.9371 10.2006 18.6984V14.4984C10.2006 14.2597 10.2954 14.0308 10.4642 13.862C10.633 13.6933 10.8619 13.5984 11.1006 13.5984ZM16.8006 9.69844C16.8006 9.45974 16.7058 9.23082 16.537 9.06204C16.3682 8.89326 16.1393 8.79844 15.9006 8.79844C15.6619 8.79844 15.433 8.89326 15.2642 9.06204C15.0954 9.23082 15.0006 9.45974 15.0006 9.69844V18.6984C15.0006 18.9371 15.0954 19.1661 15.2642 19.3348C15.433 19.5036 15.6619 19.5984 15.9006 19.5984C16.1393 19.5984 16.3682 19.5036 16.537 19.3348C16.7058 19.1661 16.8006 18.9371 16.8006 18.6984V9.69844Z" fill="white"/>
  </svg>
);
const TrophyIcon = () => (
  <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.2016 8.7L12.6016 14L8.00156 10.2L3.40156 14L4.80156 8.8L0.601562 5.3L6.00156 5L8.00156 0L10.0016 5L15.4016 5.3L11.2016 8.7ZM10.0016 17H9.00156V14L8.00156 13L7.00156 14V17H6.00156C4.90156 17 4.00156 17.9 4.00156 19V20H12.0016V19C12.0016 18.4696 11.7908 17.9609 11.4158 17.5858C11.0407 17.2107 10.532 17 10.0016 17Z" fill="white"/>
  </svg>
);
const LocationPinIcon = () => (
  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="21" height="21" fill="#355AA4" />
    <path d="M17.5 8.75C17.5 13.1189 12.6534 17.6689 11.0259 19.0741C10.8743 19.1881 10.6897 19.2498 10.5 19.2498C10.3103 19.2498 10.1257 19.1881 9.97413 19.0741C8.34663 17.6689 3.5 13.1189 3.5 8.75C3.5 6.89348 4.2375 5.11301 5.55025 3.80025C6.86301 2.4875 8.64348 1.75 10.5 1.75C12.3565 1.75 14.137 2.4875 15.4497 3.80025C16.7625 5.11301 17.5 6.89348 17.5 8.75Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10.5 11.375C11.9497 11.375 13.125 10.1997 13.125 8.75C13.125 7.30025 11.9497 6.125 10.5 6.125C9.05025 6.125 7.875 7.30025 7.875 8.75C7.875 10.1997 9.05025 11.375 10.5 11.375Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);
const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_3258_10275)">
      <path d="M9.09375 16.2689V2.10228M9.09375 16.2689L2.71875 9.89395M9.09375 16.2689L15.4687 9.89395" stroke="#757984" strokeWidth="2"/>
    </g>
    <defs>
      <clipPath id="clip0_3258_10275">
        <rect width="17" height="17" fill="white" transform="translate(0.59375 0.688217)"/>
      </clipPath>
    </defs>
  </svg>
);
const ExportIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="17 8 12 3 7 8"></polyline>
    <line x1="12" y1="3" x2="12" y2="15"></line>
  </svg>
);

// --- Child Components ---
const StatCard = ({ icon, title, value, subtitle, bgColor, iconBgColor }) => (
  <div className={`p-4 rounded-xl ${bgColor} flex items-center gap-4 border border-gray-300 shadow-md w-fit`}>
    <div
      className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
      style={{ backgroundColor: iconBgColor }}
    >
      {icon}
    </div>
    <div  className="min-w-0 flex-1">
      <p className="text-sm font-bold text-[#4B5563]">{title}</p>
      <p className="text-md font-bold text-gray-900 mt-1 break-words">{value}</p>
      {subtitle && (
        <p className="text-sm font-semibold text-gray-800">{subtitle}</p>
      )}
    </div>
  </div>
);

// --- Main Component ---
const StatewiseRevenueRankings = ({ transactions }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [timeRange, setTimeRange] = useState("yearly");
  const [revenueData, setRevenueData] = useState({ totalRevenue: 0, totalTransactions: 0 });
  const [stateData, setStateData] = useState({ totalStates: 0, topPerformer: { state: "N/A", revenue: 0 }, rankings: [] });
  // const [growthRate, setGrowthRate] = useState(0);
  const [dateRangeText, setDateRangeText] = useState("");

  useEffect(() => {
    const now = getCurrentISTDate(); // Use IST instead of local time

    const filteredTransactions = transactions.filter((tx) => {
      const txDate = convertUTCToISTDate(tx.regDate); // Convert UTC to IST

      switch (timeRange) {
        case "today": {
          const todayIST = getISTDateString(now);
          const txDateIST = getISTDateString(txDate);
          
          setDateRangeText(now.toDateString());
          
          return txDateIST === todayIST;
        }
        case "weekly": {
          const weekAgo = new Date(now);
          weekAgo.setDate(now.getDate() - 7);
          setDateRangeText(`${weekAgo.toDateString()} To ${now.toDateString()}`);
          return txDate >= weekAgo;
        }
        case "monthly": {
          const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
          setDateRangeText(`${startOfMonth.toDateString()} To ${now.toDateString()}`);
          return txDate >= startOfMonth;
        }
        case "yearly":
        default: {
          const startOfYear = new Date(now.getFullYear(), 0, 1);
          setDateRangeText(`${startOfYear.toDateString()} To ${now.toDateString()}`);
          return txDate >= startOfYear;
        }
      }
    });

    const totalRevenue = filteredTransactions.reduce((sum, tx) => {
      const amount = Number(tx.amount?.split("₹")[1]?.replace(/,/g, "") || 0);
      return sum + amount;
    }, 0);

    // Note: Previous period calculations commented out since growth rate feature is disabled
    // const previousPeriodTransactions = transactions.filter((tx) => {
    //   const txDate = convertUTCToISTDate(tx.regDate); // Convert UTC to IST for comparison
    //   return txDate >= previousPeriodStart && txDate <= previousPeriodEnd;
    // });

    // const previousPeriodRevenue = previousPeriodTransactions.reduce((sum, tx) => {
    //   const amount = Number(tx.amount?.split("₹")[1]?.replace(/,/g, "") || 0);
    //   return sum + amount;
    // }, 0);

    // const calculatedGrowthRate = previousPeriodRevenue === 0
    //   ? 100 : ((totalRevenue - previousPeriodRevenue) / previousPeriodRevenue) * 100;

    const groupedByState = filteredTransactions.reduce((acc, tx) => {
      const state = tx.state;
      if (!acc[state]) {
        acc[state] = [];
      }
      acc[state].push(tx);
      return acc;
    }, {});

    const totalStates = Object.keys(groupedByState).length;

    let topPerformer = { state: "N/A", revenue: 0 };
    const rankings = Object.entries(groupedByState).map(([state, transactions]) => {
      const stateRevenue = transactions.reduce((sum, tx) => {
        const amount = Number(tx.amount?.split("₹")[1]?.replace(/,/g, "") || 0);
        return sum + amount;
      }, 0);

      if (stateRevenue > topPerformer.revenue) {
        topPerformer = { state, revenue: stateRevenue };
      }

      return {
        state,
        revenue: stateRevenue, // Keep revenue as a number for sorting
        registeredUsers: `${transactions.length} Users`,
        totalUsers: `${transactions.length} Users`, // TODO: Implement logic to get total users
      };
    });

    rankings.sort((a, b) => b.revenue - a.revenue); // Sort rankings by revenue in descending order

    const formattedRankings = rankings.map((item) => ({
      ...item,
      revenue: `₹${item.revenue.toLocaleString()}`, // Format revenue as a string after sorting
    }));

    setRevenueData({
      totalRevenue: `₹${totalRevenue.toLocaleString()}`,
      totalTransactions: filteredTransactions.length,
    });

    setStateData({
      totalStates,
      topPerformer: {
        state: topPerformer.state,
        revenue: `₹${topPerformer.revenue.toLocaleString()}`,
      },
      rankings: formattedRankings,
    });

    // setGrowthRate(calculatedGrowthRate.toFixed(2));
  }, [transactions, timeRange]);

  const handleTimeRangeChange = (event) => {
    setTimeRange(event.target.value);
  };

  const filteredRankingData = stateData.rankings.filter((item) =>
    item.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-7xl">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className="w-[51px] h-[51px] bg-[#2F58C5] rounded-md flex items-center justify-center shadow-xl">
              <StairsIcon />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#214DC1]">
                India State-Wise Revenue Rankings
              </h1>
              <p className="text-base text-[#686868] mt-1">
                Top performing states by revenue generation
              </p>
            </div>
          </div>
          <div className="flex items gap-1 flex-col">
            <div className="flex justify-end">
              <div className="relative flex items-center">
                <select
                  value={timeRange}
                  onChange={handleTimeRangeChange}
                  className="border border-gray-300 rounded-md py-1.5 px-4 text-sm font-semibold text-gray-900 bg-white appearance-none pr-8"
                >
                  <option value="today">Today</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
                <span className="absolute right-2 pointer-events-none">
                  <ChevronDown size={20} color="#364153" />
                </span>
              </div>
              {/* <button className="flex items-center gap-2 font-semibold text-gray-900 border border-gray-300 rounded-md py-1 px-4 hover:bg-gray-100">
                <Download size={16} color="#364153" />
                Export
              </button> */}
            </div>
            <p className="text-gray-600 text-sm">{dateRangeText}</p>
          </div>
        </div>
      </div>

      <div className="w-full border-b border-gray-200" />

      {/* Body Content */}
      <div className="p-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
          <StatCard icon={<LocationPinIcon />} title="Total States" value={stateData.totalStates} bgColor="bg-[#EEF3FF]" iconBgColor="#355AA4" />
          <StatCard icon={<RupeeIcon />} title="Total Revenue" value={`${revenueData.totalRevenue}`} bgColor="bg-[#ECFEEC]" iconBgColor="#31A353" />
          <StatCard icon={<TransactionsIcon />} title="Total Transactions" value={`${revenueData.totalTransactions}`} bgColor="bg-[#F6E8FF]" iconBgColor="#7B3BCE" />
          {/* <StatCard icon={<GrowthIcon />} title="Average Growth Rate" value={`${growthRate}%`} bgColor="bg-[#FFF7ED]" iconBgColor="#D5973B" /> */}
          <StatCard icon={<TrophyIcon />} title="Top Performer" value={stateData.topPerformer.state} subtitle={stateData.topPerformer.revenue} bgColor="bg-[#E0FBFF]" iconBgColor="#2DB7C4" />
        </div>

        {/* Search and Actions */}
        <div className="flex justify-between items-center mb-4">
          <div className="relative w-[949px] h-[32px] pl-5">
            <div className="absolute inset-y-0 left-0 pl-8 flex items-center pointer-events-none">
              <SearchIcon />
            </div>
            <input
              type="text"
              placeholder="Search states..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            />
          </div>
          {/* <button className="border w-[60px] h-[31px] border-gray-300 rounded-lg p-2 flex items-center justify-center hover:bg-gray-100">
            <DownloadIcon />
          </button> */}
        </div>

        {/* Rankings Table */}
        <div className="overflow-x-auto -mx-6">
          <table className="w-full text-left p-4">
            <thead className="text-gray-500 bg-[#F5F5F7] font-normal">
              <tr className="border-y border-gray-200">
                <th className="p-4 rounded-tl-lg">Rank</th>
                <th className="p-4">College States</th>
                <th className="p-4">Revenue</th>
                <th className="p-4">Registered Users</th>
                <th className="p-4 rounded-tr-lg">Total Users</th>
              </tr>
            </thead>
            <tbody>
              {filteredRankingData.length > 0 ? (
                filteredRankingData.map((item, index) => {
                  const rankBgColors = ["bg-[#FFD700]", "bg-[#C0C0C0]", "bg-[#CD7F32]","bg-[#16DB00]","bg-[#003CFF]","bg-[#FF0751]","bg-[#002F96]","bg-[#1FB800]"];
                  const rankBgColor = rankBgColors[index] || "bg-[#16DB00]"; // Default color for ranks beyond 3

                  return (
                    <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                      <td className="p-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${rankBgColor}`}>
                          {index + 1}
                        </div>
                      </td>
                      <td className="p-4 font-medium text-gray-800">{item.state}</td>
                      <td className="p-4 text-gray-700">{item.revenue}</td>
                      <td className="p-4 text-gray-700">{item.registeredUsers}</td>
                      <td className="p-4 text-gray-700">{item.totalUsers}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-8 text-gray-500">
                    No states found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StatewiseRevenueRankings;