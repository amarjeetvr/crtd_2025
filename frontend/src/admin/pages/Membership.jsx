import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axiosInstance from "../../config/axiosConfig";
import {
  Wallet,
  DollarSign,
  Target,
  Tag,
  Bell,
  ShieldCheck,
  Lock,
  Edit,
  ArrowRight,
  Check,
  CreditCard,
} from "lucide-react";
// import picture from '../../../Public/Group 1261158'; // Adjust the path as necessary

import PricingForm from "../components/Pricingform";

import TargetModal from "./targrtModel";

// optional for styles

// Assuming Highlights is an SVG or image, ensure the path is correct
// For the purpose of a self-contained example, I'll use a placeholder if the asset path is not directly accessible.
// If you have a public URL for the SVG, you can replace the placeholder.
// import Highlights from '../../assets/TicketManagement/Frame 1984083227.svg'; // Original import

// Main App component

function App() {
  // Renamed to App for default export
  // Sample data for the analytics table

  const defaultMembershipDetails = {
    heading: "1-Year Premium Membership",
    subContents: [
      "Unlimited Job Applications",
      "Personal Mentorship Support",
      "Premium Career Resources",
    ],
    highlightContents: [
      "Your payment information is encrypted",
      "100% Secure Checkout",
    ],
    pricing: 1000,
    priceLabel: "per year",
    buttonName: "Pay ₹1000 & Get Access",
  };

  // State to manage the visibility of the pricing form
  const [showForm, setShowForm] = useState(false);
  const [selectedData, setSelectedData] = useState(null);

  const [showTargetModal, setShowTargetModal] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);

  // State to manage the membership details
  const [membershipDetails, setMembershipDetails] = useState(defaultMembershipDetails);
  const [transactionsData, setTransactionsData] = useState([]);
  const [targets, setTargets] = useState([]);

  // Function to open the pricing form
  const handleOpenForm = (row) => {

     const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const MembershipPlan = subAdminData.moduleAccess.membershipPlan

                            
             // Example usage
             if (MembershipPlan.view && MembershipPlan.edit) {
                // Both view and edit are true → allow action
                 setSelectedData(row);
                  setShowForm(true);
                } else if (MembershipPlan.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
                setSelectedData(row);
                setShowForm(true);
            }


    
  };

  // Function to close the pricing form
  const handleCloseForm = () => {
    setShowForm(false);
  };

  // Function to save updated membership details from the form
  const handleSaveMembership = (updatedData) => {
    setMembershipDetails(updatedData);
  };

  const handleOpenTargetModal = (row) => {
    const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

      if (subAdminData && subAdminData.moduleAccess) {
          // Extract ticketsRaised module
          const MembershipPlan = subAdminData.moduleAccess.membershipPlan
                      
        if (MembershipPlan.view && MembershipPlan.edit) {
          // Both view and edit are true → allow action
            setSelectedRowData(row);
            setShowTargetModal(true);
          } else if (MembershipPlan.view) {
              // Only view is true → deny edit
              toast.error("Access Denied");
          } else {
              // Neither view nor edit → deny access
              toast.error("Access Denied");
          }
      }else{
          setSelectedRowData(row);
          setShowTargetModal(true);
      }
  };

  // Function to close the target modal
  const handleCloseTargetModal = () => {
    setShowTargetModal(false);
    setSelectedRowData(null); // Clear selected data on close
  };

  // Update a target in the backend
  const handleSaveTarget = async (updatedRow) => {
    try {
      const response = await axiosInstance.post("/api/membership/update-target", {
        month: updatedRow.month,
        target: updatedRow.target,
      });

      // Update the local state with the updated target
      setTargets((prev) =>
        prev.map((t) =>
          t.month === response.data.month ? response.data : t
        )
      );

      toast.success("Target updated successfully")

      handleCloseTargetModal();
    } catch (error) {
      console.error("Failed to update target:", error);
    }
  };

  // Placeholder for Highlights SVG if the original path is not directly accessible in this environment
  // In a real project, you would ensure the path is correct or use a public URL.
  const HighlightsSVG = () => (
    <svg
      width="46"
      height="43"
      viewBox="0 0 46 43"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5"
        y="0.5"
        width="45"
        height="42"
        rx="9.5"
        fill="white"
        stroke="#E0E0E0"
      />
      <path
        d="M12.5 14.5L17.5 19.5L22.5 14.5L27.5 19.5L32.5 14.5"
        stroke="#4F46E5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 23.5L17.5 28.5L22.5 23.5L27.5 28.5L32.5 23.5"
        stroke="#4F46E5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  useEffect(() => {
    const fetchMembershipDetails = async () => {
      try {
        const response = await axiosInstance.get(
          "/api/membership/membership-details"
        );
        const data = response.data.data;
          // console.log("Fetched membership details:", data.data);
        // Merge API data with defaults
        setMembershipDetails((prev) => ({
          heading: data.heading || prev.heading,
          subContents: Array.isArray(data.subContents)
            ? data.subContents
            : prev.subContents,
          highlightContents: Array.isArray(data.highlightContents)
            ? data.highlightContents
            : prev.highlightContents,
          pricing: data.pricing || prev.pricing,
          priceLabel: data.priceLabel || prev.priceLabel,
          buttonName: data.buttonName || prev.buttonName,
        }));
      } catch (error) {
        console.error("Failed to fetch membership details:", error);
        // Keep default values
      }
    };

    fetchMembershipDetails();

      axiosInstance.get("/api/payment/all")
      .then(res => {
        const txs = res.data.map(tx => ({
          ...tx,
          id: tx.razorpay_payment_id,
          regDate: tx.createdAt.split("T")[0],
          amount: "₹" + (tx.amount),
        }));
        setTransactionsData(txs);
      })
      .catch(err => {
        console.error("Error fetching /all:", err);
      });

      
  }, []);

  useEffect(() => {
    // Fetch targets from the backend
    const fetchTargets = async () => {
      try {
        const response = await axiosInstance.get("/api/membership/targets");
        setTargets(response.data);
      } catch (error) {
        console.error("Failed to fetch targets:", error);
      }
    };

    fetchTargets();
  }, []);

  const totalTransactionsInLast12Months = transactionsData.filter(tx => {
    const txDate = new Date(tx.createdAt);
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setFullYear(twelveMonthsAgo.getFullYear() - 1);
    return txDate >= twelveMonthsAgo;
  });

  // console.log("Transactions in last 12 months:", totalTransactionsInLast12Months);

  const totalRevenueInLast12Months = totalTransactionsInLast12Months.reduce((sum, tx) => {
    return sum + Number(tx.amount.split("₹")[1]);
  }, 0);

const calculateAnalyticsData = (transactions) => {
  const monthlyData = {};

  transactions.forEach((tx) => {
    const txDate = new Date(tx.createdAt);
    const monthYear = `${txDate.toLocaleString("en-IN", { month: "short" })} ${txDate.getFullYear()}`;

    if (!monthlyData[monthYear]) {
      monthlyData[monthYear] = { month: monthYear, transactions: 0, totalAmount: 0 };
    }

    monthlyData[monthYear].transactions += 1;
    monthlyData[monthYear].totalAmount += Number(tx.amount.replace(/[^\d]/g, ""));
  });

  return Object.values(monthlyData).map((data, index) => ({
    srNo: index + 1,
    month: data.month,
    transactions: data.transactions,
    totalAmount: `₹${data.totalAmount.toLocaleString("en-IN")}`,
  }));
};
  
  const [analyticsData, setAnalyticsData] = useState([]);

  useEffect(() => {
    if (transactionsData.length > 0) {
      const calculatedData = calculateAnalyticsData(transactionsData);
      setAnalyticsData(calculatedData);
    }
  }, [transactionsData]);

  // Calculate overall target
const totalAmountAcrossMonths = analyticsData.reduce((sum, row) => {
  const amount = Number(row.totalAmount.split("₹")[1].replace(/,/g, ""));
  return sum + amount;
}, 0);

const totalTargetAcrossMonths = targets.reduce((sum, target) => {
  return sum + target.target;
}, 0);

const overallTargetPercentage = Math.round(
  (totalAmountAcrossMonths / totalTargetAcrossMonths) * 100
);

  return (
  <div>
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
    <div className="min-h-screen bg-white font-sans antialiased p-4 sm:p-6 lg:p-8 lg:pl-6">
      {/* Header Section */}
      <div className="bg-gray-50"></div>

      {/* Membership Plan Highlights Section */}
      <section className="bg-white p-4 sm:p-6 rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.08),0_-4px_8px_rgba(0,0,0,0.04),4px_0_8px_rgba(0,0,0,0.06),-4px_0_8px_rgba(0,0,0,0.06)] mb-9">
        <div className="flex items-center mb-4">
          <div className=" flex items-center justify-center flex-shrink-0 ">
            <img src="../../public/Membership.svg" alt="" />
          </div>
          <div className="ml-4">
            <h2 className="text-2xl font-bold text-black-1000">
              Membership Plan Highlights
            </h2>
            <p className="text-gray-500 text-">Real Time Activity Summary</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Total Transaction */}
          <div className="bg-purple-100 p-5 rounded-xl flex flex-col h-36 shadow-[0_4px_10px_rgba(0,0,0,0.08),0_-4px_8px_rgba(0,0,0,0.04),4px_0_8px_rgba(0,0,0,0.06),-4px_0_8px_rgba(0,0,0,0.06)] relative">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-medium text-gray-500 pb-0 mb-0">
                Total Transactions
              </h3>{" "}
              {/* Fixed text color class */}
              <div
              // className="h-[41px] w-[40px] flex justify-center-500 items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]"
              >
                {/* <CreditCard className="text-purple-700" size={20} />  */}
                <img src="\public\member.svg" alt="" />
                
              </div>
            </div>
            <p className="text-3xl font-bold text-black py-2  mb-0 absolute top-12">
              {totalTransactionsInLast12Months.length}
            </p>

            <div className="-mx-5 mt-9">
              <hr className="border-t  border-purple-300 my-2 py-0" />
            </div>
            <p className="text-xs  text-purple-700 ">Last 12 months</p>
          </div>

          {/* Card 2: Total Revenue */}
          <div className="bg-teal-100 p-5 rounded-xl flex flex-col justify-between h-36 shadow-[0_4px_10px_rgba(0,0,0,0.08),0_-4px_8px_rgba(0,0,0,0.04),4px_0_8px_rgba(0,0,0,0.06),-4px_0_8px_rgba(0,0,0,0.06)] relative">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-medium  text-gray-500  p-0 mb-0">
                Total Revenue
              </h3>
              <div className=" items-center justify-center">
                <img src="../public/Rupees.svg" alt="" />
              </div>
            </div>
            <p className="text-3xl  font-bold text-black py-2 mb-0 absolute top-12">
              ₹{totalRevenueInLast12Months.toLocaleString("en-IN")}
            </p>
            <div className="-mx-5 mt-9">
              <hr className="border-t border-teal-400 my-1" />
            </div>

            <p className="text-xs  text-teal-400 py-1 ">Last 12 months</p>
          </div>

          {/* Card 3: Overall Target */}
          <div className="bg-orange-100 p-5 rounded-xl flex flex-col justify-between h-36 shadow-[0_4px_10px_rgba(0,0,0,0.08),0_-4px_8px_rgba(0,0,0,0.04),4px_0_8px_rgba(0,0,0,0.06),-4px_0_8px_rgba(0,0,0,0.06)] relative">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-medium text-gray-500 mb-0">
                Overall Target
              </h3>
              <div className="flex items-center justify-center">
                <img src="\public\ring.svg" alt="" />
                {/* <Target className="text-orange-800" size={20} /> */}
              </div>
            </div>
            <p className="text-3xl font-bold text-black mt-0 mb-0 py-2 absolute top-12">
              {overallTargetPercentage}%
            </p>
            <div className="-mx-5 mt-9">
              <hr className="border-t border-yellow-300  my-1" />
            </div>
            <p className="text-xs text-orange-600 mt-auto py-1">
              ₹{totalAmountAcrossMonths.toLocaleString("en-IN")} / ₹{totalTargetAcrossMonths.toLocaleString("en-IN")}
            </p>
          </div>

          {/* Card 4: Current Price */}
          <div className="bg-red-100 p-4 rounded-xl flex flex-col justify-between h-36 shadow-[0_4px_10px_rgba(0,0,0,0.08),0_-4px_8px_rgba(0,0,0,0.04),4px_0_8px_rgba(0,0,0,0.06),-4px_0_8px_rgba(0,0,0,0.06)] relative">
            <div className="flex justify-between items-start">
              <h3 className="text-lg  font-medium  text-gray-500 mb-0">
                Current Price
              </h3>
              <div className=" flex items-center justify-center">
                <img src="/public/arow.svg" alt="" />
              </div>
            </div>
            <p className="text-3xl  font-bold text-black mt-0 mb-0 py-1 absolute top-12">
              ₹{membershipDetails.pricing.toLocaleString("en-IN")}
            </p>
            <div className="-mx-4 mt-9">
              <hr className="border-t border-red-300 my-2" />
            </div>

            <p className="text-xs text-red-600  mt-auto">Per Year</p>
          </div>
        </div>
      </section>

      <div className="flex justify-between items-center mb-4"></div>

      {/* 1-Year Premium Membership Section */}
      <section
        className="bg-white p-4 sm:p-6 border-1 rounded-xl shadow mb-6"
        style={{ boxShadow: "0 4px 16px -3px rgba(0, 0, 0, 0.1)" }}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-semibold text-black-900">
            {membershipDetails.heading}
          </h2>
          {/* Edit Button */}
          <button
            onClick={handleOpenForm}
            className="flex items-center px-3 py-1 border border-[#7c7f86] text-[#7c7f86] rounded-lg text-lg font-medium cursor-pointer"
          >
            <Edit className="mr-2" size={25} />
            Edit
          </button>
        </div>

        {/* Toggle Form */}
        {showForm && (
          <PricingForm
            onClose={handleCloseForm}
            currentMembership={membershipDetails}
            onSave={handleSaveMembership}
          />
        )}

        <div className="grid grid-cols-1 md:grid-space-y-3 gap-y-5 mb-4">
          {membershipDetails.subContents.map((content, index) => (
            <div key={index} className="flex items-strat text-gray-800 text-lg">
              {/* Circular green background icon */}
              <div className="w-4 h-4 bg-green-600  p-0.5 rounded-full flex items-center justify-center mr-3 mt-1">
                <Check className="text-white w-4 h-4" />
              </div>

              {content}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-gray-200 pt-6 mt-6">
          <div>
            <div className="flex items-center text-gray-700 mb-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-10 h-7 mr-2 "
                viewBox="0 0 24 24"
                fill="#4b5563"
              >
                <path d="M17 8h-1V6a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 1 1 6 0v2H9V6z" />
              </svg>
              {membershipDetails.highlightContents[0]}
            </div>

            <div className="flex items-center pt-1 text-[#16a34a]">
              {/* Custom Shield Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#16a34a"
                strokeWidth="1.5"
                className="mr-2 w-10 h-6 scale-[1.1] "
              >
                {/* Full shield outline, white fill */}
                <path
                  d="M12 2L4 5v6c0 5.25 3.75 10 8 11 4.25-1 8-5.75 8-11V5l-8-3z"
                  fill="white"
                />
                {/* Left half overlay, custom green fill */}
                <path d="M12 2L4 5v6c0 5.25 3.75 10 8 11V2z" fill="#16a34a" />
              </svg>

              {/* Your dynamic text */}
              {membershipDetails.highlightContents[1]}
            </div>
          </div>

          <div className="text-right mt-4 sm:mt-0">
            <p className="text-4xl font-bold text-gray-000">
              ₹{membershipDetails.pricing.toLocaleString("en-IN")}
            </p>
            <p className="text-sm text-gray-600">
              {membershipDetails.priceLabel}
            </p>
          </div>
        </div>

        <button className="w-full mt-6 py-4 px-6 bg-[#4B5563] text-white text-xl  font-semibold rounded-lg shadow-md transition-colors flex items-center justify-center space-x-2">
          {membershipDetails.buttonName}
          <ArrowRight size={25} className="ml-3" />
        </button>
      </section>

      {/* Membership Analytics & Target Section */}
      <section className="bg-white p-4 sm:p-6 rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.2)]">
        <h1 className="text-4xl font-semibold mb-1">
          Membership Analytics & Target
        </h1>
        <p className="text-gray-800  text-lg mb-5">
          Track monthly membership transactions, earnings, and target
          achievement status.
        </p>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
              <th
                scope="col"
                className="px-3 py-6 text-center text-xs font-large text-[#111827] capitalize tracking-wider font-extrabold font-[Poppins]"
              >
                Sr. no.
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-center text-xs font-large text-[#111827] capitalize tracking-wider font-extrabold font-[Poppins]"
              >
                Month
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-center text-xs font-large text-[#111827] capitalize tracking-wider font-extrabold font-[Poppins]"
              >
                Total transactions
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-center text-xs font-large text-[#111827] capitalize tracking-wider font-extrabold font-[Poppins]"
              >
                Total amount
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-center text-xs font-large text-[#111827] capitalize tracking-wider font-extrabold font-[Poppins]"
              >
                Target
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-center text-xs font-large text-[#111827] capitalize tracking-wider font-extrabold font-[Poppins]"
              >
                Progress
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-center text-xs font-large text-[#111827] capitalize tracking-wider font-extrabold font-[Poppins]"
              >
                Status
              </th>
              </tr> 
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {analyticsData.map((row) => {
                const target = targets.find((t) => t.month === row.month)?.target || "N/A";
                const progress = target === "N/A" ? 0 : Math.round((Number(row.totalAmount.split("₹")[1])) / Number(target) * 100);
                
                // Check if this row represents the current month
                const currentDate = new Date();
                const currentMonthYear = `${currentDate.toLocaleString("en-IN", { month: "short" })} ${currentDate.getFullYear()}`;
                const isCurrentMonth = row.month === currentMonthYear;
                
                // console.log("Progress for", row.month, ":", progress);
                return (
                  <tr key={row.srNo}>
                    <td className="px-3 py-4 whitespace-nowrap text-sm font-normal text-[#111827] text-center">
                      {row.srNo}.
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-[#111827] text-center">
                      {row.month}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-[#111827] text-center">
                      {row.transactions}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-[#111827] text-center">
                      {row.totalAmount}
                    </td>
                    {/* Corrected: The onClick and children are now directly on the single <td> */}
                    <td
                      className={`px-3 py-4 whitespace-nowrap text-sm text-[#111827] text-center ${
                        isCurrentMonth 
                          ? "cursor-pointer hover:bg-gray-50 transition-colors" 
                          : "cursor-not-allowed opacity-60"
                      }`}
                      onClick={isCurrentMonth ? () => handleOpenTargetModal({ ...row, target }) : undefined}
                    >
                      <div className="flex items-center justify-center">
                        ₹{target.toLocaleString("en-IN")}
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className={`ml-2 ${isCurrentMonth ? "" : "opacity-40"}`}
                        >
                          <path
                            d="M7.49997 2.50019L9.49997 4.50019M10.587 3.40619C10.8513 3.1419 10.9999 2.78342 10.9999 2.40962C11 2.03581 10.8515 1.6773 10.5872 1.41294C10.3229 1.14859 9.96445 1.00005 9.59064 1C9.21684 0.999953 8.85832 1.1484 8.59397 1.41269L1.92097 8.08719C1.80488 8.20294 1.71902 8.34546 1.67097 8.50219L1.01047 10.6782C0.997545 10.7214 0.996569 10.7674 1.00764 10.8111C1.01872 10.8549 1.04143 10.8948 1.07337 10.9267C1.1053 10.9586 1.14528 10.9812 1.18905 10.9922C1.23282 11.0032 1.27875 11.0022 1.32197 10.9892L3.49847 10.3292C3.65505 10.2816 3.79755 10.1962 3.91347 10.0807L10.587 3.40619Z"
                            stroke="black"
                            stroke-opacity="0.42"
                            stroke-width="1.2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-center relative">
                      <div className="mt-[11px] pt-[6px]">
                      <div className="flex items-center justify-center">
                        <div className="w-20 bg-gray-200 rounded-full h-2.5">
                          {/* Progress bar */}
                          <div
                            className={`h-2.5 rounded-full ${
                              progress >= 100 ? "bg-green-600" : "bg-red-500"
                            }`}
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex justify-center mt-1">
                        <div className="w-20 flex justify-end">
                          <span className="text-xs font-semibold text-[#404040]">
                            {progress}%
                          </span>
                        </div>
                      </div>
                      </div>
                    </td>
                    <td className="py-4 text-center whitespace-nowrap text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium inline-flex items-center justify-center ${
                          (row.totalAmount.split("₹")[1] >= target) ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"
                        }`}
                      >
                        {row.totalAmount.split("₹")[1] >= target ? "Achieved" : "Not Achieved"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="text-center text-gray-500 text-sm mt-8"></footer>
      {showTargetModal && selectedRowData && (
        <TargetModal
          targetData={selectedRowData}
          onClose={handleCloseTargetModal}
          onSave={handleSaveTarget}
        />
      )}
    </div>
    <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
  </div>
  );
}

export default App; // Exporting as App
