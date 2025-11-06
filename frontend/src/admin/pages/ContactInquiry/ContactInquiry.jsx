import React, { useEffect, useState } from "react";
import InquiryViewModal from "./InquiryViewModel";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import axiosInstance from "../../../config/axiosConfig";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Frame from "../assets/Frame.png";
import Contact1 from "../assets/Contact1.png";

// Dummy date for demo, add a date and resolved field to each user
// const users = [
//   {
//     name: "Aakash Mehta",
//     email: "aakash@techzone.in",
//     company: "TechZone Pvt Ltd",
//     service: "Web Development",
//     date: "2025-07-25", // today
//     resolved: true,
//   },
//   {
//     name: "Reema Shah",
//     email: "reema@pixelhub.com",
//     company: "PixelHub Studios",
//     service: "UI/UX Design",
//     date: "2025-07-24", // yesterday
//     resolved: false,
//   },
//   {
//     name: "Manav Kapoor",
//     email: "manav.k@infobright.org",
//     company: "InfoBright Ltd.",
//     service: "Mobile App Development",
//     date: "2025-07-20", // this week
//     resolved: true,
//   },
//   {
//     name: "Sonali Deshmukh",
//     email: "sonali@greenbyte.com",
//     company: "GreenByte Tech",
//     service: "SaaS Platform",
//     date: "2025-07-01", // this month
//     resolved: false,
//   },
//   {
//     name: "Karan Bedi",
//     email: "karan@marketboost.com",
//     company: "MarketBoost",
//     service: "digital Marketing",
//     date: "2025-06-30", // last month
//     resolved: true,
//   },
//   {
//     name: "Anusha Reddy",
//     email: "anusha@codevista.com",
//     company: "CodeVista",
//     service: "Full Stack Development",
//     date: "2025-07-25", // today
//     resolved: false,
//   },
//   {
//     name: "Nikhil Verma",
//     email: "nikhi@fintechflow.com",
//     company: "FinTech Flow",
//     service: "FinTech Integration",
//     date: "2025-07-23", // this week
//     resolved: true,
//   },
//   {
//     name: "Priya Singh",
//     email: "priya@edunova.edu",
//     company: "EduNova",
//     service: "LMS Development",
//     date: "2025-07-10", // this month
//     resolved: false,
//   },
//   {
//     name: "Raghav Jain",
//     email: "raghav@meditechlabs.com",
//     company: "Meditech Labs",
//     service: "Healthcare App",
//     date: "2025-07-25", // today
//     resolved: true,
//   },
//   {
//     name: "Tanya Oberoi",
//     email: "tanya@retailclouds.net",
//     company: "RetailClouds",
//     service: "E-commerce Plateform",
//     date: "2025-07-18", // this month
//     resolved: false,
//   },
// ];

const ContactInquiry = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [entriesToShow, setEntriesToShow] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [users, setUsers] = useState([]);
  const [statusFilter, setStatusFilter] = useState("pending"); // "pending", "resolved", or "all"
  // Filter users based on search term
  const filteredUsers = users.filter((user) =>
    Object.values(user)
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
  // const unsolvedusers = filteredUsers.filter((u) => u.resolved === false);
    // Filter by status
  const statusFilteredUsers = statusFilter === "all" ? filteredUsers :
   filteredUsers.filter((u) => statusFilter === "resolved" ? u.resolved === true : u.resolved === false);
  // Pagination logic
  const totalPages = Math.ceil(statusFilteredUsers.length / entriesToShow);
  const startIdx = (currentPage - 1) * entriesToShow;
  const endIdx = startIdx + entriesToShow;
  const usersToShow = statusFilteredUsers.slice(startIdx, endIdx);

  // Reset to page 1 when entriesToShow, searchTerm, or statusFilter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [entriesToShow, searchTerm, statusFilter]);

  // Helper functions for date checks
  const today = new Date(); // For demo, set today as 2025-07-25
  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const isSameWeek = (date, ref) => {
    const d = new Date(date);
    const r = new Date(ref);
    const day = r.getDay() || 7;
    const weekStart = new Date(r);
    weekStart.setDate(r.getDate() - day + 1);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    return d >= weekStart && d <= weekEnd;
  };

  const isSameMonth = (date, ref) => {
    const d = new Date(date);
    const r = new Date(ref);
    return d.getFullYear() === r.getFullYear() && d.getMonth() === r.getMonth();
  };

  const totalInquiries = users.length; // Always show total, not filtered

  const monthlyInquiries = filteredUsers.filter((u) =>
    isSameMonth(new Date(u.createdAt), today)
  ).length;

  const weeklyInquiries = filteredUsers.filter((u) =>
    isSameWeek(new Date(u.createdAt), today)
  ).length;

  // Function for today's inquiries (count only)
  const todaysInquiries = () => {
    const today = new Date().toISOString().split("T")[0];

    return filteredUsers.filter(
      (item) => item.createdAt.split("T")[0] === today
    ).length;
  };
  const resolvedQueries = filteredUsers.filter(
    (u) => u.resolved === true
  ).length;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  // Function to handle opening the modal
  const handleViewClick = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  // Function to handle closing the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  // Function to handle deleting an inquiry
  const handleDeleteInquiry = (user) => {
    console.log("Delete button clicked for user:", user._id);
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  // Function to confirm deletion
  const confirmDelete = async () => {
    if (userToDelete) {
      try {
        const response = await axiosInstance.delete(`/api/contactInquiry/delete/${userToDelete._id}`);
        console.log("Delete API response:", response);
        // Refresh the data after deletion
        getdata();
        toast.success("Inquiry deleted successfully");
        setIsDeleteModalOpen(false);
        setUserToDelete(null);
      } catch (error) {
        console.error("Delete API error:", error);
        toast.error("Failed to delete inquiry");
        setIsDeleteModalOpen(false);
        setUserToDelete(null);
      }
    }
  };

  // Function to cancel deletion
  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setUserToDelete(null);
  };

  const getdata = async () => {
    try {
      const response = await axiosInstance.get("/api/contactInquiry/getall");
      const data = response.data;
      setUsers(data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!isModalOpen) {
      getdata();
    }
  }, [isModalOpen]);

  useEffect(() => {
    getdata();
  }, []);

  return (
    <>
      <div className="flex flex-col justify-baseline align-middle bg-white w-full relative p-6 ">
        <div className="w-full h-auto rounded-2xl bg-white  flex-col justify-between ">
          {/* Today's Highlights */}
          <div className="bg-white h-60 rounded-[15px] shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)] ">
            <div className="flex items-center gap-4 mb-3 pl-8 pt-8">
              <div>
                <svg
                  width="54"
                  height="51"
                  viewBox="0 0 54 51"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g filter="url(#filter0_d_4136_13498)">
                    <rect
                      x="4"
                      y="2"
                      width="46"
                      height="43"
                      rx="10"
                      fill="#0035FF"
                    />
                  </g>
                  <circle
                    cx="41.5"
                    cy="11.4219"
                    r="8.5"
                    fill="#E2E8FF"
                    fill-opacity="0.35"
                  />
                  <path
                    d="M34.9596 13.8385H32.543V12.6302C32.543 12.3097 32.4157 12.0024 32.1891 11.7758C31.9625 11.5492 31.6551 11.4219 31.3346 11.4219C31.0142 11.4219 30.7068 11.5492 30.4802 11.7758C30.2536 12.0024 30.1263 12.3097 30.1263 12.6302V13.8385H22.8763V12.6302C22.8763 12.3097 22.749 12.0024 22.5224 11.7758C22.2958 11.5492 21.9884 11.4219 21.668 11.4219C21.3475 11.4219 21.0402 11.5492 20.8135 11.7758C20.5869 12.0024 20.4596 12.3097 20.4596 12.6302V13.8385H18.043C17.0816 13.8385 16.1595 14.2205 15.4797 14.9003C14.7999 15.5801 14.418 16.5021 14.418 17.4635V31.9635C14.418 32.9249 14.7999 33.847 15.4797 34.5268C16.1595 35.2066 17.0816 35.5885 18.043 35.5885H34.9596C35.921 35.5885 36.8431 35.2066 37.5229 34.5268C38.2027 33.847 38.5846 32.9249 38.5846 31.9635V17.4635C38.5846 16.5021 38.2027 15.5801 37.5229 14.9003C36.8431 14.2205 35.921 13.8385 34.9596 13.8385ZM36.168 31.9635C36.168 32.284 36.0407 32.5914 35.8141 32.818C35.5875 33.0446 35.2801 33.1719 34.9596 33.1719H18.043C17.7225 33.1719 17.4152 33.0446 17.1885 32.818C16.9619 32.5914 16.8346 32.284 16.8346 31.9635V23.5052H36.168V31.9635ZM36.168 21.0885H16.8346V17.4635C16.8346 17.1431 16.9619 16.8357 17.1885 16.6091C17.4152 16.3825 17.7225 16.2552 18.043 16.2552H20.4596V17.4635C20.4596 17.784 20.5869 18.0914 20.8135 18.318C21.0402 18.5446 21.3475 18.6719 21.668 18.6719C21.9884 18.6719 22.2958 18.5446 22.5224 18.318C22.749 18.0914 22.8763 17.784 22.8763 17.4635V16.2552H30.1263V17.4635C30.1263 17.784 30.2536 18.0914 30.4802 18.318C30.7068 18.5446 31.0142 18.6719 31.3346 18.6719C31.6551 18.6719 31.9625 18.5446 32.1891 18.318C32.4157 18.0914 32.543 17.784 32.543 17.4635V16.2552H34.9596C35.2801 16.2552 35.5875 16.3825 35.8141 16.6091C36.0407 16.8357 36.168 17.1431 36.168 17.4635V21.0885Z"
                    fill="white"
                  />
                  <defs>
                    <filter
                      id="filter0_d_4136_13498"
                      x="0"
                      y="0"
                      width="54"
                      height="51"
                      filterUnits="userSpaceOnUse"
                      color-interpolation-filters="sRGB"
                    >
                      <feFlood flood-opacity="0" result="BackgroundImageFix" />
                      <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                      />
                      <feOffset dy="2" />
                      <feGaussianBlur stdDeviation="2" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                      />
                      <feBlend
                        mode="normal"
                        in2="BackgroundImageFix"
                        result="effect1_dropShadow_4136_13498"
                      />
                      <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="effect1_dropShadow_4136_13498"
                        result="shape"
                      />
                    </filter>
                  </defs>
                </svg>
              </div>
              <div>
                <h2 className="text-[24px] font-bold ">Total Highlights</h2>
                <p className="text-[18px] text-gray-500">
                  Real Time Activity Summary
                </p>
              </div>
            </div>

            {/* Inquiry Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-y-4 p-4 mb-3 ">
              {/* Total Inquiries */}
              <div className="flex items-center bg-[#E0EBFD] rounded-[10px] p-3 h-[82px] w-[95%] mx-auto shadow-[0_0_4.5px_0_rgba(0,0,0,0.25)]">
                <div>
                  <img src={Contact1} alt="Contact1" />
                </div>
                <div>
                  <p className="font-bold text-[22px] pl-2 font-inter leading-none">
                    {totalInquiries}
                  </p>
                  <p className="text-gray-600 text-[14px] pl-2 font-semibold">
                    Total Inquiries
                  </p>
                </div>
              </div>

              {/* Monthly Inquiries */}
              <div className="flex items-center bg-[#EEFEF4] rounded-[10px] p-3 h-[82px] w-[95%] mx-auto shadow-[0_0_4.5px_0_rgba(0,0,0,0.25)]">
                <div>
                  <svg
                    width="53"
                    height="52"
                    viewBox="0 0 53 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_d_4136_13520)">
                      <rect
                        x="4"
                        y="2"
                        width="45"
                        height="44"
                        rx="10"
                        fill="#1FC65B"
                      />
                    </g>
                    <circle
                      cx="39.5"
                      cy="11.5"
                      r="9.5"
                      fill="#E2E8FF"
                      fill-opacity="0.2"
                    />
                    <path
                      d="M27.0058 21.1845C29.5609 21.1845 31.7591 18.9421 31.7591 16.022C31.7591 13.1372 29.5493 11 27.0058 11C24.4628 11 22.2525 13.1838 22.2525 16.0453C22.2525 18.9421 24.4507 21.1845 27.0058 21.1845ZM19.5314 32H34.4686C36.3342 32 37 31.4741 37 30.4462C37 27.4328 33.1613 23.275 26.9942 23.275C20.8387 23.275 17 27.4328 17 30.4467C17 31.4741 17.6652 32 19.5314 32Z"
                      fill="white"
                    />
                    <path
                      d="M32.082 19.0026H37.9154M34.9987 16.0859V21.9193"
                      stroke="white"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <defs>
                      <filter
                        id="filter0_d_4136_13520"
                        x="0"
                        y="0"
                        width="53"
                        height="52"
                        filterUnits="userSpaceOnUse"
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="2" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="BackgroundImageFix"
                          result="effect1_dropShadow_4136_13520"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_dropShadow_4136_13520"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-[22px] pl-2 font-inter leading-none">
                    {monthlyInquiries}
                  </p>
                  <p className="text-gray-600 text-[14px] pl-2 font-semibold">
                    Monthly Inquiries
                  </p>
                </div>
              </div>

              {/* Weekly Inquiries */}
              <div className="flex items-center bg-[#FFEBEB] rounded-[10px] p-3 h-[82px] w-[95%] mx-auto shadow-[0_0_4.5px_0_rgba(0,0,0,0.25)]">
                <div>
                  <svg
                    width="53"
                    height="52"
                    viewBox="0 0 53 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_d_4136_13532)">
                      <rect
                        x="4"
                        y="2"
                        width="45"
                        height="44"
                        rx="10"
                        fill="#FF0404"
                      />
                    </g>
                    <circle
                      cx="39.5"
                      cy="11.5"
                      r="9.5"
                      fill="#E2E8FF"
                      fill-opacity="0.31"
                    />
                    <path
                      d="M24.8 14C23.633 14 22.5139 14.4683 21.6887 15.3017C20.8636 16.1352 20.4 17.2657 20.4 18.4444C20.4 19.6232 20.8636 20.7536 21.6887 21.5871C22.5139 22.4206 23.633 22.8889 24.8 22.8889C25.967 22.8889 27.0861 22.4206 27.9113 21.5871C28.7364 20.7536 29.2 19.6232 29.2 18.4444C29.2 17.2657 28.7364 16.1352 27.9113 15.3017C27.0861 14.4683 25.967 14 24.8 14ZM33.05 24C30.3 24 28.1 26.2222 28.1 29C28.1 31.7778 30.3 34 33.05 34C35.8 34 38 31.7778 38 29C38 26.2222 35.8 24 33.05 24ZM24.8 25.1111C19.938 25.1111 16 27.1 16 29.5556V31.7778H26.45C26.0869 30.8976 25.9 29.9535 25.9 29C25.9047 27.6826 26.2661 26.3915 26.945 25.2667C26.252 25.1778 25.548 25.1111 24.8 25.1111ZM33.05 25.6667C34.876 25.6667 36.35 27.1556 36.35 29C36.35 29.6222 36.185 30.2 35.888 30.6667L31.4 26.1333C31.862 25.8333 32.434 25.6667 33.05 25.6667ZM30.212 27.3333L34.7 31.8667C34.238 32.1667 33.666 32.3333 33.05 32.3333C31.224 32.3333 29.75 30.8444 29.75 29C29.75 28.3778 29.915 27.8 30.212 27.3333Z"
                      fill="white"
                    />
                    <defs>
                      <filter
                        id="filter0_d_4136_13532"
                        x="0"
                        y="0"
                        width="53"
                        height="52"
                        filterUnits="userSpaceOnUse"
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="2" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="BackgroundImageFix"
                          result="effect1_dropShadow_4136_13532"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_dropShadow_4136_13532"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-[22px] pl-2 font-inter leading-none">
                    {weeklyInquiries}
                  </p>
                  <p className="text-gray-600 text-[14px] pl-2 font-semibold">
                    Weekly Inquiries
                  </p>
                </div>
              </div>

              {/* Today's Inquiries */}
              <div className="flex items-center bg-[#F7F4FF] rounded-[10px] p-3 h-[82px] w-[95%] mx-auto shadow-[0_0_4.5px_0_rgba(0,0,0,0.25)]">
                <div>
                  <svg
                    width="53"
                    height="52"
                    viewBox="0 0 53 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_d_4136_13541)">
                      <rect
                        x="4"
                        y="2"
                        width="45"
                        height="44"
                        rx="10"
                        fill="#A867FE"
                      />
                    </g>
                    <circle
                      cx="39.5"
                      cy="11.5"
                      r="9.5"
                      fill="#CCA7FC"
                      fill-opacity="0.53"
                    />
                    <path
                      d="M39.4985 21.5004V29.0004M19.4985 24.6254V29.0004C19.4985 29.995 20.2887 30.9488 21.6952 31.6521C23.1017 32.3554 25.0094 32.7504 26.9985 32.7504C28.9877 32.7504 30.8953 32.3554 32.3018 31.6521C33.7084 30.9488 34.4985 29.995 34.4985 29.0004V24.6254M38.7735 22.6529C38.9973 22.5542 39.1872 22.392 39.3197 22.1865C39.4522 21.9809 39.5215 21.7409 39.5189 21.4964C39.5164 21.2518 39.4422 21.0134 39.3055 20.8106C39.1687 20.6078 38.9755 20.4495 38.7498 20.3554L28.036 15.4754C27.7103 15.3269 27.3565 15.25 26.9985 15.25C26.6405 15.25 26.2867 15.3269 25.961 15.4754L15.2485 20.3504C15.026 20.4479 14.8367 20.6081 14.7037 20.8115C14.5708 21.0148 14.5 21.2525 14.5 21.4954C14.5 21.7384 14.5708 21.9761 14.7037 22.1794C14.8367 22.3828 15.026 22.543 15.2485 22.6404L25.961 27.5254C26.2867 27.674 26.6405 27.7509 26.9985 27.7509C27.3565 27.7509 27.7103 27.674 28.036 27.5254L38.7735 22.6529Z"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <defs>
                      <filter
                        id="filter0_d_4136_13541"
                        x="0"
                        y="0"
                        width="53"
                        height="52"
                        filterUnits="userSpaceOnUse"
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="2" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="BackgroundImageFix"
                          result="effect1_dropShadow_4136_13541"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_dropShadow_4136_13541"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-[22px] pl-2 font-inter leading-none">
                    {todaysInquiries()}
                  </p>
                  <p className="text-gray-600 text-[14px] pl-2 font-semibold">
                    Todays Inquiries
                  </p>
                </div>
              </div>

              {/* Resolved Queries */}
                <div 
                className="flex items-center bg-[#FFEEDA] rounded-[10px] p-3 h-[82px] w-[95%] mx-auto shadow-[0_0_4.5px_0_rgba(0,0,0,0.25)] cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setStatusFilter("resolved")}
                >
                <div>
                  <svg
                    width="53"
                    height="52"
                    viewBox="0 0 53 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_d_4136_13551)">
                      <rect
                        x="4"
                        y="2"
                        width="45"
                        height="44"
                        rx="10"
                        fill="#FF9C26"
                      />
                    </g>
                    <circle
                      cx="39.5"
                      cy="11.5"
                      r="9.5"
                      fill="#E2E8FF"
                      fill-opacity="0.53"
                    />
                    <path
                      d="M32.8125 25.875C34.3658 25.875 35.625 27.1342 35.625 28.6875V29.625C35.625 33.3215 32.1384 37.125 26.25 37.125C20.3616 37.125 16.875 33.3215 16.875 29.625V28.6875C16.875 27.1342 18.1342 25.875 19.6875 25.875H32.8125ZM26.25 13.6875C29.0977 13.6875 31.4062 15.996 31.4062 18.8438C31.4062 21.6915 29.0977 24 26.25 24C23.4023 24 21.0938 21.6915 21.0938 18.8438C21.0938 15.996 23.4023 13.6875 26.25 13.6875ZM36.5095 16.9962L41.4757 11.2024C41.8127 10.8093 42.4045 10.7638 42.7976 11.1007C43.1471 11.4002 43.2219 11.9011 42.9975 12.2849L42.8993 12.4226L37.2743 18.9851C36.9584 19.3537 36.423 19.4139 36.0367 19.1515L35.8996 19.0379L33.0871 16.2254C32.721 15.8593 32.721 15.2657 33.0871 14.8996C33.4125 14.5742 33.9177 14.538 34.2831 14.7911L34.4129 14.8996L36.5095 16.9962Z"
                      fill="white"
                    />
                    <defs>
                      <filter
                        id="filter0_d_4136_13551"
                        x="0"
                        y="0"
                        width="53"
                        height="52"
                        filterUnits="userSpaceOnUse"
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="2" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="BackgroundImageFix"
                          result="effect1_dropShadow_4136_13551"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_dropShadow_4136_13551"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-[22px] pl-2 font-inter leading-none">
                    {resolvedQueries}
                  </p>
                  <p className="text-gray-600 text-[14px] pl-2 font-semibold">
                    Resolved Queries
                  </p>
                </div>
              </div>
               {/* Pending Queries */}
              <div 
                className="flex items-center bg-[#FFE6E6] rounded-[10px] p-3 h-[82px] w-[95%] mx-auto shadow-[0_0_4.5px_0_rgba(0,0,0,0.25)] cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setStatusFilter("pending")}
              >
                <div>
                  <svg
                    width="53"
                    height="52"
                    viewBox="0 0 53 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_d_4136_13561)">
                      <rect
                        x="4"
                        y="2"
                        width="45"
                        height="44"
                        rx="10"
                        fill="#E74C3C"
                      />
                    </g>
                    <circle
                      cx="39.5"
                      cy="11.5"
                      r="9.5"
                      fill="#E2E8FF"
                      fill-opacity="0.53"
                    />
                    <path
                      d="M27 15C30.866 15 34 18.134 34 22V23C34 26.866 30.866 30 27 30C23.134 30 20 26.866 20 23V22C20 18.134 23.134 15 27 15ZM26 32V35H28V32H26ZM27 17C24.239 17 22 19.239 22 22V23C22 25.761 24.239 28 27 28C29.761 28 32 25.761 32 23V22C32 19.239 29.761 17 27 17Z"
                      fill="white"
                    />
                    <defs>
                      <filter
                        id="filter0_d_4136_13561"
                        x="0"
                        y="0"
                        width="53"
                        height="52"
                        filterUnits="userSpaceOnUse"
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="2" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="BackgroundImageFix"
                          result="effect1_dropShadow_4136_13561"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_dropShadow_4136_13561"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-[22px] pl-2 font-inter leading-none">
                    {filteredUsers.filter(u => u.resolved === false).length}
                  </p>
                  <p className="text-gray-600 text-[14px] pl-2 font-semibold">
                    Pending Queries
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* You can keep the inquiry table below here */}

          {/* Contact Inquiry Section */}
          <div className="bg-white rounded-[15px] shadow-[4px_4px_20px_0px_rgba(0,0,0,0.25)] px-6 py-6 mt-6">
            {/* Header and Search */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-4">
                <h3 className="text-[24px] font-bold">Contact Inquiry</h3>
                <button
                  onClick={() => setStatusFilter("all")}
                  className={`px-4 py-2 rounded-lg text-sm cursor-pointer font-medium transition-colors ${
                    statusFilter === "all" 
                      ? "bg-blue-600 text-white" 
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  Show All
                </button>
              </div>
              <div className="relative w-[460px] border border-[rgba(205,215,229,1)] rounded-lg shadow-sm">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  width="16"
                  height="16"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.0281 10.3421C12.9963 9.02083 13.43 7.38264 13.2424 5.7553C13.0547 4.12796 12.2595 2.63149 11.0158 1.56528C9.77217 0.499068 8.1718 -0.0582491 6.53489 0.00482408C4.89798 0.0678972 3.34524 0.746709 2.18732 1.90545C1.02941 3.0642 0.351705 4.61742 0.289803 6.25438C0.227901 7.89134 0.786363 9.49131 1.85346 10.7342C2.92056 11.9771 4.4176 12.7712 6.04507 12.9577C7.67255 13.1442 9.31044 12.7094 10.6311 11.7401H10.6301C10.6594 11.7801 10.6921 11.8185 10.7281 11.8551L14.5781 15.7051C14.7656 15.8928 15.0199 15.9983 15.2852 15.9983C15.5505 15.9984 15.8049 15.8932 15.9926 15.7056C16.1802 15.5181 16.2857 15.2638 16.2858 14.9985C16.2859 14.7332 16.1806 14.4788 15.9931 14.2911L12.1431 10.4411C12.1073 10.4049 12.0689 10.3725 12.0281 10.3421ZM12.2861 6.49815C12.2861 7.22042 12.1438 7.93562 11.8674 8.60291C11.591 9.2702 11.1859 9.87651 10.6751 10.3872C10.1644 10.898 9.5581 11.3031 8.89081 11.5795C8.22352 11.8559 7.50832 11.9981 6.78605 11.9981C6.06378 11.9981 5.34859 11.8559 4.6813 11.5795C4.014 11.3031 3.40769 10.898 2.89697 10.3872C2.38624 9.87651 1.98112 9.2702 1.70472 8.60291C1.42832 7.93562 1.28605 7.22042 1.28605 6.49815C1.28605 5.03946 1.86552 3.64051 2.89697 2.60906C3.92842 1.57761 5.32736 0.998147 6.78605 0.998147C8.24474 0.998147 9.64369 1.57761 10.6751 2.60906C11.7066 3.64051 12.2861 5.03946 12.2861 6.49815Z"
                    fill="#CDD7E5"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search user..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 rounded-lg"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full table-auto  border-collapse text-sm text-poppins">
                <thead>
                  <tr className="bg-[#F9FAFC] text-[rgba(124,127,134,1)] font-semibold">
                    <th className="py-3 px-4 ">S. No.</th>
                    <th className="py-3 px-4 ">Name</th>
                    <th className="py-3 px-4 ">Email ID</th>
                    <th className="py-3 px-4 text">Company Name</th>
                    <th className="py-3 px-4 text">Services Interested</th>
                    <th className="py-3 px-4 ">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-center font-medium">
                  {usersToShow.map((user, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 border border-[rgba(245,247,246,1)]"
                    >
                      <td className="px-4 py-3 text-[rgba(124,127,134,1)]">
                        {startIdx + index + 1}.
                      </td>
                      <td className="px-4 py-3 text-[rgba(17,24,39,1)]">
                        {user.fullName}
                      </td>
                      <td className="px-4 py-3  text-[rgba(124,127,134,1)]">
                        {user.email}
                      </td>
                      <td className="px-4 py-3  text-[rgba(124,127,134,1)]">
                        {user.company}
                      </td>
                      <td className="px-4 py-3  text-[rgba(124,127,134,1)]">
                        {user.services}
                      </td>
                      <td
                        className="px-4 py-3 text-center"
                        
                      >
                        <div className="flex justify-center items-center gap-2">
                          {/* View/Eye Icon */}
                          <button
                            onClick={() =>{
                           const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));
                          if (subAdminData && subAdminData.moduleAccess) {
                              // Extract ticketsRaised module
                              const ContactInquiry = subAdminData.moduleAccess.contactInquiry
                          // Example usage
                          if (ContactInquiry.view && ContactInquiry.edit) {
                              // Both view and edit are true → allow action
                              handleViewClick(user)
                              } else if (ContactInquiry.view) {
                                  // Only view is true → deny edit
                                  toast.error("Access Denied");
                              } else {
                                  // Neither view nor edit → deny access
                                  toast.error("Access Denied");
                              }
                          }else{
                              handleViewClick(user)
                          }            
                          }}
                            className="hover:bg-gray-100 cursor-pointer p-1 rounded"
                            title="View Details"
                          >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M14.4999 7.99969L14.9149 7.79169V7.78969L14.9119 7.78669L14.9059 7.77469L14.8849 7.73469L14.8049 7.59069C14.7073 7.42229 14.6035 7.25752 14.4939 7.09669C14.128 6.55964 13.7074 6.06198 13.2389 5.61169C12.1129 4.53169 10.3799 3.42969 7.99989 3.42969C5.62189 3.42969 3.88789 4.53069 2.76189 5.61169C2.29335 6.06198 1.87277 6.55964 1.50689 7.09669C1.35843 7.31573 1.22092 7.54201 1.09489 7.77469L1.08889 7.78669L1.08689 7.78969V7.79069C1.08689 7.79069 1.08589 7.79169 1.50089 7.99969L1.08589 7.79069C1.0538 7.85551 1.03711 7.92686 1.03711 7.99919C1.03711 8.07152 1.0538 8.14287 1.08589 8.20769L1.08489 8.20969L1.08789 8.21269L1.09389 8.22469C1.12507 8.28717 1.15842 8.34854 1.19389 8.40869C1.62449 9.1361 2.15124 9.8021 2.75989 10.3887C3.88689 11.4687 5.61989 12.5687 7.99989 12.5687C10.3789 12.5687 12.1129 11.4687 13.2399 10.3877C13.7076 9.93686 14.1278 9.43926 14.4939 8.90269C14.6341 8.69624 14.7646 8.48334 14.8849 8.26469L14.9059 8.22469L14.9119 8.21269L14.9139 8.20969V8.20869C14.9139 8.20869 14.9149 8.20769 14.4999 7.99969ZM14.4999 7.99969L14.9149 8.20869C14.947 8.14387 14.9637 8.07251 14.9637 8.00019C14.9637 7.92786 14.947 7.85651 14.9149 7.79169L14.4999 7.99969ZM7.93989 6.46369C7.53252 6.46369 7.14183 6.62552 6.85377 6.91357C6.56572 7.20163 6.40389 7.59231 6.40389 7.99969C6.40389 8.40706 6.56572 8.79775 6.85377 9.0858C7.14183 9.37386 7.53252 9.53569 7.93989 9.53569C8.34726 9.53569 8.73795 9.37386 9.026 9.0858C9.31406 8.79775 9.47589 8.40706 9.47589 7.99969C9.47589 7.59231 9.31406 7.20163 9.026 6.91357C8.73795 6.62552 8.34726 6.46369 7.93989 6.46369ZM5.47789 7.99969C5.47789 7.34619 5.73749 6.71947 6.19958 6.25738C6.66167 5.79529 7.28839 5.53569 7.94189 5.53569C8.59538 5.53569 9.22211 5.79529 9.6842 6.25738C10.1463 6.71947 10.4059 7.34619 10.4059 7.99969C10.4059 8.65318 10.1463 9.27991 9.6842 9.742C9.22211 10.2041 8.59538 10.4637 7.94189 10.4637C7.28839 10.4637 6.66167 10.2041 6.19958 9.742C5.73749 9.27991 5.47789 8.65318 5.47789 7.99969Z"
                            fill="#7C7F86"
                          />
                        </svg>
                        </button>
                         {/* Delete Icon */}
                          <button
                            // onClick={() => handleDeleteInquiry(user)}
                            onClick={() =>{
                           const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));
                          if (subAdminData && subAdminData.moduleAccess) {
                              // Extract ticketsRaised module
                              const ContactInquiry = subAdminData.moduleAccess.contactInquiry
                          // Example usage
                          if (ContactInquiry.view && ContactInquiry.edit) {
                              // Both view and edit are true → allow action
                              handleDeleteInquiry(user)
                              } else if (ContactInquiry.view) {
                                  // Only view is true → deny edit
                                  toast.error("Access Denied");
                              } else {
                                  // Neither view nor edit → deny access
                                  toast.error("Access Denied");
                              }
                          }else{
                              handleDeleteInquiry(user)
                          }            
                          }}
                            className="hover:bg-red-100 p-1 rounded cursor-pointer text-red-600"
                            title="Delete Inquiry"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="14" viewBox="0 0 11 14" fill="none">
                      <path d="M8.64286 4.66667V12.4444H2.35714V4.66667H8.64286ZM7.46429 0H3.53571L2.75 0.777778H0V2.33333H11V0.777778H8.25L7.46429 0ZM10.2143 3.11111H0.785714V12.4444C0.785714 13.3 1.49286 14 2.35714 14H8.64286C9.50714 14 10.2143 13.3 10.2143 12.4444V3.11111Z" fill="#697381"/>
                    </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Bottom Controls: Show Entries & Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-2 text-sm">
              {/* Show Entries */}
              <div className="flex items-center space-x-2">
                <label htmlFor="entries" className="text-gray-600">
                  Show
                </label>
                <select
                  id="entries"
                  className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={entriesToShow}
                  onChange={(e) => setEntriesToShow(Number(e.target.value))}
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                </select>
                <span className="text-gray-600">Entries</span>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-1 rounded-xl border border-gray-300 h-9 mt-2 mr-8 sm:mt-0 bg-white shadow-md">
                <button
                  className="px-4 cursor-pointer h-full text-sm border-transparent text-black hover:bg-gray-100"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, idx) => {
              const page = idx + 1;

              // Show only current, previous, next, and first/last if needed
              if (
                page === 1 ||
                page === totalPages ||
                Math.abs(currentPage - page) <= 1
              ) {
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 cursor-pointer h-full text-sm border-transparent ${currentPage === page
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-blue-600 hover:bg-gray-100"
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
                  className="px-4 cursor-pointer h-full text-sm border-transparent text-black hover:bg-gray-100"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
        {isModalOpen && (
          <InquiryViewModal user={selectedUser} onClose={handleCloseModal} />
        )}
          {isDeleteModalOpen && (
          <DeleteConfirmationModal
            isOpen={isDeleteModalOpen}
            onClose={cancelDelete}
            onConfirm={confirmDelete}
            inquiryName={userToDelete?.fullName || "this user"}
          />
        )}
      </div>
       <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      {/* Footer */}
      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26.2px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </>
  );
};

export default ContactInquiry;
