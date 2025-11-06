import React from 'react';
import { Clock, Edit, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

const JobCard = ({
    _id,
    jobTitle,
    jobCategory,
    jobStatus,
    workMode,
    employmentType,
    salaryPackage,
    requiredSkills,
    applicationPostedDate,
    jobDescription,
    numberOfVacancies,
    clientCompany,
    location,
    applicationDeadLine,
    hiringStatus,
    onEdit,
    onDelete
}) => {
    const statusColors = {
        Active: {
            bg: 'bg-green-100',
            text: 'text-green-800'
        },
        Inactive: {
            bg: 'bg-red-100',
            text: 'text-red-800'
        }
    };

    const handleEdit = () => {


         const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const JobManagement = subAdminData.moduleAccess.jobManagement;

                            
             // Example usage
             if (JobManagement.view && JobManagement.edit) {
                // Both view and edit are true → allow action
                 onEdit({
            _id,
            jobTitle,
            jobCategory,
            jobStatus,
            workMode,
            employmentType,
            salaryPackage,
            requiredSkills,
            applicationPostedDate,
            jobDescription,
            numberOfVacancies,
            clientCompany,
            location,
            applicationDeadLine,
            hiringStatus // <-- Ensure hiringStatus is passed to modal
        });
                } else if (JobManagement.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
                onEdit({
            _id,
            jobTitle,
            jobCategory,
            jobStatus,
            workMode,
            employmentType,
            salaryPackage,
            requiredSkills,
            applicationPostedDate,
            jobDescription,
            numberOfVacancies,
            clientCompany,
            location,
            applicationDeadLine,
            hiringStatus // <-- Ensure hiringStatus is passed to modal
        });
            }


        
    };

    const handleDelete = () => {
         const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const JobManagement = subAdminData.moduleAccess.jobManagement;

                            
             // Example usage
             if (JobManagement.view && JobManagement.edit) {
                // Both view and edit are true → allow action
                 onDelete(_id, jobTitle);
                } else if (JobManagement.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
                onDelete(_id, jobTitle);
            }

        
    };

    // Format date for display
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <div className="w-full bg-white rounded-xl shadow-md border border-gray-200 box-border font-poppins flex flex-col justify-between">
            <div className='flex flex-col gap-5 px-3 py-4 flex-1'>
                {/* Top Section: Icon + Title + Status */}
                <div className="w-full flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    {/* Left: Logo + Title + Category */}
                    <div className="flex flex-1 items-center gap-3 min-w-0">
                        {/* Logo */}
                        <div className="w-10 h-10 rounded-[5px] bg-blue-600 flex items-center justify-center cursor-pointer flex-shrink-0">
                            <span className="text-lg font-bold text-white">{jobTitle?.charAt(0)}</span>
                        </div>

                        {/* Texts */}
                        <div className="flex flex-col justify-center min-w-0">
                            {/* Job Title (scrollable if too long) */}
                            <div className="overflow-x-auto whitespace-nowrap">
                                <h3 className="font-semibold text-base text-black leading-5">
                                    {jobTitle}
                                </h3>
                            </div>

                            {/* Job Category (scrollable if too long) */}
                            <div className="overflow-x-auto whitespace-nowrap">
                                <p className="text-xs text-gray-500 leading-4">{jobCategory}</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Status */}
                    <span
                        className={`px-3 py-1 rounded-xl text-xs font-medium flex items-center justify-center sm:w-auto w-full 
      ${statusColors[jobStatus]?.bg || 'bg-gray-100'} 
      ${statusColors[jobStatus]?.text || 'text-gray-800'}`}
                    >
                        {jobStatus}
                    </span>
                </div>

                {/* Middle Section: Tags */}
                <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-1.5 bg-orange-50 px-2 py-1 rounded text-xs text-amber-900 rounded-xl">
                        {/* Location Icon */}
                        <svg className="w-3 h-3" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.31714 1.14057C8.6825 1.17193 9.02454 1.33311 9.28131 1.59491C9.53808 1.85671 9.69259 2.20182 9.71686 2.56771C9.78514 3.51629 9.85714 4.99229 9.85714 7C9.85714 9.45857 9.80314 11.2389 9.76457 12.1949C9.75555 12.4122 9.66253 12.6176 9.50511 12.7678C9.34768 12.918 9.13813 13.0012 8.92057 13H1.93943C1.72121 13.0009 1.51114 12.9172 1.35341 12.7664C1.19568 12.6156 1.10259 12.4095 1.09371 12.1914C1.05514 11.2131 1 9.39514 1 7C1 5.04057 1.07371 3.548 1.14286 2.58086C1.16701 2.2119 1.32239 1.86376 1.58089 1.59939C1.8394 1.33501 2.18396 1.17186 2.55229 1.13943C3.31371 1.06914 4.33971 1 5.42857 1C6.52314 1 7.55429 1.06971 8.31714 1.14057Z" stroke="#AF531E" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M8.92085 12.9989H12.0837C12.3025 12.9999 12.5131 12.916 12.6712 12.7649C12.8294 12.6137 12.9228 12.4072 12.9317 12.1886C12.962 11.4206 13.0003 10.1886 13.0003 8.85603C13.0003 7.83803 12.9557 6.92031 12.9074 6.22688C12.8537 5.44974 12.2514 4.83888 11.474 4.78488C10.9247 4.74665 10.3745 4.72369 9.82399 4.71603M6.83342 12.9989L6.83514 12.9689C6.84742 12.6546 6.85742 12.204 6.85742 11.5703C6.85742 10.9366 6.84742 10.486 6.83514 10.1717C6.81828 9.7466 6.58085 9.38717 6.15942 9.32888C5.91717 9.2977 5.67309 9.28291 5.42885 9.2846C5.18461 9.28291 4.94053 9.2977 4.69828 9.32888C4.27685 9.38717 4.03942 9.7466 4.02256 10.1717C4.01028 10.486 4.00028 10.9366 4.00028 11.5703C3.9989 12.0466 4.0069 12.5229 4.02428 12.9989M3.85742 3.57031V4.14174M3.85742 6.71317V7.2846M7.00028 3.57031V4.14174M7.00028 6.71317V7.2846" stroke="#AF531E" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>{workMode}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-purple-50 px-2 py-1 rounded text-xs text-purple-700 rounded-xl">
                        <Clock size={12} />
                        <span>{employmentType}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-[rgba(219,254,227,0.9)] px-2 py-1 rounded-xl">
                        {/* Salary Icon */}
                        <svg className="w-4 h-4" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.1987 0.857493C15.1448 0.823827 15.0831 0.804443 15.0196 0.801163C14.9561 0.797883 14.8928 0.810815 14.8356 0.838743C12.1069 2.17124 10.1675 1.55062 8.11438 0.893743C6.01 0.220618 3.83437 -0.475007 0.835625 0.989993C0.77249 1.02078 0.719272 1.06869 0.682034 1.12825C0.644795 1.1878 0.625034 1.25663 0.625 1.32687V8.82687C0.62503 8.89046 0.641232 8.953 0.672081 9.00861C0.70293 9.06421 0.747414 9.11106 0.80135 9.14475C0.855286 9.17844 0.916902 9.19785 0.980407 9.20118C1.04391 9.2045 1.10722 9.19162 1.16437 9.16374C3.89313 7.83124 5.8325 8.45187 7.88562 9.10874C9.07312 9.48937 10.2894 9.87749 11.6619 9.87749C12.715 9.87749 13.8625 9.64874 15.1619 9.01249C15.225 8.9817 15.2782 8.9338 15.3155 8.87424C15.3527 8.81468 15.3725 8.74586 15.3725 8.67562V1.17562C15.3728 1.11223 15.357 1.0498 15.3266 0.994168C15.2962 0.938534 15.2522 0.891512 15.1987 0.857493ZM14.625 8.43749C12.0063 9.63812 10.1144 9.03312 8.11438 8.39312C6.92375 8.01124 5.71063 7.62499 4.33813 7.62499C3.4325 7.62499 2.45812 7.79374 1.375 8.24499V1.56249C3.99375 0.361868 5.88562 0.966868 7.88562 1.60687C9.86125 2.23999 11.9006 2.89249 14.625 1.75687V8.43749ZM8 3.12499C7.62916 3.12499 7.26665 3.23496 6.95831 3.44099C6.64996 3.64702 6.40964 3.93985 6.26773 4.28246C6.12581 4.62507 6.08868 5.00207 6.16103 5.36579C6.23337 5.7295 6.41195 6.0636 6.67417 6.32582C6.9364 6.58804 7.27049 6.76662 7.63421 6.83897C7.99792 6.91131 8.37492 6.87418 8.71753 6.73227C9.06014 6.59035 9.35298 6.35003 9.55901 6.04169C9.76503 5.73335 9.875 5.37083 9.875 4.99999C9.875 4.50271 9.67746 4.0258 9.32583 3.67417C8.97419 3.32254 8.49728 3.12499 8 3.12499ZM8 6.12499C7.7775 6.12499 7.55999 6.05901 7.37498 5.9354C7.18998 5.81178 7.04578 5.63608 6.96064 5.43051C6.87549 5.22495 6.85321 4.99875 6.89662 4.78052C6.94002 4.56229 7.04717 4.36183 7.2045 4.2045C7.36184 4.04716 7.56229 4.04716 7.78052 3.89661C7.99875 3.8532 8.22495 3.87548 8.43052 3.96063C8.63609 4.04578 8.81179 4.18997 8.9354 4.37498C9.05902 4.55998 9.125 4.77749 9.125 4.99999C9.125 5.29836 9.00647 5.58451 8.7955 5.79549C8.58452 6.00647 8.29837 6.12499 8 6.12499ZM3.375 2.99999V5.99999C3.375 6.09945 3.33549 6.19483 3.26517 6.26516C3.19484 6.33548 3.09946 6.37499 3 6.37499C2.90054 6.37499 2.80516 6.33548 2.73483 6.26516C2.66451 6.19483 2.625 6.09945 2.625 5.99999V2.99999C2.625 2.90054 2.66451 2.80515 2.73483 2.73483C2.80516 2.6645 2.90054 2.62499 3 2.62499C3.09946 2.62499 3.19484 2.6645 3.26517 2.73483C3.33549 2.80515 3.375 2.90054 3.375 2.99999ZM12.625 6.99999V3.99999C12.625 3.90054 12.6645 3.80515 12.7348 3.73483C12.8052 3.6645 12.9005 3.62499 13 3.62499C13.0995 3.62499 13.1948 3.6645 13.2652 3.73483C13.3355 3.80515 13.375 3.90054 13.375 3.99999V6.99999C13.375 7.09945 13.3355 7.19483 13.2652 7.26516C13.1948 7.33548 13.0995 7.37499 13 7.37499C12.9005 7.37499 12.8052 7.33548 12.7348 7.26516C12.6645 7.19483 12.625 7.09945 12.625 6.99999Z" fill="#1EAF1E" />
                        </svg>
                        <span className="text-[#1EAF1E] text-xs">₹{salaryPackage}</span>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="flex flex-col gap-2">
                    <p className="text-xs text-gray-700 m-0">Required Skills:</p>
                    <div className="flex gap-2 overflow-y-auto">
                        {requiredSkills.map((skill, index) => (
                            <span
                                key={index}
                                className="h-[20px] bg-blue-100 text-[#1e40af] px-[6px] py-[5px] rounded-[5px] text-[11px] font-normal leading-[10px] tracking-[0%] flex items-center justify-center whitespace-nowrap"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Section */}
            <div className='flex flex-col gap-2 px-3 pt-2 pb-3'>
                <div className="h-[1px] bg-gray-200 rounded" />
                <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 flex-1 overflow-hidden whitespace-nowrap mr-2">
                        Posted {formatDate(applicationPostedDate)}
                    </span>
                    <div className="flex gap-2 flex-shrink-0">
                        <button className="p-1 rounded bg-transparent cursor-pointer text-gray-500 flex items-center justify-center" onClick={handleEdit}>
                            <Edit size={16} />
                        </button>
                        <button className="p-1 rounded bg-transparent cursor-pointer text-gray-500 flex items-center justify-center" onClick={handleDelete}>
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobCard;