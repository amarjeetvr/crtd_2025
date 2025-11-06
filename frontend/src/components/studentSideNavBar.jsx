import React, { useEffect, useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
// import axios from 'axios';
import api from "../utils/axiosInstance";
import dashboardIcon from '../assets/dashboardicon.svg';
import userIcon from '../assets/usericon.svg';
import educationIcon from '../assets/eductioninfoicon3.svg';
import jobIcon from '../assets/jobicon.svg';
import careerIcon from '../assets/careericon.svg';
import settingsIcon from '../assets/settingicon.svg';

const CareerGuidanceNavbar = ({ activeTab }) => {
  const location = useLocation();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: '', email: '', mobile: '' });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  useEffect(() => {
    const unlockValue = JSON.parse(localStorage.getItem('unlock'));
    if (unlockValue === true) {
      setIsUnlocked(true);
    }
  }, []);

  useEffect(() => {
    const forceSidebarUpdate = async () => {
      try {
        // const token = localStorage.getItem("token");
        // if (token) {
          const response = await api.get("/api/personalDetails/getStudentProfile");
          // , {
          //   headers: { Authorization: `Bearer ${token}` },
          // });

          if (response.data && response.data.student) {
            const student = response.data.student;
            const user = student.user || {};
            const updatedName = user.fullName || student.fullName;

            if (updatedName) {
              const storedUser = JSON.parse(localStorage.getItem('user')) || {};
              storedUser.fullName = updatedName;
              localStorage.setItem('user', JSON.stringify(storedUser));
              setUser(prevUser => ({ ...prevUser, name: updatedName }));
            }
          }
        // }
      } catch (error) {
        console.error("Error fetching updated user name:", error);
      }
    };

    window.addEventListener('forceSidebarUpdate', forceSidebarUpdate);
    return () => {
      window.removeEventListener('forceSidebarUpdate', forceSidebarUpdate);
    };
  }, []);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      const initialName = storedUser.fullName || storedUser.username || 'User';
      setUser({
        name: initialName,
        email: storedUser.email || 'user@example.com',
        mobile: storedUser.phone || 'userPhoneNumber',
      });
    }
  }, []);

  useEffect(() => {
    const fetchMembershipStatus = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        // const token = localStorage.getItem("token");

        if (user?.email) {
          const res = await api.get(`/api/user/membership?email=${user.email}`);
          // , {
          //   headers: { Authorization: `Bearer ${token}` },
          // });

          const status = res?.data?.membershipStatus;
          const msId = res?.data?.msId;
          const createdAt = res?.data?.createdAt;

          if (status === "active" && msId) {
            localStorage.setItem("membershipStatus", JSON.stringify({
              status: "active",
              msId,
              createdAt: createdAt || new Date().toISOString()
            }));
          } else {
            localStorage.setItem("membershipStatus", JSON.stringify({ status: "inactive" }));
          }
        } else {
          localStorage.setItem("membershipStatus", JSON.stringify({ status: "inactive" }));
        }
      } catch (error) {
        console.error("Failed to fetch membership:", error);
        localStorage.setItem("membershipStatus", JSON.stringify({ status: "inactive" }));
      }
    };

    fetchMembershipStatus();
  }, []);

  const menuItems = [
    { icon: dashboardIcon, label: 'DashBoard', route: '/dashboard' },
    { icon: userIcon, label: 'Personal details', route: '/personal-details' },
    { icon: educationIcon, label: 'Educational Info', route: '/educational-info' },
    { icon: jobIcon, label: 'Job Board', route: '/job-board' },
    { icon: careerIcon, label: 'Career Guidance', route: '/careerGuidance' },
    { icon: settingsIcon, label: 'Settings', route: '/accountsetting' },
  ];

  const handleNavigation = (route, isLocked, isComplete, label) => {
    const membership = JSON.parse(localStorage.getItem("membershipStatus"));
    const hasActiveMembership = membership?.status === "active";

    if (isLocked && !hasActiveMembership) return;

    requestAnimationFrame(() => {
      // New condition for personal details
      if (label === 'Personal details') {
        if (isComplete) {
          navigate('/personal-details');
        } else {
          navigate('/confirmprofile');
        }
      } else if (route === '/dashboard') {
        if (membership?.status === "active") {
          navigate("/payment-done");
        } else {
          navigate("/dashboard");
        }
      } else {
        navigate(route);
      }

      setIsMobileMenuOpen(false);

      setTimeout(() => {
        const sidebar = document.querySelector('[data-sidebar]');
        if (sidebar) {
          sidebar.style.willChange = 'auto';
        }
      }, 100);
    });
  };

  const renderMenuItems = () =>
    menuItems.map((item) => {
      let currentPath = location.pathname;
      const membership = JSON.parse(localStorage.getItem("membershipStatus"));
      let isActive = currentPath === item.route;
      if (item.route === '/dashboard' && membership?.status === "active" && currentPath === '/payment-done') {
        isActive = true;
      }

      if (activeTab) {
        if ((activeTab === 'careerGuidance' && item.label === 'Career Guidance') ||
          (activeTab === 'requestNewGuidance' && item.label === 'Career Guidance')) {
          isActive = true;
        } else if (activeTab === 'dashboard' && item.label === 'DashBoard') {
          isActive = true;
        } else if (activeTab === 'personalDetails' && item.label === 'Personal details') {
          isActive = true;
        } else if (activeTab === 'educationalInfo' && item.label === 'Educational Info') {
          isActive = true;
        } else if (activeTab === 'jobBoard' && item.label === 'Job Board') {
          isActive = true;
        } else if (activeTab === 'settings' && item.label === 'Settings') {
          isActive = true;
        }
      }

      const isUnlocked = JSON.parse(localStorage.getItem('unlock')) === true;
      const isLocked = !isUnlocked && ['Job Board', 'Career Guidance'].includes(item.label);

      let isComplete = false;
      let isPending = false;

      if (item.label === 'Personal details') {
        const personal = JSON.parse(localStorage.getItem('personalDetails'));
        const requiredFields = ['fullName', 'dob', 'fathersName', 'phoneNumber', 'city'];
        let allFilled = true;

        if (!personal) {
          allFilled = false;
        } else {
          for (const field of requiredFields) {
            const value = personal[field];
            if (typeof value !== 'string' || !value?.trim() ||
              value.trim().toLowerCase() === 'undefined' ||
              value.trim().toLowerCase() === 'null') {
              allFilled = false;
              break;
            }
          }
        }

        if (!allFilled) {
          isComplete = false;
          isPending = true;
        } else {
          isComplete = true;
          isPending = false;
        }
      } else if (item.label === 'Educational Info') {
        const edu = JSON.parse(localStorage.getItem('educationalDetails'));
        if (!edu || !edu.highestQualification?.trim() || !edu.passingYear?.trim()) {
          isComplete = false;
          isPending = true;
        } else {
          isComplete = true;
          isPending = false;
        }
      }

      return (
        <li key={item.route}>
          <button
            onClick={() => handleNavigation(item.route, isLocked, isComplete, item.label)}
            className={`w-full text-left font-medium flex items-center px-3 py-3 rounded-lg transition-all duration-200 min-h-[52px] ${isActive
              ? 'cursor-pointer text-blue-700 font-medium bg-[#EFF6FF] '
              : isLocked
                ? 'text-gray-400 cursor-not-allowed border-transparent' // Locked state
                : 'cursor-pointer border-transparent hover:bg-[#EFF6FF] hover:text-blue-700' // Default state
              }`}
            style={!isActive && !isLocked ? { color: '#67606A' } : {}}
          >
            <div className="flex items-center space-x-3 flex-1">
              <div style={{ display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
                <img
                  src={item.icon}
                  alt={item.label}
                  style={{
                    width: 24,
                    height: 24,
                    filter: isLocked
                      ? 'invert(66%) sepia(0%) saturate(0%) hue-rotate(180deg) brightness(90%) contrast(90%)'
                      : isActive
                        ? 'invert(32%) sepia(98%) saturate(7492%) hue-rotate(210deg) brightness(92%) contrast(101%)'
                        : 'invert(32%) sepia(7%) saturate(0%) hue-rotate(232deg) brightness(95%) contrast(90%)',
                    transition: 'filter 0.2s'
                  }}
                />
              </div>
              <div className="flex items-center justify-between w-full">
                <span className="text-[16px] leading-tight">{item.label}</span>
                {!isUnlocked && (
                  <>
                    {isComplete && (
                      <span className=" text-[12px] bg-[#92ED9DA8] text-[#049244] px-2 py-1 rounded-2xl font-normal whitespace-nowrap">
                        Completed
                      </span>
                    )}
                    {isPending && !isComplete && (
                      <span className="text-[11px] bg-yellow-200 text-yellow-800 px-2 py-1 rounded-xl font-normal whitespace-nowrap">
                        Pending
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>
            {isLocked && <span className="text-[16px] whitespace-nowrap ml-2 flex-shrink-0">Locked</span>}
          </button>
        </li>
      );
    });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken'); // Ensure all tokens are removed
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('membershipStatus');
    navigate('/login');
  };

  const CustomModal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
      <div
        className="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50"
        style={{
          backdropFilter: 'blur(3px)',
          WebkitBackdropFilter: 'blur(3px)',
        }}
      >
        <div className="bg-white rounded-lg shadow-lg p-6 w-96">
          {children}
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className="hidden md:block h-screen bg-white border-r border-gray-200 z-10"
        data-sidebar
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '308px',
        }}
      >
        <div className="flex flex-col h-full">
          <div className="p-5 border-b border-gray-200 w-fit">
            <div
              className="flex justify-center items-center " >
              <img
                src="/Logo.png"
                alt="Logo"
                className="h-10 w-10 cursor-pointer object-contain"
                onClick={() => navigate("/")}
              />

              <div className="flex flex-col items-start leading-tight">
                <h1 onClick={() => navigate("/")} className="text-[24px] cursor-pointer font-extrabold text-[#2563EB] tracking-[0.06px] whitespace-nowrap">
                  CRTD Technologies
                </h1>
                <p className="text-[12px] text-black font-medium ml-0.5 mt-0.5 ">
                  Connecting Freshers
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 font-medium text-[20px]">
                  {user.name ? user.name[0].toUpperCase() : 'U'}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-600 text-[16px]">{user.name}</h3>
                <p className="text-[12px] font-semibold text-gray-500">{user.email}</p>
              </div>
            </div>
            <div className="mt-3 flex flex-col gap-y-1 text-xs font-semibold bg-[#F6F6F6] p-2 w-[234px] rounded-lg">
              {(() => {
                let membership = null;
                try {
                  membership = JSON.parse(localStorage.getItem("membershipStatus"));
                } catch (e) {
                  membership = null;
                }

                if (membership?.status === "active") {
                  return (
                    <div className="flex flex-col gap-y-1">
                      <div className="flex items-baseline">
                        <span className="text-[12px] text-[#585858] font-normal">Membership Status:</span>
                        <span className="text-[#049244] font-light text-[12px] ml-1">Active</span>
                      </div>
                      <div className="flex items-baseline">
                        <span className="text-[12px]  text-[#8D8591] font-normal">MS.Id No:</span>
                        <span className="text-[12px] text-[#8D8591] font-normal ml-2">{membership.msId}</span>
                      </div>
                      <div className="flex items-baseline">
                        <span className="text-[12px] text-[#8D8591] font-normal">Valid till:</span>
                        <span className="text-[12px] text-[#8D8591] font-normal ml-2">
                          {(() => {
                            try {
                              if (!membership.createdAt) return 'N/A';
                              const createdDate = new Date(membership.createdAt);
                              if (isNaN(createdDate.getTime())) return 'N/A';
                              createdDate.setFullYear(createdDate.getFullYear() + 1);
                              const year = createdDate.getFullYear();
                              const month = String(createdDate.getMonth() + 1).padStart(2, '0');
                              const day = String(createdDate.getDate()).padStart(2, '0');
                              return `${day}-${month}-${year}`;
                            } catch {
                              return 'N/A';
                            }
                          })()}
                        </span>
                      </div>
                    </div>
                  );
                } else {
                  return (
                    <div className="flex flex-col">
                      <span className="text-[12px] text-[#585858] font-normal">Membership Status:</span>
                      <span className="text-[#EA2424] font-normal text-[12px] mt-1">Inactive</span>
                    </div>
                  );
                }
              })()}
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto  p-2">
            <ul className="space-y-2 text-sm">{renderMenuItems()}</ul>
          </nav>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => setIsLogoutModalOpen(true)}
              className="cursor-pointer flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg w-full"
            >
              <LogOut size={20} />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center justify-start px-4 py-3 bg-white border-b border-gray-200">
        <button onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={24} className="text-gray-700" />
        </button>
        <div className=" cursor-pointer inline-flex w-fit"
          onClick={() => navigate("/")}>
          <img src="/Logo.png" alt="" height="30px" width="30px" className="ml-5 mr-1" />
          <h1 className="text-xl font-bold text-[#2563EB]">CRTD Technologies</h1>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black opacity-50"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white h-full shadow-lg z-50 flex flex-col">
            {/* <div className="flex justify-end p-4">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div> */}
            <div className="p-5 border-b border-gray-200 w-fit">
              <div
                className="flex justify-center items-center " >
                <img
                  src="/Logo.png"
                  alt="Logo"
                  className="h-10 w-10 cursor-pointer object-contain"
                  onClick={() => navigate("/")}
                />

                <div className="flex flex-col items-start leading-tight">
                  <h1 onClick={() => navigate("/")} className="text-[24px] cursor-pointer font-extrabold text-[#2563EB] tracking-[0.06px] whitespace-nowrap">
                    CRTD Technologies
                  </h1>
                  <p className="text-[12px] text-black font-medium ml-0.5 mt-0.5 ">
                    Connecting Freshers
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 font-medium">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-[10px] font-semibold text-gray-500">{user.email}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-y-1 text-xs font-semibold bg-[#F6F6F6] p-2 w-[234px] rounded-[10px]">
                {(() => {
                  let membership = null;
                  try {
                    membership = JSON.parse(localStorage.getItem("membershipStatus"));
                  } catch (e) {
                    membership = null;
                  }

                  if (membership?.status === "active") {
                    return (
                      <div className="flex flex-col gap-y-1">
                        <div className="flex items-baseline">
                          <span className="text-[12px] text-[#8D8591] font-normal">Membership Status:</span>
                          <span className="text-[#049244] font-normal text-[12px] ml-1">Active</span>
                        </div>
                        <div className="flex items-baseline">
                          <span className="text-[12px] text-[#8D8591] font-normal">MS.Id No:</span>
                          <span className="text-[12px] text-[#8D8591] font-normal ml-2">{membership.msId}</span>
                        </div>
                        <div className="flex items-baseline">
                          <span className="text-[12px] text-[#8D8591] font-normal">Valid till:</span>
                          <span className="text-[12px] text-[#8D8591] font-normal ml-2">
                            {(() => {
                              try {
                                if (!membership.createdAt) return 'N/A';
                                const createdDate = new Date(membership.createdAt);
                                if (isNaN(createdDate.getTime())) return 'N/A';
                                createdDate.setFullYear(createdDate.getFullYear() + 1);
                                const year = createdDate.getFullYear();
                                const month = String(createdDate.getMonth() + 1).padStart(2, '0');
                                const day = String(createdDate.getDate()).padStart(2, '0');
                                return `${day}-${month}-${year}`;
                              } catch {
                                return 'N/A';
                              }
                            })()}
                          </span>
                        </div>
                      </div>
                    );
                  } else {
                    return (
                      <div className="flex flex-col">
                        <span className="text-[12px] text-[#585858] font-normal">Membership Status:</span>
                        <span className="text-[#EA2424] font-normal text-[12px] mt-1">Inactive</span>
                      </div>
                    );
                  }
                })()}
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-4">
              <ul className="space-y-2 text-[15px]">{renderMenuItems()}</ul>
            </nav>

            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => setIsLogoutModalOpen(true)}
                className="cursor-pointer flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg w-full"
              >
                <LogOut size={20} />
                <span className="font-medium">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <CustomModal isOpen={isLogoutModalOpen} onClose={() => setIsLogoutModalOpen(false)}>
        <h2 className="text-lg font-semibold">Confirm Logout</h2>
        <p className="mt-2 text-sm text-black" style={{ color: 'black' }}>Are you sure you want to log out?</p>
        <div className="mt-4 flex justify-end space-x-4">
          <button
            onClick={() => setIsLogoutModalOpen(false)}
            className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleLogout}
            className="cursor-pointer px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </CustomModal>
    </>
  );
};

export default CareerGuidanceNavbar;
