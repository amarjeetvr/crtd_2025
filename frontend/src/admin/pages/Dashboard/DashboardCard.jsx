import React,{useState, useEffect} from "react";
import {
  TrendingUp,
  TrendingDown,
  Info,
} from "lucide-react";
import f7_person from "../../assets/Dashboard/f7_person-2-fill.svg";
import line_md from "../../assets/Dashboard/line-md_person-add-filled.svg";
import fluent_person from "../../assets/Dashboard/fluent_person.svg";
import uli_calender from "../../assets/Dashboard/uil_calender.svg";
import table_puzzle from "../../assets/Dashboard/tabler_puzzle-filled.svg";
import tabler_clock from "../../assets/Dashboard/tabler_clock.svg";
import material_icon from "../../assets/Dashboard/material-icon-theme_folder-resolver.svg";
import axios from "axios";
import api, { getInterviewStats } from "../../pages/ApplicationAPI";
import {userManagementAPI} from "../../../services/userManagementAPI";

const DashboardCard = () => {
  const [stats, setStats] = useState(null);
  const [openTooltipIndex, setOpenTooltipIndex] = useState(null);
const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [completedTickets , setcompletedTickets] = useState("")
  const [pendingTickets , setpendingTickets] = useState("")
  const [completedTicketsPer , setcompletedTicketsPer] = useState("")
  const [pendingTicketsPer , setpendingTicketsPer] = useState("")
  const [yearlyUserCount, setYearlyUserCount] = useState(0);   
  const [yearlyComparison, setYearlyComparison] = useState({
    percentageChange: 0,
    increased: true
  });
  const [interviewStats, setInterviewStats] = useState({
    totalInterviewsCompleted: 0,
    totalInterviewsPending: 0,
    interviewCompletedPercent: 0,
    interviewPendingPercent: 0,
    isCompletedIncreased: true,
    isPendingIncreased: true
  });

   const [financialYearUsers, setFinancialYearUsers] = useState({
    total: 0,
    registered: 0,
    nonRegistered: 0,
    financialYearRange: "",
    comparison: {
      percentageChange: 0,
      increased: true
    }
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const { data } = await userManagementAPI.getStatsWithComparison();
        if (data.success) {
          setStats(data.stats);
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
        setError("Failed to load dashboard statistics");
        setLoading(false);
      }
    };

    const fetchFinancialYearUserData = async () => {
      try {
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth();

        // Determine current financial year (April 1 to March 31)
        let financialYearStart, financialYearEnd;
        if (currentMonth >= 3) { // April to December
          financialYearStart = new Date(currentYear, 3, 1);
          financialYearEnd = new Date(currentYear + 1, 2, 31, 23, 59, 59, 999);
        } else { // January to March
          financialYearStart = new Date(currentYear - 1, 3, 1);
          financialYearEnd = new Date(currentYear, 2, 31, 23, 59, 59, 999);
        }

        // Create formatted heading string
        const financialYearRange = `1 April ${financialYearStart.getFullYear()} To 31 March ${financialYearEnd.getFullYear()}`;

        // Determine previous financial year
        const previousFinancialYearStart = new Date(financialYearStart);
        previousFinancialYearStart.setFullYear(previousFinancialYearStart.getFullYear() - 1);
        const previousFinancialYearEnd = new Date(financialYearEnd);
        previousFinancialYearEnd.setFullYear(previousFinancialYearEnd.getFullYear() - 1);

        // Get all users
        const [registeredResponse, nonRegisteredResponse] = await Promise.all([
          userManagementAPI.getRegisteredUsers(),
          userManagementAPI.getNonRegisteredUsers()
        ]);

        if (registeredResponse.data.success && nonRegisteredResponse.data.success) {
          const allUsers = [
            ...registeredResponse.data.users,
            ...nonRegisteredResponse.data.users
          ];

          // Filter users for the CURRENT financial year
          const currentFinancialYearUsers = allUsers.filter(user => {
            const userDate = new Date(user.createdAt || user.startDate || Date.now());
            return userDate >= financialYearStart && userDate <= financialYearEnd;
          });

          // Filter users for the PREVIOUS financial year
          const previousFinancialYearUsers = allUsers.filter(user => {
            const userDate = new Date(user.createdAt || user.startDate || Date.now());
            return userDate >= previousFinancialYearStart && userDate <= previousFinancialYearEnd;
          });

          // Count registered vs non-registered for the current financial year
          const registeredUsersInFY = currentFinancialYearUsers.filter(user =>
            registeredResponse.data.users.some(ru => ru.id === user.id)
          );
          const nonRegisteredUsersInFY = currentFinancialYearUsers.filter(user =>
            nonRegisteredResponse.data.users.some(nru => nru.id === user.id)
          );

          // Calculate year-over-year percentage change instead monthly
          let percentageChange = 0;
          let increased = true;

          if (previousFinancialYearUsers.length > 0) {
            percentageChange = Math.round(
              ((currentFinancialYearUsers.length - previousFinancialYearUsers.length) / previousFinancialYearUsers.length) * 100
            );
            increased = percentageChange >= 0;
          } else if (currentFinancialYearUsers.length > 0) {
            percentageChange = 100; // Infinite growth from zero, represented as 100%
            increased = true;
          }

          setFinancialYearUsers({
            total: currentFinancialYearUsers.length,
            registered: registeredUsersInFY.length,
            nonRegistered: nonRegisteredUsersInFY.length,
            financialYearRange: financialYearRange, // Set the new heading
            comparison: {
              percentageChange,
              increased
            }
          });
        }
      } catch (err) {
        console.error("Error fetching financial year user data:", err);
      }
    };

    const fetchTicketData = async () => {
      try {
        const responsetwo = await axios.get(
        "/api/careerGuidence/getTicketHighlights"
      );
        console.log(responsetwo.data.data);
        setcompletedTickets(responsetwo.data.data.completedTickets.count)
        setpendingTickets(responsetwo.data.data.pendingTickets.count+responsetwo.data.data.inProcessTickets.count)
        const completed = Math.floor(responsetwo.data.data.completedTickets.comparison);
        setcompletedTicketsPer(completed)

        // Add pending + inProcess and remove decimals
        const pendingComparison = Number(responsetwo?.data?.data?.pendingTickets?.comparison) || 0;
        const inProcessComparison = Number(responsetwo?.data?.data?.inProcessTickets?.comparison) || 0;      
        const pending = Math.round((pendingComparison + inProcessComparison) / 2);
        
        setpendingTicketsPer(pending);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
        setError("Failed to load dashboard statistics");
      }
    };

    const fetchInterviewData = async () => {
      try {
        const response = await getInterviewStats();
        if (response.data.success) {
          const stats = response.data.data;
          
          setInterviewStats({
            totalInterviewsCompleted: stats.totalInterviewsCompleted,
            totalInterviewsPending: stats.totalInterviewsPending,
            interviewCompletedPercent: stats.completedPercentChange,
            interviewPendingPercent: stats.pendingPercentChange,
            isCompletedIncreased: stats.isCompletedIncreased,
            isPendingIncreased: stats.isPendingIncreased
          });
          
          // setInterviewStats({
          //   totalInterviewsCompleted,
          //   totalInterviewsPending,
          //   interviewCompletedPercent,
          //   interviewPendingPercent
          // });
        }
      } catch (err) {
        console.error("Error fetching interview stats:", err);
      }
    };

    fetchTicketData()
    fetchStats();
    fetchInterviewData();
    fetchFinancialYearUserData();
  }, []);

  // Close any open tooltip when clicking anywhere on the page
  useEffect(() => {
    const handleGlobalClick = () => setOpenTooltipIndex(null);
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  if (loading) {
    return (
      <section className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-gray-100 rounded-xl shadow-md px-4 pt-4 pb-2 mb-3 h-40 animate-pulse">
                <div className="flex justify-between mb-4">
                  <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                  <div className="h-10 w-10 bg-gray-300 rounded-xl"></div>
                </div>
                <div className="h-8 bg-gray-300 rounded mb-4"></div>
                <div className="h-6 bg-gray-300 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !stats) {
    return (
      <section className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error || "Failed to load dashboard data"}
          </div>
        </div>
      </section>
    );
  }

  const currentYear = new Date().getFullYear();

  const cardinfo = [
    {
      cardheading: "Total Accounts Created",
      totalnumber: stats.totalAccounts,
      percent: stats.monthlyComparison.signups.percentageChange,
      increased: stats.monthlyComparison.signups.increased,
      color: "bg-[#E0FDEB]",
      icon: f7_person,
      iconBg: "bg-[#00F95E]",
      textColor: "text-[#00702C]",
      pbColor: "border-[#00702C66]",
      infoTitle: "Total account created",
      infoText: "Total numbers of users who created an account.",
      comparisonPeriod: "month",  // added to all where monthly
    },
    {
      cardheading: "Total Registered Users",
      totalnumber: stats.registeredUsers,
      percent: stats.monthlyComparison.activations.percentageChange,
      increased: stats.monthlyComparison.activations.increased,
      color: "bg-[#FFEEDA]",
      icon: line_md,
      iconBg: "bg-[#FF9C26]",
      textColor: "text-[#FF9C26]",
      pbColor: "border-[#FCB35C]",
      infoTitle: "Total registered users",
      infoText: "Users who completed registration and activated their accounts.",
      comparisonPeriod: "month",
    },
    {
      cardheading: "Non-Registered Users",
      totalnumber: stats.nonRegisteredUsers,
      percent: stats.monthlyComparison.nonRegistered.percentageChange,
      increased: stats.monthlyComparison.nonRegistered.increased,
      color: "bg-[#FFEBEB]",
      icon: fluent_person,
      iconBg: "bg-[#FD4E4E]",
      textColor: "text-[#FD4E4E]",
      pbColor: "border-[#FF6E6E]",
      infoTitle: "Non-registered users",
      infoText: "Users who signed up but are not fully registered/activated yet.",
      comparisonPeriod: "month",
    },
    // 👉 rest hardcoded remained for now (tickets, interviews, etc.)
    {
      cardheading: financialYearUsers.financialYearRange || "Financial Year Total Users", // Use new range
      totalnumber: financialYearUsers.total,
      formattedNumber: (
        <div className="flex items-center gap-2">
          <span className="text-black">{financialYearUsers.total}</span>
          <span className="text-gray-600">|</span>
          <span className="text-[#00702C]">{financialYearUsers.registered}</span>
        </div>
      ),
      percent: financialYearUsers.comparison.percentageChange,
      increased: financialYearUsers.comparison.increased,
      color: "bg-[#F3EAFF]",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M11.666 5.83337C13.6027 5.83337 15.166 7.39671 15.166 9.33337C15.166 11.27 13.6027 12.8334 11.666 12.8334C9.72935 12.8334 8.16602 11.27 8.16602 9.33337C8.16602 7.39671 9.72935 5.83337 11.666 5.83337Z" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.6667 16.3334C16.3333 16.3334 19.8333 18.6667 19.8333 19.8334V22.1667H3.5V19.8334C3.5 18.6667 7 16.3334 11.6667 16.3334Z" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 12.8334H25.6667" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23.334 10.5V15.1667" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>,
      iconBg: "bg-[#A867FE]",
      textColor: "text-[#A867FE]",
      pbColor: "border-[#CDA8FF]",
      infoTitle: "Financial Year Total Users",
      infoText: `All users created in the financial year (${financialYearUsers.financialYearRange}). Registered: ${financialYearUsers.registered}, Non-registered: ${financialYearUsers.nonRegistered}`,
      comparisonPeriod: "financial year", // Set comparison period to 'year'
    },
            {
              cardheading: "Total Tickets Resolved",
              totalnumber: completedTickets,
              percent: completedTicketsPer,
              increased: true,
              color: "bg-[#E2E8FF]",
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
          <path d="M20.5827 4.33341H18.416V3.25008C18.416 2.96276 18.3019 2.68721 18.0987 2.48405C17.8955 2.28088 17.62 2.16675 17.3327 2.16675C17.0454 2.16675 16.7698 2.28088 16.5666 2.48405C16.3635 2.68721 16.2493 2.96276 16.2493 3.25008V4.33341H9.74935V3.25008C9.74935 2.96276 9.63521 2.68721 9.43205 2.48405C9.22888 2.28088 8.95333 2.16675 8.66602 2.16675C8.3787 2.16675 8.10315 2.28088 7.89998 2.48405C7.69682 2.68721 7.58268 2.96276 7.58268 3.25008V4.33341H5.41602C4.55406 4.33341 3.72741 4.67582 3.11792 5.28532C2.50843 5.89481 2.16602 6.72146 2.16602 7.58341V20.5834C2.16602 21.4454 2.50843 22.272 3.11792 22.8815C3.72741 23.491 4.55406 23.8334 5.41602 23.8334H20.5827C21.4446 23.8334 22.2713 23.491 22.8808 22.8815C23.4903 22.272 23.8327 21.4454 23.8327 20.5834V7.58341C23.8327 6.72146 23.4903 5.89481 22.8808 5.28532C22.2713 4.67582 21.4446 4.33341 20.5827 4.33341ZM21.666 20.5834C21.666 20.8707 21.5519 21.1463 21.3487 21.3494C21.1455 21.5526 20.87 21.6667 20.5827 21.6667H5.41602C5.1287 21.6667 4.85315 21.5526 4.64998 21.3494C4.44682 21.1463 4.33268 20.8707 4.33268 20.5834V13.0001H21.666V20.5834ZM21.666 10.8334H4.33268V7.58341C4.33268 7.2961 4.44682 7.02055 4.64998 6.81738C4.85315 6.61422 5.1287 6.50008 5.41602 6.50008H7.58268V7.58341C7.58268 7.87073 7.69682 8.14628 7.89998 8.34945C8.10315 8.55261 8.3787 8.66675 8.66602 8.66675C8.95333 8.66675 9.22888 8.55261 9.43205 8.34945C9.63521 8.14628 9.74935 7.87073 9.74935 7.58341V6.50008H16.2493V7.58341C16.2493 7.87073 16.3635 8.14628 16.5666 8.34945C16.7698 8.55261 17.0454 8.66675 17.3327 8.66675C17.62 8.66675 17.8955 8.55261 18.0987 8.34945C18.3019 8.14628 18.416 7.87073 18.416 7.58341V6.50008H20.5827C20.87 6.50008 21.1455 6.61422 21.3487 6.81738C21.5519 7.02055 21.666 7.2961 21.666 7.58341V10.8334Z" fill="white"/>
          </svg>,
              iconBg: "bg-[#3F67FF]",
              textColor: "text-[#3F67FF]",
              pbColor: "border-[#ACBDFB]",
              infoTitle: "Tickets resolved",
              infoText: "Number of support tickets marked as completed.",
              comparisonPeriod: "month",
            },
            {
              cardheading: "Unsolved Tickets",
              totalnumber: pendingTickets,
              percent: pendingTicketsPer,
              increased: true,
              color: "bg-[#DCFFF9]",
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M10 2C10.7652 1.99996 11.5015 2.29233 12.0583 2.81728C12.615 3.34224 12.9501 4.06011 12.995 4.824L13 5V6H16C16.5046 5.99984 16.9906 6.19041 17.3605 6.5335C17.7305 6.87659 17.9572 7.34684 17.995 7.85L18 8V11H19C19.7809 10.9992 20.5313 11.303 21.0918 11.8468C21.6523 12.3905 21.9787 13.1314 22.0016 13.912C22.0245 14.6925 21.7422 15.4513 21.2145 16.027C20.6869 16.6027 19.9556 16.9499 19.176 16.995L19 17H18V20C18.0002 20.5046 17.8096 20.9906 17.4665 21.3605C17.1234 21.7305 16.6532 21.9572 16.15 21.995L16 22H13C12.4954 22.0002 12.0094 21.8096 11.6395 21.4665C11.2695 21.1234 11.0428 20.6532 11.005 20.15L11 20V19C10.9997 18.7451 10.9021 18.5 10.7272 18.3146C10.5522 18.1293 10.313 18.0178 10.0586 18.0028C9.80416 17.9879 9.55362 18.0707 9.35817 18.2343C9.16271 18.3979 9.0371 18.6299 9.007 18.883L9 19V20C9.00016 20.5046 8.80959 20.9906 8.4665 21.3605C8.12341 21.7305 7.65316 21.9572 7.15 21.995L7 22H4C3.49542 22.0002 3.00943 21.8096 2.63945 21.4665C2.26947 21.1234 2.04284 20.6532 2.005 20.15L2 20V17C1.99984 16.4954 2.19041 16.0094 2.5335 15.6395C2.87659 15.2695 3.34684 15.0428 3.85 15.005L4 15H5C5.25488 14.9997 5.50003 14.9021 5.68537 14.7272C5.8707 14.5522 5.98223 14.313 5.99717 14.0586C6.01211 13.8042 5.92933 13.5536 5.76574 13.3582C5.60214 13.1627 5.3701 13.0371 5.117 13.007L5 13H4C3.49542 13.0002 3.00943 12.8096 2.63945 12.4665C2.26947 12.1234 2.04284 11.6532 2.005 11.15L2 11V8C1.99984 7.49542 2.19041 7.00943 2.5335 6.63945C2.87659 6.26947 3.34684 6.04284 3.85 6.005L4 6H7V5C7 4.20435 7.31607 3.44129 7.87868 2.87868C8.44129 2.31607 9.20435 2 10 2Z" fill="white"/>
          </svg>,
              iconBg: "bg-[#00FACF]",
              textColor: "text-[#00FACF]",
              pbColor: "border-[#00FFD3]",
              infoTitle: "Unsolved tickets",
              infoText: "Tickets pending or in progress.",
              comparisonPeriod: "month",
            },
            {
              cardheading: "Total interviews Conducted",
              totalnumber: interviewStats.totalInterviewsCompleted,
              percent: interviewStats.interviewCompletedPercent,
              increased: interviewStats.isCompletedIncreased,
              color: "bg-[#FFFCD7]",
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M1 10C1 11.1819 1.23279 12.3522 1.68508 13.4442C2.13738 14.5361 2.80031 15.5282 3.63604 16.364C4.47177 17.1997 5.46392 17.8626 6.55585 18.3149C7.64778 18.7672 8.8181 19 10 19C11.1819 19 12.3522 18.7672 13.4442 18.3149C14.5361 17.8626 15.5282 17.1997 16.364 16.364C17.1997 15.5282 17.8626 14.5361 18.3149 13.4442C18.7672 12.3522 19 11.1819 19 10C19 7.61305 18.0518 5.32387 16.364 3.63604C14.6761 1.94821 12.3869 1 10 1C7.61305 1 5.32387 1.94821 3.63604 3.63604C1.94821 5.32387 1 7.61305 1 10Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10 5V10L13 13" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>,
              iconBg: "bg-[#FFEC00]",
              textColor: "text-[#FFEC00]",
              pbColor: "border-[#FFEC00]",
              infoTitle: "Interviews conducted",
              infoText: "Total completed interviews.",
              comparisonPeriod: "month",
            },
            {
              cardheading: "Pending Interviews",
              totalnumber: interviewStats.totalInterviewsPending,
              percent: interviewStats.interviewPendingPercent,
              increased: interviewStats.isPendingIncreased,
              color: "bg-[#E6F0FF]",
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="27" viewBox="0 0 28 27" fill="none">
          <g clip-path="url(#clip0_7424_11161)">
          <path d="M12.1809 6.3585L11.0941 5.454C10.791 5.20121 10.4088 5.06268 10.0141 5.0625H3.875C3.42745 5.0625 2.99822 5.24029 2.68176 5.55676C2.36529 5.87322 2.1875 6.30245 2.1875 6.75V20.25C2.1875 20.6976 2.36529 21.1268 2.68176 21.4432C2.99822 21.7597 3.42745 21.9375 3.875 21.9375H24.125C24.5726 21.9375 25.0018 21.7597 25.3182 21.4432C25.6347 21.1268 25.8125 20.6976 25.8125 20.25V8.4375C25.8125 7.98995 25.6347 7.56073 25.3182 7.24426C25.0018 6.92779 24.5726 6.75 24.125 6.75H13.2609C12.8662 6.74982 12.484 6.61129 12.1809 6.3585Z" fill="white"/>
          <path d="M25.151 11.8125L17.8813 18.6967L14.6615 15.6473L12.3125 17.8732L17.8813 23.625L27.5 14.5167L25.151 11.8125Z" fill="#0042A6"/>
          </g>
          <defs>
          <clipPath id="clip0_7424_11161">
          <rect width="27" height="27" fill="white" transform="translate(0.5)"/>
          </clipPath>
          </defs>
          </svg>,
              iconBg: "bg-[#0066FF]",
              textColor: "text-[#0066FF]",
              pbColor: "border-[#5A9CFF]",
              infoTitle: "Pending interviews",
              infoText: "Interviews scheduled or awaiting completion.",
              comparisonPeriod: "month",
            },
  ];

  return (
    <section className="p-6" onClick={() => setOpenTooltipIndex(null)}>
      <div className="w-full mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cardinfo.map((card, index) => {
            const IncreaseSVG = (
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="8" viewBox="0 0 13 8" fill="none">
                <path d="M8.33398 0.968994H11.6981V4.33315" stroke="#00702C" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M11.6991 0.968994L6.94726 5.72087C6.86866 5.79792 6.76297 5.84108 6.6529 5.84108C6.54283 5.84108 6.43714 5.79792 6.35854 5.72087L4.42415 3.78648C4.34554 3.70943 4.23985 3.66627 4.12978 3.66627C4.01971 3.66627 3.91403 3.70943 3.83542 3.78648L0.765625 6.85627" stroke="#00702C" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            );
            const DecreaseSVG = (
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none">
                <g clipPath="url(#clip0_2745_9644)">
                  <path d="M9.16406 9.91394H12.8783V6.48537" stroke="#EE0909" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12.8781 9.91394L7.63164 5.07108C7.54485 4.99256 7.42817 4.94857 7.30664 4.94857C7.18511 4.94857 7.06843 4.99256 6.98164 5.07108L4.84593 7.04251C4.75914 7.12104 4.64245 7.16502 4.52093 7.16502C4.3994 7.16502 4.28271 7.12104 4.19593 7.04251L0.806641 3.91394" stroke="#EE0909" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round"/>
                </g>
                <defs>
                  <clipPath id="clip0_2745_9644">
                    <rect width="13" height="12" fill="white" transform="matrix(-1 0 0 1 13.3457 0.911987)"/>
                  </clipPath>
                </defs>
              </svg>
            );

            return (
              <div
                key={index}
                className={`${card.color} rounded-xl shadow-[0px_2px_4px_0px_#00000040] px-4 pt-4 pb-2  transition-shadow duration-200`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[14px] font-bold text-gray-600">
                      {card.cardheading}
                    </h3>
                  </div>
                  <div className={`p-2 rounded-xl relative ${card.iconBg}`}>
                    <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
                    {typeof card.icon === 'string' ? (
                      <img
                        src={card.icon}
                        alt={card.cardheading}
                        className="w-6 h-6 filter brightness-0 invert"
                      />
                    ) : (
                      <span className="w-6 h-6 flex items-center justify-center">{card.icon}</span>
                    )}
                  </div>
                </div>

                <div className="mb-1">
                  <div className="text-3xl font-extrabold text-gray-900 mb-1">
                    {card.formattedNumber || card.totalnumber.toLocaleString()}
                  </div>
                </div>

                <div className="flex  items-center justify-between">
                  <span
                    className={`inline-flex gap-2 items-center w-22 border px-2 py-1 rounded-2xl text-sm font-medium ${card.pbColor} ${card.increased ? "text-[#00702C]" : "text-[#EE0909]"}`}
                  >
                    <div>
                      {card.increased ? IncreaseSVG : DecreaseSVG}
                    </div>
                    <div>
                      {card.increased ? "+" : ""}
                      {card.percent}%
                    </div>
                  </span>
                  <span className="text-[12px] text-start font-medium text-[#6C6B6B]">vs last {card.comparisonPeriod}</span>
                  <span className="flex items-center relative">
                    
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setOpenTooltipIndex(openTooltipIndex === index ? null : index); }}
                      className="focus:outline-none cursor-pointer"
                      aria-label="Info"
                    >
                      <Info size={16} className={`${card.textColor} stroke-current`} />
                    </button>
                    {openTooltipIndex === index && (
                      <div className="absolute right-0 top-6 z-20 w-60 bg-white text-gray-800 rounded-xl shadow-lg border border-gray-100 p-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg relative ${card.iconBg}`}>
                            <div className='bg-white opacity-30 w-4 h-4 rounded-full absolute top-0 right-0'></div>
                         
                            {typeof card.icon === 'string' ? (
                              <img src={card.icon} alt="" className="w-6 h-6 filter brightness-0 invert" />
                            ) : (
                              
                              <span className="w-4 h-4 flex items-center justify-center text-white">{card.icon}</span>
                            )}
                          </span>
                          <span className="text-[14px] font-semibold text-gray-800">{card.infoTitle || card.cardheading}</span>
                        </div>
                        <p className="text-[12px] p-1 text-gray-600 leading-snug">{card.infoText || "This metric shows performance compared to the previous month."}</p>
                      </div>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DashboardCard;