import React, { useEffect,useState } from "react";
import cross from "../../../assets/cross.png";
import api from "../../../utils/axiosInstance.js";
import { toast } from "react-toastify";
import useApplicantResults from '../../../hooks/useJobboard.jsx';
import "react-toastify/dist/ReactToastify.css"; // import once in your app (preferably in App.js)

const Popup = ({ onClose, data, applied, onApplied }) => {


const user = JSON.parse(localStorage.getItem('user'));
const userId = user?._id; 
const { results,refresh } = useApplicantResults(userId);
const [localstate, setLocalstate] = useState(results[data._id] || null);
  if (!data) return null;
console.log("Popup data:", data);
  console.log("Applied status:", applied);
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleApply = async () => {

  const latest = await refresh();

  if (Object.values(latest).includes("Pending")) {
    toast.info("You have a pending interview. You cannot apply to other jobs until it is resolved.");
    return;
  }
    try {
      const res = await api.post(
        "/api/job/apply",
        { jobId: data._id },
        // { withCredentials: true }
      );
setLocalstate("Pending");
      toast.success(res.data.message || "Applied successfully!");
      
      // notify parent to refresh applied state
      if (typeof onApplied === 'function') await onApplied(data._id);
      // don't close popup automatically; user can close when ready
      setTimeout(() => onClose(), 1500);
    } catch (error) {
      const errMsg = error.response?.data?.message || "Something went wrong!";
      toast.error(errMsg);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-brightness-70">
      <div className="w-[563px] h-auto rounded-[10px] shadow-2xl bg-white relative">
        {/* Header */}
        <div className="flex flex-row justify-between px-[28px] py-[19px]">
          <div className="flex flex-row gap-4 items-center">
            <div className="w-8 h-8 bg-[rgba(243,244,246,1)] flex items-center justify-center rounded-[5px]">
                <span className="text-xl font-bold text-blue-600">{data.jobTitle?.charAt(0)}</span>
            </div>
            <h1 className="text-[16px] font-poppins text-[rgba(17,24,39)] font-semibold">
              {data.jobTitle}
            </h1>
            {/* Hiring Status */}
      <span
        className={`text-xs font-medium mt-1 ${
          data.hiringStatus === "Hiring Closed"
            ? "text-red-500"
            : "text-green-600"
        }`}
      >
        {data.hiringStatus}
      </span>
          </div>
          <div className="pt-1 cursor-pointer" onClick={onClose}>
            <img src={cross} alt="close" height="16" width="16" />
          </div>
        </div>

        {/* Info Row */}
        <div className="flex flex-row justify-center items bg-[#F3F4F6] border-t border-b border-[#E3E3E3]">
          <div className="flex flex-col items-center px-9 py-2  border-[#E3E3E3]">
            <div className="text-xs text-gray-400 font-medium lg:text-[14px]">Salary</div>
            <div className="text-sm font-semibold text-black lg:text-[14px]">
              ₹{data.salaryPackage}
            </div>
          </div>
         
        </div>

        <div className="px-8 mt-5">
          <div className="text-[14px] font-poppins text-black font-semibold mb-2">Job Description</div>
          <div className="text-sm text-gray-700 mb-4">
            {data.jobDescription || "No job description provided."}
          </div>

      <div className="text-[14px] font-poppins text-black font-semibold mb-2">Required Skills</div>
      <div className="flex flex-wrap gap-2 mb-4">
        {(data.requiredSkills || []).map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-semibold"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>

    <div className="w-full h-[1px] bg-[rgba(227,227,227,1)] mt-4"></div>

    {/* Apply Now Button */}
    <div className="flex justify-end px-4 py-4">

        {data.hiringStatus === "Hiring Closed" ? (
          <button
        className={`w-[134px] h-[44px] flex items-center justify-center rounded-md bg-gray-300 text-gray-700 cursor-not-allowed`}
        disabled={applied}
      >
        <span className="text-sm font-poppins text-white font-medium">{applied ? 'Applied' : 'Apply Now'}</span>
      </button>
        ): <button
        onClick={handleApply}
        className={`w-[134px] h-[44px] flex items-center justify-center rounded-md ${applied ? 'bg-gray-300 text-gray-700 cursor-not-allowed' : 'cursor-pointer bg-[rgba(37,99,235,1)] text-white'}`}
        disabled={applied}
      >
        <span className="text-sm font-poppins text-white font-medium">{localstate ?? results[data._id]  ?? 'Apply Now'}</span>
      </button>}

      
    </div>

      </div>
    </div>
  );
};

export default Popup;









// import React from "react";
// import cross from "../../../assets/cross.png";
// import axios from "axios";

// const Popup = ({ onClose, data }) => {
//   if (!data) return null;

//   const formatDate = (timestamp) => {
//     const date = new Date(timestamp);
//     return date.toLocaleDateString("en-IN", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   };

//   const getDaysAgo = (timestamp) => {
//     const now = new Date();
//     const posted = new Date(timestamp);
//     const diffInMs = now - posted;
//     const days = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
//     return days === 0 ? "Today" : `${days} day${days > 1 ? "s" : ""} ago`;
//   };

//   const handleApply = async () => {
//     try {
//       const res = await axios.post(
//         "/api/jobApplication/applyToJob",
//         { jobId: data._id }, // Send jobId to backend
//         {
//           withCredentials: true, // Ensure cookies (auth token) are sent
//         }
//       );

//       alert(res.data.message || "Applied successfully!");
//       onClose(); // Close popup on success
//     } catch (error) {
//       const errMsg =
//         error.response?.data?.message || "Something went wrong!";
//       alert(errMsg);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
//       <div className="w-[563px] h-[380px] rounded-[10px] shadow-2xl bg-white relative">
//         {/* Header */}
//         <div className="flex flex-row justify-between px-[28px] py-[19px]">
//           <div className="flex flex-row gap-4 items-center">
//             <div className="w-8 h-8 bg-[rgba(243,244,246,1)] flex items-center justify-center rounded-[5px]">
//               {data.icon || "🧩"}
//             </div>
//             <h1 className="text-[16px] font-poppins text-[rgba(17,24,39)] font-semibold">
//               {data.jobTitle}
//             </h1>
//           </div>
//           <div className="pt-1 cursor-pointer" onClick={onClose}>
//             <img src={cross} alt="close" height="16" width="16" />
//           </div>
//         </div>

//         {/* Info Row */}
//         <div className="flex flex-row justify-between bg-[#F3F4F6] border-t border-b border-[#E3E3E3]">
//           <div className="flex flex-col items-center px-9 py-2 border-r border-[#E3E3E3]">
//             <div className="text-xs text-gray-400 font-medium lg:text-[14px]">Salary</div>
//             <div className="text-sm font-semibold text-black lg:text-[14px]">
//               ₹{data.salaryPackage}
//             </div>
//           </div>
//           <div className="flex flex-col items-center px-9 py-2 border-r border-[#E3E3E3]">
//             <div className="text-xs text-gray-400 font-medium lg:text-[14px]">Application Deadline</div>
//             <div className="text-sm font-semibold text-black lg:text-[14px]">
//               {formatDate(data.applicationDeadLine)}
//             </div>
//           </div>
//           <div className="flex flex-col items-center px-9 py-2">
//             <div className="text-xs text-gray-400 font-medium lg:text-[14px]">Posted</div>
//             <div className="text-sm font-semibold text-black lg:text-[14px]">
//               {getDaysAgo(data.postedDate)}
//             </div>
//           </div>
//         </div>

//         <div className="px-[42px] mt-5">
//           <div className="text-[14px] font-poppins text-black font-semibold mb-2">Job Description</div>
//           <div className="text-sm text-gray-700 mb-4">
//             {data.jobDescription || "No job description provided."}
//           </div>

//           <div className="text-[14px] font-poppins text-black font-semibold mb-2">Required Skills</div>
//           <div className="flex flex-wrap gap-2 mb-4">
//             {(data.requiredSkills || []).map((skill) => (
//               <span
//                 key={skill}
//                 className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-semibold"
//               >
//                 {skill}
//               </span>
//             ))}
//           </div>
//         </div>

//         <div className="w-full h-[1px] bg-[rgba(227,227,227,1)] mt-2"></div>

//         {/* Apply Now Button */}
//         <div className="flex justify-end px-[28px] mt-4">
//           <button
//             onClick={handleApply}
//             className="w-[134px] h-[44px] bg-[rgba(37,99,235,1)] flex items-center justify-center rounded-md"
//           >
//             <span className="text-sm font-poppins text-white font-medium">Apply Now</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Popup;






// import React from "react";
// import frontend from "../../../assets/frontend.png";
// import cross from "../../../assets/cross.png";
// import Frontend from "../../../assets/frontend.png";
// import Backend from "../../../assets/backend.png";
// import Mobile from "../../../assets/mobile.png";
// import fullstack from "../../../assets/fullstack.png";


// const Popup = ({ onClose , data }) => {
  
//   console.log();
  
  
//   return (
//     <div className="fixed inset-0  bg-opacity-40 flex justify-center items-center z-50">
//       <div className="w-[563px] h-[380px] rounded-[10px] shadow-2xl bg-white relative">
//         {/* Header */}
//         <div className="flex flex-row justify-between px-[28px] py-[19px]">
//           <div className="flex flex-row gap-4 items-center">
//             {/* <img src={arrowLeft} alt="back" className="w-5 h-5" /> */}
//             <div className="w-8 h-8 bg-[rgba(243,244,246,1)] flex items-center justify-center rounded-[5px]">
//               {data.icon} 
//             </div>
//             <h1 className="text-[16px] font-poppins text-[rgba(17,24,39)] font-semibold">
//               {data.title}
//             </h1>
//           </div>
//           <div className="pt-1 cursor-pointer" onClick={onClose}>
//             <img src={cross} alt="cross" height="16" width="16" />
//           </div>
//         </div>

//         {/* Info Row */}
//         <div className="flex flex-row justify-between bg-[#F3F4F6]  border-1 border-[#E3E3E3]">
//           <div className="flex flex-col items-center px-9 py-2 border-r-1 border-[#E3E3E3]">
//             <div className="text-xs text-gray-400 font-medium lg:text-[14px] ">Salary</div>
//           <div className="text-sm font-semibold text-black lg:text-[14px]">{data.package}</div>

//           </div>
//           <div className="flex flex-col items-center px-9 py-2 border-r-1 border-[#E3E3E3]">
//             <div className="text-xs text-gray-400 font-medium lg:text-[14px]">Application Deadline</div>
//             <div className="text-sm font-semibold text-black lg:text-[14px]">July 30, 2025</div>
//           </div>
//           <div className="flex flex-col items-center px-9 py-2 ">
//             <div className="text-xs text-gray-400 font-medium lg:text-[14px]">Posted</div>
//             <div className="text-sm font-semibold text-black lg:text-[14px]">3 days ago</div>
//           </div>
//         </div>

//         <div className="px-[42px] mt-5">
//           <div className="text-[14px] font-poppins text-black font-semibold mb-2">Job Description</div>
//           <div className="text-sm text-gray-700 mb-4">
//             We are looking for a talented Frontend Developer with knowledge of modern JavaScript frameworks.
//           </div>
//           <div className="text-[14px] font-poppins text-black font-semibold mb-2">Requirements Skills</div>
//           <div className="flex flex-row gap-2 mb-4">
//             {data.skills.map(skill => (
//               <span
//                 key={skill}
//                 className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-semibold"
//               >
//                 {skill}
//               </span>
//             ))}
//           </div>
//         </div>

//         <div className="w-full h-[1px] bg-[rgba(227,227,227,1)] mt-2"></div>

//         {/* Apply Now Button */}
//         <div className="flex justify-end px-[28px] mt-4">
//           <button className="w-[134px] h-[44px] bg-[rgba(37,99,235,1)] flex items-center justify-center rounded-md">
//             <span className="text-sm font-poppins text-white font-medium">Apply Now</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Popup;