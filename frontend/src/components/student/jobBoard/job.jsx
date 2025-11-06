import React, { useState, useEffect } from 'react';
import CareerGuidanceNavbar from '../../studentSideNavBar';
import Popup from './popup';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import api from '../../../utils/axiosInstance.js';
import useApplicantResults from '../../../hooks/useJobboard.jsx';
const ENTRY_OPTIONS = [4, 8, 12, 16, 20];
import {toast} from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Job = () => {
  const user = JSON.parse(localStorage.getItem('user'));
const userId = user?._id; 
const { results } = useApplicantResults(userId);
  const [showPopup, setShowPopup] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedData, setSelectedData] = useState(null);
  const [jobData, setJobData] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState(() => {
    // restore immediately from localStorage for instant UI consistency
    try {
      const raw = localStorage.getItem('appliedJobIds');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }); // job IDs user has applied for
console.log(results)
  // Pagination (desktop) - keep for desktop grid only
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(8);
    const getDisplayJobs = () => {
      const activeJobs = jobData.filter((job) => job.jobStatus?.toLowerCase() === "active");
      const appliedJobsList = jobData.filter((job) => appliedJobs.includes(String(job._id)));
      const activeappliedJobs = appliedJobsList.filter((job) => job.jobStatus?.toLowerCase() === "active");
      const merged = [...activeJobs, ...activeappliedJobs];
      const uniqueJobs = Array.from(new Map(merged.map(job => [job._id, job])).values());
      return uniqueJobs;
    };

  const [loading, setLoading] = useState(false);
  // compute display jobs once per render and total count
  const displayJobs = getDisplayJobs();
  const totalDisplayJobs = displayJobs.length;
  // determine the smallest entry option that is >= totalDisplayJobs
  const nextHigherOption = ENTRY_OPTIONS.find((o) => o >= totalDisplayJobs);
  const allowedEntryOptions = ENTRY_OPTIONS.filter((o) => o <= totalDisplayJobs || o === nextHigherOption);

  // Keep the selected limit in a valid state when the number of jobs changes.
  useEffect(() => {
    // If there are no jobs, reset to the smallest entry option to keep the UI consistent.
    if (totalDisplayJobs === 0) {
      if (limit !== ENTRY_OPTIONS[0]) {
        setLimit(ENTRY_OPTIONS[0]);
        setCurrentPage(1);
      }
      return;
    }

    // If the current limit is greater than available jobs, pick the smallest ENTRY_OPTIONS >= totalDisplayJobs (nextHigher),
    // if that exists; otherwise, fall back to the largest option <= totalDisplayJobs or smallest option.
    if (limit > totalDisplayJobs) {
      const nextHigher = ENTRY_OPTIONS.find((o) => o >= totalDisplayJobs);
      if (nextHigher) {
        if (nextHigher !== limit) {
          setLimit(nextHigher);
          setCurrentPage(1);
        }
      } else {
        const allowed = ENTRY_OPTIONS.filter((o) => o <= totalDisplayJobs);
        if (allowed.length > 0) {
          const newLimit = allowed[allowed.length - 1];
          if (newLimit !== limit) {
            setLimit(newLimit);
            setCurrentPage(1);
          }
        } else {
          if (limit !== ENTRY_OPTIONS[0]) {
            setLimit(ENTRY_OPTIONS[0]);
            setCurrentPage(1);
          }
        }
      }
    }
  // react when job list or applied jobs change
  }, [totalDisplayJobs, limit]);
  useEffect(() => {
    // Fetch applied jobs, then fetch all jobs
  const fetchAppliedJobs = async () => {
      try {
  const r = await api.get('/api/my-applications', { withCredentials: true });
        let ids = [];
        if (r?.data?.success && Array.isArray(r.data.data)) {
          ids = r.data.data.map(app => app?.job?._id || app?.jobId || app?._id).filter(Boolean);
        } else if (Array.isArray(r.data)) {
          if (r.data.length > 0 && typeof r.data[0] === 'string') ids = r.data;
          else ids = r.data.map(item => item?.jobId || item?.job?._id || item?.appliedJobId || item?._id).filter(Boolean);
        } else if (r?.data?.appliedJobIds && Array.isArray(r.data.appliedJobIds)) {
          ids = r.data.appliedJobIds;
        }
        if (Array.isArray(ids)) {
          console.log(ids)
          const stringIds = ids.map(id => String(id));
          setAppliedJobs(stringIds);
          try { localStorage.setItem('appliedJobIds', JSON.stringify(stringIds)); } catch { /* ignore localStorage errors */ }
        }
      } catch {
        // ignore error, keep previous appliedJobs
      }
    };

    const fetchAllJobs = async () => {
      setLoading(true);
      try {
        // Set a very high limit to ensure all jobs are fetched
  const res = await api.get(`/api/jobmanagement/getAllJobs?limit=1000`);
        setJobData(res.data?.data || []);
      } catch (err) {
          console.error("Failed to fetch jobs", err);
        } finally {
          setLoading(false);
        }
    };

    (async () => {
      await fetchAppliedJobs();
      await fetchAllJobs();
    })();
  }, []);

  const nextCard = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === jobData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevCard = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? jobData.length - 1 : prevIndex - 1
    );
  };

  const handleApplyClick = async (jobId) => {
    if (!jobId) {
      console.warn("Invalid job ID. Cannot fetch details.");
      return;
    }

    try {
  const res = await api.get(`/api/jobmanagement/getJobDetail/${jobId}`);
      setSelectedData(res.data.data);
      setShowPopup(true);
    } catch (err) {
      console.error("Failed to fetch job detail", err);
    }
  };

  // after successful apply, refresh applied jobs (called by Popup)
  const handleJobApplied = async (jobId) => {
    try {
  const r = await api.get('/api/my-applications', { withCredentials: true });
      let ids = [];
      if (r?.data?.success && Array.isArray(r.data.data)) {
        ids = r.data.data.map(app => app?.job?._id || app?.jobId || app?._id).filter(Boolean);
      } else if (Array.isArray(r.data)) {
        if (r.data.length > 0 && typeof r.data[0] === 'string') ids = r.data;
        else ids = r.data.map(item => item?.jobId || item?.job?._id || item?.appliedJobId || item?._id).filter(Boolean);
      } else if (r?.data?.appliedJobIds && Array.isArray(r.data.appliedJobIds)) {
        ids = r.data.appliedJobIds;
      }

      if (Array.isArray(ids)) {
        const stringIds = ids.map(id => String(id));
        setAppliedJobs(stringIds);
        try { localStorage.setItem('appliedJobIds', JSON.stringify(stringIds)); } catch (err) { console.debug('localStorage set error', err); }
      } else {
        // fallback: merge locally
        setAppliedJobs(prev => {
          const next = prev.includes(String(jobId)) ? prev : [...prev, String(jobId)];
          try { localStorage.setItem('appliedJobIds', JSON.stringify(next)); } catch (err) { console.debug('localStorage set error', err); }
          return next;
        });
      }
    } catch (err) {
      // fallback: add locally
      console.error('Failed to refresh applied jobs after apply', err);
      setAppliedJobs(prev => {
        const next = prev.includes(String(jobId)) ? prev : [...prev, String(jobId)];
        try { localStorage.setItem('appliedJobIds', JSON.stringify(next)); } catch (e) { console.debug('localStorage set error', e); }
        return next;
      });
    }
  };

  const JobCard = ({ job }) => (
    <div
      className='w-auto max-w-[239px] h-auto bg-white rounded-[10px] shadow-[0px_0px_10px_rgba(0,0,0,0.25)] p-4 flex flex-col justify-between'
      key={job._id}
    >
      <div>
        <div className="flex justify-start items-center flex-row gap-2.5">
          {/* Logo */}
          <div className="w-[32px] h-[32px] bg-[rgba(243,244,246,1)] rounded-md flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-bold text-blue-600">
              {job.jobTitle?.charAt(0)}
            </span>
          </div>

          {/* Title + Company */}
          <div className="w-41 flex flex-col">
            {/* Job Title */}
            <div className="overflow-x-auto">
              <h1 className="font-poppins text-[14px] text-[#111827] font-normal whitespace-nowrap">
                {job.jobTitle}
              </h1>
            </div>

            {/* Client Company */}
            <div className="overflow-x-auto ">
              <p className="font-poppins text-[12px] font-normal text-[#4B5563] whitespace-nowrap">
                {job.jobCategory}
              </p>
            </div>
          </div>
        </div>

        {["Openings", "Client Companies", "Location", "Package"].map((label, i) => (
          <div
            key={i}
            className='w-auto h-[32px] bg-[rgba(243,244,246,1)] items-center mt-2 text-center justify-center rounded-md'
          >
            <div className='justify-between flex  items-center'>
              <p className='text-xs sm:text-[13px] font-normal font-poppins text-center px-2 py-2 text-[#4B5563] whitespace-nowrap'>{label}</p>
              <p className=' w-20 text-xs sm:text-[13px] font-medium font-poppins text-end px-2 py-2.5 text-[#111827] overflow-x-auto whitespace-nowrap'>
                {label === "Openings" && job.numberOfVacancies}
                {label === "Client Companies" && job.clientCompany}
                {label === "Location" && job.location}
                {label === "Package" && job.salaryPackage}
              </p>
            </div>
          </div>
        ))}



        <div className='mt-4 text-start'>
          <h1 className='text-[11px] text-[#4B5563] font-normal font-poppins'>Required Skills:</h1>
        </div>

        <div className='flex gap-2 mt-1.5 overflow-y-auto'>
          {job.requiredSkills.map((skill, index) => (
              <h1 key={index} className='h-[20px] bg-[rgba(239,246,255,1)] text-[rgba(37,99,235,1)] px-[8px] py-[5px] rounded-[5px] text-[11px] font-normal leading-[10px] tracking-[0%] flex items-center justify-center whitespace-nowrap'>{skill}</h1>
          ))}
        </div>
      </div>

      <div className='mt-3'>
       <button
  onClick={() => handleApplyClick(job._id)}
  className={`w-full h-[37px] rounded-md flex items-center justify-center text-[12px] font-poppins font-normal ${
    appliedJobs.includes(String(job._id))
      ? 'bg-gray-300 text-gray-700'
      : 'cursor-pointer bg-[#2461EA] text-white'
  }`}
>
  {appliedJobs.includes(String(job._id))
    ? results[job._id] || 'Applied' 
    : 'Apply Now'}
</button>

      </div>
    </div>
  );

  return (
    <div className="w-full h-screen gap-4 flex flex-col md:flex-row lg:flex-row bg-white">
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
      <div className='md:w-72 w-full'>
        <CareerGuidanceNavbar />
      </div>

      <div className="lg:ml-[0px] w-full text-black flex flex-col overflow-y-auto flex-1" style={{ minHeight: 'calc(100vh - 60px)' }}>
        <div className="flex-grow">
          <div className="mt-7 mx-4 lg:mx-10">
            <h1 className="text-[20px] md:text-[24px] font-poppins font-semibold">Job Board</h1>
            <p className="text-[14px] md:text-[18px] font-poppins font-normal">
              Apply for fresher job opportunities across multiple industries and locations.
            </p>
          </div>

          {/* Desktop Grid View - show all jobs */}
            <div className='w-auto hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-8 mt-8'>
                  {loading ? (
                    <div className="col-span-4 flex justify-center items-center h-32">
                      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-800"></div>
                    </div>
                  ) : (
                    (() => {
                      const jobs = getDisplayJobs();
                      const total = jobs.length;
                      const totalPages = Math.max(1, Math.ceil(total / limit));
                      const page = Math.min(Math.max(1, currentPage), totalPages);
                      const start = (page - 1) * limit;
                      const end = Math.min(start + limit, total);
                      const paginated = jobs.slice(start, end);
                      return (
                        <>
                          {paginated.map((job) => (
                            <JobCard key={job._id} job={job} />
                          ))}
                          {/* placeholders to keep grid layout consistent */}
                          {Array.from({ length: Math.max(0, limit - paginated.length) }).map((_, i) => (
                            <div key={`ph-${i}`} className="max-w-[239px] h-auto bg-white rounded-[10px] shadow-[0px_0px_10px_rgba(0,0,0,0.10)] p-4 flex flex-col justify-between opacity-0 pointer-events-none" />
                          ))}
                        </>
                      );
                    })()
                  )}
            </div>

              {/* Pagination Controls - Desktop */}
                <div className="hidden md:flex items-center justify-between rounded-[10px] shadow-[0px_0px_10px_rgba(0,0,0,0.25)] border border-gray-200 mb-2 p-4 md:p-6 mx-4 lg:mx-8 mt-4">
                  {/* Left: entries selector */}
                  <div className="flex items-center gap-2 text-sm">
                    <span>Show</span>
                    <select
                      value={limit}
                      onChange={(e) => { setLimit(Number(e.target.value)); setCurrentPage(1); }}
                      className="border rounded px-2 py-1 cursor-pointer"
                    >
                      {ENTRY_OPTIONS.map((o) => (
                        <option
                        key={o}
                        value={o}
                        disabled={!allowedEntryOptions.includes(o)}
                        className={`${
                          allowedEntryOptions.includes(o) ? '' : 'text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {o}
                      </option>
                      ))}
                    </select>
                    <span>Entries</span>
                  </div>

                  {/* Center: showing x to y of total */}
                  <div className="text-sm text-center">
                    {(() => {
                      const total = getDisplayJobs().length;
                      const totalPages = Math.max(1, Math.ceil(total / limit));
                      const page = Math.min(Math.max(1, currentPage), totalPages);
                      const start = total === 0 ? 0 : (page - 1) * limit + 1;
                      const end = Math.min(page * limit, total);
                      return (
                        <div>
                          <span className="font-medium">Showing {start} to {end} of {total} cards</span>
                        </div>
                      );
                    })()}
                  </div>

                 {/* Right: prev / next */}
                  <div className="flex items-center gap-2">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      className={`px-4 py-2 rounded-lg border transition-all 
                        ${currentPage === 1
                          ? "text-gray-400 border-gray-200 bg-gray-100 cursor-not-allowed"
                          : "cursor-pointer text-[#2461EA] border-[#2461EA] hover:bg-[#2461EA] hover:text-white"
                        }`}
                    >
                      Previous
                    </button>

                    <div className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg">
                      Page <span className="font-semibold">{currentPage}</span> of{" "}
                      <span className="font-semibold">{Math.max(1, Math.ceil(getDisplayJobs().length / limit))}</span>
                    </div>

                    <button
                      disabled={currentPage >= Math.ceil(getDisplayJobs().length / limit)}
                      onClick={() => setCurrentPage(prev => prev + 1)}
                      className={`px-4 py-2 rounded-lg border transition-all 
                        ${currentPage >= Math.ceil(getDisplayJobs().length / limit)
                          ? "text-gray-400 border-gray-200 bg-gray-100 cursor-not-allowed"
                          : "cursor-pointer text-[#2461EA] border-[#2461EA] hover:bg-[#2461EA] hover:text-white"
                        }`}
                    >
                      Next
                    </button>
                  </div>
                </div>

          {/* Mobile Carousel View */}
            <div className='md:hidden flex items-center justify-center mt-6 px-4'>
              {/* Left button */}
              <button
                onClick={prevCard}
                disabled={currentIndex === 0 || loading}
                className={`text-xl p-2 ${currentIndex === 0 || loading ? "text-gray-300 cursor-not-allowed" : "text-[#2563EB]"}`}
              >
                <FaChevronLeft />
              </button>

              <div className="mx-2">
                {loading ? (
                  <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-800"></div>
                  </div>
                ) : getDisplayJobs().length > 0 && (
                  <JobCard
                    key={getDisplayJobs()[currentIndex]?._id || currentIndex}
                    job={getDisplayJobs()[currentIndex]}
                  />
                )}
              </div>

              {/* Right button */}
              <button
                onClick={nextCard}
                disabled={currentIndex === getDisplayJobs().length - 1 || loading}
                className={`text-xl p-2 ${currentIndex === getDisplayJobs().length - 1 || loading ? "text-gray-300 cursor-not-allowed" : "text-[#2563EB]"}`}
              >
                <FaChevronRight />
              </button>
            </div>

          {/* Pagination Controls removed */}
        </div>
          <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[24px] bg-white font-poppins mt-6">
              © 2025 CRTD Technologies. All rights reserved.
          </p>

        {/* <footer className="w-full py-8 bg-white mt-2">
          <div className="-mb-4 text-center text-[#78797A] text-sm font-poppins">

            © 2025 CRTD Technologies. All rights reserved.
          </div>
        </footer> */}
      </div>

      {showPopup && (
        <Popup
          onClose={() => setShowPopup(false)}
          data={selectedData}
          applied={appliedJobs.includes(selectedData?._id)}
          onApplied={handleJobApplied}
        />
      )}
    </div>
  );
};

export default Job;







// import React, { useState, useEffect } from 'react';
// import CareerGuidanceNavbar from '../../studentSideNavBar';
// import Popup from './popup';
// import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
// import axios from 'axios';

// const Job = () => {
//   const [showPopup, setShowPopup] = useState(false);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [selectedData, setSelectedData] = useState(null);
//   const [jobData, setJobData] = useState([]);

//   useEffect(() => {
//     const fetchJobs = async () => {
//       try {
//         const res = await axios.get('/api/jobmanagement/getAllJobs?page=1&limit=8');
//         setJobData(res.data.data);
//       } catch (err) {
//         console.error("Failed to fetch jobs", err);
//       }
//     };

//     fetchJobs();
//   }, []);

//   const nextCard = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === jobData.length - 1 ? 0 : prevIndex + 1
//     );
//   };

//   const prevCard = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? jobData.length - 1 : prevIndex - 1
//     );
//   };

//   const handleApplyClick = async (jobId) => {
//     try {
//       const res = await axios.get(`/api/jobmanagement/getJobDetail/${jobId}`);
//       setSelectedData(res.data.data);
//       setShowPopup(true);
//     } catch (err) {
//       console.error("Failed to fetch job detail", err);
//     }
//   };

//   const JobCard = ({ job }) => (
//     <div className='w-full max-w-[239px] h-[382px] bg-white rounded-[10px] shadow-[0px_0px_10px_rgba(0,0,0,0.25)] p-2 flex flex-col justify-between '>
//       <div>
//         <div className='flex flex-row mt-3 mx-2 gap-2.5'>
//           <div className='w-[32px] h-[32px] bg-[rgba(243,244,246,1)] rounded-md flex items-center justify-center'>
//             {/* You can replace this with a real icon if needed */}
//             <span className="text-sm font-bold text-blue-600">{job.jobTitle.charAt(0)}</span>
//           </div>
//           <div>
//             <h1 className='font-poppins text-[14px] text-[#111827] font-normal'>{job.jobTitle}</h1>
//             <p className='font-poppins text-[12px] -mt-1 font-normal text-[#4B5563]'>{job.clientCompany}</p>
//           </div>
//         </div>

//         {["Openings", "Client Companies", "Location", "Package"].map((label, i) => (
//           <div key={i} className='w-full max-w-[208px] h-[32px] bg-[rgba(243,244,246,1)] items-center mt-2 mx-2 text-center justify-center rounded-md'>
//             <div className='justify-between flex flex-row'>
//               <h1 className='text-[10px] font-normal font-poppins text-center px-2 py-2.5 text-[#4B5563]'>{label}</h1>
//               <h1 className='text-[10px] font-normal font-poppins text-center px-2 py-2.5 text-[#111827]'>
//                 {label === "Openings" && job.numberOfVacancies}
//                 {label === "Client Companies" && job.clientCompany}
//                 {label === "Location" && job.location}
//                 {label === "Package" && job.salaryPackage}
//               </h1>
//             </div>
//           </div>
//         ))}

//         <div className='mt-3 mx-2 text-start'>
//           <h1 className='text-[10px] text-[#4B5563] font-normal font-poppins'>Required Skills:</h1>
//         </div>

//         <div className='flex flex-wrap gap-2 mx-2 mt-1.5'>
//           {job.requiredSkills.map((skill, index) => (
//             <div key={index} className='h-[25px] bg-[rgba(239,246,255,1)] text-[rgba(75,85,99,1)] rounded-md flex items-center justify-center px-2'>
//               <h1 className='text-[10px] font-normal font-poppins text-[rgba(37,99,235,1)]'>{skill}</h1>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className='mx-2 mt-3 pb-2'>
//         <button
//           onClick={() => handleApplyClick(job._id)}
//           className="w-full h-[37px] rounded-md bg-[#2461EA] flex items-center justify-center text-white text-[12px] font-poppins font-normal"
//         >
//           Apply Now
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="w-full h-screen gap-4 flex flex-col md:flex-row lg:flex-row bg-white">
//       <div className='md:w-72 w-full'>
//         <CareerGuidanceNavbar />
//       </div>

//       <div className="lg:ml-[0px] w-full text-black flex flex-col overflow-y-auto flex-1" style={{ minHeight: 'calc(100vh - 60px)' }}>
//         <div className="flex-grow">
//           <div className="mt-7 mx-4 lg:mx-10">
//             <h1 className="text-[20px] md:text-[24px] font-poppins font-semibold">Job Board</h1>
//             <p className="text-[14px] md:text-[18px] font-poppins font-normal">
//               Apply for fresher job opportunities across multiple industries and locations.
//             </p>
//           </div>

//           <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mx-4 lg:mx-10 mt-8'>
//             {jobData.map((job) => (
//               <JobCard key={job._id} job={job} />
//             ))}
//           </div>

//           <div className='md:hidden flex items-center justify-center mt-6 px-4'>
//             <button onClick={prevCard} className="text-xl text-[#2563EB] p-2">
//               <FaChevronLeft />
//             </button>

//             <div className="mx-2">
//               {jobData.length > 0 && <JobCard job={jobData[currentIndex]} />}
//             </div>

//             <button onClick={nextCard} className="text-xl text-[#2563EB] p-2">
//               <FaChevronRight />
//             </button>
//           </div>
//         </div>

//         <footer className="w-full py-4 bg-white mt-8">
//           <div className="text-center text-[#78797A] text-sm font-poppins">
//             © 2025 CRTD Technologies. All rights reserved.
//           </div>
//         </footer>
//       </div>

//       {showPopup && <Popup onClose={() => setShowPopup(false)} data={selectedData} />}
//     </div>
//   );
// };

// export default Job;










// import React, { useState } from 'react';
// import menu from "../../../assets/menu.png";
// import person from "../../../assets/person.png";
// import education from "../../../assets/education.png";
// import job from "../../../assets/job.png";
// import setting from "../../../assets/setting.png";
// import carrier from "../../../assets/carrier.png";
// import signout from "../../../assets/signout.png";
// import Frontend from "../../../assets/frontend.png";
// import Backend from "../../../assets/backend.png";
// import Mobile from "../../../assets/mobile.png";
// import fullstack from "../../../assets/fullstack.png";
// import lock from "../../../assets/lock.png";
// import CareerGuidanceNavbar from '../../studentSideNavBar';
// import Popup from './popup';
// import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
// import { data } from 'react-router-dom';

// const Job = () => {
//   const [showPopup, setShowPopup] = useState(false);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const [selectedData, setSelectedData] = useState(null);

  
  

//   const jobData = [
//     {
//       id: 1,
//       icon: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="9" viewBox="0 0 15 9" fill="none">
//         <g clip-path="url(#clip0_7977_4343)">
//         <path d="M10 8.25L13.75 4.5L10 0.75" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M5 0.75L1.25 4.5L5 8.25" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round"/>
//         </g>
//         <defs>
//         <clipPath id="clip0_7977_4343">
//         <rect width="15" height="9" fill="white"/>
//         </clipPath>
//         </defs>
//         </svg>,
//       iconWidth: "15",
//       iconHeight: "9",
//       title: "Frontend Developer",
//       subtitle: "Frontend Developer",
//       openings: "1000+",
//       companies: "25+",
//       location: "Pan India",
//       package: "3.5-6.0 LPA",
//       skills: ["HTML", "CSS", "JavaScript", "React"]
//     },
//     {
//       id: 2,
//       icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
//         <g clip-path="url(#clip0_7977_4219)">
//         <path d="M15 1.5H3C2.17157 1.5 1.5 2.17157 1.5 3V6C1.5 6.82843 2.17157 7.5 3 7.5H15C15.8284 7.5 16.5 6.82843 16.5 6V3C16.5 2.17157 15.8284 1.5 15 1.5Z" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M15 10.5H3C2.17157 10.5 1.5 11.1716 1.5 12V15C1.5 15.8284 2.17157 16.5 3 16.5H15C15.8284 16.5 16.5 15.8284 16.5 15V12C16.5 11.1716 15.8284 10.5 15 10.5Z" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M4.5 4.5H4.50744" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M4.5 13.5H4.50744" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         </g>
//         <defs>
//         <clipPath id="clip0_7977_4219">
//         <rect width="18" height="18" fill="white"/>
//         </clipPath>
//         </defs>
//         </svg>,
//       iconWidth: "18",
//       iconHeight: "18",
//       title: "Backend Developer",
//       subtitle: "Backend Developer",
//       openings: "800+",
//       companies: "20+",
//       location: "Pan India",
//       package: "4.0-7.0 LPA",
//       skills: ["Node.js", "Python", "Java", "SQL"]
//     },
//     {
//       id: 3,
//       icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
// <path d="M14.166 1.66602H5.83268C4.91221 1.66602 4.16602 2.41221 4.16602 3.33268V16.666C4.16602 17.5865 4.91221 18.3327 5.83268 18.3327H14.166C15.0865 18.3327 15.8327 17.5865 15.8327 16.666V3.33268C15.8327 2.41221 15.0865 1.66602 14.166 1.66602Z" stroke="#9333EA" stroke-linecap="round" stroke-linejoin="round"/>
// <path d="M10 15H10.0088" stroke="#9333EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
// </svg>,
//       iconWidth: "20",
//       iconHeight: "20",
//       title: "Mobile App Developer",
//       subtitle: "Mobile Development",
//       openings: "500+",
//       companies: "15+",
//       location: "Pan India",
//       package: "4.0-6.5 LPA",
//       skills: ["React Native", "Flutter", "Android", "iOS"]
//     },
//     {
//       id: 4,
//       icon:<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
//         <g clip-path="url(#clip0_7977_4301)">
//         <path d="M9.99935 18.3327C14.6017 18.3327 18.3327 14.6017 18.3327 9.99935C18.3327 5.39698 14.6017 1.66602 9.99935 1.66602C5.39698 1.66602 1.66602 5.39698 1.66602 9.99935C1.66602 14.6017 5.39698 18.3327 9.99935 18.3327Z" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M9.99935 1.66602C7.85954 3.91281 6.66602 6.89663 6.66602 9.99935C6.66602 13.1021 7.85954 16.0859 9.99935 18.3327C12.1392 16.0859 13.3327 13.1021 13.3327 9.99935C13.3327 6.89663 12.1392 3.91281 9.99935 1.66602Z" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M1.66602 10H18.3327" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         </g>
//         <defs>
//         <clipPath id="clip0_7977_4301">
//         <rect width="20" height="20" fill="white"/>
//         </clipPath>
//         </defs>
//         </svg>,
//       iconWidth: "20",
//       iconHeight: "20",
//       title: "Full Stack Developer",
//       subtitle: "Full Stack Developer",
//       openings: "750+",
//       companies: "30+",
//       location: "Pan India",
//       package: "5.0-8.0 LPA",
//       skills: ["MERN Stack", "DevOps", "Cloud", "Database"]
//     },
//     {
//       id: 5,
//       icon: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="9" viewBox="0 0 15 9" fill="none">
//         <g clip-path="url(#clip0_7977_4343)">
//         <path d="M10 8.25L13.75 4.5L10 0.75" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M5 0.75L1.25 4.5L5 8.25" stroke="#2563EB" stroke-linecap="round" stroke-linejoin="round"/>
//         </g>
//         <defs>
//         <clipPath id="clip0_7977_4343">
//         <rect width="15" height="9" fill="white"/>
//         </clipPath>
//         </defs>
//         </svg>,
//       iconWidth: "15",
//       iconHeight: "9",
//       title: "Java Developer",
//       subtitle: "Java Developer",
//       openings: "1000+",
//       companies: "25+",
//       location: "Pan India",
//       package: "3.5-6.0 LPA",
//       skills: ["HTML", "CSS", "JavaScript", "React"]
//     },
//     {
//       id: 6,
//       icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
//         <g clip-path="url(#clip0_7977_4219)">
//         <path d="M15 1.5H3C2.17157 1.5 1.5 2.17157 1.5 3V6C1.5 6.82843 2.17157 7.5 3 7.5H15C15.8284 7.5 16.5 6.82843 16.5 6V3C16.5 2.17157 15.8284 1.5 15 1.5Z" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M15 10.5H3C2.17157 10.5 1.5 11.1716 1.5 12V15C1.5 15.8284 2.17157 16.5 3 16.5H15C15.8284 16.5 16.5 15.8284 16.5 15V12C16.5 11.1716 15.8284 10.5 15 10.5Z" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M4.5 4.5H4.50744" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M4.5 13.5H4.50744" stroke="#16A34A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         </g>
//         <defs>
//         <clipPath id="clip0_7977_4219">
//         <rect width="18" height="18" fill="white"/>
//         </clipPath>
//         </defs>
//         </svg>,
//       iconWidth: "18",
//       iconHeight: "18",
//       title: "Python Developer",
//       subtitle: "Python Developer",
//       openings: "800+",
//       companies: "20+",
//       location: "Pan India",
//       package: "4.0-7.0 LPA",
//       skills: ["Node.js", "Python", "Java", "SQL"]
//     },
//     {
//       id: 7,
//       icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
//       <path d="M14.166 1.66602H5.83268C4.91221 1.66602 4.16602 2.41221 4.16602 3.33268V16.666C4.16602 17.5865 4.91221 18.3327 5.83268 18.3327H14.166C15.0865 18.3327 15.8327 17.5865 15.8327 16.666V3.33268C15.8327 2.41221 15.0865 1.66602 14.166 1.66602Z" stroke="#9333EA" stroke-linecap="round" stroke-linejoin="round"/>
//       <path d="M10 15H10.0088" stroke="#9333EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
//       </svg>,
//       iconWidth: "20",
//       iconHeight: "20",
//       title: "UI Developer",
//       subtitle: "UI Developer",
//       openings: "500+",
//       companies: "15+",
//       location: "Pan India",
//       package: "4.0-6.5 LPA",
//       skills: ["React Native", "Flutter", "Android", "iOS"]
//     },
//     {
//       id: 8,
//       icon:<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
//         <g clip-path="url(#clip0_7977_4301)">
//         <path d="M9.99935 18.3327C14.6017 18.3327 18.3327 14.6017 18.3327 9.99935C18.3327 5.39698 14.6017 1.66602 9.99935 1.66602C5.39698 1.66602 1.66602 5.39698 1.66602 9.99935C1.66602 14.6017 5.39698 18.3327 9.99935 18.3327Z" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M9.99935 1.66602C7.85954 3.91281 6.66602 6.89663 6.66602 9.99935C6.66602 13.1021 7.85954 16.0859 9.99935 18.3327C12.1392 16.0859 13.3327 13.1021 13.3327 9.99935C13.3327 6.89663 12.1392 3.91281 9.99935 1.66602Z" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         <path d="M1.66602 10H18.3327" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
//         </g>
//         <defs>
//         <clipPath id="clip0_7977_4301">
//         <rect width="20" height="20" fill="white"/>
//         </clipPath>
//         </defs>
//         </svg>,
//       iconWidth: "20",
//       iconHeight: "20",
//       title: "Data Analyst",
//       subtitle: "Data Analyst",
//       openings: "750+",
//       companies: "30+",
//       location: "Pan India",
//       package: "5.0-8.0 LPA",
//       skills: ["MERN Stack", "DevOps", "Cloud", "Database"]
//     }
//   ];

//   const nextCard = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === jobData.length - 1 ? 0 : prevIndex + 1
//     );
//   };

//   const prevCard = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? jobData.length - 1 : prevIndex - 1
//     );
//   };

//   const JobCard = ({ job }) => (
//   <div className='w-full max-w-[239px] h-[382px] bg-white rounded-[10px] shadow-[0px_0px_10px_rgba(0,0,0,0.25)] p-2 flex flex-col justify-between '>
    
//     {/* Top Content */}
//     <div>
//       <div className='flex flex-row mt-3 mx-2 gap-2.5'>
//         <div className='w-[32px] h-[32px] bg-[rgba(243,244,246,1)] rounded-md flex items-center justify-center'>
//           {job.icon}
//         </div>
//         <div>
//           <h1 className='font-poppins text-[14px] text-[#111827] font-normal'>{job.title}</h1>
//           <p className='font-poppins text-[12px] -mt-1 font-normal text-[#4B5563]'>{job.subtitle}</p>
//         </div>
//       </div>

//       {["Openings", "Client Companies", "Location", "Package"].map((label, i) => (
//         <div key={i} className='w-full max-w-[208px] h-[32px] bg-[rgba(243,244,246,1)] items-center mt-2 mx-2 text-center justify-center rounded-md'>
//           <div className='justify-between flex flex-row'>
//             <h1 className='text-[10px] font-normal font-poppins text-center px-2 py-2.5 text-[#4B5563]'>{label}</h1>
//             <h1 className='text-[10px] font-normal font-poppins text-center px-2 py-2.5 text-[#111827]'>
//               {label === "Openings" && job.openings}
//               {label === "Client Companies" && job.companies}
//               {label === "Location" && job.location}
//               {label === "Package" && job.package}
//             </h1>
//           </div>
//         </div>
//       ))}

//       <div className='mt-3 mx-2 text-start'>
//         <h1 className='text-[10px] text-[#4B5563] font-normal font-poppins'>Required Skills:</h1>
//       </div>

//       <div className='flex flex-wrap gap-2 mx-2 mt-1.5'>
//         {job.skills.map((skill, index) => (
//           <div key={index} className='h-[25px] bg-[rgba(239,246,255,1)] text-[rgba(75,85,99,1)] rounded-md flex items-center justify-center px-2'>
//             <h1 className='text-[10px] font-normal font-poppins text-[rgba(37,99,235,1)]'>{skill}</h1>
//           </div>
//         ))}
//       </div>
//     </div>

//     {/* Apply Button Always at Bottom */}
//     <div className='mx-2 mt-3 pb-2'>
//       <button
//         onClick={() => {setShowPopup(true)
//           setSelectedData(job);
//         }}
//         className="w-full h-[37px] rounded-md bg-[#2461EA] flex items-center justify-center text-white text-[12px] font-poppins font-normal"
//       >
//         Apply Now
//       </button>
//     </div>
//   </div>
// );

//   return (
//     <>

//   <div className="w-full h-screen gap-4 flex flex-col md:flex-row lg:flex-row bg-white">
//       <div className='md:w-72 w-full'>
//         <CareerGuidanceNavbar />
//       </div>
        

//         <div  className="lg:ml-[0px] w-full text-black flex flex-col overflow-y-auto flex-1"
//           style={{ minHeight: 'calc(100vh - 60px)' }}>
//           <div className="flex-grow">
//             <div className="mt-7 mx-4 lg:mx-10">
//               <h1 className="text-[20px] md:text-[24px] font-poppins font-semibold">Job Board</h1>
//               <p className="text-[14px] md:text-[18px] font-poppins font-normal">
//                 Apply for fresher job opportunities across multiple industries and locations.
//               </p>
//             </div>

//             {/* Desktop View */}
//             <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mx-4 lg:mx-10 mt-8'>
//               {jobData.map((job) => (
//                 <JobCard key={job.id} job={job} />
//               ))}
//             </div>

//             {/* Mobile Carousel View */}
//             <div className='md:hidden flex items-center justify-center mt-6 px-4'>
//               <button onClick={prevCard} className="text-xl text-[#2563EB] p-2">
//                 <FaChevronLeft />
//               </button>

//               <div className="mx-2">
//                 <JobCard job={jobData[currentIndex]} />
//               </div>

//               <button onClick={nextCard} className="text-xl text-[#2563EB] p-2">
//                 <FaChevronRight />
//               </button>
//             </div>
//           </div>

//           {/* Footer */}
//           <footer className="w-full py-4 bg-white  mt-8">
//             <div className="text-center text-[#78797A] text-sm font-poppins">
//               © 2025 CRTD Technologies. All rights reserved.
//             </div>
//           </footer>
//         </div>
//       </div>

//       {/* Popup Component */}
//       {showPopup && <Popup onClose={() => setShowPopup(false) } data={selectedData} />}
//     </>
//   );
// };

// export default Job;