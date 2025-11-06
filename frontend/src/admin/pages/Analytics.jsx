import React, { useState, useEffect, useRef } from "react";

// import { PencilSquareIcon, EyeIcon } from "@heroicons/react/24/outline";
import Revenue from "../../assets/Revenue.png";
import Rupee from "../../assets/Rupee.png";
import Trendingdown from "../../assets/Trendingdown.png";
import Trendingup from "../../assets/Trendingupg.png";
import Pro from "../../assets/Profile.png";
import Star from "../../assets/Star.png";
import Case from "../../assets/Case.png";
import Activity from "../../assets/Activity.png";
import Projected from "../../assets/Projected.png";
import Projectedg from "../../assets/Projectedg.png";
import Register from "../../assets/Register.png";
import Targetm from "../../assets/Targetm.png";
import Pcalendar from "../../assets/Pcalendar.png";
import Targetbs from "../../assets/Targetbs.png";
import Bluesetting from "../../assets/Bluesetting.png";
import Stairs from "../../assets/Stairs.png";
import Downarrow from "../../assets/Downarrow.png";
import Download from "../../assets/Download.png";
import Locationb from "../../assets/Locationb.png";
import Casep from "../../assets/Casep.png";
import Grouth from "../../assets/Grouth.png";
import Srar from "../../assets/Srar.png";
import Search from "../../assets/Search.png";
import Downarrows from "../../assets/Downarrows.png";
import Rectangle from "../../assets/Rectangle.png";
import Green from "../../assets/Green.png";
import Greenc from "../../assets/Greenc.png";
import Redw from "../../assets/Redw.png";
import Edit from "../../assets/Edit.png";
import Flash from "../../assets/Flash.png";
import Greensetting from "../../assets/Greensetting.png";
import People from "../../assets/People.png";
import StateRevenueTargets from "../components/StateRevenueTargets";

import { Pencil, Eye } from "lucide-react";

const Analytics = () => {
  const [isStateTargetModalOpen, setIsStateTargetModalOpen] = useState(false);
  const toggleStateTargetModal = () =>
    setIsStateTargetModalOpen(!isStateTargetModalOpen);

  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [modalSource, setModalSource] = useState(null); // 'currentYear' or 'growthProjection'
  const [isEditMode, setIsEditMode] = useState(false);
  const toggleSettingsModal = (source) => {
    setModalSource(source);
    setIsSettingsModalOpen(!isSettingsModalOpen);
  };

  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedRange, setSelectedRange] = useState("Yearly");

  const toggleDropdown = () => setShowDropdown(!showDropdown);
  const onSelect = (option) => {
    setSelectedRange(option);
    setShowDropdown(false);
  };

  const yearData = {
    2023: {
      active: {
        registeredUsers: "17,600",
        targetUsers: "17,500",
        projectedRevenue: "₹140L",
        targetedRevenue: "₹440L",
        progressToTarget: "90%",
        progressMessage: "Excellent Progress! On track to meet targets",
      },
    },
    2024: {
      active: {
        registeredUsers: "13,600",
        targetUsers: "15,500",
        projectedRevenue: "₹340L",
        targetedRevenue: "₹640L",
        progressToTarget: "60%",
        progressMessage: "Excellent Progress! On track to meet targets",
      },
      growth: {
        expectedUsers: "15,500",
        targetUsers: "20,350",
        projectedRevenue: "₹6.6L",
        targetedRevenue: "₹7.5L",
        growthPotential: "50%",
        growthMessage: "Ambitious growth targets with strategic expansion",
      },
    },
    2025: {
      active: {
        registeredUsers: "15,600",
        targetUsers: "19,500",
        projectedRevenue: "₹240L",
        targetedRevenue: "₹540L",
        progressToTarget: "80%",
        progressMessage: "Excellent Progress! On track to meet targets",
      },
      growth: {
        expectedUsers: "17,500",
        targetUsers: "22,350",
        projectedRevenue: "₹7.6L",
        targetedRevenue: "₹8.5L",
        growthPotential: "60%",
        growthMessage: "Ambitious growth targets with strategic expansion",
      },
    },
    2026: {
      growth: {
        expectedUsers: "19,500",
        targetUsers: "25,350",
        projectedRevenue: "₹8.6L",
        targetedRevenue: "₹9.5L",
        growthPotential: "90%",
        growthMessage: "Ambitious growth targets with strategic expansion",
      },
    },
  };

  const revenueData = [
    {
      id: 1,
      state: "Maharashtra",
      target: "1 Cr.",
      targetDate: "30/09/25",
      currentRevenue: 320000,
      progress: "73.2%",
      targetUsers: 10000,
      registeredUsers: 7200,
      nonRegisteredUsers: 2800,
    },
    {
      id: 2,
      state: "Karnataka",
      target: "5 Cr.",
      targetDate: "15/10/25",
      currentRevenue: 210000,
      progress: "40.2%",
      targetUsers: 8000,
      registeredUsers: 4800,
      nonRegisteredUsers: 3200,
    },
    {
      id: 3,
      state: "West Bengal",
      target: "2 Cr.",
      targetDate: "20/09/25",
      currentRevenue: 390000,
      progress: "19.5%",
      targetUsers: 9000,
      registeredUsers: 8700,
      nonRegisteredUsers: 300,
    },
    {
      id: 4,
      state: "Tamil Nadu",
      target: "3 Cr.",
      targetDate: "01/11/25",
      currentRevenue: 450000,
      progress: "15%",
      targetUsers: 12000,
      registeredUsers: 9000,
      nonRegisteredUsers: 3000,
    },
    {
      id: 5,
      state: "Delhi",
      target: "1 Cr.",
      targetDate: "31/08/25",
      currentRevenue: 250000,
      progress: "2.5%",
      targetUsers: 5000,
      registeredUsers: 5000,
      nonRegisteredUsers: 0,
    },
  ];

  const [currentDisplayYear, setCurrentDisplayYear] = useState(2025);
  const [growthProjectionYear, setGrowthProjectionYear] = useState(2026);

  const MIN_ACTIVE_YEAR = 2023;
  const MAX_ACTIVE_YEAR = 2025;
  const MIN_GROWTH_YEAR = 2024;
  const MAX_GROWTH_YEAR = 2026;

  const goToPreviousCurrentYear = () => {
    setCurrentDisplayYear((prevYear) =>
      Math.max(MIN_ACTIVE_YEAR, prevYear - 1)
    );
  };

  const goToNextCurrentYear = () => {
    setCurrentDisplayYear((prevYear) =>
      Math.min(MAX_ACTIVE_YEAR, prevYear + 1)
    );
  };

  const goToPreviousGrowthYear = () => {
    setGrowthProjectionYear((prevYear) =>
      Math.max(MIN_GROWTH_YEAR, prevYear - 1)
    );
  };

  const goToNextGrowthYear = () => {
    setGrowthProjectionYear((prevYear) =>
      Math.min(MAX_GROWTH_YEAR, prevYear + 1)
    );
  };

  const currentYearActiveData = yearData[currentDisplayYear]?.active || {};
  const growthYearProjectionData = yearData[growthProjectionYear]?.growth || {};

  const calculateProgressBarWidth = (progressPercentage) => {
    const totalWidth = 421;
    const percentage =
      parseFloat(String(progressPercentage).replace("%", "")) / 100;
    return `${totalWidth * percentage}px`;
  };

  // State for the Settings Modal inputs
  const [settingsData, setSettingsData] = useState({
    startDate: "2005-03-01", // Default from screenshot
    endDate: "2026-09-26", // Default from screenshot
    targetUsers: "1000",
    revenueInput1: "1000",
    revenueInput2: "1000",
  });

  // Calculate total target revenue
  const totalTargetRevenue = (
    parseInt(settingsData.revenueInput1 || 0) *
    parseInt(settingsData.revenueInput2 || 0)
  ).toLocaleString();

  const handleSettingsInputChange = (e) => {
    const { name, value } = e.target;
    setSettingsData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSettingsSubmit = () => {
    console.log("Settings Submitted:", settingsData);
    // In a real application, you'd send this data to a backend or update global state
    toggleSettingsModal(null); // Close the modal after submission
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleEdit = () => {
    setMenuOpen(false);
    setShowEditModal(true);
  };

  const handleView = () => {
    setMenuOpen(false);
    setShowViewModal(true);
  };

  const closeModals = () => {
    setShowEditModal(false);
    setShowViewModal(false);
  };

  const stateRankingData = {
    Today: {
      date: "14-06-2025",
      cards: [
        {
          label: "Total States",
          value: "20",
          color: "#EEF3FF",
          icon: Locationb,
        },
        {
          label: "Total Revenue",
          value: "₹1 L",
          color: "#ECFEEC",
          icon: Rupee,
        },
        {
          label: "Total Transactions",
          value: "₹75,000",
          color: "#F6E8FF",
          icon: Casep,
        },
        {
          label: "Average Growth Rate",
          value: "24.4%",
          color: "#ECFEEC",
          icon: Grouth,
        },
        {
          label: "Top Performer",
          value: (
            <>
              Punjab
              <br />
              ₹22,000
            </>
          ),
          color: "#E0FBFF",
          icon: Srar,
        },
      ],
      table: [
        {
          rank: 1,
          state: "Punjab",
          revenue: "₹ 22K",
          reg: "22 Users",
          total: "25 Users",
          color: "#FBBF24",
        },
        {
          rank: 2,
          state: "Tamil Nadu",
          revenue: "₹ 18K",
          reg: "18 Users",
          total: "21 Users",
          color: "#92A3B9",
        },
        {
          rank: 3,
          state: "Gujarat",
          revenue: "₹ 17K",
          reg: "17 Users",
          total: "20 Users",
          color: "#D57805",
        },
        {
          rank: 4,
          state: "Jharkhand",
          revenue: "₹ 15K",
          reg: "15 Users",
          total: "18 Users",
          color: "#16DB00",
        },
        {
          rank: 5,
          state: "Himachal Pradesh",
          revenue: "₹ 12K",
          reg: "12 Users",
          total: "15 Users",
          color: "#003CFF",
        },
        {
          rank: 6,
          state: "Karnataka",
          revenue: "₹ 9K",
          reg: "9 Users",
          total: "12 Users",
          color: "#FF0751",
        },
        {
          rank: 7,
          state: "Maharashtra",
          revenue: "₹ 5K",
          reg: "5 Users",
          total: "8 Users",
          color: "#002F96",
        },
        {
          rank: 8,
          state: "Haryana",
          revenue: "₹ 2K",
          reg: "2 Users",
          total: "5 Users",
          color: "#1FB800",
        },
      ],
    },
    Weekly: {
      date: "7-06-2025 To 14-06-2025",
      cards: [
        {
          label: "Total States",
          value: "20",
          color: "#EEF3FF",
          icon: Locationb,
        },
        {
          label: "Total Revenue",
          value: "₹2.77 L",
          color: "#ECFEEC",
          icon: Rupee,
        },
        {
          label: "Total Transactions",
          value: "₹87,000",
          color: "#F6E8FF",
          icon: Casep,
        },
        {
          label: "Average Growth Rate",
          value: "27.4%",
          color: "#ECFEEC",
          icon: Grouth,
        },
        {
          label: "Top Performer",
          value: (
            <>
              Tamil Nadu
              <br />
              ₹42,000
            </>
          ),
          color: "#E0FBFF",
          icon: Srar,
        },
      ],
      table: [
        {
          rank: 1,
          state: "Tamil Nadu",
          revenue: "₹ 42K",
          reg: "42 Users",
          total: "50 Users",
          color: "#FBBF24",
        },
        {
          rank: 2,
          state: "Jharkhand",
          revenue: "₹ 40K",
          reg: "40 Users",
          total: "45 Users",
          color: "#92A3B9",
        },
        {
          rank: 3,
          state: "Gujarat",
          revenue: "₹ 38K",
          reg: "38 Users",
          total: "44 Users",
          color: "#D57805",
        },
        {
          rank: 4,
          state: "Himachal Pradesh",
          revenue: "₹ 35K",
          reg: "35 Users",
          total: "42 Users",
          color: "#16DB00",
        },
        {
          rank: 5,
          state: "Maharashtra",
          revenue: "₹ 32K",
          reg: "32 Users",
          total: "40 Users",
          color: "#003CFF",
        },
        {
          rank: 6,
          state: "Karnataka",
          revenue: "₹ 31K",
          reg: "31 Users",
          total: "39 Users",
          color: "#FF0751",
        },
        {
          rank: 7,
          state: "Haryana",
          revenue: "₹ 30K",
          reg: "30 Users",
          total: "37 Users",
          color: "#002F96",
        },
        {
          rank: 8,
          state: "Punjab",
          revenue: "₹ 29K",
          reg: "29 Users",
          total: "36 Users",
          color: "#1FB800",
        },
      ],
    },
    Monthly: {
      date: "14-05-2025 To 14-06-2025",
      cards: [
        {
          label: "Total States",
          value: "20",
          color: "#EEF3FF",
          icon: Locationb,
        },
        {
          label: "Total Revenue",
          value: "₹28.10 L",
          color: "#ECFEEC",
          icon: Rupee,
        },
        {
          label: "Total Transactions",
          value: "₹7,50,000",
          color: "#F6E8FF",
          icon: Casep,
        },
        {
          label: "Average Growth Rate",
          value: "24.4%",
          color: "#ECFEEC",
          icon: Grouth,
        },
        {
          label: "Top Performer",
          value: (
            <>
              Gujarat
              <br />
              ₹4,25,000
            </>
          ),
          color: "#E0FBFF",
          icon: Srar,
        },
      ],
      table: [
        {
          rank: 1,
          state: "Gujarat",
          revenue: "₹ 4.25L",
          reg: "425 Users",
          total: "500 Users",
          color: "#FBBF24",
        },
        {
          rank: 2,
          state: "Haryana",
          revenue: "₹ 4.05L",
          reg: "405 Users",
          total: "450 Users",
          color: "#92A3B9",
        },
        {
          rank: 3,
          state: "Punjab",
          revenue: "₹ 3.85L",
          reg: "385 Users",
          total: "440 Users",
          color: "#D57805",
        },
        {
          rank: 4,
          state: "Maharashtra",
          revenue: "₹ 3.55L",
          reg: "355 Users",
          total: "420 Users",
          color: "#16DB00",
        },
        {
          rank: 5,
          state: "Karnataka",
          revenue: "₹ 3.24L",
          reg: "324 Users",
          total: "400 Users",
          color: "#003CFF",
        },
        {
          rank: 6,
          state: "Himachal Pradesh",
          revenue: "₹ 3.16L",
          reg: "316 Users",
          total: "390 Users",
          color: "#FF0751",
        },
        {
          rank: 7,
          state: "Jharkhand",
          revenue: "₹ 3.05L",
          reg: "305 Users",
          total: "370 Users",
          color: "#002F96",
        },
        {
          rank: 8,
          state: "Tamil Nadu",
          revenue: "₹ 2.95L",
          reg: "295 Users",
          total: "360 Users",
          color: "#1FB800",
        },
      ],
    },
    Yearly: {
      date: "14-06-2024 To 14-06-2025",
      cards: [
        {
          label: "Total States",
          value: "20",
          color: "#EEF3FF",
          icon: Locationb,
        },
        {
          label: "Total Revenue",
          value: "₹2.81 Cr.",
          color: "#ECFEEC",
          icon: Rupee,
        },
        {
          label: "Total Transactions",
          value: "₹99 L",
          color: "#F6E8FF",
          icon: Casep,
        },
        {
          label: "Average Growth Rate",
          value: "19.4%",
          color: "#FFF7ED",
          icon: Grouth,
        },
        {
          label: "Top Performer",
          value: (
            <>
              Maharastra
              <br />
              ₹42,50,000
            </>
          ),
          color: "#E0FBFF",
          icon: Srar,
        },
      ],
      table: [
        {
          rank: 1,
          state: "Maharashtra",
          revenue: "₹ 42.5L",
          reg: "4250 Users",
          total: "5000 Users",
          color: "#FBBF24",
        },
        {
          rank: 2,
          state: "Karnataka",
          revenue: "₹ 40.5L",
          reg: "4050 Users",
          total: "4500 Users",
          color: "#92A3B9",
        },
        {
          rank: 3,
          state: "Tamil Nadu",
          revenue: "₹ 38.5L",
          reg: "3850 Users",
          total: "4400 Users",
          color: "#D57805",
        },
        {
          rank: 4,
          state: "Gujarat",
          revenue: "₹ 35.5L",
          reg: "3550 Users",
          total: "4200 Users",
          color: "#16DB00",
        },
        {
          rank: 5,
          state: "Haryana",
          revenue: "₹ 32.4L",
          reg: "3240 Users",
          total: "4000 Users",
          color: "#003CFF",
        },
        {
          rank: 6,
          state: "Himachal Pradesh",
          revenue: "₹ 31.6L",
          reg: "3160 Users",
          total: "3900 Users",
          color: "#FF0751",
        },
        {
          rank: 7,
          state: "Jharkhand",
          revenue: "₹ 30.5L",
          reg: "3050 Users",
          total: "3700 Users",
          color: "#002F96",
        },
        {
          rank: 8,
          state: "Punjab",
          revenue: "₹ 29.5L",
          reg: "2950 Users",
          total: "3600 Users",
          color: "#1FB800",
        },
      ],
    },
  };

  const selectedData =
    stateRankingData[selectedRange] || stateRankingData["Yearly"];

  return (
    <div className="w-full bg-white min-h-screen p-10 ">
      {/* Header Section */}
      <div className="flex items-start space-x-4">
        <div className=" mt-2 rounded w-[51px] h-[51px] bg-[#2F58C5] flex items-center justify-center">
          <img src={Revenue} alt="Revenue" className="w-[30.6px] h-[30.6px]" />
        </div>
        <div>
          <h1 className="font-Poppins text-[#214DC1] text-4xl font-semibold">
            Revenue Projections & Targets
          </h1>
          <p className="text-[#646568] text-lg mt-1 ">
            Annual revenue forecasting and user growth projections
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="flex gap-4 mt-10 ml-[10px] mr-10">
        <div className="w-[246px] h-[184px] bg-[#E0FBFF] rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.1)] border-[0.38px] border-[#A6ACBE]">
          <div className="w-[58px] h-[58px] bg-[#2DB7C4] rounded ml-5 mt-5">
            <img src={Rupee} alt="Rupee" className="py-3 ml-3 " />
          </div>
          <div className="w-[73px] h-[26px] border border-[rgba(163,17,17,0.56)] rounded-full ml-40 -mt-14">
            <img src={Trendingdown} alt="Trendingdown" className="ml-2 mt-1" />
            <p className="text-[#700000] ml-7 -mt-4 w-[13.52px] h-[13.52px] font-semibold ">
              +12%
            </p>
          </div>
          <p className="text-[#4B5563] w-[116px] h-[11px] font-semibold mt-12 ml-5">
            Total Revenue
          </p>
          <p className="ml-5 mt-5 text-3xl font-bold">₹5,00,000</p>
        </div>
        <div className="w-[246px] h-[184px] bg-[#F6E8FF] rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.1)] border-[0.38px] border-[#A6ACBE]">
          <div className="w-[58px] h-[58px] bg-[#7B3BCE] rounded ml-5 mt-5">
            <img src={Pro} alt="Profile" className="py-3 ml-2.5" />
          </div>
          <div className="w-[73px] h-[26px] border border-[#00702C] rounded-full ml-40 -mt-14">
            <img src={Trendingup} alt="Trendingup" className="ml-2 mt-1.5" />
            <p className="text-[#00702C] ml-7 -mt-4.5 font-semibold">+12%</p>
          </div>
          <p className="text-[#4B5563] w-[116px] h-[11px] font-semibold mt-12 ml-5 whitespace-nowrap">
            Subscribed Users
          </p>
          <p className="ml-5 mt-5 text-3xl font-bold">20,000</p>
        </div>
        <div className="w-[246px] h-[184px] bg-[#ECFEEC] rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.1)] border-[0.38px] border-[#A6ACBE]">
          <div className="w-[58px] h-[58px] bg-[#31A353] rounded ml-5 mt-5">
            <img src={Case} alt="Case" className="py-3 ml-3" />
          </div>
          <div className="w-[73px] h-[26px] border border-[rgba(163,17,17,0.56)] rounded-full ml-40 -mt-14">
            <img src={Trendingdown} alt="Trendingdown" className="ml-2 mt-1" />
            <p className="text-[#700000] ml-7 -mt-4 font-semibold">+12%</p>
          </div>
          <p className="text-[#4B5563] w-[246px] h-[11px] font-semibold mt-12 ml-5 ">
            Total Transactions
          </p>
          <p className="ml-5 mt-5 text-3xl font-bold">30,000</p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl w-[1118px] h-[717px] bg-[#FFFFFF] shadow-[0_4px_10px_#00000040] flex items-start gap-6 pl-6 pt-[70px] -ml-4">
        {/* Current Year Section (left card) */}
        <div className="bg-[#F1FBF6] w-[520px] h-[576px] border border-[#0087058A] rounded-2xl relative">
          <div className="ml-5 mt-5 w-[47px] h-[44px] bg-gradient-to-r from-[#0FA66A] to-[#2CD38C] rounded-2xl flex items-start justify-center pt-2">
            <img
              src={Star}
              alt="Star"
              className="w-[23.94px] h-[21.21px] mt-1 "
            />
          </div>
          <p className="ml-20 -mt-12 font-bold w-[190px] h-[30px] text-lg">
            {currentDisplayYear === 2025 ? "Current Year" : "Year"}{" "}
            {currentDisplayYear}
          </p>
          <p className="ml-20 -mt-1.5 text-sm text-[rgb(75,161,126)]">
            Active Revenue Generation
          </p>
          <div className="w-[98px] h-[24px] bg-[#C7F4CE] rounded-full ml-75 -mt-9">
            <img
              src={Activity}
              alt="Activity"
              className="ml-3 py-1 w-[22px] h-[20px]"
            />
            <p className="ml-10 -mt-5 text-[#4BA17E] text-[15px] ">Active</p>
          </div>
          {/* Absolute positioned settings button for Current Year card */}
          <button
            className="absolute top-5 right-5 w-[25px] h-[25px] flex items-center justify-center"
            onClick={() => toggleSettingsModal("currentYear")}
          >
            <img
              src={Greensetting}
              alt="Greensetting"
              className="w-full h-full cursor-pointer "
            />
          </button>
          <div className="flex">
            <div className="w-[224px] h-[83px] bg-[#FAFBFF] rounded-2xl mt-10 ml-5 border border-[#A6ACBE]">
              <img
                src={Register}
                alt="Register"
                className="w-[20px] h-[15px] ml-7 mt-4"
              />
              <p className="text-[#646568] ml-15 -mt-5">REGISTERED USERS</p>
              <p className="text-[#000000] ml-20 mt-1 text-2xl font-bold">
                {currentYearActiveData.registeredUsers}
              </p>
            </div>
            <div className="w-[224px] h-[83px] bg-[#FAFBFF] rounded-2xl mt-10 ml-5 border  border-[#A6ACBE]">
              <img
                src={Targetm}
                alt="Targetm"
                className="w-[14.55px] h-[15px] ml-7 mt-4"
              />
              <p className="text-[#646568] ml-15 -mt-5">TARGET USERS</p>
              <p className="text-[#000000] ml-20 mt-1 text-2xl font-bold">
                {currentYearActiveData.targetUsers}
              </p>
            </div>
          </div>
          <div className=" bg-white w-[474px] h-[140px] border border-[#A6ACBE] rounded-2xl mt-5 ml-5 flex">
            {/* Left Section */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <p className="text-lg text-gray-500 font-medium">
                <span className="text-[#1AA260]">$</span> Projected Revenue
              </p>
              <p className="text-3xl font-bold text-[#1AA260]">
                {currentYearActiveData.projectedRevenue}
              </p>
            </div>
            {/* Vertical Divider */}
            <div className="w-px h-full bg-[#A6ACBE]"></div>
            {/* Right Section */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <p className="text-lg text-gray-500 font-medium">
                <span className="text-[#1AA260] w-[181px] h-[13px] ">$</span>{" "}
                Targeted Revenue
              </p>
              <p className="text-3xl font-bold text-[#1AA260]">
                {currentYearActiveData.targetedRevenue}
              </p>
            </div>
          </div>
          <div className="w-[474px] h-[145px] bg-[#FAFBFF] rounded-2xl border border-[#A6ACBE] ml-5 mt-5">
            <p className="text-[#565D67] text-lg mt-9  font-bold ml-10">
              Progress to Target
            </p>
            <p className="ml-90 -mt-7 text-2xl font-bold text-[#1AA260]">
              {currentYearActiveData.progressToTarget}
            </p>
            <div className="w-[421px] h-[18px] rounded-full bg-[#D2F0DF] ml-5 mt-2">
              <div
                className="h-[18px] bg-[#1AA260] rounded-full"
                style={{
                  width: calculateProgressBarWidth(
                    currentYearActiveData.progressToTarget
                  ),
                }}
              ></div>
              <p className="text-[#1AA260] ml-3 mt-1  ">
                {currentYearActiveData.progressMessage}
              </p>
            </div>
          </div>
          {/* Button section for Current Year card - Adjusted for consistent positioning */}
          <div className="flex justify-between mt-8 ml-5 mr-5">
            <div
              className="w-[166px] h-[32px] rounded-full bg-[#1AA260] flex items-center px-4"
              style={{
                visibility:
                  currentDisplayYear > MIN_ACTIVE_YEAR ? "visible" : "hidden",
              }}
            >
              <img
                src={Pcalendar}
                alt="Pcalendar"
                className="w-[17px] h-[17px] "
              />
              <button
                className="text-[#FFFFFF] ml-2"
                onClick={goToPreviousCurrentYear}
              >
                Previous Year
              </button>
            </div>
            <div
              className="w-[166px] h-[32px] rounded-full bg-[#1AA260] flex items-center px-4"
              style={{
                visibility:
                  currentDisplayYear < MAX_ACTIVE_YEAR ? "visible" : "hidden",
              }}
            >
              <img
                src={Pcalendar}
                alt="Pcalendar"
                className="w-[17px] h-[17px] "
              />
              <button
                className="text-[#FFFFFF] ml-2"
                onClick={goToNextCurrentYear}
              >
                Next Year
              </button>
            </div>
          </div>
        </div>

        {/* Growth Projections Section (right card) */}
        <div className="bg-[#EEF5FF] w-[520px] h-[576px] border border-[#5960EB] rounded-2xl relative">
          <div className="ml-5 mt-5 w-[47px] h-[44px] bg-gradient-to-r from-[#5960EB] to-[#5960EB] rounded-2xl flex items-start justify-center pt-2">
            <img
              src={Flash}
              alt="Flash"
              className="w-[23.9px] h-[22px] mt-1  "
            />
          </div>
          <p className="ml-20 -mt-12 font-bold w-[190px] h-[30px] text-lg">
            {growthProjectionYear === 2026 ? "Next Year" : "Year"}{" "}
            {growthProjectionYear}
          </p>
          <p className="ml-20 -mt-1.5 text-sm text-[#3763DE]">
            Growth Projections
          </p>
          <div className="w-[120px] h-[24px] bg-[#DAEBFB] rounded-full ml-75 -mt-9">
            <img
              src={Projected}
              alt="Projected"
              className="ml-2   w-[19px] h-[19px]"
            />
            <p className="  ml-8 -mt-5 text-[#0964ED]">Projected</p>
          </div>
          {/* Absolute positioned settings button for Growth Projections card */}
          <button
            className="absolute top-5 right-5 w-[25px] h-[25px] flex items-center justify-center"
            onClick={() => toggleSettingsModal("growthProjection")}
          >
            <img
              src={Bluesetting}
              alt="Bluesetting"
              className="w-full h-full cursor-pointer "
            />
          </button>
          <div className="flex">
            <div className="w-[224px] h-[83px] bg-white rounded-2xl mt-10 ml-5 border border-[#A6ACBE]">
              <img
                src={People}
                alt="People"
                className="w-[20px] h-[15px] ml-7 mt-4"
              />
              <p className="text-[#646568] ml-15 -mt-5">EXPECTED USERS</p>
              <p className="text-[#000000] ml-20 mt-1 text-2xl font-bold">
                {growthYearProjectionData.expectedUsers}
              </p>
            </div>
            <div className="w-[224px] h-[83px] bg-[#FAFBFF] rounded-2xl mt-10 ml-5 border  border-[#A6ACBE]">
              <img
                src={Targetbs}
                alt="Targetbs"
                className="w-[14.55px] h-[15px] ml-8 mt-4"
              />
              <p className="text-[#646568] ml-15 -mt-5">TARGET USERS</p>
              <p className="text-[#000000] ml-20 mt-1 text-2xl font-bold">
                {growthYearProjectionData.targetUsers}
              </p>
            </div>
          </div>
          <div className=" bg-white w-[474px] h-[140px] border border-[#A6ACBE] rounded-2xl mt-5 ml-5 flex">
            {/* Left Section */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <p className="text-lg text-gray-500 font-medium ">
                <span className="text-blue-600 -mt-5 ">$</span> Projected
                Revenue
              </p>
              <p className="text-3xl font-bold text-[#0964ED]">
                {growthYearProjectionData.projectedRevenue}
              </p>
            </div>
            {/* Vertical Divider */}
            <div className="w-px h-full bg-[#A6ACBE]"></div>
            {/* Right Section */}
            <div className="flex-1 flex flex-col items-center justify-center ">
              <p className="text-lg text-gray-500 font-medium">
                <span className="text-blue-600 w-[181px] h-[13px] ">$</span>{" "}
                Targeted Revenue
              </p>
              <p className="text-3xl font-bold text-[#0964ED]">
                {growthYearProjectionData.targetedRevenue}
              </p>
            </div>
          </div>
          <div className="w-[474px] h-[145px] bg-[#FAFBFF] rounded-2xl border border-[#A6ACBE] ml-5 mt-5">
            <p className="text-[#565D67] text-lg mt-9  font-bold ml-10">
              Growth Potential
            </p>
            <img
              src={Projectedg}
              alt="Projectedg"
              className="w-[27px] h-[23px] ml-80 -mt-3"
            />
            <p className="ml-90 -mt-7 text-2xl font-bold text-[#0964ED]">
              +{growthYearProjectionData.growthPotential}
            </p>
            <div className="w-[421px] h-[18px] rounded-full bg-[#BFDCFE] ml-5 mt-2">
              <div
                className="h-[18px] bg-gradient-to-r from-[#79A6F9] to-[#5558E9] rounded-full"
                style={{
                  width: calculateProgressBarWidth(
                    growthYearProjectionData.growthPotential
                  ),
                }}
              ></div>
              <p className="text-[#3763DE] ml-3 mt-1 text-sm  ">
                {growthYearProjectionData.growthMessage}
              </p>
            </div>
          </div>
          {/* Button section for Growth Projections card - Adjusted for consistent positioning */}
          <div className="flex justify-between mt-8 ml-5 mr-5">
            <div
              className="w-[166px] h-[32px] rounded-full bg-[#5B65EB] flex items-center px-4"
              style={{
                visibility:
                  growthProjectionYear > MIN_GROWTH_YEAR ? "visible" : "hidden",
              }}
            >
              <img
                src={Pcalendar}
                alt="Pcalendar"
                className="w-[17px] h-[17px] "
              />
              <button
                className="text-[#FFFFFF] ml-2"
                onClick={goToPreviousGrowthYear}
              >
                Previous Year
              </button>
            </div>
            <div
              className="w-[166px] h-[32px] rounded-full bg-[#5B65EB] flex items-center px-4"
              style={{
                visibility:
                  growthProjectionYear < MAX_GROWTH_YEAR ? "visible" : "hidden",
              }}
            >
              <img
                src={Pcalendar}
                alt="Pcalendar"
                className="w-[17px] h-[17px] "
              />
              <button
                className="text-[#FFFFFF] ml-2"
                onClick={goToNextGrowthYear}
              >
                Next Year
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[1118px] h-[840px] -ml-3   shadow-[0_4px_10px_#00000040] rounded-2xl p-4   mt-10">
        <div className="w-[51px] h-[51px] rounded bg-[#2F58C5] ml-10 mt-6 flex items-start justify-center">
          <img src={Stairs} alt="Stairs" className="mt-2" />
        </div>
        <p className=" h-[24px] text-[#214DC1] ml-28 -mt-13 text-2xl font-bold  ">
          India State-Wise Revenue Rankings
        </p>
        <p className="text-[#686868] ml-28 mt-1">
          Top performing states by revenue generation
        </p>

        <div className="flex gap-6 ml-[750px] -mt-11 relative">
          {/* Yearly Dropdown Button */}
          <div className="w-[135px] h-[30px] border border-[#CDD7E5] rounded relative flex items-center justify-between px-2">
            {/* Button Text */}
            <button
              onClick={toggleDropdown}
              className="text-[#000000] font-semibold focus:outline-none"
            >
              {selectedRange}
            </button>

            {/* Dropdown Arrow */}
            <img
              src={Downarrow}
              alt="Downarrow"
              className="w-3 h-3 mr-4 cursor-pointer"
              onClick={toggleDropdown}
            />

            {/* Dropdown Options */}
            {showDropdown && (
              <ul className="absolute top-full left-0 mt-1 w-full bg-white border border-[#CDD7E5] rounded shadow-md z-20">
                {["Today", "Weekly", "Monthly", "Yearly"].map((option) => (
                  <li
                    key={option}
                    onClick={() => onSelect(option)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Export Button */}
          <div className="w-[105px] h-[31px] border border-[#CDD7E5] rounded">
            <button className="text-[#000000] ml-10 mt-0.5 font-semibold">
              Export
            </button>
            <img src={Download} alt="Download" className="ml-2 -mt-5" />
          </div>
        </div>

        <p className="ml-200 mt-5 text-[#686868]">14-06-2024 To 14-06-2025</p>
        <div className="mt-2">
          <div className="border-b border-gray-300 shadow-sm"></div>
        </div>

        {/* Cards Section */}
        <div className="flex gap-6 mt-8 mb-6 px-2">
          {selectedData.cards.map((card, idx) => (
            <div
              key={idx}
              className="flex items-center w-[220px] min-h-[100px] rounded-xl shadow-[0_2px_8px_#00000010] border border-[#E5EAF2] px-4 py-3 bg-white"
              style={{ background: card.color }}
            >
              {/* Icon Box */}
              <div
                className="flex items-center justify-center rounded-lg mr-4 shadow"
                style={{
                  width: "60.44px",
                  height: "40.44px",
                  background:
                    idx === 0
                      ? "#214DC1"
                      : idx === 1
                      ? "#31A353"
                      : idx === 2
                      ? "#7B3BCE"
                      : idx === 3
                      ? "#D5973B"
                      : "#2DB7C4",
                }}
              >
                <img
                  src={card.icon}
                  alt={card.label}
                  className="w-[24px] h-[24px]"
                />
              </div>

              {/* Text Section */}
              <div className="flex flex-col justify-center text-left break-words w-full overflow-hidden">
                {/* Label */}
                <span className="text-[#374151] text-sm font-medium leading-tight">
                  {card.label}
                </span>

                {/* Value (2 lines for Top Performer) */}
                {idx === 4 ? (
                  <div className="mt-1">
                    <span className="text-[#111827] text-base font-extrabold block">
                      {card.state}
                    </span>
                    <span className="text-[#111827] text-lg font-bold">
                      {card.value}
                    </span>
                  </div>
                ) : (
                  <span className="text-[#111827] text-xl font-extrabold mt-1">
                    {card.value}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Search Bar Section (add this just below cards, above table) */}
        <div className="flex items-center mt-6 mb-2 px-3">
          <div className="relative flex-1">
            <input
              className="w-full border border-[#DEDFE1] rounded-sm px-10 py-2 text-sm"
              placeholder="Search states..."
              disabled
            />
            <span className=" absolute left-3 top-1/2 -translate-y-1/2">
              <img src={Search} alt="Search" className="w-5 h-5  opacity-60" />
            </span>
          </div>
          <button className="ml-4 w-[59.72px] h-[32.38px] flex items-center justify-center rounded-sm border border-gray-300 bg-white">
            <img
              src={Downarrows}
              alt="Downarrows"
              className="w-5 h-5 opacity-60"
            />
          </button>
        </div>

        {/* Table Section (dynamic) */}
        <div className="overflow-x-auto mt-2">
          <table className="min-w-full  border-separate border-spacing-y-4">
            <thead>
              <tr className="text-left text-sm text-[#6B7280] bg-[#F9FAFB]">
                <th className="px-4 py-2">Rank</th>
                <th className="px-10 py-2">States</th>
                <th className="px-12 py-2">Revenue</th>
                <th className="px-4 py-2">Registered Users</th>
                <th className="px-4 py-2">Total Users</th>
              </tr>
            </thead>
            <tbody>
              {selectedData.table.map((row) => (
                <tr key={row.rank} className="bg-white shadow rounded">
                  <td className="px-4 py-2">
                    <div
                      className="w-[24px] h-[24px] text-white text-xs flex items-center justify-center rounded-full font-medium"
                      style={{ background: row.color }}
                    >
                      {row.rank}
                    </div>
                  </td>
                  <td className="px-4 py-2 font-medium text-[#111827]">
                    {row.state}
                  </td>
                  <td className="px-12 py-2 font-semibold text-black">
                    {row.revenue}
                  </td>
                  <td className="px-4 py-2 text-[#6B7280]">{row.reg}</td>
                  <td className="px-4 py-2 text-[#6B7280]">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div
        id="test"
        className="w-[1118px] h-[600px] rounded-2xl shadow-[0_4px_10px_rgba(0,0,0,0.1)] mt-20 -ml-3 relative"
      >
        <div className="w-[51px] h-auto bg-[#2F58C5] rounded absolute top-[40px] left-10">
          <img src={Stairs} alt="Stairs" className="mt-2 ml-2" />
        </div>
        <div>
          <p className="text-3xl ml-28 font-bold pt-9">
            State-wise Revenue Targets
          </p>
          <p className="ml-28">
            Track progress against annual revenue targets by state
          </p>
        </div>

        <div className="ml-180">
          {/* Edit Button for State-wise Revenue Targets */}
          <button
            onClick={toggleStateTargetModal}
            className="flex items-center gap-2 ml-[250px] -mt-5 text-black font-medium"
          >
            <img src={Edit} alt="Edit" className="w-4 h-4" />
            Edit
          </button>

          {/* Modal Box for State-wise Revenue Targets */}
          {isStateTargetModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50">
              <div className="w-[873px] h-[483px] bg-white rounded-xl shadow-lg  p-6 relative">
                {/* Close Button */}
                <button
                  className="absolute top-3 right-4 text-xl font-bold text-gray-500 hover:text-black"
                  onClick={toggleStateTargetModal}
                >
                  ×
                </button>

                {/* Modal Header */}
                <h2 className="text-lg font-semibold mb-1">
                  Bulk Edit - Maharashtra, Punjab, Gujarat, Tamil Nadu
                </h2>
                <hr className="my-5 border-gray-300" />
                <h3 className="text-xl font-bold mt-7 mb-2 text-black">
                  Annual revenue Target
                </h3>
                <p className="text-sm text-gray-500 font-bold">
                  By changing the target, target date, start date and target
                  user, the selected states will
                </p>
                <p className="text-sm text-gray-500 mb-6 font-bold">
                  {" "}
                  update accordingly.
                </p>

                {/* Input Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Target</label>
                    <input
                      type="text"
                      defaultValue="₹ 1.0 Cr"
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Target Date</label>
                    <input
                      type="date"
                      defaultValue="2025-02-12"
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Target Users</label>
                    <input
                      type="text"
                      defaultValue="8,620"
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Start Date</label>
                    <input
                      type="date"
                      defaultValue="2025-02-12"
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end mt-15 gap-3 ">
                  <button
                    className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
                    onClick={toggleStateTargetModal}
                  >
                    Close
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Update Details
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Settings Modal - This is the modal for Current Year/Growth Projections settings */}
        {isSettingsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-5 ">
            <div
              className={`rounded-4xl shadow-lg w-[780px] h-[599px] p-8 relative 
                ${
                  modalSource === "currentYear"
                    ? "bg-[#F1FBF6] border-2 border-green-500"
                    : modalSource === "growthProjection"
                    ? "bg-[#EEF5FF] border-2 border-blue-500"
                    : "bg-white border border-gray-300"
                }`}
            >
              {/* Modal Header */}
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-black">
                <img
                  src={
                    modalSource === "currentYear" ? Greensetting : Bluesetting
                  }
                  alt="Settings Icon"
                  className="w-7 h-7"
                />
                Settings
                {/* Edit button */}
                {!isEditMode && (
                  <button
                    className={`ml-auto flex items-center text-sm font-medium
                      ${
                        modalSource === "currentYear"
                          ? "text-green-600"
                          : "text-blue-600"
                      }`}
                    onClick={() => setIsEditMode(true)}
                  >
                    <img
                      src={Edit}
                      alt="Edit"
                      className={`w-4 h-4 mr-1 
                        ${
                          modalSource === "currentYear"
                            ? "filter-blue"
                            : "filter-green"
                        }
                      `}
                    />
                    Edit
                  </button>
                )}
              </h2>

              {/* Settings Form */}
              <div className="space-y-6">
                <div>
                  <label className="block text-base font-semibold text-gray-700 mb-2">
                    Current Year Date Range
                  </label>
                  <div className="flex gap-4 p-5 -ml-6 items-center">
                    <input
                      type="date"
                      name="startDate"
                      value={settingsData.startDate}
                      onChange={handleSettingsInputChange}
                      className="w-full border border-gray-400 rounded-md px-4 py-2 text-base focus:outline-none focus:ring-1 focus:ring-blue-500"
                      disabled={!isEditMode}
                    />
                    <input
                      type="date"
                      name="endDate"
                      value={settingsData.endDate}
                      onChange={handleSettingsInputChange}
                      className="w-full border border-gray-400 rounded-md px-4 py-2 text-base focus:outline-none focus:ring-1 focus:ring-blue-500"
                      disabled={!isEditMode}
                    />
                  </div>
                </div>

                <div>
                  <label className="p-5 -ml-3 block text-base font-semibold text-gray-700 mb-2">
                    Enter Target Users
                  </label>
                  <input
                    type="number"
                    name="targetUsers"
                    value={settingsData.targetUsers}
                    onChange={handleSettingsInputChange}
                    className="w-full border border-gray-400 rounded-md px-4 py-2 text-base focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g., 1000"
                    disabled={!isEditMode}
                  />
                </div>

                <div>
                  <label className="ml-2 block text-base font-semibold text-gray-700 mb-2">
                    Enter Target Revenue
                  </label>
                  <div className="-ml-3 flex items-center p-5 gap-4">
                    <input
                      type="number"
                      name="revenueInput1"
                      value={settingsData.revenueInput1}
                      onChange={handleSettingsInputChange}
                      className="w-full border border-gray-400 rounded-md px-4 py-2 text-base focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="e.g., 1000"
                      disabled={!isEditMode}
                    />
                    <span className="text-3xl font-bold text-gray-700">*</span>
                    <input
                      type="number"
                      name="revenueInput2"
                      value={settingsData.revenueInput2}
                      onChange={handleSettingsInputChange}
                      className="w-full border border-gray-400 rounded-md px-4 py-2 text-base focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="e.g., 1000"
                      disabled={!isEditMode}
                    />
                    <span className="text-3xl font-bold text-gray-700">=</span>
                    <span className="text-2xl font-bold text-gray-900 ml-2">
                      {totalTargetRevenue}
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-8 text-right">
                <button
                  className={`text-white font-semibold w-[167px] h-[52px] py-2.5 px-6 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-opacity-50
                    ${
                      modalSource === "currentYear"
                        ? "bg-green-600 hover:bg-green-700 focus:ring-green-500"
                        : "bg-blue-700 hover:bg-blue-800 focus:ring-blue-500"
                    }`}
                  onClick={handleSettingsSubmit}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
        <div className="mt-10">
          <table className="w-full">
            <tr className="text-left text-gray-500 text-sm font-medium gap-2 bg-[#F5F5F7]">
              <th className="px-3">
                <input
                  type="checkbox"
                  className="w-[10px] h-[9.96px] opacity-100 rounded-[0.5px] border border-[#AEAEAE]"
                />
              </th>
              <th className="px-3">S.No.</th>
              <th className="px-3">State</th>
              <th className="px-3">Target(₹)</th>
              <th className="px-3">Target Date</th>
              <th className="px-3">Current Revenue</th>
              <th className="px-3">Progress</th>
              <th className="px-3">Target Users</th>
              <th className="px-3">Registered Users</th>
              <th className="px-3">Non-registered Users</th>
            </tr>

            {revenueData.map((data) => {
              return (
                <tr
                  key={data.id}
                  className="bg-white mt-5 border border-[#F9FAFC] text-sm text-gray-500"
                >
                  <td className="px-3 py-5">
                    <input
                      type="checkbox"
                      className="w-[10px] h-[9.96px] opacity-100 rounded-[0.5px] border border-[#AEAEAE]"
                    />
                  </td>
                  <td className="px-3 py-5">{data.id}</td>
                  <td className="px-3 py-5 text-black">{data.state}</td>
                  <td className="px-3 py-5">
                    <div className="flex justify-center">
                      <span>₹ {data.target}</span>
                    </div>
                  </td>
                  <td className="px-3 py-5">
                    <div className="flex justify-center">
                      <span>{data.targetDate}</span>
                    </div>
                  </td>
                  <td className="px-3 py-5 text-center">
                    ₹ {data.currentRevenue}
                  </td>
                  <td className="px-3 py-5">
                    <div>
                      <span>{data.progress}</span>
                      <ProgressBar percentageString={data.progress} />
                    </div>
                  </td>
                  <td className="px-3 py-5 text-center">
                    <div className="flex items-center ">
                      <UsersIcon />{" "}
                      <span className="px-2">{data.targetUsers}</span>
                    </div>
                  </td>
                  <td className="px-3 py-5 text-center">
                    <div className="flex items-center ">
                      <UserCheckIcon />{" "}
                      <span className="px-2">{data.registeredUsers}</span>
                    </div>
                  </td>
                  <td className="px-3 py-5">
                    <div className="flex justify-between pl-6">
                      <div className="flex items-center ">
                        <UserXIcon />{" "}
                        <span className="px-2">{data.nonRegisteredUsers}</span>
                      </div>
                      <ThreeDotMenu />
                    </div>
                  </td>
                </tr>
              );
            })}
          </table>
        </div>
      </div>

      <div className="mt-10 ml-80 text-gray-500 ">
        © 2025 CRTD Technologies. All rights reserved.
      </div>
    </div>
  );
};

const ProgressBar = ({ percentageString }) => {
  // Determine color based on percentage
  let barColor = "bg-red-500"; // default: red for low progress
  const percentage = parseFloat(percentageString);

  if (percentage >= 70) {
    barColor = "bg-green-500"; // green
  } else if (percentage >= 30) {
    barColor = "bg-blue-500"; // steel blue
  }

  return (
    <div className="w-full bg-[#E0E0E0] rounded h-2 overflow-hidden">
      <div
        className={`h-full transition-all duration-300  ${barColor}`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

const UsersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2DC966"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-users-icon lucide-users"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <circle cx="9" cy="7" r="4" />
  </svg>
);

const UserCheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2DC966"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-user-check-icon lucide-user-check"
  >
    <path d="M16 11l2 2 4-4" />
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
  </svg>
);

const UserXIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#EF4444"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-user-x-icon lucide-user-x"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="17" y1="8" x2="22" y2="13" />
    <line x1="22" y1="8" x2="17" y2="13" />
  </svg>
);

function ThreeDotMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex flex-col justify-center items-center w-5 h-5 cursor-pointer"
        aria-label="Open menu"
      >
        <span className="w-1 h-1 bg-gray-800 rounded-full mb-1"></span>
        <span className="w-1 h-1 bg-gray-800 rounded-full mb-1"></span>
        <span className="w-1 h-1 bg-gray-800 rounded-full"></span>
      </button>
      {isOpen && (
        <RevenueRowDropdown
          onEdit={() => {
            setIsOpen(false);
            alert("Edit action triggered");
          }}
          onView={() => {
            setIsOpen(false);
            alert("View action triggered");
          }}
        />
      )}
    </div>
  );
}

function RevenueRowDropdown({ onEdit, onView }) {
  return (
    <div className="absolute right-5 mt-2 w-36 bg-white z-50 drop-shadow-xl/25 rounded-md">
      <button
        onClick={onEdit}
        className="flex items-center w-full px-4 py-2 text-sm text-gray-700"
      >
        <Pencil className="h-4 w-4 mr-2 text-gray-500" />
        Edit
      </button>
      <button
        onClick={onView}
        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
      >
        <Eye className="h-4 w-4 mr-2 text-gray-500" />
        View
      </button>
    </div>
  );
}

export default Analytics;
