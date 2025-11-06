import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import axiosInstance from "../../../config/axiosConfig";
import RoleCard from "./Rolecard";
import RolesTable from "./RolesTable"
import Cross from "../../assets/Dashboard/Cross.svg";
import check from "../../assets/Dashboard/check.svg";
import protector from "../../assets/Dashboard/protector.svg";
import person from "../../assets/Dashboard/person.svg";
import nopeople from "../../assets/Dashboard/nopeople.svg";
import shield from "../../assets/Dashboard/shield.svg";
import allusers from "../../assets/Dashboard/groupaddusers.svg"
import { Search } from "lucide-react";
import Rolenewuser from "./Rolenewuser";
import RoleAdminTable from "./RoleAdminTable";

function RolesPermissions() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isAuthorized, setIsAuthorized] = useState(false); // Track authorization status
  const [cardData, setCardData] = useState({
    totalAccounts: 0,
    activeAccounts: 0,
    inactiveAccounts: 0,
    superAdmins: 0,
    subAdmins: 0,
    expiredAccounts: 0
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'active', 'inactive', 'expired'

  // Check if user is admin (Super Admin) on component mount
  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");
    const subAdminToken = localStorage.getItem("subAdmintoken");
    
    // If user is sub-admin (not super admin), redirect to dashboard
    if (subAdminToken && !adminToken) {
      toast.error("Access denied. Only Super Admins can access Roles & Permissions.");
      navigate("/admin/dashboard", { replace: true });
      return;
    }
    
    // If no admin token at all, redirect to signin
    if (!adminToken) {
      toast.error("Please login as Super Admin to access this page.");
      navigate("/admin/signin", { replace: true });
      return;
    }
    
    // If we reach here, user is authorized
    setIsAuthorized(true);
  }, [navigate]);

  // Function to handle card clicks
  const handleCardClick = (filterType) => {
    setActiveFilter(filterType);
  };

  // Fetch card data from APIs
  const fetchCardData = async () => {
    try {
      setLoading(true);

      // Fetch all counts in parallel
      const [
        totalCountsResponse,
        activeCountResponse,
        inactiveCountResponse,
        expiredCountResponse
      ] = await Promise.all([
        axiosInstance.get("/api/rolesAndPermission/getTotalAdminCounts"),
        axiosInstance.get("/api/rolesAndPermission/activeSubAdminCount"),
        axiosInstance.get("/api/rolesAndPermission/inactiveSubAdminCount"),
        axiosInstance.get("/api/rolesAndPermission/expiredSubAdminCount")
      ]);

      if (totalCountsResponse.data.success) {
        setCardData(prev => ({
          ...prev,
          totalAccounts: totalCountsResponse.data.totalAdmins,
          superAdmins: totalCountsResponse.data.totalSuperAdmins,
          subAdmins: totalCountsResponse.data.totalSubAdmins
        }));
      }

      if (activeCountResponse.data.success) {
        setCardData(prev => ({
          ...prev,
          activeAccounts: activeCountResponse.data.activeSubAdminCount
        }));
      }

      if (inactiveCountResponse.data.success) {
        setCardData(prev => ({
          ...prev,
          inactiveAccounts: inactiveCountResponse.data.inactiveSubAdminCount
        }));
      }

      if (expiredCountResponse.data.success) {
        setCardData(prev => ({
          ...prev,
          expiredAccounts: expiredCountResponse.data.expiredSubAdminCount
        }));
      }

    } catch (error) {
      console.error("Error fetching card data:", error);
      toast.error("Failed to load dashboard statistics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only fetch data if user is authorized
    if (isAuthorized) {
      fetchCardData();
    }
  }, [refreshTrigger, isAuthorized]); // Refresh when new sub-admin is created or authorization changes

  // Don't render anything until authorization check is complete
  if (!isAuthorized) {
    return null; // or a loading spinner
  }

  const rolesCards = [
    {
      cardheading: "Total Accounts",
      totalnumber: loading ? "..." : cardData.totalAccounts,
      color: "bg-blue-50 border-blue-200",
      icon: person,
      textColor: "text-blue-700",
      desc: "Includes all users (Admins, Editors, Viewers).",
      filterType: 'all'
    },
    {
      cardheading: "Active Accounts",
      totalnumber: loading ? "..." : cardData.activeAccounts,
      color: "bg-green-50 border-green-200",
      icon: check,
      textColor: "text-green-700",
      desc: "Users currently active on the platform.",
      filterType: 'active'
    },
    {
      cardheading: "Inactive Accounts",
      totalnumber: loading ? "..." : cardData.inactiveAccounts,
      color: "bg-red-50 border-red-200",
      icon: Cross,
      textColor: "text-red-700",
      desc: "Users not currently active or temporarily disabled.",
      filterType: 'inactive'
    },
    {
      cardheading: "Super Admins",
      totalnumber: loading ? "..." : cardData.superAdmins,
      color: "bg-yellow-50 border-yellow-200",
      icon: protector,
      textColor: "text-yellow-700",
      desc: "Users with full platform access.",
      filterType: 'super'
    },
    {
      cardheading: "Sub Admins",
      totalnumber: loading ? "..." : cardData.subAdmins,
      color: "bg-orange-50 border-orange-200",
      icon: shield,
      textColor: "text-orange-700",
      desc: "Admins with limited access to module.",
      filterType: 'sub'
    },
    {
      cardheading: "Expired Accounts",
      totalnumber: loading ? "..." : cardData.expiredAccounts,
      color: "bg-gray-100 border-gray-200",
      icon: nopeople,
      textColor: "text-gray-700",
      desc: "Users whose access has passed the expiry date.",
      filterType: 'expired'
    },
  ];

  // Function to refresh both tables and cards
  const refreshAllData = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // Function to handle successful sub-admin creation
  const handleSubAdminCreated = () => {
    refreshAllData();
    toast.success("Sub-Admin created successfully! 🎉");
  };

  // Function to handle successful sub-admin deletion
  const handleSubAdminDeleted = () => {
    refreshAllData();
    // toast.success("Sub-Admin deleted successfully!");
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Function to handle errors from child component
  const handleError = (errorMessage) => {
    toast.error(errorMessage || "Failed to create Sub-Admin");
  };

  return (
    <>
      <section className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pr-22 pl-5 pt-4 mb-8">
          {rolesCards.map((card, index) => (
            <RoleCard
              key={index}
              {...card}
              onClick={() => handleCardClick(card.filterType)}
              isActive={activeFilter === card.filterType}
            />
          ))}
        </div>
        <img className="ml-4" src={allusers} alt="" />
        <div className="flex flex-wrap gap-7 ml-5 m-4">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search Sub-Admin..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 mt-0 ml-0 py-2 align-text-top cursor-pointer bg-blue-600 text-white rounded-md"
          >
            Add Sub-Admin
          </button>

          {isOpen && (
            <Rolenewuser
              setIsOpen={setIsOpen}
              refreshList={handleSubAdminCreated}
              onError={handleError}
            />
          )}
        </div>

        {/* Pass refreshTrigger to tables so they can refresh when needed */}
        <RolesTable
          refreshTrigger={refreshTrigger}
          onDeleteSuccess={handleSubAdminDeleted}
          onUpdateSuccess={refreshAllData}
          searchQuery={searchQuery}
          filterType={activeFilter}
        />
        <RoleAdminTable refreshTrigger={refreshTrigger} />
      </section>

      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26.2px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </>
  );
}

export default RolesPermissions;