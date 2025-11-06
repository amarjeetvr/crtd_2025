import React, { useState } from "react";
// Replaced with a placeholder image URL as the original path was causing issues
import Highlights from "../../../assets/TicketManagement/Frame 1984083227.svg";
import Toggle from "@/assets/TicketManagement/toggle.svg";
import SMS from "@/assets/TicketManagement/smsnotification.svg";
import Email from "@/assets/TicketManagement/emailnotification.svg";
import sms from "@/assets/TicketManagement/sms.png";
import bell from "../assets/notification.png";
import Frame from "../assets/Frame.png";
import Group1 from "../assets/Group 1261158516 (1).png";
import Group2 from "../assets/Group 1261158516 (2).png";
import Group3 from "../assets/Group 1261158516 (3).png";
import alert from "@/assets/TicketManagement/alertnotification.svg";
import payment from "@/assets/TicketManagement/paymentnotitication.svg";
import website from "@/assets/TicketManagement/websitenotification.svg";
import revenue from "@/assets/TicketManagement/revenuenotification.svg";
import user from "@/assets/TicketManagement/usernotification.svg";
import bellnotification from "@/assets/TicketManagement/bellnotification.svg";  
import {
  Bell,
  Search,
  Trash2,
  Eye,
  Eye as EyeIcon, // Renamed to avoid conflict with 'Eye' for action button
  AlertTriangle,
  ListChecks,
  FileText,
  Zap, // For Live Updates icon
  Check,
  EyeOff,
  X, // For close button in modal
  Settings,
  User, // For User Activity icon
  Globe, // For Website Content Updates icon (alternative to ListChecks if preferred)
  CreditCard, // For Payments icon (alternative to FileText if preferred)
  Target, // For Revenue Targets icon (alternative to Zap if preferred)
  Smartphone, // For SMS Notifications icon (alternative to FileText if preferred)
  Mail, // For Email Notifications icon (alternative to EyeIcon if preferred)
  TabletSmartphone, // For In-App Notifications icon (alternative to Bell if preferred)
} from "lucide-react";

const NotificationList = () => {
  const [liveUpdates, setLiveUpdates] = useState(true);
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [showModal, setShowModal] = useState(false); // State to control modal visibility (for notification view)
  const [selectedNotification, setSelectedNotification] = useState(null); // State to store data for the modal (for notification view)

  // New state for the Notification Categories modal
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // States for Notification Categories toggles and dropdowns
  const [userActivityEnabled, setUserActivityEnabled] = useState(true);
  const [userActivityPriority, setUserActivityPriority] =
    useState("Medium Priority");

  const [websiteContentEnabled, setWebsiteContentEnabled] = useState(false);
  const [websiteContentPriority, setWebsiteContentPriority] =
    useState("Medium Priority");

  const [paymentsEnabled, setPaymentsEnabled] = useState(true);
  const [paymentsPriority, setPaymentsPriority] = useState("High Priority");

  const [revenueTargetsEnabled, setRevenueTargetsEnabled] = useState(true);
  const [revenueTargetsPriority, setRevenueTargetsPriority] =
    useState("High Priority");

  const [systemAlertsEnabled, setSystemAlertsEnabled] = useState(true);
  const [systemAlertsPriority, setSystemAlertsPriority] =
    useState("Low Priority");

  // States for Notification Channels toggles
  const [inAppNotificationsEnabled, setInAppNotificationsEnabled] =
    useState(false);
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] =
    useState(true);
  const [smsNotificationsEnabled, setSmsNotificationsEnabled] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10); // Default entries per page

  // Dummy data for the notification table
  const notificationsData = [
    {
      time: "Today 9:00 AM",
      type: "Job Application",
      summary: "New Application Received",
      priority: "Medium",
      status: "Unread",
    },
    {
      time: "Today 8:30 AM",
      type: "Payment Alert",
      summary: "Payment Failed for Invoice #12345",
      priority: "High",
      status: "Unread",
    },
    {
      time: "Today 8:00 AM",
      type: "System Update",
      summary: "New System Update Available",
      priority: "Low",
      status: "Read",
    },
    {
      time: "Today 9:00 AM",
      type: "Job Application",
      summary: "New Application Received",
      priority: "Medium",
      status: "Read",
    },
    {
      time: "Yesterday 7:30 PM",
      type: "User Alert",
      summary: "New User Registration",
      priority: "Low",
      status: "Read",
    },
    {
      time: "Yesterday 6:17 PM",
      type: "System Update",
      summary: "New System Update Available",
      priority: "Low",
      status: "Read",
    },
    {
      time: "Yesterday 4:15 PM",
      type: "Security Alert",
      summary: "Unusual Login Attempt Detected",
      priority: "High",
      status: "Read",
    },
    {
      time: "Yesterday 3:00 PM",
      type: "Job Application",
      summary: "Resume Downloaded",
      priority: "Low",
      status: "Read",
    },
    {
      time: "Yesterday 2:30 PM",
      type: "Payment Alert",
      summary: "Subscription Renewal Due",
      priority: "Medium",
      status: "Unread",
    },
    {
      time: "Yesterday 1:00 PM",
      type: "System Update",
      summary: "Security Patch Installed",
      priority: "Low",
      status: "Read",
    },
    {
      time: "Yesterday 11:00 AM",
      type: "User Alert",
      summary: "New Feedback Received",
      priority: "Medium",
      status: "Read",
    },
    {
      time: "Yesterday 10:00 AM",
      type: "Security Alert",
      summary: "Password Changed Successfully",
      priority: "Low",
      status: "Read",
    },
  ];

  // Calculate summary values based on notificationsData
  const totalNotificationsToday = notificationsData.filter(
    (notification) => notification
  ).length;

  const unreadNotifications = notificationsData.filter(
    (notification) => notification.status === "Unread"
  ).length;

  // Determine the most active category
  const categoryCounts = notificationsData.reduce((acc, notification) => {
    acc[notification.type] = (acc[notification.type] || 0) + 1;
    return acc;
  }, {});

  let mostActiveCategory = "N/A";
  let mostActiveCategoryValue = 0;
  for (const category in categoryCounts) {
    if (categoryCounts[category] > mostActiveCategoryValue) {
      mostActiveCategoryValue = categoryCounts[category];
      mostActiveCategory = category;
    }
  }

  const criticalAlerts = notificationsData.filter(
    (notification) => notification.priority === "High"
  ).length;

  // Filter notifications based on search term
  const filteredNotifications = notificationsData.filter((notification) =>
    Object.values(notification)
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = filteredNotifications.slice(
    indexOfFirstEntry,
    indexOfLastEntry
  );

  const totalPages = Math.ceil(filteredNotifications.length / entriesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleEntriesChange = (e) => {
    setEntriesPerPage(Number(e.target.value));
    setCurrentPage(1); // Reset to first page when entries per page changes
  };

  // Function to open the modal with specific notification data
  const handleViewDetails = (notification) => {
    setSelectedNotification(notification);
    setShowModal(true);
  };

  // Function to close the modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedNotification(null); // Clear selected notification data
  };

  // Helper function for Notification Card styling
  const NotificationCard = ({ title, value, icon, bgColor }) => (
  <div
    className={`flex justify-between items-start ${bgColor} rounded-xl p-4  relative shadow-lg`}
  >
    <div className="flex flex-col justify-between h-full">
      <p className="text-[#626262] text-[16px] font-bold whitespace-pre-line">{title}</p>
      <p className="text-black text-2xl font-bold">{value}</p>
    </div>
    <div
      className={`h-[41px] w-[40px] flex justify-center items-center relative`}
    >
      {icon}
    </div>
  </div>
  );

  // Helper functions for Notification Table styling
  const getPriorityClass = (priority) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case "unread":
        return "text-blue-600";
      case "read":
        return "text-gray-500";
      default:
        return "text-gray-500";
    }
  };

  // Function to toggle switch state
  const ToggleSwitch = ({ enabled, setEnabled }) => (
    <label className="relative inline-flex items-center cursor-pointer ">
      <input
        type="checkbox"
        value=""
        className="sr-only peer"
        checked={enabled}
        onChange={() => setEnabled(!enabled)}
      />
      <div
        className="w-10 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full dark:bg-gray-700 
      after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border 
      after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 
      peer-checked:after:translate-x-[20px] peer-checked:bg-blue-600"
      ></div>
    </label>
  );

  return (
    <div className="min-h-screen bg-white p-6 font-poppins">
      {/* Header Section */}

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto ">
        {/* Notification Dashboard Card */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-8">
          <div className="flex items-center gap-4 mb-6 pb-4 border-gray-100">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <img
                src={Frame}
                alt="Notification Dashboard Icon"
                className="w-[30px] sm:w-[36px] md:w-[46px] h-[28px] sm:h-[34px] md:h-[43px]"
              />
            </div>
            <div>
              <h2 className="text-2xl font-[950]  text-gray-900 font-impact">
                Notification Dashboard
              </h2>
              <p className="text-xl text-gray-400">
                Manage and monitor all system notifications
              </p>
            </div>
          </div>

          {/* Summary Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <NotificationCard
              title={<><span>Total Notification</span><br /><span>Today</span></>}
              value={totalNotificationsToday}
              icon={<img src={bell} alt="Notification Icon" width={41} height={40} />}
              bgColor="bg-[#DCD0FF]"
              textColor="text-blue-700"
              bgicon="bg-purple-600"
            />
            <NotificationCard
              title="Unread Notification"
              value={unreadNotifications}
              icon={<img src={Group1} alt="Unread Icon" width={41} height={40} />}
              bgColor="bg-[#FFEBEB]"
              textColor="text-red-700"
              bgicon="bg-red-400"
            />
            <NotificationCard
              title="Most Active Category"
              value={mostActiveCategoryValue}
              icon={<img src={Group2} alt="Most Active Icon" width={41} height={40} />}
              bgColor="bg-[#DCFFF9]"
              textColor="text-green-700"
              bgicon="bg-teal-400"
            />
            <NotificationCard
              title="Critical Alerts"
              value={criticalAlerts}
              icon={<img src={Group3} alt="Critical Alerts Icon" width={41} height={40} />}
              bgColor="bg-[#FFEEDA]"
              textColor="text-yellow-700"
              bgicon="bg-orange-400"
            />
          </div>
        </div>

        {/* Notification Table Section */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
          <div className="mb-6 flex items-center justify-between">
            <div className="relative flex-grow max-w-sm">
              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-600"
              />
            </div>
            <button
              className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"
              onClick={() => setShowSettingsModal(true)} // Open settings modal
            >
              <Settings size={24}/>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider"
                  >
                    Time
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-center text-xs font-medium text-gray-500  tracking-wider"
                  >
                    Type
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-center text-xs font-medium text-gray-500  tracking-wider"
                  >
                    Message Summary
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-center text-xs font-medium text-gray-500  tracking-wider"
                  >
                    Priority
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-center text-xs font-medium text-gray-500  tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-center text-xs font-medium text-gray-500  tracking-wider"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentEntries.map((notification, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {notification.time}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-900">
                      {notification.type}
                    </td>
                    <td className="px-6 py-4 text-sm text-center relative text-gray-900">
                      {notification.summary}
                    </td>
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityClass(
                          notification.priority
                        )}`}
                      >
                        {notification.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                      <span
                        className={`inline-flex items-center gap-1 ${getStatusClass(
                          notification.status
                        )}`}
                      >
                        {notification.status === "Unread" && (
                          <EyeOff size={16} className="inline-block" />
                        )}{" "}
                        {notification.status === "Read" && (
                          <Eye size={16} className="inline-block" />
                        )}
                        {notification.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center relative text-sm font-medium">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          className="text-gray-500 hover:text-green-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
                          title="View Details"
                          onClick={() => handleViewDetails(notification)}
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          className="text-gray-500 hover:text-blue-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
                          title="Mark as Read"
                        >
                          <Check size={14} />
                        </button>
                        <button
                          className="text-gray-500 hover:text-red-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-2 text-sm">
            {/* Show Entries */}
            <div className="flex items-center space-x-2">
              <label htmlFor="entries" className="text-gray-600">
                Show
              </label>
              <select
                id="entries"
                className="border border-gray-300 rounded-md  py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={entriesPerPage}
                onChange={handleEntriesChange}
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
              <span className="text-gray-600">Entries</span>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-1 rounded-xl border border-gray-300 h-11 mt-2 mr-8 sm:mt-0 bg-white shadow-md">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-4 h-full text-sm border-transparent text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                 <React.Fragment key={i + 1}>
                <button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  className={`px-3 h-full text-sm border-transparent ${
                    currentPage === i + 1
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-blue-600 hover:bg-gray-100"
                  }`}
                >
                  {i + 1}
                </button>
               <div className="h-full border-l border-gray-300"></div>
                </React.Fragment>
              ))}

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-3 h-full text-sm border-transparent text-blue-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
        <p className="text-center text-[rgba(200,200,200,1)] mt-10 text-md font-[400]">
          © 2025 CRTD Technologies. All rights reserved.
        </p>
      </div>

      {/* Notification View Modal */}
      {showModal && selectedNotification && (
        <div className="fixed inset-0  bg-opacity-50 backdrop-brightness-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[450px]">
            {" "}
            {/* Removed p-6 here */}
            {/* Header section with its own padding */}
            <div className="px-6 pt-4 pb-2">
              {" "}
              {/* Added padding top/left/right/bottom */}
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900">
                  Notification View
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={28} strokeWidth={3} />
                </button>
              </div>
            </div>
            {/* Border line - now spans full width of the card */}
            <div className="border-b border-gray-400"></div>{" "}
            {/* Removed mb-6 here */}
            {/* Content section with its own padding */}
            <div className="px-6 py-4">
              {" "}
              {/* Added padding top/bottom/left/right */}
              <div className="grid grid-cols-2 gap-x-7 gap-y-5 text-sm text-gray-700">
                <div>
                  <label className="block text-gray-600 text-sm font-bold mb-1">
                    Time
                  </label>
                  <div className="w-full px-3 py-2 bg-gray-100 border-gray-100 rounded-md text-gray-400 font-medium pointer-events-none">
                    {selectedNotification.time}
                  </div>
                </div>
                <div>
                  <label className="block text-gray-600 text-sm font-bold mb-1">
                    Type
                  </label>
                  <div className="w-full px-3 py-2 bg-gray-100 border-gray-100 rounded-md text-gray-400 font-medium pointer-events-none">
                    {selectedNotification.type}
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="block text-gray-600 text-sm font-bold mb-1">
                    Message Summary
                  </label>
                  <div className="w-full px-3 py-2 bg-gray-100 border-gray-100 rounded-md text-gray-400 font-medium pointer-events-none">
                    {selectedNotification.summary}
                  </div>
                </div>
                <div>
                  <label className="block text-gray-600 text-sm font-bold mb-1">
                    Priority
                  </label>
                  <div className="w-full px-3 py-2 bg-gray-100 border-gray-100 rounded-md text-gray-400 font-medium pointer-events-none">
                    {selectedNotification.priority}
                  </div>
                </div>
                <div>
                  <label className="block text-gray-600 text-sm font-bold mb-1">
                    Status
                  </label>
                  <div className="w-full px-3 py-2 bg-gray-100 border-gray-100 rounded-md text-gray-400 font-medium pointer-events-none">
                    {selectedNotification.status}
                  </div>
                </div>
              </div>
            </div>
            {/* Footer (button) section with its own padding */}
            <div className="px-6 pb-6 pt-2">
              {" "}
              {/* Added padding bottom/left/right and reduced top padding slightly */}
              <div className="flex justify-end">
                <button
                  onClick={handleCloseModal}
                  className="px-4 py-1.5 border-2 border-gray-300 text-black font-bold rounded-md hover:bg-gray-300 transition-colors "
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notification Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-opacity-50 backdrop-brightness-50 flex items-center justify-center z-50">
          <div
            className="bg-white  rounded-2xl shadow-xl
             w-[937px] max-h-[90vh] overflow-y-auto" // Adjusted height and added max-h for responsiveness
          >
            {/* Modal Header */}
            <div className="px-6 pt-6 pb-4 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-900">
                Notification Categories
              </h3>
              
              <button
                onClick={() => setShowSettingsModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} strokeWidth={2} />
              </button>
            </div>
            <div className="w-full border-b border-gray-500 mb-4" />
            {/* Modal Content */}
            <div className="p-6 pt-0">
              {" "}
              {/* Removed top padding as it's handled by header */}
              {/* Notification Categories Section */}
              <div className="mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* User Activity */}
                  <div className="flex items-center justify-between p-4 bg-white rounded-sm border shadow-md border-gray-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img src={user} alt="User" />{/* Changed to User icon */}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-900">
                          User Activity
                        </p>
                        <p className="text-xs text-gray-500 whitespace-nowrap">
                          New user registrations, profile updates
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end w-1/2 space-y-2">
                      <ToggleSwitch
                        enabled={userActivityEnabled}
                        setEnabled={setUserActivityEnabled}
                      />
                      <select
                         className="p-0 border border-gray-300 rounded-md text-[10px] focus:ring-blue-500 focus:border-blue-500 w-24 h-5"
                        value={userActivityPriority}
                        onChange={(e) =>
                          setUserActivityPriority(e.target.value)
                        }
                      >
                        <option>Low Priority</option>
                        <option>Medium Priority</option>
                        <option>High Priority</option>
                      </select>
                    </div>
                  </div>

                  {/* Website Content Updates */}
                  <div className="flex items-center justify-between p-4 bg-white shadow-md rounded-sm border border-gray-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img src={website} alt="Website" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-900 whitespace-nowrap">
                          Website Content Updates
                        </p>
                        <p className="text-xs text-gray-500 whitespace-nowrap">
                          Content changes, page notifications
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end w-1/2 space-y-2">
                      <ToggleSwitch
                        enabled={websiteContentEnabled}
                        setEnabled={setWebsiteContentEnabled}
                      />
                      <select
                         className="p-0 border border-gray-300 rounded-md text-[10px] focus:ring-blue-500 focus:border-blue-500 w-24 h-5"
                        value={websiteContentPriority}
                        onChange={(e) =>
                          setWebsiteContentPriority(e.target.value)
                        }
                      >
                        <option>Low Priority</option>
                        <option>Medium Priority</option>
                        <option>High Priority</option>
                      </select>
                    </div>
                  </div>

                  {/* Payments */}
                  <div className="flex items-center justify-between p-4 bg-white shadow-md rounded-sm border border-gray-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img src={payment} alt="Payment" />{" "}
                        {/* Changed to CreditCard icon */}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-900">
                          Payments
                        </p>
                        <p className="text-xs text-gray-500 whitespace-nowrap">
                          Transactions and refund notifications
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end w-1/2 space-y-2">
                      <ToggleSwitch
                        enabled={paymentsEnabled}
                        setEnabled={setPaymentsEnabled}
                      />
                      <select
                        className="p-0 border border-gray-300 rounded-md text-[9px] focus:ring-blue-500 focus:border-blue-500 w-24 h-5"
                        value={paymentsPriority}
                        onChange={(e) => setPaymentsPriority(e.target.value)}
                      >
                        <option>Low Priority</option>
                        <option>Medium Priority</option>
                        <option>High Priority</option>
                      </select>
                    </div>
                  </div>

                  {/* Revenue Targets */}
                  <div className="flex items-center justify-between p-4 bg-white shadow-md rounded-sm border border-gray-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img src={revenue} alt="Revenue" /> {/* Changed to Target icon */}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-900">
                          Revenue Targets
                        </p>
                        <p className="text-xs text-gray-500 whitespace-nowrap">
                          Target achievements and reports
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end w-1/2 space-y-2">
                      <ToggleSwitch
                        enabled={revenueTargetsEnabled}
                        setEnabled={setRevenueTargetsEnabled}
                      />
                      <select
                         className="p-0 border border-gray-300 rounded-md text-[10px] focus:ring-blue-500 focus:border-blue-500 w-24 h-5"
                        value={revenueTargetsPriority}
                        onChange={(e) =>
                          setRevenueTargetsPriority(e.target.value)
                        }
                      >
                        <option>Low Priority</option>
                        <option>Medium Priority</option>
                        <option>High Priority</option>
                      </select>
                    </div>
                  </div>

                  {/* System Alerts */}
                  <div className="flex items-center justify-between p-4 bg-white shadow-md rounded-sm border border-gray-300 col-span-1">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img src={alert} alt="Alert Notification" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          System Alerts
                        </p>
                        <p className="text-xs text-gray-500 whitespace-nowrap">
                          System status, maintenance notifications
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end w-1/2 space-y-2">
                      <ToggleSwitch
                        enabled={systemAlertsEnabled}
                        setEnabled={setSystemAlertsEnabled}
                      />
                      <select
                         className="p-0 border  border-gray-300 rounded-md text-[10px] focus:ring-blue-500 focus:border-blue-500 w-24 h-5"
                        value={systemAlertsPriority}
                        onChange={(e) =>
                          setSystemAlertsPriority(e.target.value)
                        }
                      >
                        <option>Low Priority</option>
                        <option>Medium Priority</option>
                        <option>High Priority</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              {/* Notification Channels Section */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-4">
                  Notification Channels
                </h4>
                <div className="border-b border-gray-500 mb-5 w-[calc(100%+3rem)] -ml-6 my-2" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* In-App Notifications */}
                  <div className="col-span-1 p-4 bg-white rounded-sm border shadow-md border-gray-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                   <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <img src={bellnotification} alt="Toggle" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            In-App Notifications
                          </p>
                          <p className="text-xs text-gray-500">
                            Receive notifications directly in your dashboard
                          </p>
                        </div>
                      </div>
                      <ToggleSwitch
                        enabled={inAppNotificationsEnabled}
                        setEnabled={setInAppNotificationsEnabled}
                      />
                    </div>
                  </div>

                  {/* Email Notifications */}
                  <div className="col-span-1 p-4 bg-white rounded-md shadow-md border border-gray-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <img src={Email} alt="Toggle" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            Email Notifications
                          </p>
                          <p className="text-xs text-gray-500">
                            Get notification delivered to your email
                          </p>
                        </div>
                      </div>
                      <ToggleSwitch
                        enabled={emailNotificationsEnabled}
                        setEnabled={setEmailNotificationsEnabled}
                      />
                    </div>
                  </div>

                  {/* SMS Notifications */}
                  <div className="flex items-center justify-between p-4 bg-white rounded-sm shadow-md border border-gray-300 col-span-1">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <img src={sms} alt="Toggle" />
                        {/* Changed to Smartphone icon */}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          SMS Notifications
                        </p>
                        <p className="text-xs text-gray-500">
                          Receive instant alerts via SMS
                        </p>
                      </div>
                    </div>

                    <ToggleSwitch
                      enabled={smsNotificationsEnabled}
                      setEnabled={setSmsNotificationsEnabled}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationList;