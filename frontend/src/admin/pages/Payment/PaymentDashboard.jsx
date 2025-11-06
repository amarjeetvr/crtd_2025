import React, { useState, useEffect, useRef } from "react";
import axiosInstance from "../../../config/axiosConfig";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import PaymentDashboardOne from "./PaymentDashboardOne";
import filter from "../../assets/Payment/filter.svg";
import creditCard from "../../assets/Payment/credit-card.svg";
import bank from "../../assets/Payment/banknote.svg";
import TranscationImg from "../assets/Transcation.png";
import PaymentImg from "../assets/Payment.png";
import CustomPieChart from "./donutPie";

// IST Utility Functions
// Convert a Date object to IST YYYY-MM-DD string
const dateToISTString = (date) => {
  const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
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

// Convert MongoDB UTC timestamp to IST formatted string
const convertUTCToISTString = (utcTimestamp) => {
  const utcDate = new Date(utcTimestamp);
  const istDate = new Date(utcDate.getTime() + (5.5 * 60 * 60 * 1000)); // Add 5.5 hours for IST
  const date = istDate.toISOString().split("T")[0];
  const time = istDate.toISOString().split("T")[1].split(".")[0];
  return `${date} ${time}`;
};

// Helper function to censor UPI ID for privacy
const censorUpiId = (upiId) => {
  if (!upiId) return null;
  
  // Split by @ to get username and domain
  const parts = upiId.split('@');
  if (parts.length !== 2) return upiId; // Return as-is if format is unexpected
  
  const username = parts[0];
  const domain = parts[1];
  
  // Show first 2 and last 2 characters of username, censor the middle
  if (username.length <= 4) {
    return `${username.charAt(0)}***${username.charAt(username.length - 1)}@${domain}`;
  } else {
    const start = username.substring(0, 2);
    const end = username.substring(username.length - 2);
    return `${start}***${end}@${domain}`;
  }
};

// Helper function to format payment details display
const formatPaymentDetails = (method, paymentDetails) => {
  // Enhanced null safety and error handling
  if (!paymentDetails || typeof paymentDetails !== 'object') {
    return <span className="text-gray-400 text-xs">No details</span>;
  }

  // Handle error case from backend
  if (paymentDetails.error) {
    return (
      <div className="text-red-500 text-xs">
        <div>Error loading details</div>
        {paymentDetails.payment_id_short && (
          <div className="text-gray-400 text-[10px] mt-1">
            Ref: {paymentDetails.payment_id_short}
          </div>
        )}
      </div>
    );
  }

  const baseClasses = "text-xs font-medium";
  
  switch (method) {
    case 'upi':
      return (
        <div className={baseClasses}>
          {paymentDetails.upi_id && (
            <div className="text-blue-600">
              UPI: {censorUpiId(paymentDetails.upi_id)}
            </div>
          )}
          {paymentDetails.bank_name && (
            <div className="text-gray-500 text-[10px]">
              {paymentDetails.bank_name}
            </div>
          )}
          {paymentDetails.utr && (
            <div className="text-gray-600 text-[10px] mt-1 font-mono">
              UTR: {paymentDetails.utr}
            </div>
          )}
        </div>
      );
      
    case 'card':
      return (
        <div className={baseClasses}>
          {paymentDetails.card_last4 && (
            <div className="text-purple-600">
              Card: **** {paymentDetails.card_last4}
            </div>
          )}
          {paymentDetails.card_network && (
            <div className="text-gray-500 text-[10px] capitalize">
              {paymentDetails.card_network} {paymentDetails.card_type}
            </div>
          )}
          {paymentDetails.payment_id_short && (
            <div className="text-gray-400 text-[10px] mt-1">
              Ref: {paymentDetails.payment_id_short}
            </div>
          )}
        </div>
      );
      
    case 'netbanking':
      return (
        <div className={baseClasses}>
          {paymentDetails.bank_name && (
            <div className="text-green-600">
              Bank: {paymentDetails.bank_name}
            </div>
          )}
          {paymentDetails.account_last4 && (
            <div className="text-gray-500 text-[10px]">
              A/c: **** {paymentDetails.account_last4}
            </div>
          )}
          {paymentDetails.payment_id_short && (
            <div className="text-gray-400 text-[10px] mt-1">
              Ref: {paymentDetails.payment_id_short}
            </div>
          )}
        </div>
      );
      
    case 'wallet':
      return (
        <div className={baseClasses}>
          {paymentDetails.wallet_name && (
            <div className="text-orange-600 capitalize">
              Wallet: {paymentDetails.wallet_name}
            </div>
          )}
          {paymentDetails.payment_id_short && (
            <div className="text-gray-400 text-[10px] mt-1">
              Ref: {paymentDetails.payment_id_short}
            </div>
          )}
        </div>
      );
      
    default:
      return (
        <div className={baseClasses}>
          {paymentDetails.payment_id_short && (
            <div className="text-gray-500">
              Ref: {paymentDetails.payment_id_short}
            </div>
          )}
        </div>
      );
  }
};


const PaymentDashboard = () => {
  const [transactionsData, setTransactionsData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [openMenuIndex, setOpenMenuIndex] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  // const [selectedDate, setSelectedDate] = useState(null);
  // const [filteredByDate, setFilteredByDate] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [filteredByDateRange, setFilteredByDateRange] = useState(false);

  const chartScrollRef = useRef(null);

  useEffect(() => {
    axiosInstance
      .get("/api/payment/all")
      .then((res) => {
        const txs = res.data.map((tx) => ({
          ...tx,
          id: tx.razorpay_payment_id,
          name: tx.customer_name,
          email: tx.customer_email,
          regDate: convertUTCToISTString(tx.createdAt),
          endDate: convertUTCToISTString(tx.endDate),
          status: tx.status === "Paid" ? "Completed" : tx.status,
          amount: "₹" + tx.amount,
          method: tx.paymentMethod ? tx.paymentMethod : " ",
          account: tx.customer_email ? "Registered" : "One-time",
          logo: tx.paymentMethod === "card" ? creditCard : bank,
          paymentDetails: tx.paymentDetails || null, // Include payment details
        }));
        setTransactionsData(txs);
      })
      .catch((err) => {
        console.error("Error fetching /all:", err);
      });
  }, []);

  const normalizedQuery = searchQuery.toLowerCase();
  
  // First apply search filter
  let filteredTransactions = transactionsData.filter(
    (tx) =>
      tx.name?.toLowerCase().includes(normalizedQuery) ||
      tx.email?.toLowerCase().includes(normalizedQuery) ||
      tx.method?.toLowerCase().includes(normalizedQuery) ||
      tx.status?.toLowerCase().includes(normalizedQuery) ||
      tx.account?.toLowerCase().includes(normalizedQuery) ||
      tx.id?.toLowerCase().includes(normalizedQuery) ||
      tx.regDate?.toLowerCase().includes(normalizedQuery) ||
      tx.endDate?.toLowerCase().includes(normalizedQuery) ||
      tx.amount?.replace(/,/g, "").toLowerCase().includes(normalizedQuery) ||
      tx.paymentDetails?.upi_id?.toLowerCase().includes(normalizedQuery) || 
      tx.paymentDetails?.utr?.toLowerCase().includes(normalizedQuery)
  );

  // Then apply date filter if selected
  if (startDate && endDate && filteredByDateRange) {
  const startStr = dateToISTString(startDate);
  const endStr = dateToISTString(endDate);

  filteredTransactions = filteredTransactions.filter((tx) => {
    const txDate = tx.regDate.split(" ")[0]; // YYYY-MM-DD in IST
    return txDate >= startStr && txDate <= endStr;
  });
}

  // console.log("Filtered Transactions:", filteredTransactions);
  const [currentPage, setCurrentPage] = useState(1);
  const [entries, setEntries] = useState(5);
  const totalPages = Math.ceil(filteredTransactions.length / entries);

  const indexOfLastItem = currentPage * entries;
  const indexOfFirstItem = indexOfLastItem - entries;
  const currentData = filteredTransactions.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  console.log("First:", indexOfFirstItem);
  console.log("Last:", indexOfLastItem);
  // console.log("Current Data Length:", currentData.length);
  // console.log(currentData);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Click outside handler to close dropdown and filter modal
  useEffect(() => {
    const handleClick = (e) => {
      // Close dropdown if clicking outside
      if (openMenuIndex !== null) {
        setOpenMenuIndex(null);
      }
      // Close filter modal if clicking outside (but not on filter button)
      if (isFilterOpen && !e.target.closest('.filter-modal') && !e.target.closest('.filter-button')) {
        setIsFilterOpen(false);
      }
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [openMenuIndex, isFilterOpen]);

  // Handle date selection
  // const handleDateSelect = (date) => {
  //   setSelectedDate(new Date(date.getTime() + (5.5 * 60 * 60 * 1000)));
  //   setFilteredByDate(true);
  //   setCurrentPage(1); // Reset to first page when filtering
  //   setIsFilterOpen(false);
  // };

  useEffect(() => {
  if (startDate && endDate) {
    setFilteredByDateRange(true);
    setCurrentPage(1);
    setIsFilterOpen(false);
  } else {
    setFilteredByDateRange(false);
  }
}, [startDate, endDate]);


  // Reset page when search changes
useEffect(() => {
  setCurrentPage(1);
}, [searchQuery]);


  // Clear date filter
  const clearDateFilter = () => {
  setStartDate(null);
  setEndDate(null);
  setFilteredByDateRange(false);
  setCurrentPage(1);
  setIsFilterOpen(false);
};


  // Toggle filter modal
  const toggleFilter = (e) => {
    e.stopPropagation();
    setIsFilterOpen(!isFilterOpen);
  };

  const creditCardTxsCount = transactionsData.filter(
    (tx) => tx.method === "card"
  ).length;
  const bankTransferTxsCount = transactionsData.filter(
    (tx) => tx.method === "bank"
  ).length;
  const upiTxsCount = transactionsData.filter(
    (tx) => tx.method === "upi"
  ).length;
  const digitalWalletTxsCount = transactionsData.filter(
    (tx) => tx.method === "wallet"
  ).length;

  const pieData = [
    { name: "Credit card", value: creditCardTxsCount },
    { name: "Bank Transfer", value: bankTransferTxsCount },
    { name: "UPI", value: upiTxsCount },
    { name: "Digital Wallet", value: digitalWalletTxsCount },
  ];

  const getLastNDays = (n) => {
  const days = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = getCurrentISTDate();
    d.setDate(d.getDate() - i);

    const name = d.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
    });

    // console.log("IST Date:", d);
    // console.log("IST Name:", name);

    const dateStrrrr = d.toLocaleDateString("en-IN");
    // console.log("IST DateStrrrr:", dateStrrrr);
    const dateStr = dateStrrrr.split("/").map(part => part.padStart(2, '0')).reverse().join("-");
    // console.log("IST DateStr:", dateStr);
    days.push({ name, dateStr });
  }
  return days;
};

const last30Days = getLastNDays(30);
console.log("Last 30 Days:", last30Days);
  const barData = last30Days.map((day) => ({
    name: day.name,
    count:
      transactionsData.filter((tx) => tx.regDate.startsWith(day.dateStr))
        ?.length || 0,
  }));

  // Scroll to the right (most recent days) when component mounts
  useEffect(() => {
    if (chartScrollRef.current) {
      setTimeout(() => {
        chartScrollRef.current.scrollLeft = chartScrollRef.current.scrollWidth;
      }, 100);
    }
  }, [barData]);

  // const barData = [
  //   // { name: "Jun 1", count: 30 },

  // ];

  return (
    <>
      <div
        className="space-y-6 min-h-screen p-6  pb-6"
        style={{ backgroundColor: "#FFFFFF" }}
      >
        <PaymentDashboardOne transactionsData={transactionsData} />

        {/* Charts Section */}
        <div className="w-[97%] mx-auto flex justify-between gap-2 flex-wrap">
          {/* Pie Chart */}
          <div className="bg-white rounded-xl shadow-md border border-[rgba(166,172,190,1)] w-full md:w-[48%]">
            <div className="flex items-center gap-4 h-[93px] bg-[linear-gradient(90deg,_#F0F6FF_32.21%,_#FFFFFF_62.5%)] border-b border-[rgba(207,207,207,1)] rounded-t-2xl pl-6">
              <div
                className="flex items-center justify-center rounded-lg bg-[#CFE0FF]"
                style={{ width: 40, height: 40 }}
              >
                <img
                  src={PaymentImg}
                  alt="Payment Methods"
                  className="w-10 h-10"
                />
              </div>
              <div>
                <h4 className="text-[20px] font-semibold text-gray-800">
                  Payment Methods
                </h4>
                <p className="text-[16px] text-gray-500">
                  Distribution by payment type
                </p>
              </div>
            </div>
            <div className="w-full flex justify-center items-center -ml-3 py-10">
              <CustomPieChart pieData={pieData} />
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-xl shadow-md border border-[rgba(166,172,190,1)] w-full md:w-[48%]">
            <div className="flex items-center gap-4 h-[93px] bg-[linear-gradient(90deg,_#F0F6FF_32.21%,_#FFFFFF_62.5%)] border-b border-[rgba(207,207,207,1)] rounded-t-2xl pl-6">
              <div
                className="flex items-center justify-center rounded-lg bg-[#CFE0FF]"
                style={{ width: 40, height: 40 }}
              >
                <img
                  src={TranscationImg}
                  alt="Transaction Volume"
                  className="w-10 h-10"
                />
              </div>
              <div>
                <h4 className="text-[20px] font-semibold text-gray-800">
                  Transactions Volume
                </h4>
                <p className="text-[16px] text-gray-500">
                  Daily transaction counts
                </p>
              </div>
            </div>
            <div className="w-full px-4 mt-5 overflow-x-auto" ref={chartScrollRef}>
              <div style={{ width: `${barData.length * 60}px`, minWidth: '600px' }}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={barData}
                    barCategoryGap="25%"
                    margin={{ top: 10, right: 10, left: 50, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="name"
                      style={{ fontSize: 10, fontWeight: 500, fill: "#374151" }}
                      tickLine={false}
                      interval={0}
                      axisLine={{ stroke: "#D1D5DB" }}
                    />
                    <YAxis
                      tickFormatter={(value) =>
                        new Intl.NumberFormat("en-IN").format(value)
                      }
                      style={{ fontSize: 12, fontWeight: 500, fill: "#4B5563" }}
                      tickLine={false}
                      axisLine={{ stroke: "#D1D5DB" }}
                    />
                    <Tooltip
                      cursor={{ fill: "transparent" }}
                      wrapperStyle={{ pointerEvents: "none" }}
                      content={({ active, payload, label }) =>
                        active && payload?.length ? (
                          <div className="bg-white border rounded shadow px-3 py-2 text-sm">
                            <p className="font-semibold text-sm">{label}</p>
                            <p className="text-blue-600 font-semibold text-[13px]">
                              Transactions:{" "}
                              {new Intl.NumberFormat("en-IN").format(
                                payload[0].value
                              )}
                            </p>
                          </div>
                        ) : null
                      }
                    />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1D44B5" />
                        <stop offset="50%" stopColor="#3073F1" />
                        <stop offset="100%" stopColor="#0EA5E9" />
                      </linearGradient>
                    </defs>
                    <Bar
                      dataKey="count"
                      fill="url(#barGradient)"
                      radius={[8, 8, 0, 0]}
                      barSize={50}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-xl shadow-md p-6 w-[97%] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-3">
            <div>
              <h4 className="text-[22px] font-semibold text-black-400">
                Recent Transactions
              </h4>
              <p className="text-[16px] text-gray-500">
                Latest payment activities and transaction history
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3 py-1 border border-[#999595] rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <div className="relative">
                <button 
                  className={`filter-button px-3 py-1 border border-[#999595] rounded-md text-[#999595] text-sm flex items-center gap-2 hover:bg-gray-100 transition ${
                    filteredByDateRange ? 'bg-blue-50 border-blue-400 text-blue-600' : ''
                  }`}
                  onClick={toggleFilter}
                >
                  <img src={filter} alt="Filter Icon" className="w-4 h-4" />
                  Filter
                  {filteredByDateRange && (
                    <span className="ml-1 w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </button>
                
                {/* Filter Modal */}
                {isFilterOpen && (
                  <div className="filter-modal absolute top-full mt-2 right-0 bg-white border border-gray-300 rounded-lg shadow-lg p-4 w-64 z-50">
                    <div className="mb-3">
                      <h3 className="text-sm font-semibold text-gray-700 mb-2">Filter by Date Range</h3>
                      {filteredByDateRange && startDate && endDate && (
                        <div className="mb-2 text-xs text-blue-600 bg-blue-50 p-2 rounded">
                          Filtered: {new Date(startDate).toLocaleDateString()} to {new Date(endDate).toLocaleDateString()}
                        </div>
                      )}
                      <input
                        type="date"
                        onKeyDown={(e) => e.preventDefault()}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-blue-600"
                        onChange={(e) => {
                          if (e.target.value) {
                            const utcDate = new Date(e.target.value);
                            const istDate = new Date(utcDate.getTime() + 5.5 * 60 * 60 * 1000);
                            setStartDate(istDate);
                          } else {
                            setStartDate(null);
                          }
                        }}
                        value={startDate ? new Date(startDate).toISOString().split('T')[0] : ''}
                      />
                      <input
                        type="date"
                        onKeyDown={(e) => e.preventDefault()}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-blue-600"
                        onChange={(e) => {
                          if (e.target.value) {
                            const utcDate = new Date(e.target.value);
                            const istDate = new Date(utcDate.getTime() + 5.5 * 60 * 60 * 1000);
                            setEndDate(istDate);
                          } else {
                            setEndDate(null);
                          }
                        }}
                        value={endDate ? new Date(endDate).toISOString().split('T')[0] : ''}
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={clearDateFilter}
                        className="flex-1 px-3 py-1 text-xs border border-gray-300 rounded text-gray-600 hover:bg-gray-50 transition"
                      >
                        Clear Filter
                      </button>
                      <button
                        onClick={() => setIsFilterOpen(false)}
                        className="flex-1 px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </div>
              {/* <button className="px-3 py-1 bg-[#214DC1] text-white rounded-md text-sm hover:bg-blue-700 transition">
              + Add Transaction
            </button> */}
            </div>
          </div>

          <div
            className={`overflow-x-auto ${filteredTransactions.length === 0 ? "min-h-[240px]" : ""
              }`}
          >
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-3">Transaction ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Registration Date</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">End Date</th>
                  <th className="p-3">Payment Status</th>
                  <th className="p-3">Payment Method</th>
                  <th className="p-3">Payment Details</th>
                  <th className="p-3">Account Status</th>
                  {/* <th className="p-3"></th> */}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="p-0">
                      <div className="h-[240px] flex items-center justify-center text-[16px] text-gray-500">
                        Search not found
                      </div>
                    </td>
                  </tr>
                ) : (
                  currentData.map((tx, i) => (
                    <tr key={i} className="border-b hover:bg-gray-50 relative">
                      <td className="p-3 font-medium">{tx.id}</td>
                      <td className="p-3">
                        <div className="font-medium">{tx.name}</div>
                        <div className="text-xs text-gray-500">{tx.email}</div>
                      </td>
                      <td className="p-3">
                        <div className="text-medium">
                          {tx.regDate.split(" ")[0]}
                        </div>
                        <div className="text-[#868383] text-xs">
                          {tx.regDate.split(" ")[1]}
                        </div>
                      </td>
                      <td className="p-3 font-semibold text-center">{tx.amount}</td>
                      <td className="p-3">
                        <div className="text-medium">
                          {tx.endDate.split(" ")[0]}
                        </div>{" "}
                        <div className="text-[#868383] text-xs">
                          {tx.endDate.split(" ")[1]}
                        </div>
                      </td>
                      <td className="p-3">
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-medium
                        ${tx.status === "Completed"
                              ? "bg-[#E3FBDC] text-[#24792A] font-semibold border border-[#7BC067]"
                              : tx.status === "Pending"
                                ? "bg-[#FDF7E2] text-[#BF8D39] font-semibold border border-[#FDE78FBA]"
                                : "bg-[#FFEFED] text-[#BF4439] font-semibold border border-[#F5B8B2BA]"
                            }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="p-3 mt-4 flex items-center gap-2">
                        <img src={tx.logo} alt="method" className="w-4 h-4" />
                        <span>{tx.method}</span>
                      </td>
                      <td className="p-3">
                        {/* Payment Details Column */}
                        {formatPaymentDetails(tx.method, tx.paymentDetails)}
                      </td>
                      <td className="p-3">
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-medium 
                        ${tx.account === "Registered"
                              ? "bg-[#E3FBDC] text-[#24792A] font-semibold border border-[#7BC067]"
                              : "bg-[#F8F8F8] text-[#565657] font-semibold border border-[#A0A0A0]"
                            }`}
                        >
                          {tx.account}
                        </span>
                      </td>
                      {/* <td className="p-3 text-center relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuIndex(openMenuIndex === i ? null : i);
                          }}
                          className="text-2xl text-gray-700 font-bold"
                        >
                          ...
                        </button>

                        {openMenuIndex === i && (
                          <div className="absolute right-4 top-6 z-10 w-25 bg-white  rounded-[8px] flex flex-col justify-center items-center drop-shadow-2xl">
                            <div className="flex w-full justify-between items-center border-b border-[#DBDBDB] p-1.5">
                              <p className="font-medium text-[#333333]">Edit</p>
                              <svg
                                className="h-4 w-5 bg-transparent"
                                xmlns="http://www.w3.org/2000/svg"
                                x="0px"
                                y="0px"
                                width="100"
                                height="100"
                                viewBox="0 0 50 50"
                              >
                                <path d="M 43.125 2 C 41.878906 2 40.636719 2.488281 39.6875 3.4375 L 38.875 4.25 L 45.75 11.125 C 45.746094 11.128906 46.5625 10.3125 46.5625 10.3125 C 48.464844 8.410156 48.460938 5.335938 46.5625 3.4375 C 45.609375 2.488281 44.371094 2 43.125 2 Z M 37.34375 6.03125 C 37.117188 6.0625 36.90625 6.175781 36.75 6.34375 L 4.3125 38.8125 C 4.183594 38.929688 4.085938 39.082031 4.03125 39.25 L 2.03125 46.75 C 1.941406 47.09375 2.042969 47.457031 2.292969 47.707031 C 2.542969 47.957031 2.90625 48.058594 3.25 47.96875 L 10.75 45.96875 C 10.917969 45.914063 11.070313 45.816406 11.1875 45.6875 L 43.65625 13.25 C 44.054688 12.863281 44.058594 12.226563 43.671875 11.828125 C 43.285156 11.429688 42.648438 11.425781 42.25 11.8125 L 9.96875 44.09375 L 5.90625 40.03125 L 38.1875 7.75 C 38.488281 7.460938 38.578125 7.011719 38.410156 6.628906 C 38.242188 6.246094 37.855469 6.007813 37.4375 6.03125 C 37.40625 6.03125 37.375 6.03125 37.34375 6.03125 Z"></path>
                              </svg>
                            </div>
                            <div className="flex w-full justify-between items-center p-1.5">
                              <p className="font-medium text-[#EF2B2E]">Delete</p>
                              <svg
                                className="h-4 w-5 bg-transparent"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                fill="red"
                                viewBox="0 0 24 24"
                              >
                                <path d="M3 6h18v2H3V6zm2 3h14l-1.5 12.5c-.1.8-.8 1.5-1.6 1.5H8.1c-.8 0-1.5-.7-1.6-1.5L5 9zm4 2v9h2v-9H9zm4 0v9h2v-9h-2zM9 4V3h6v1h5v2H4V4h5z" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </td> */}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {/* bottom controls: Show Entries & Pagination */}
          {filteredTransactions.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-2 text-sm">
              {/* Show Entries */}
              <div className="flex items-center gap-2 text-gray-700">
                <span>Show</span>
                <select
                  className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 cursor-pointer"
                  value={entries}
                  onChange={(e) => setEntries(Number(e.target.value))}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                  <option value={20}>20</option>
                </select>
                <span>entries</span>
              </div>

              <div className="flex items-center space-x-2">
                <p className="font-medium text-sm text-[#413E3E]">
                  Showing {currentData.length} of {filteredTransactions.length}{" "}
                  transactions
                </p>
              </div>

              {/* Pagination */}
              {/* <div className="flex items-center justify-center gap-1 h-11 mt-2 mr-8 sm:mt-0">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 h-24px text-sm border border-[#999595] rounded-md text-[#716E6E] bg-[#F8F5F5AD] hover:bg-gray-300"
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
                      className={`px-1 h-24px w-23px text-sm border border-[#999595] rounded-md ${
                        currentPage === page
                          ? "h-24px text-white bg-black shadow-md"
                          : "h-24px text-[#353333] bg-[#F8F5F5AD] hover:bg-gray-300"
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
                className="px-4 h-24px text-sm border border-[#999595] rounded-md text-[#716E6E] bg-[#F8F5F5AD] hover:bg-gray-300"
              >
                Next
              </button>
            </div> */}
              <div className="flex items-center justify-center rounded-xl border border-gray-300 h-11 mt-2 sm:mt-0 bg-white shadow-md">
                <button
                  className="px-4 h-full text-sm border-transparent text-gray-800 hover:bg-gray-100 font-medium cursor-pointer"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, idx) => (
                  <button
                    key={idx}
                    className={`px-3 h-full text-sm border-transparent ${currentPage === idx + 1
                        ? "bg-black text-white shadow-md"
                        : "text-black hover:bg-gray-100"
                      } cursor-pointer`}
                    onClick={() => handlePageChange(idx + 1)}
                  >
                    {idx + 1}
                  </button>
                ))}

                <button
                  className="px-4 h-full text-sm border-transparent text-gray-800 hover:bg-gray-100 font-medium cursor-pointer"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>


      </div>
      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </>
  );
};

export default PaymentDashboard;
