import React, { useState, useMemo, useEffect } from "react";
import note from "../../assets/TicketManagement/file_pend.svg";
import FileText from "../../assets/TicketManagement/file_text.svg";
import Filecheck from "../../assets/TicketManagement/file_check.svg";
import eye from "../../assets/TicketManagement/eye.svg";
import { Download, Search } from "lucide-react";
import ListOfApplicants from "./ListOfApplicants";
import {toast} from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import api, {
  getApplicantsForJob,
  getApplicantDetails,
  updateApplicationStatus,
} from "./ApplicationAPI";

export default function Applications() {
  const [search, setSearch] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [applicationData, setApplicationData] = useState([]);
  const [monthlyTotals, setMonthlyTotals] = useState({
    totalCurrent: 0,
    totalPrev: 0,
    pendingCurrent: 0,
    pendingPrev: 0,
    doneCurrent: 0,
    donePrev: 0,
  });
  const [applicantsData, setApplicantsData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applicationsNum , setApplicationsNum] = useState(0)
  const [pendingInterviews , setPendingInterviews] = useState()
  // Fetch all applications for admin
  useEffect(() => {
    const fetchAllApplications = async () => {
      try {
        setLoading(true);

        const response = await api.get("api/jobs/applicationsAdmin");


        
        if (response.data.success) {
          const applications = response.data.data;

          // Group applications by jobId and compute counts
          const groups = {};
          // compute month-over-month totals
          const now = new Date();
          const currentYear = now.getFullYear();
          const currentMonth = now.getMonth(); // 0 indexed
          const prevMonthDate = new Date(currentYear, currentMonth - 1, 1);
          const prevYear = prevMonthDate.getFullYear();
          const prevMonth = prevMonthDate.getMonth();

          let totalCurrent = 0, totalPrev = 0, pendingCurrent = 0, pendingPrev = 0, doneCurrent = 0, donePrev = 0;
          
          
          const totalPending = applications.reduce(  (sum, app) => sum + (app.adminStatusChanges === "Pending" ? 1 : 0),  0);

          setPendingInterviews(totalPending);
          
          // console.log("ds", applications);
          
          applications.forEach((item) => {
            const jobId = item.job?._id || item.jobId || "unknown";
            const jobTitle = item.job?.jobTitle || item.jobId?.jobTitle || "Unknown Position";
            const jobAppliedDate = item.job?.applicationPostedDate || item.applicationPostedDate?.applicationPostedDate || "no date";
            const ApplicationSatus = item.job?.jobStatus || item.jobStatus?.jobStatus || "no status";
            const HiringStatus = item.job?.hiringStatus || item.hiringStatus?.hiringStatus || "-";
            const adminStatuschanged = item.adminStatusChanges || "No Status"
            const msId = item.user?.msId || "-"
            
            if (!groups[jobId]) {
              groups[jobId] = {
                id: jobId,
                Profile: jobTitle,
                JobPostedDate:jobAppliedDate,
                ApplicationStatus:ApplicationSatus,
                HiringStatus:HiringStatus,
                AdminStatuschanged:adminStatuschanged,
                MsIds: [],
                Total_Applications: 0,
                Interview_Done: 0,
                Pending_Interview: 0,
                Rejected_Interview:0,
                jobId,
              };
            }

            // ✅ push each msId into the array
            groups[jobId].MsIds.push(msId);

            groups[jobId].Total_Applications += 1;
            // applicationStatus === 'Applied' means pending interview per app logic
            if (item.adminStatusChanges === "Pending") {
              groups[jobId].Pending_Interview += 1;
            } else if(item.adminStatusChanges === "Selected") {
              groups[jobId].Interview_Done += 1;
            } else if(item.adminStatusChanges === "Rejected"){
               groups[jobId].Rejected_Interview += 1;
            }

            // determine which month this application belongs to
            // prefer appliedDate, fallback to createdAt
            const dateStr = item.appliedDate || item.createdAt || item.updatedAt;
            const appDate = dateStr ? new Date(dateStr) : null;
            if (appDate) {
              const y = appDate.getFullYear();
              const m = appDate.getMonth();
              const isCurrent = y === currentYear && m === currentMonth;
              const isPrev = y === prevYear && m === prevMonth;
              if (isCurrent) {
                totalCurrent += 1;
                if (item.applicationStatus === "Applied") pendingCurrent += 1;
                else doneCurrent += 1;
              } else if (isPrev) {
                totalPrev += 1;
                if (item.applicationStatus === "Applied") pendingPrev += 1;
                else donePrev += 1;
              }
            }
          });

        setApplicationsNum(Object.values(groups).length);
          
          const transformedData = Object.values(groups);
         
          setApplicationData(transformedData);
          setMonthlyTotals({
            totalCurrent,
            totalPrev,
            pendingCurrent,
            pendingPrev,
            doneCurrent,
            donePrev,
          });
        } else {
          setError("Failed to fetch applications");
        }
      } catch (err) {
        console.error("Error fetching applications:", err);
        setError(err.response?.data?.message || "Failed to load applications");
      } finally {
        setLoading(false);
      }
    };

    fetchAllApplications();
  }, []);

 const totalPending = applicationData.reduce((sum, app) => sum + (app.Pending_Interview || 0), 0);


  
  

  const calculatedTotals = useMemo(() => {
    const totalApplications = applicationData.reduce((sum, app) => sum + (app.Total_Applications || 0), 0);
    const interviewDone = applicationData.reduce((sum, app) => sum + (app.Interview_Done || 0), 0);
    const pendingInterview = applicationData.reduce((sum, app) => sum + (app.Pending_Interview || 0), 0);
    const RejectedInterview = applicationData.reduce((sum, app) => sum + (app.Rejected_Interview|| 0), 0);
    return {
      totalApplications,
      interviewDone,
      pendingInterview,
      RejectedInterview
    };
  }, [applicationData]);
  

  const computePercent = (current, prev) => {
    if (prev === 0) return current === 0 ? 0 : 100;
    return Math.round(((current - prev) / prev) * 100);
  };

  const getPercentDisplay = (current, prev) => {
    const percent = computePercent(current, prev);
    const isPositive = percent >= 0;
    const sign = isPositive ? '+' : '-';
    const absPercent = Math.abs(percent);
    const color = isPositive ? 'text-[rgba(0,112,44,1)]' : 'text-[rgba(238,9,9,1)]';
    const icon = isPositive
      ? (<svg width="13" height="8" viewBox="0 0 13 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.33398 0.968994H11.6981V4.33315" stroke="#00702C" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round" /><path d="M11.6972 0.968994L6.94531 5.72087C6.8667 5.79792 6.76102 5.84108 6.65095 5.84108C6.54088 5.84108 6.43519 5.79792 6.35658 5.72087L4.42219 3.78648C4.34359 3.70943 4.2379 3.66627 4.12783 3.66627C4.01776 3.66627 3.91207 3.70943 3.83347 3.78648L0.763672 6.85627" stroke="#00702C" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round" /></svg>)
      : (<svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.16406 6.91382L12.8783 6.91382V3.48525" stroke="#EE0909" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round" /><path d="M12.8781 6.91382L7.63164 2.07096C7.54485 1.99244 7.42817 1.94845 7.30664 1.94845C7.18511 1.94845 7.06843 1.99244 6.98164 2.07096L4.84593 4.04239C4.75914 4.12092 4.64245 4.1649 4.52093 4.1649C4.3994 4.1649 4.28271 4.12092 4.19593 4.04239L0.806641 0.913818" stroke="#EE0909" strokeWidth="0.841039" strokeLinecap="round" strokeLinejoin="round" /></svg>);
    return { percent, sign, absPercent, color, icon };
  };

  
  
  
  // Filter and paginate data
  const filteredData = useMemo(() => {
  const q = search.toLowerCase();
  return applicationData.filter((item) =>
    item.Profile.toLowerCase().includes(q) ||
    item.MsIds.some(msid => msid.toLowerCase().includes(q)) // ✅ check inside array
  );
}, [applicationData, search]);


  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * entriesPerPage;
    const endIndex = startIndex + entriesPerPage;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage, entriesPerPage]);

  
  const totalPages = Math.ceil(filteredData.length / entriesPerPage);

  // Reset to first page when search or entries per page changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, entriesPerPage]);

  const closeModal = () => {
    setSelectedProfile(null);
  };

  // When admin clicks eye button, fetch all applicants for that job
  const handleViewApplicants = async (item) => {
    const jobId = item.jobId;
    if (!jobId) {
      alert("No job ID found for this job");
      return;
    }
    try {
      setLoading(true);
      const response = await getApplicantsForJob(jobId);
      // Expecting response.data to be an array of applications with populated user info
      let applicants = response.data;
      // console.log("dd" , applicants);
      
      // If backend returns { success, data }, use response.data.data
      
      
      if (Array.isArray(applicants)) {
        // do nothing
      } else if (
        applicants &&
        applicants.success &&
        Array.isArray(applicants.data)
      ) {
        applicants = applicants.data;
      }

   
      
      const applicantsWithDetails = applicants.map((app) => ({
        id: app._id,
        // Prefer mapped `user.fullName` and `user.phone` from backend, fallback to other possible shapes
        name:
          app.user?.fullName ||
          app.user?.name ||
          app.userId?.fullName ||
          app.userId?.name ||
          "Unknown",
        email: app.user?.email || app.userId?.email || "No email",
        
        adminStatusChanges:app.adminStatusChanges,
        contact:
          app.user?.phone ||
          app.user?.contact ||
          app.userId?.phone ||
          app.userId?.contact ||
          "Not provided",
        status: app.applicationStatus === "Applied" ? "Pending" : "Done",
        jobTitle: app.job?.jobTitle || app.jobId?.jobTitle || item.Profile,
        appliedDate: app.appliedDate
          ? new Date(app.appliedDate).toLocaleDateString("en-GB")
          : "",
        experience: app.experience || "Not specified",
        skills: Array.isArray(app.skills)
          ? app.skills
          : app.job?.requiredSkills || app.jobId?.requiredSkills || [],
        // keep raw for debugging if needed
        raw: app,
      }));

       
      
      setApplicantsData((prev) => ({
        ...prev,
        [jobId]: applicantsWithDetails,
      }));

      // Update aggregated counts in applicationData for this job
      const totalApplications = applicantsWithDetails.length;
      const interviewDone = applicantsWithDetails.filter(a => a.status === "Done").length;
      const pendingInterview = applicantsWithDetails.filter(a => a.status === "Pending").length;

      setApplicationData((prev) => prev.map(app =>
        app.jobId === jobId || app.id === jobId
          ? {
            ...app,
            Total_Applications: totalApplications,
            Interview_Done: interviewDone,
            Pending_Interview: pendingInterview,
          }
          : app
      ));

      setSelectedProfile({ id: jobId, Profile: item.Profile , Status:item.AdminStatuschanged});
    } catch (err) {
      console.error("Error fetching applicants:", err);
      alert(
        "Error fetching applicants: " +
        (err.response?.data?.message || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  
  const handleUpdateApplicant = async (profileId, applicantId, updatedData) => {
  try {
    await updateApplicationStatus(
      profileId,
      applicantId,
      updatedData.status === "Pending" ? "Applied" : "Rejected"
    );

    setApplicantsData((prev) => {
      const updatedList =
        prev[profileId]?.map((app) =>
          app.id === applicantId
            ? {
                ...app,
                ...updatedData,
                // Update adminStatusChanges based on status
                adminStatusChanges:
                  updatedData.status === "Pending"
                    ? "Rejected"
                    : updatedData.status === "Done"
                    ? "Selected"
                    : "Pending",
              }
            : app
        ) || [];

      // Update aggregated counts like in handleViewApplicants
      const totalApplications = updatedList.length;
      const interviewDone = updatedList.filter((a) => a.status === "Done").length;
      const pendingInterview = updatedList.filter((a) => a.status === "Pending").length;

      setApplicationData((prevApps) =>
        prevApps.map((appRow) =>
          appRow.jobId === profileId || appRow.id === profileId
            ? {
                ...appRow,
                Total_Applications: totalApplications,
                Interview_Done: interviewDone,
                Pending_Interview: pendingInterview,
              }
            : appRow
        )
      );

      return {
        ...prev,
        [profileId]: updatedList,
      };
    });

    // Optionally, re-render selected profile
    setSelectedProfile((prev) =>
      prev?.id === profileId
        ? { ...prev } // triggers a re-render
        : prev
    );

    // toast.success("Status Changed Successfully");
  } catch (err) {
    console.error("Error updating applicant:", err);
    
  }
};

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64 text-red-500">
        Error: {error}
      </div>
    );
  }
  

  return (
    <>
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
        style={{ zIndex: 999999 }}
      />
      <div className="bg-[#FFFFFF] p-4 lg:p-6 font-sans w-full mx-auto">
        {/* Highlights Section */}
        <section className="bg-white p-3 sm:p-4 md:p-6 rounded-2xl shadow-[0_0_10px_rgba(0,0,0,0.25)] w-full mb-6">
          {/* ... (keep the existing highlights section UI) */}
          <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
            <div className="bg-[#0035FF] h-[43px] w-[46px] flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="29"
                height="29"
                viewBox="0 0 29 29"
                fill="none"
              >
                <path
                  d="M22.9596 4.83854H20.543V3.63021C20.543 3.30974 20.4157 3.00239 20.1891 2.77579C19.9625 2.54918 19.6551 2.42188 19.3346 2.42188C19.0142 2.42188 18.7068 2.54918 18.4802 2.77579C18.2536 3.00239 18.1263 3.30974 18.1263 3.63021V4.83854H10.8763V3.63021C10.8763 3.30974 10.749 3.00239 10.5224 2.77579C10.2958 2.54918 9.98844 2.42188 9.66797 2.42188C9.3475 2.42188 9.04015 2.54918 8.81355 2.77579C8.58694 3.00239 8.45963 3.30974 8.45963 3.63021V4.83854H6.04297C5.08156 4.83854 4.15953 5.22046 3.47971 5.90028C2.79989 6.5801 2.41797 7.50213 2.41797 8.46354V22.9635C2.41797 23.9249 2.79989 24.847 3.47971 25.5268C4.15953 26.2066 5.08156 26.5885 6.04297 26.5885H22.9596C23.921 26.5885 24.8431 26.2066 25.5229 25.5268C26.2027 24.847 26.5846 23.9249 26.5846 22.9635V8.46354C26.5846 7.50213 26.2027 6.5801 25.5229 5.90028C24.8431 5.22046 23.921 4.83854 22.9596 4.83854ZM24.168 22.9635C24.168 23.284 24.0407 23.5914 23.8141 23.818C23.5875 24.0446 23.2801 24.1719 22.9596 24.1719H6.04297C5.7225 24.1719 5.41515 24.0446 5.18855 23.818C4.96194 23.5914 4.83464 23.284 4.83464 22.9635V14.5052H24.168V22.9635ZM24.168 12.0885H4.83464V8.46354C4.83464 8.14307 4.96194 7.83573 5.18855 7.60912C5.41515 7.38251 5.7225 7.25521 6.04297 7.25521H8.45963V8.46354C8.45963 8.78401 8.58694 9.09136 8.81355 9.31796C9.04015 9.54457 9.3475 9.67187 9.66797 9.67187C9.98844 9.67187 10.2958 9.54457 10.5224 9.31796C10.749 9.09136 10.8763 8.78401 10.8763 8.46354V7.25521H18.1263V8.46354C18.1263 8.78401 18.2536 9.09136 18.4802 9.31796C18.7068 9.54457 19.0142 9.67187 19.3346 9.67187C19.6551 9.67187 19.9625 9.54457 20.1891 9.31796C20.4157 9.09136 20.543 8.78401 20.543 8.46354V7.25521H22.9596C23.2801 7.25521 23.5875 7.38251 23.8141 7.60912C24.0407 7.83573 24.168 8.14307 24.168 8.46354V12.0885Z"
                  fill="white"
                />
              </svg>
              <div className="bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0"></div>
            </div>
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black leading-6">
                Total Job's Highlights
              </h2>
              <p className="text-[18px] text-gray-400 font-medium font-poppins">
                Real Time Activity Summary
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-start">
            {/* Card 1 - Total Jobs Applied */}
            <div className="flex justify-between items-start bg-[#C8D4FF8C] rounded-xl p-4 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[252px]">
              <div>
                <p className="text-[#4B4B4B] text-sm font-semibold">
                  Total Jobs Applied
                </p>
                <p className="text-black text-2xl font-bold mt-1">
                  {calculatedTotals.totalApplications}
                </p>
                <div className="flex items-center pt-1.5">
                  <div className="px-1 flex items-center justify-center w-17 h-6 bg-[rgba(226,232,255,1)] rounded-[20px]  border-[0.25px] border-[#ACBDFB]">
                    {getPercentDisplay(monthlyTotals.totalCurrent, monthlyTotals.totalPrev).icon}
                    <span className={`ml-1 flex items-center font-poppins font-semibold text-[12px] ${getPercentDisplay(monthlyTotals.totalCurrent, monthlyTotals.totalPrev).color}`}>
                      {getPercentDisplay(monthlyTotals.totalCurrent, monthlyTotals.totalPrev).sign}{getPercentDisplay(monthlyTotals.totalCurrent, monthlyTotals.totalPrev).absPercent} %
                    </span>
                  </div>
                  <p className="ml-4 text-[rgba(108,107,107,1)] font-[500] text-[13px]">
                    vs last month
                  </p>
                </div>
              </div>
              <div>
                <img
                  src={FileText}
                  alt=" "
                  className="w-[45px] sm:w-[45px] h-[46px] sm:h-[46px]"
                />
              </div>
            </div>

            {/* Card 2 - Interviews Pending */}
            <div className="flex justify-between items-start bg-[#fde2cf] rounded-xl p-4 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[252px]">
              <div>
                <p className="text-[#4B4B4B] text-sm font-semibold">
                  Interviews Pending
                </p>
                <p className="text-black text-2xl font-bold mt-1">
                  {pendingInterviews}
                </p>
                <div className="flex  items-center ml-2 pt-1.5">
                  <div className="px-1 flex items-center justify-center w-17 h-6 bg-[#fde2cf] rounded-[20px]  border-[0.25px] border-[#e6c7c7]">
                    {getPercentDisplay(monthlyTotals.pendingCurrent, monthlyTotals.pendingPrev).icon}
                    <span className={`ml-1 flex items-center font-poppins font-semibold text-[12px] ${getPercentDisplay(monthlyTotals.pendingCurrent, monthlyTotals.pendingPrev).color}`}>
                      {getPercentDisplay(monthlyTotals.pendingCurrent, monthlyTotals.pendingPrev).sign}{getPercentDisplay(monthlyTotals.pendingCurrent, monthlyTotals.pendingPrev).absPercent} %
                    </span>
                  </div>
                  <p className="ml-4 text-[rgba(108,107,107,1)] font-[500] text-[13px]">
                    vs last month
                  </p>
                </div>
              </div>
              <div>
                <img
                  src={note}
                  alt=" "
                  className="w-[45px] sm:w-[45px] h-[46px] sm:h-[46px] "
                />
              </div>
            </div>

            {/* Card 3 - Interviews Completed */}
            <div className="flex justify-between items-start bg-[#E0FDEB] rounded-xl p-4 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[252px]">
              <div>
                <p className="text-[#4B4B4B] text-sm font-semibold">
                  Interviews Completed
                </p>
                <p className="text-black text-2xl font-bold mt-1">
                  {calculatedTotals.interviewDone}
                </p>
                <div className="flex  items-center ml-1 pt-1.5">
                  <div className="px-1 flex items-center justify-center w-17 h-6 bg-[rgba(222,254,234,1)] rounded-[20px]  border-[0.25px] border-[#9accac]">
                    {getPercentDisplay(monthlyTotals.doneCurrent, monthlyTotals.donePrev).icon}
                    <span className={`ml-1 flex items-center font-poppins font-semibold text-[12px] ${getPercentDisplay(monthlyTotals.doneCurrent, monthlyTotals.donePrev).color}`}>
                      {getPercentDisplay(monthlyTotals.doneCurrent, monthlyTotals.donePrev).sign}{getPercentDisplay(monthlyTotals.doneCurrent, monthlyTotals.donePrev).absPercent} %
                    </span>
                  </div>
                  <p className="ml-4 text-[rgba(108,107,107,1)] font-[500] text-[13px]">
                    vs last month
                  </p>
                </div>
              </div>
              <div>
                <img
                  src={Filecheck}
                  alt=" "
                  className="w-[45px] sm:w-[45px] h-[46px] sm:h-[46px]"
                />
              </div>
            </div>
            {/*card 4 */}

            <div className="flex justify-between items-start bg-[#f9ced7] rounded-xl p-4 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[252px]">
              <div>
                <p className="text-[#4B4B4B] text-sm font-semibold">
                  Interview Rejected
                </p>
                <p className="text-black text-2xl font-bold mt-1">
                  {calculatedTotals.RejectedInterview}
                </p>
                <div className="flex  items-center ml-1 pt-1.5">
                  <div className="px-1 flex items-center justify-center w-17 h-6 bg-[#f9ced7] rounded-[20px]  border-[0.25px] border-[#f7afbf]">
                    {getPercentDisplay(monthlyTotals.doneCurrent, monthlyTotals.donePrev).icon}
                    <span className={`ml-1 flex items-center font-poppins font-semibold text-[12px] ${getPercentDisplay(monthlyTotals.doneCurrent, monthlyTotals.donePrev).color}`}>
                      {getPercentDisplay(monthlyTotals.doneCurrent, monthlyTotals.donePrev).sign}{getPercentDisplay(monthlyTotals.doneCurrent, monthlyTotals.donePrev).absPercent} %
                    </span>
                  </div>
                  <p className="ml-4 text-[rgba(108,107,107,1)] font-[500] text-[13px]">
                    vs last month
                  </p>
                </div>
              </div>
              <div className="pt-1">
                <div className="bg-[#fa4d73] py-1.5 px-1.5 rounded-[8px] shadow-xl relative">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <path fill="#fff" d="M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m-2.476 3.024a.5.5 0 0 0 0 .707l1.769 1.77l-1.767 1.766a.5.5 0 1 0 .707.708l1.767-1.767l1.77 1.769a.5.5 0 1 0 .707-.707l-1.769-1.77l1.771-1.77a.5.5 0 0 0-.707-.707l-1.771 1.77l-1.77-1.77a.5.5 0 0 0-.707 0M11.019 17H3l-.117.007A1 1 0 0 0 3 19h8.174a6.5 6.5 0 0 1-.155-2m.48-2H3a1 1 0 0 1-.117-1.993L3 13h9.81a6.5 6.5 0 0 0-1.312 2M3 11a1 1 0 0 1-.117-1.993L3 9h18a1 1 0 0 1 .117 1.993L21 11zm18-6H3l-.117.007A1 1 0 0 0 3 7h18l.117-.007A1 1 0 0 0 21 5" />
                  </svg>
                  <div className="w-4 h-4 bg-white rounded-full absolute right-0 top-0 opacity-20">

                  </div>
                </div>
                </div>
            </div>
          </div>
        </section>

        {/* Applied Status Section */}
        <section className="bg-white p-3 sm:p-4 md:p-6 rounded-2xl shadow-[4px_4px_20px_0px_rgba(0,0,0,0.25)] w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4">
            {/* Heading */}
           <h2 className="text-lg sm:text-xl font-bold text-black">
          Applied Status
          <p className="text-base  text-gray-500 font-semibold mt-1">
            Total Job Posted - <span className="font-bold"> {applicationsNum}</span>
          </p>
        </h2>
            
            {/* Right side: Search and Export */}
            <div className="w-full sm:w-auto flex items-center gap-3">
              {/* Search input */}
              <div className="w-full sm:w-[300px] md:w-[299.18px]">
                <div className="relative w-full sm:w-[280px]">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search className="w-4 h-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search job title..."
                    className="w-full pl-9 pr-3 py-2 border border-[#CDD7E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              {/* Export button */}
              
            </div>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="min-w-full text-sm text-left table-fixed">
              <thead className="bg-[#F5F5F7] text-[#7C7F86] font-semibold">
                <tr>
                  <th className="px-4 py-3 w-16 text-center">S. No.</th>
                  <th className="px-4 py-3 w-56 text-center">Profile</th>
                  <th className="px-4 py-3 w-56 text-center">Job Posted Date</th>
                  <th className="px-4 py-3 w-56 text-center">Display State</th>
                  <th className="px-4 py-3 w-56 text-center">Hiring State</th>
                  <th className="px-4 py-3 w-40 text-center">
                    Total Applications
                  </th>
                  <th className="px-4 py-3 w-36 text-center">Interview Done</th>
                  <th className="px-4 py-3 w-40 text-center">
                    Pending Interview
                  </th>
                  <th className="px-4 py-3 w-20 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="text-[#2A2A2A]">
                {paginatedData.length > 0 ? (
                  paginatedData.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-b border-gray-400/20 hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3 text-[#7C7F86] w-16 text-center">
                        {(currentPage - 1) * entriesPerPage + index + 1}.
                      </td>
                      <td className="px-4 py-3 font-medium w-56 text-center">
                        {item.Profile}
                      </td>
                      <td className="px-4 py-3 font-medium w-56 text-center">
                        {item.JobPostedDate
                          ? new Date(item.JobPostedDate).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            })
                          : "-"}
                      </td>
                     <td className="px-4 py-3 w-40 text-center">
                      {item.ApplicationStatus === "Inactive" ? "Hide" : "Display"}
                    </td>
                    <td className="px-4 py-3 w-40 text-center">
                      {item.HiringStatus?.replace("Hiring", "").trim()}
                    </td>

                      <td className="px-4 py-3 w-40 text-center">
                        {item.Total_Applications}
                      </td>
                     <td
                        className={`px-4 py-3 w-36 text-center ${
                          item.Interview_Done === 0 ? "text-green-400" : "text-pink-600"
                        }`}
                      >
                        {item.Interview_Done}
                      </td>
                      
                      <td
                        className={`px-4 py-3 w-40 text-center ${
                          item.Pending_Interview === 0 ? "text-green-400" : "text-pink-600"
                        }`}
                      >
                        {item.Pending_Interview}
                      </td>
                      <td className="px-4 py-3 w-20 text-center">
                        <div className="flex justify-center">
                          <img
                            src={eye}
                            alt="view"
                            className="w-[22px] sm:w-[16px] h-[16px] sm:h-[26px] cursor-pointer"
                            onClick={() => handleViewApplicants(item)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-4 py-3 text-center">
                      No applications found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Table Footer Controls */}
            {filteredData.length > 0 && (
              <div className="flex flex-col sm:flex-row justify-between items-center px-2 sm:px-4 py-4 gap-4 text-sm border-t border-gray-300/50">
                {/* Show Entries Dropdown */}
                <div className="flex items-center gap-2 text-gray-700">
                  <span>Show</span>
                  <select
                    className="border cursor-pointer border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
                    value={entriesPerPage}
                    onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                  <span>entries</span>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center rounded-xl border border-gray-300 h-10 mt-2 sm:mt-0 bg-white shadow-md">
                  <button
                    className="px-4 h-full text-sm border-transparent text-gray-800 hover:bg-gray-100 font-medium cursor-pointer"
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>

                  {[...Array(totalPages)].map((_, idx) => (
                    <button
                      key={idx}
                      className={`px-3 h-full text-sm border-transparent ${currentPage === idx + 1
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-blue-600 hover:bg-gray-100"
                        } cursor-pointer`}
                      onClick={() => setCurrentPage(idx + 1)}
                    >
                      {idx + 1}
                    </button>
                  ))}

                  <button
                    className="px-4 h-full text-sm border-transparent text-gray-800 hover:bg-gray-100 font-medium cursor-pointer"
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* List of Applicants Modal */}
        <ListOfApplicants
          selectedProfile={selectedProfile}
          onClose={closeModal}
          applicantsData={applicantsData}
          onUpdateApplicant={handleUpdateApplicant}
        />

      </div>
      {/* Footer */}
      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </>
  );
}
