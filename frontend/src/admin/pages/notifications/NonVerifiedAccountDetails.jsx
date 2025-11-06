import React, { useState, useEffect } from 'react';
import { Search, Mail, ChevronDown, ChevronUp, LogIn } from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa6";
import { nonVerifiedAccountsData, userStatusDistribution, filterOptions, formatNumber } from './dummyData';
import NonVerifiedAccountTableRow from './NonVerifiedAccountTableRow';
import Message from './Message';
import axiosInstance from '../../../config/axiosConfig';
import AccountCreated from "@/admin/pages/assets/AccountCreated.png";
import Education from "@/admin/pages/assets/vaadin_academy-cap.png";
import PersonalInfoPending from "@/admin/pages/assets/PersonalInfoPending.png";
import MembershipPending from "@/admin/pages/assets/streamline-freehand-color_time-hourglass-triangle.png";
import {toast} from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// Reusable tab button component
const TabButton = ({ active, onClick, icon, alt, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-200 flex-1 justify-center text-xl font-medium whitespace-nowrap
    ${active ? "bg-white text-blue-600 shadow-md border border-gray-200"
        : "text-black hover:text-gray-700 hover:bg-gray-50"}`}
  >
    <span className={`w-6 h-6 flex items-center justify-center ${active ? "text-blue-600" : "text-black"}`}>
      {icon}
    </span>
    {label}
  </button>
);


const NonVerifiedAccountDetails = ({ userData, onBack, initialStatus = 'All Status', totalUnverifiedUsers }) => {
  const [activeTab, setActiveTab] = useState('email');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('College States');
  const [selectedYear, setSelectedYear] = useState('All Year');
  const [selectedbirthState, setSelectedbirthState] = useState('All States');
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState("5");

  const [originalData, setOriginalData] = useState([])


  const [accountCreated, setaccountCreated] = useState("")
  const [educationInfoPending, seteducationInfoPending] = useState("")
  const [membershipPending, setmembershipPending] = useState("")
  const [personalInfoPending, setpersonalInfoPending] = useState("")

  const [user, setUser] = useState({ name: '', email: '' });

  const [totalPagesval, setTotalPagesval] = useState()

  const [selectAll, setSelectAll] = useState(false); // Add state to manage the "select all" checkbox

  console.log(selectedStatus);
  console.log(filteredData);


  useEffect(() => {
    console.log("🔔 Notification mounted", userData);

    const getVerifiedAndUnverifiedDist = async () => {
      try {

        const resvalue = await axiosInstance.get("/api/emailWhatsappNotification/getUserStateDistributations");

        console.log(resvalue);

        console.log(resvalue);


        setaccountCreated(resvalue.data.data.membershipDone || 0);
        seteducationInfoPending(resvalue.data.data.educationInfoPending || 0)
        setmembershipPending(resvalue.data.data.membershipPending || 0)
        setpersonalInfoPending(resvalue.data.data.personalInfoPending || 0)


      } catch (error) {
        console.error("Error fetching references:", error);
      }
    }

    getVerifiedAndUnverifiedDist()



  }, [userData, currentPage]);




  // Shared utility functions
  const getStatusBadge = (status) => {
    const statusConfig = {
      // 'Account Created': { bg: 'bg-blue-100', text: 'text-blue-800', icon: <AccountCreated size={18} className="text-[#006DFF]" /> },
      'Personal Info Pending': { bg: 'bg-orange-100', text: 'text-orange-800', icon: <PersonalInfoPending size={20} className="text-[#FF9200]" /> },
      'Education Info Pending': { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: <Education size={24} className="text-[#857A00]" /> },
      'Membership Pending': { bg: 'bg-purple-100', text: 'text-purple-800', icon: <MembershipPending size={20} className="text-[#7A00FF]" /> },
    };

    const config = statusConfig[status] || { bg: 'bg-gray-100', text: 'text-gray-600', icon: null };

    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.icon}
        {status}
      </span>
    );
  };

  const getStatusColor = (status) => {
    const statusColors = {
      // 'Account Created': 'text-blue-600',
      'Personal Info Pending': 'text-orange-600',
      'Education Info Pending': 'text-yellow-600',
      'Membership Pending': 'text-purple-600'
    };
    return statusColors[status] || 'text-gray-600';
  };

  const getActionIcon = (action) => {
    return action === "email" ? (
      <Mail size={16} />
    ) : (
      <FaWhatsapp size={16} />
    );
  };

  const getActionColor = (action) => {
    return action === 'email' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700';
  };

  const getActionText = (action) => {
    return action === 'email' ? 'Send Email' : 'Send WhatsApp';
  };

  useEffect(() => {
    // Get user info from localStorage
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser({
        name: storedUser.username || 'User',
        email: storedUser.email || 'user@example.com',
      });
    }
  }, [userData]);

  // Filter data based on search and filter criteria
  useEffect(() => {
    const data = async () => {
      try {
        // const adminToken = localStorage.getItem("adminToken");
          // const subAdminToken = localStorage.getItem("subAdmintoken");

          // Pick whichever token is available
          // const token = adminToken || subAdminToken;

      
          

          const userdata = await axiosInstance.get(
            `/api/emailWhatsappNotification/getAllStudentEducationDetails?page=${currentPage}&limit=${itemsPerPage}&search=${searchTerm}&stat=${selectedStatus}`,
            // {
            //   headers: {
            //     Authorization: token ? `Bearer ${token}` : "", // send token if exists
            //   },
            // }
          );

        console.log("aade", userdata);



        const finalData = userdata.data.data.map((obj) => ({
          action: "email",   // 👈 added field
          ...obj             // keep rest of the object as is
        }));




        setOriginalData(finalData)

        let filtered = finalData;

        if (activeTab === 'email') {
          filtered = filtered.filter(item => item.action === 'email');
        } else if (activeTab === 'whatsapp') {
          filtered = filtered.filter(item => item.action === 'whatsapp');
        }


        if (searchTerm) {
          filtered = filtered.filter(item =>
            item.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.email.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }

        if (selectedState !== 'All States' && selectedState !== 'College States') {
          filtered = filtered.filter(item => item.state === selectedState);
        }

        if (selectedYear !== 'All Year') {
          filtered = filtered.filter(item => item.passing === selectedYear);
        }

        if (selectedbirthState !== 'All States') {
          filtered = filtered.filter(item => item.birthPlace === selectedbirthState);
        }


        // filtered = filtered.filter(item => item.status !== "Account Created");

        setFilteredData(filtered);


        console.log(filtered);

        setTotalPagesval(userdata.data.totalPages)


      } catch (error) {
        console.log(error);

      }
    }
    data()

  }, [searchTerm, selectedState,selectedbirthState, selectedYear, selectedStatus, activeTab, currentPage, itemsPerPage]);

  // Handle search input change and reset to page 1
  const handleSearchChange = (e) => {
    const newSearchTerm = e.target.value;
    setSearchTerm(newSearchTerm);

    // Reset to page 1 when searching
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  };

  // Handle filter changes and reset to page 1
  const handleFilterChange = (filterType, value) => {
    switch (filterType) {
      case 'state':
        setSelectedState(value);
        break;
      case 'year':
        setSelectedYear(value);
        break;
      case 'bstate':
        setSelectedbirthState(value);
        break;
      default:
        break;
    }

    // Reset to page 1 when changing filters
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  };







  // Calculate status distribution based on current filters

  const handleSendNotification = (id) => {
    console.log(`Sending notification to user ${id}`);
    // Add your notification sending logic here
  };

  const DropdownWithRotatingIcon = ({ value, onChange, options, className = '', minWidth = '160px' }) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
      <div className={`relative flex-1  min-w-[${minWidth}]`}>
        <select
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full cursor-pointer px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-[Poppins] font-normal text-[13px] leading-[25px] appearance-none ${className}`}
        >
          {options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 transition-transform duration-200 ease-in-out">
          <ChevronDown
            size={19}
            className={`${isFocused ? 'rotate-180' : 'rotate-0'} transition-transform duration-200`}
          />
        </div>
      </div>
    );
  };

  // Pagination
  const currentItems = filteredData;
  const totalPages = totalPagesval;
  const paginate = (pageNumber) => setCurrentPage(pageNumber);


  // Function to handle "select all" checkbox change
  const handleSelectAll = () => {
    setSelectAll(!selectAll);
    // Update all items' selected state
    setFilteredData((prevData) =>
      prevData.map((item) => ({ ...item, selected: !selectAll }))
    );
  };

  // Function to handle individual checkbox selection
  const handleSelect = (id, isSelected) => {
    setFilteredData((prevData) =>
      prevData.map((item) =>
        item.id === id ? { ...item, selected: isSelected } : item
      )
    );
  };


  return (
    <div className="w-full py-2 h-full bg-grey-50 flex-1 ">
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
      {/* Back Button and Non-Verified Account Section */}
      <div className="w-full max-w-8xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-black font-bold transition-colors hover:bg-gray-200 bg-[#F3F4F6] h-10 sm:h-[41px] px-3 sm:px-4 rounded-md sm:rounded-[8px] w-fit"
          >
            <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M0.939623 9.0599C0.658722 8.77865 0.500942 8.3974 0.500942 7.9999C0.500942 7.6024 0.658722 7.22115 0.939623 6.9399L6.59562 1.2819C6.87702 1.00064 7.25862 0.84268 7.65648 0.842773C8.05433 0.842867 8.43586 1.00101 8.71712 1.2824C8.99838 1.56379 9.15634 1.9454 9.15625 2.34325C9.15616 2.74111 8.99802 3.12264 8.71662 3.4039L4.12062 7.9999L8.71662 12.5959C8.99 12.8787 9.14137 13.2575 9.13814 13.6508C9.13491 14.0441 8.97733 14.4204 8.69935 14.6986C8.42137 14.9769 8.04522 15.1348 7.65193 15.1384C7.25863 15.142 6.87965 14.991 6.59662 14.7179L0.938622 9.0609L0.939623 9.0599Z" fill="black" />
            </svg>
            <span className="text-sm sm:text-base cursor-pointer">Back</span>
          </button>

          <div className="flex flex-col">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">Non-Verified Accounts</h2>
            <div
              className="text-gray-400 text-sm sm:text-base"
              style={{
                fontFamily: 'Poppins',
                fontWeight: 600,
                lineHeight: '100%',
                letterSpacing: '0%',
              }}
            >
              {totalUnverifiedUsers} users found
            </div>
          </div>
        </div>
      </div>

      {/* User Status Distribution */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-[20px] w-full max-w-screen-2xl mx-auto p-4 sm:p-6 lg:p-8 mb-9">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
          <h2 className="text-xl sm:text-2xl font-medium text-gray-900">User Status Distribution</h2>
          {/* {selectedStatus !== 'All Status' && ( */}
            <button
              onClick={() =>{ setSelectedStatus('All Status'); setSelectedState("College States"); setSelectedYear("All Year"); setSelectedbirthState("All States")}} 
              className="px-4 py-2 cursor-pointer  text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Show All
            </button>
          {/* )} */}
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-4 w-full overflow-auto">
          {/* Status Cards */}
          {[
            // {
            //   label: 'Account Created',
            //   color: '#006DFF',
            //   bg: '#dbeafe',
            //   textColor: 'text-blue-600',
            //   value: accountCreated,
            //   icon: <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            //     <path d="M19.0132 12.9999L15.1673 9.15409L16.7111 7.63742L19.0132 9.9395L23.6173 5.33534L25.134 6.87909L19.0132 12.9999ZM9.75065 12.9999C8.55898 12.9999 7.53885 12.5756 6.69023 11.727C5.84162 10.8784 5.41732 9.85825 5.41732 8.66659C5.41732 7.47492 5.84162 6.45478 6.69023 5.60617C7.53885 4.75756 8.55898 4.33325 9.75065 4.33325C10.9423 4.33325 11.9625 4.75756 12.8111 5.60617C13.6597 6.45478 14.084 7.47492 14.084 8.66659C14.084 9.85825 13.6597 10.8784 12.8111 11.727C11.9625 12.5756 10.9423 12.9999 9.75065 12.9999ZM1.08398 21.6666V18.6333C1.08398 18.0194 1.24215 17.4553 1.55848 16.9411C1.87482 16.4269 2.29443 16.034 2.81732 15.7624C3.93676 15.2027 5.07426 14.7831 6.22982 14.5036C7.38537 14.2241 8.55898 14.084 9.75065 14.0833C10.9423 14.0825 12.1159 14.2226 13.2715 14.5036C14.427 14.7845 15.5645 15.2041 16.684 15.7624C17.2076 16.0333 17.6276 16.4261 17.9439 16.9411C18.2602 17.456 18.418 18.0201 18.4173 18.6333V21.6666H1.08398Z" fill="#006DFF" />
            //   </svg>,
            //   // filter: 'invert(70%) sepia(100%) saturate(2370%) hue-rotate(210deg) brightness(94%) contrast(91%)',
            // },
            {
              label: 'Personal Info Pending',
              color: '#FF9200',
              bg: '#ffedd5',
              textColor: 'text-orange-600',
              value: personalInfoPending,
              icon: <svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.5007 21.8334C16.0753 21.8334 16.6264 21.6051 17.0327 21.1988C17.439 20.7925 17.6673 20.2414 17.6673 19.6667V6.66675L11.1673 0.166748H2.50065C1.92602 0.166748 1.37492 0.395021 0.968586 0.80135C0.562257 1.20768 0.333984 1.75878 0.333984 2.33341V19.6667C0.333984 20.2414 0.562257 20.7925 0.968586 21.1988C1.37492 21.6051 1.92602 21.8334 2.50065 21.8334H15.5007ZM10.084 2.33341L15.5007 7.75008H10.084V2.33341ZM3.58398 6.66675H6.83398V8.83341H3.58398V6.66675ZM3.58398 11.0001H14.4173V13.1667H3.58398V11.0001ZM3.58398 15.3334H14.4173V17.5001H3.58398V15.3334Z" fill="#FF9200" />
              </svg>
              ,
              // filter: 'invert(56%) sepia(97%) saturate(1147%) hue-rotate(1deg) brightness(94%) contrast(94%)',
            },
            {
              label: 'Education Info Pending',
              color: '#FFED29',
              bg: '#fef9c3',
              textColor: 'text-yellow-600',
              value: educationInfoPending,
              icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_15634_7046)">
                  <path d="M18.8625 15.9875C19.0213 15.8638 19.1479 15.7036 19.2316 15.5205C19.3152 15.3374 19.3533 15.1367 19.3428 14.9357C19.3322 14.7347 19.2733 14.5392 19.1709 14.3658C19.0686 14.1924 18.9259 14.0464 18.755 13.94L18.75 6.6625L17.5 7.5V13.9375C17.3308 14.0436 17.1895 14.1888 17.088 14.3607C16.9864 14.5327 16.9275 14.7265 16.9163 14.9259C16.905 15.1253 16.9417 15.3245 17.0232 15.5068C17.1048 15.6891 17.2288 15.8492 17.385 15.9738L16.9125 16.6012C16.4923 17.1359 16.2595 17.7938 16.25 18.4738V20.0012H17.2687C17.5135 20.0012 17.7512 19.9196 17.9443 19.7693C18.1375 19.6189 18.2749 19.4085 18.335 19.1712L18.7487 17.5013V20.0012H19.9987V18.4888C19.9879 17.8056 19.7534 17.1447 19.3312 16.6075L18.8625 15.9875ZM10 0L0 5L10 11.25L20 5L10 0Z" fill="#857A00" />
                  <path d="M10 12.5L3.75 8.33752V10.475C3.75 11.6125 7.425 15 10 15C12.575 15 16.25 11.6125 16.25 10.475V8.33752L10 12.5Z" fill="#857A00" />
                </g>
                <defs>
                  <clipPath id="clip0_15634_7046">
                    <rect width="20" height="20" fill="white" />
                  </clipPath>
                </defs>
              </svg>,
              // filter: 'invert(7%) sepia(54%) saturate(716%) hue-rotate(1deg) brightness(105%) contrast(101%)',
            },
            {
              label: 'Membership Pending',
              color: '#7c3aed',
              bg: '#ede9fe',
              textColor: 'text-purple-600',
              value: membershipPending,
              icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_15634_9287)">
                  <path d="M10.7738 22.098C11.4973 20.9266 12.5791 20.0197 13.8588 19.512C14.7388 19.089 15.6588 18.754 16.6048 18.513C17.7048 18.15 18.8518 17.948 20.0098 17.914C20.4498 17.844 20.4098 17.265 19.8898 17.225C18.7377 17.0752 17.5682 17.1293 16.4348 17.385C15.7788 17.5116 15.1398 17.6983 14.5178 17.945C13.889 18.1928 13.2869 18.5037 12.7208 18.873C11.486 19.5829 10.5126 20.6717 9.94484 21.978C9.80484 22.498 10.5638 22.458 10.7738 22.098Z" fill="#7A00FF" />
                  <path d="M18.4626 14.2501C16.4226 13.4329 14.265 12.9475 12.0716 12.8121V12.7621C12.9993 10.8225 13.7899 8.82026 14.4376 6.77009C15.013 5.18636 14.9916 3.44723 14.3776 1.87809C13.9186 0.93809 14.1776 0.93809 13.7286 0.52909C13.2494 0.139387 12.6366 -0.0469431 12.0216 0.0100896C11.3068 0.0677151 10.6022 0.215556 9.92457 0.45009C8.61044 0.93174 7.35697 1.56502 6.18957 2.33709C5.01299 3.05253 3.89753 3.86396 2.85457 4.76309C2.79339 4.82803 2.75933 4.91387 2.75933 5.00309C2.75933 5.0923 2.79339 5.17815 2.85457 5.24309C2.9183 5.3066 3.0046 5.34226 3.09457 5.34226C3.18454 5.34226 3.27084 5.3066 3.33457 5.24309C4.37413 4.43512 5.47589 3.71053 6.62957 3.07609C7.75351 2.39814 8.95346 1.85506 10.2046 1.45809C10.8139 1.26977 11.4445 1.1589 12.0816 1.12809C12.3946 1.10109 12.7076 1.19009 12.9606 1.37809C13.0206 1.37809 12.9606 1.50809 12.9606 1.57809C12.9199 1.70542 12.8632 1.82542 12.7906 1.93809C12.6351 2.16503 12.4612 2.37876 12.2706 2.57709C11.244 3.35385 10.1235 3.99794 8.93557 4.49409C6.44957 5.69209 3.59357 6.89009 3.46357 6.92009C3.26242 6.96385 3.05915 6.99723 2.85457 7.02009H2.50457C2.42457 7.02009 2.50457 6.79009 2.58457 6.54009C2.60111 6.50407 2.61035 6.46513 2.61176 6.42552C2.61316 6.38591 2.60671 6.34642 2.59276 6.30932C2.57881 6.27222 2.55765 6.23825 2.5305 6.20937C2.50335 6.1805 2.47074 6.15729 2.43457 6.14109C2.39855 6.12455 2.35961 6.11531 2.32 6.1139C2.28039 6.1125 2.2409 6.11895 2.2038 6.1329C2.1667 6.14685 2.13273 6.16801 2.10385 6.19516C2.07498 6.22231 2.05177 6.25492 2.03557 6.29109C1.90186 6.54697 1.83203 6.83139 1.83203 7.12009C1.83203 7.40879 1.90186 7.69321 2.03557 7.94909C2.70204 9.35326 3.77786 10.5229 5.12157 11.3041C6.88542 12.3688 8.8115 13.138 10.8236 13.5811C9.69336 15.5848 8.85586 17.74 8.33657 19.9811C8.02657 21.5291 8.16657 22.8671 8.84657 23.5161C9.09757 23.7066 9.3839 23.8453 9.68894 23.9243C9.99398 24.0033 10.3117 24.0209 10.6236 23.9761C12.5758 23.6979 14.4707 23.1077 16.2356 22.2281C18.0198 21.4449 19.6972 20.4382 21.2276 19.2321C21.9476 18.5831 22.2266 17.9541 22.1576 17.5551C21.9376 16.3371 20.5396 15.1181 18.4626 14.2501ZM5.53957 10.6651C4.29411 9.97816 3.2822 8.93491 2.63357 7.66909C2.94024 7.70442 3.2469 7.70442 3.55357 7.66909C5.86048 6.91372 8.12104 6.02352 10.3236 5.00309C11.3255 4.59018 12.261 4.03148 13.0996 3.34509C13.3936 3.04809 13.6456 2.71209 13.8496 2.34709C14.2136 3.34209 14.2726 4.42309 14.0186 5.45209C13.387 7.82878 12.4893 10.1266 11.3426 12.3021C11.2726 12.4621 11.2126 12.6021 11.1726 12.7221C9.19443 12.3525 7.29027 11.6574 5.53957 10.6651ZM20.2796 18.5131C18.4901 19.8329 16.5363 20.914 14.4676 21.7291C13.2934 22.2351 12.0636 22.6003 10.8036 22.8171C10.4067 22.9218 9.98552 22.8829 9.61457 22.7071C9.29457 22.5271 9.26457 22.0381 9.24457 21.5391C9.25214 20.7428 9.36307 19.9508 9.57457 19.1831C10.0442 17.3797 10.7141 15.6346 11.5716 13.9801L11.7216 13.7101C13.8866 13.8651 16.0116 14.3701 18.0126 15.2081C19.1849 15.5915 20.1988 16.3494 20.8986 17.3651C21.0086 17.4551 21.0886 17.8551 20.2786 18.5131" fill="#3E0082" />
                </g>
                <defs>
                  <clipPath id="clip0_15634_9287">
                    <rect width="24" height="24" fill="white" />
                  </clipPath>
                </defs>
              </svg>,
              // filter: 'invert(52%) sepia(84%) saturate(8352%) hue-rotate(256deg) brightness(99%) contrast(200%)',
            },
          ]
            .map((status) => {
              const isSelected = selectedStatus === status.label;


              return (
                <div key={status.label} className="flex flex-col items-center gap-3 w-auto max-w-sm mx-auto">
                  <div
                    className="flex items-center gap-3 rounded-xl cursor-pointer transition-colors px-4 py-8 w-full h-[53px]"
                    style={{
                      height: '52px',
                      backgroundColor: isSelected ? status.color : status.bg,
                    }}
                    onClick={() => {
                      setCurrentPage(1)
                      setSelectedStatus(status.label)
                    }}
                  >
                    <div style={{ filter: isSelected ? 'brightness(0) invert(1)' : status.filter }}>
                      {status.icon}
                    </div>

                    <span className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-black'}`}>
                      {status.value.toLocaleString()}
                    </span>
                  </div>
                  <div className={`font-poppins font-medium text-[16px] text-center ${isSelected ? status.textColor : 'text-gray-600'}`}>
                    {status.label}
                  </div>

                </div>
              );
            })}
        </div>

      </div>


      {/* Search and Filter Section */}
      {activeTab !== 'template' && (
        <div className="bg-white border border-gray-200 shadow-sm rounded-[20px] w-full max-w-screen-2xl mx-auto p-4 sm:p-6 mb-9">
          <div className="w-full">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center flex-wrap">
              {/* Search Input */}
              <div className="relative w-full sm:max-w-md lg:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by name/email..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="text-[13px] w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Filter Dropdowns */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:flex-1 ">
                {/* State Dropdown */}
                 <DropdownWithRotatingIcon
                  value={selectedbirthState}
                  onChange={(e) => handleFilterChange('bstate', e.target.value)}
                  options={filterOptions.bstates}
                  minWidth="120px"
                />
                

                {/* Year Dropdown */}
                <DropdownWithRotatingIcon
                  value={selectedYear}
                  onChange={(e) => handleFilterChange('year', e.target.value)}
                  options={filterOptions.years}
                />

                {/* college Dropdown */}
                <DropdownWithRotatingIcon
                  value={selectedState}
                  onChange={(e) => handleFilterChange('state', e.target.value)}
                  options={filterOptions.states}
                />
               
              </div>

              {/* Filter Summary */}
              <div className="flex items-center gap-2 text-sm whitespace-nowrap mt-2 lg:mt-0">
                <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.99915 9V16.88C10.0392 17.18 9.93915 17.5 9.70915 17.71C9.61664 17.8027 9.50675 17.8762 9.38578 17.9264C9.2648 17.9766 9.13512 18.0024 9.00415 18.0024C8.87319 18.0024 8.7435 17.9766 8.62253 17.9264C8.50156 17.8762 8.39167 17.8027 8.29915 17.71L6.28915 15.7C6.18015 15.5933 6.09727 15.4629 6.04696 15.319C5.99666 15.175 5.9803 15.0213 5.99915 14.87V9H5.96915L0.209155 1.62C0.0467627 1.41153 -0.0265117 1.14726 0.00534243 0.88493C0.0371966 0.622602 0.171589 0.383546 0.379155 0.22C0.569155 0.08 0.779155 0 0.999155 0H14.9992C15.2192 0 15.4292 0.08 15.6192 0.22C15.8267 0.383546 15.9611 0.622602 15.993 0.88493C16.0248 1.14726 15.9515 1.41153 15.7892 1.62L10.0292 9H9.99915Z" fill="#777474db" />
                </svg>
                <span className='text-[#777474]'>{filteredData.length} selected</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Data Table Section */}

      <div className="bg-white border border-gray-200 shadow-sm mb-2 rounded-[20px] w-full max-w-screen-xl mx-auto overflow-hidden">


        <div className="w-full bg-white">
          {activeTab === "template" ? (
            <Message />
          ) : (
            <>
              {/* Data Table */}
              <div className="overflow-x-auto w-full">
                <table className="min-w-full divide-y divide-gray-200 text-sm ">
                  <thead className="bg-gray-100">
                    <tr className="rounded-t-[20px]">
                      {[
                        { label: "S. No.", checkbox: true, width: "75px", minWidth: "80px" },
                        { label: "Full Name", minWidth: "150px" },
                        { label: "Email ID", minWidth: "150px" },
                        { label: "Whatsapp", minWidth: "50px" },
                        { label: "Passing Year", width: "80px" },
                        { label: "Birth Place", minWidth: "50px" },
                        { label: "College State", minWidth: "100px" },
                        { label: "Status", minWidth: "100px", pl: "4" },
                        { label: "Next step", minWidth: "80px" },
                        { label: "Message via", minWidth: "80px" },
                      ].map((col, i) => (
                        <th
                          key={i}
                          className={`text-left tracking-wider font-semibold text-xs text-black-600 whitespace-normal break-words leading-tight 
                            ${col.minWidth ? `min-w-[${col.minWidth}]` : ""
                            } ${col.width ? `w-[${col.width}]` : ""}`}
                        >
                          <div className="pl-2 sm:pl-3 py-5 flex items-center gap-3">
                            {/* {col.checkbox && (
                              <input
                                type="checkbox"
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                checked={selectAll}
                                onChange={handleSelectAll}
                              />
                            )} */}
                            <span className={`break-words leading-tight ${col.pl ? `pl-${col.pl}` : ""}`}>
                              {col.label.includes("\n")
                                ? col.label.split("\n").map((line, idx) => (
                                  <div key={idx}>{line}</div>
                                ))
                                : col.label}
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentItems.map((item, index) => (
                      <NonVerifiedAccountTableRow
                        key={item.id}
                        item={{ ...item, onSelect: handleSelect }}
                        index={index}
                        indexOfFirstItem={(currentPage - 1) * itemsPerPage}
                        onSendNotification={handleSendNotification}
                        getStatusBadge={getStatusBadge}
                        getStatusColor={getStatusColor}
                        getActionIcon={getActionIcon}
                        getActionColor={getActionColor}
                        getActionText={getActionText}

                      />
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {itemsPerPage && (
                <div className="px-2 sm:px-4 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">



                  <div className="flex items-center gap-2 text-sm">
                    <span>Show</span>
                    <select
                      className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
                      value={itemsPerPage}
                      onChange={(e) => setItemsPerPage(Number(e.target.value))
                      }

                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                    </select>
                    <span>Entries</span>
                  </div>




                  <div className="flex  justify-center items-center border border-[#BCBCBC] rounded-xl h-9">
                    {/* Previous */}
                    <button
                      onClick={() => paginate(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="cursor-pointer px-4 h-full text-sm border-transparent hover:bg-gray-100 disabled:text-gray-400  disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>

                    {/* Page Numbers */}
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
                            onClick={() => paginate(page)}
                            className={`px-3 h-full text-sm cursor-pointer border-transparent ${currentPage === page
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

                    {/* Next */}
                    <button
                      onClick={() => paginate(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="cursor-pointer disabled:text-gray-400 px-4 h-full text-sm border-transparent hover:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {/* <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p> */}
    </div>

  );
};

export default NonVerifiedAccountDetails;
