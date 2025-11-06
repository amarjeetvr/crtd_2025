import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import JobCard from './components/JobCard';
import CreateJobModal from './components/CreateJobModal';
import { jobService } from './jobService';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ConfirmDialog from './components/ConfirmDialog';


// 👇 Filters
const FilterSelect = ({ value, onChange, options, placeholder }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-52" ref={ref}>
      {/* Wrapper */}
      <div
        className="h-11 flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg bg-white cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span
          className={`text-sm font-poppins ${value ? "text-gray-700" : "text-gray-400"
            }`}
        >
          {value || placeholder}
        </span>

        {/* Dropdown icon with rotation */}
        <ChevronDown
          className={`w-4 h-4 text-gray-500 transform transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"
            }`}
        />
      </div>

      {/* Options */}
      {open && (
        <ul className="absolute mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg z-10 max-h-48 overflow-auto">
          {options.map((opt) => (
            <li
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className="px-3 py-2 text-sm text-gray-700 hover:bg-[#2563EB] hover:text-white cursor-pointer transition-colors rounded-md"
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const JobManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noResults, setNoResults] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalJobs: 0,
  });
  const [filters, setFilters] = useState({
    status: '',
    employmentType: '',
    workMode: '',
  });

  //Confirm dialog
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    jobId: null,
    jobTitle: "",
  });

  // Stable fetchJobs using useCallback so effects can depend on it
  const fetchJobs = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      // Only send status filter if selected
      const params = {
        page,
        limit: 9,
        status: filters.status || undefined,
        employmentType: filters.employmentType || undefined,
        workMode: filters.workMode || undefined,
        search: debouncedSearch || undefined,
      };
      const response = await jobService.getAllJobs(params);
      if (response.success) {
        const returnedJobs = response.data || [];
        setJobs(returnedJobs);
        // If backend returned empty list and any filter/search is applied, mark noResults
        const anyFilterApplied = Boolean(filters.status || filters.employmentType || filters.workMode || debouncedSearch);
        setNoResults(returnedJobs.length === 0 && anyFilterApplied);
        setPagination({
          currentPage: response.currentPage,
          totalPages: response.totalPages,
          totalJobs: response.totalJobs,
        });
      } else {
        setJobs([]);
        const anyFilterApplied = Boolean(filters.status || filters.employmentType || filters.workMode || debouncedSearch);
        setNoResults(anyFilterApplied);
        setPagination({ currentPage: 1, totalPages: 1, totalJobs: 0 });
      }
    } catch (error) {
      const anyFilterApplied = Boolean(filters.status || filters.employmentType || filters.workMode || debouncedSearch);
      // Clear jobs so stale results are not shown when request fails
      setJobs([]);
      setNoResults(anyFilterApplied);
      toast.error((error && error.message) || 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  }, [filters, debouncedSearch]);

  // Fetch jobs when filters or debounced search changes
  useEffect(() => {
    fetchJobs();
  }, [filters, debouncedSearch, fetchJobs]);

  // Debounce search input to avoid excessive API calls
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm.trim()), 400);
    return () => clearTimeout(t);
  }, [searchTerm]);
  // fetchJobs is declared above using useCallback

  const handlePostNewJob = () => {

            const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const JobManagement = subAdminData.moduleAccess.jobManagement;

                            
             // Example usage
             if (JobManagement.view && JobManagement.edit) {
                // Both view and edit are true → allow action
                 setIsEdit(false);
                  setEditingJob(null);
                  setIsModalOpen(true);
                } else if (JobManagement.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
                setIsEdit(false);
                setEditingJob(null);
                setIsModalOpen(true);
            }
    
    
  };

  const handleEditJob = (job) => {

     const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const JobManagement = subAdminData.moduleAccess.jobManagement;

                            
             // Example usage
             if (JobManagement.view && JobManagement.edit) {
                // Both view and edit are true → allow action
                 console.log("Editing Job Data:", job);
                  setIsEdit(true);
                  setEditingJob(job);
                  setIsModalOpen(true);
                } else if (JobManagement.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
               console.log("Editing Job Data:", job);
                setIsEdit(true);
                setEditingJob(job);
                setIsModalOpen(true);
            }



    
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingJob(null);
    setIsEdit(false);
  };

  const handleDeleteJob = (jobId, jobTitle) => {
    setConfirmDialog({
      isOpen: true,
      jobId,
      jobTitle,
    });
  };

  const confirmDelete = async () => {
    const { jobId } = confirmDialog;
    setConfirmDialog({ isOpen: false, jobId: null, jobTitle: "" });

    try {
      const response = await jobService.deleteJob(jobId);

      if (response.success) {
        toast.success("Job deleted successfully");
        fetchJobs(pagination.currentPage);
      } else {
        toast.error(response.message || "Failed to delete job");
      }
    } catch (error) {
      toast.error(error.message || "Failed to delete job");
    }
  };

  const handleSaveJob = async (formData) => {
    try {
      // Format the data for API
      const jobData = {
        jobTitle: formData.title,
        jobDescription: formData.jobDescription,
        jobCategory: formData.category,
        salaryPackage: formData.salaryRange,
        requiredSkills: formData.skills,
        employmentType: formData.employmentType,
        workMode: formData.workMode,
        jobStatus: formData.action,
        location: formData.location,
        numberOfVacancies: parseInt(formData.vacancies),
        clientCompany: formData.clientCompany,
        applicationDeadLine: formData.applicationDeadLine,
        hiringStatus: formData.hiringStatus, // <-- Ensure hiringStatus is sent to backend
      };

      let response;

      if (isEdit) {
        response = await jobService.updateJob(editingJob._id, jobData);
      } else {
        response = await jobService.createJob(jobData);
      }

      if (response.success) {
        toast.success(isEdit ? 'Job updated successfully' : 'Job created successfully');
        fetchJobs(pagination.currentPage);
        handleCloseModal();
      } else {
        toast.error(response.message || `Failed to ${isEdit ? 'update' : 'create'} job`);
      }
    } catch (error) {
      toast.error(error.message || `Failed to ${isEdit ? 'update' : 'create'} job`);
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchJobs(newPage);
    }
  };

  const filteredJobs = jobs.filter(job =>
    job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.jobCategory.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.clientCompany.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="bg-white min-h-screen p-6">
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="w-auto mx-auto bg-white rounded-xl shadow-md border border-gray-200">
          <div className="p-6 flex justify-between items-center">
            <div className="flex gap-4 items-center h-11">
              {/* Search Input */}
              <div className="relative w-80 h-full flex items-center">
                <div className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Search size={19} />
                </div>
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-full pl-11 rounded-lg border border-gray-300 outline-none bg-white text-gray-700 font-poppins"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-4 h-auto">
                <FilterSelect
                  value={filters.status}
                  onChange={(val) => handleFilterChange("status", val)}
                  placeholder="All Status"
                  options={[
                    { label: "All Status", value: "" },
                    { label: "Active", value: "Active" },
                    { label: "Inactive", value: "Inactive" },
                  ]}
                />

                <FilterSelect
                  value={filters.employmentType}
                  onChange={(val) => handleFilterChange("employmentType", val)}
                  placeholder="All Employment Types"
                  options={[
                    { label: "All Employment Types", value: "" },
                    { label: "Full-Time", value: "Full-Time" },
                    { label: "Part-Time", value: "Part-Time" },
                    { label: "Internship", value: "Internship" },
                  ]}
                />
              </div>
            </div>

            <button
              className="bg-[#2563EB] text-white px-5 py-2.5 rounded-lg border-none text-base font-medium cursor-pointer font-poppins h-11"
              onClick={handlePostNewJob}
            >
              Post New Job
            </button>
          </div>

          <div className="h-[1px] bg-gray-200 w-full" />

          {loading ? (
            <div className="p-6 flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800"></div>
            </div>
          ) : (filteredJobs.length === 0 || noResults) ? (
            (() => {
              // Decide the message based on whether user searched or filters produced no results
              let message = 'No jobs found.';
              if (searchTerm) {
                message = 'No jobs found. Try a different search term.';
              } else if (noResults) {
                // Filters (or backend search) returned no matching jobs
                message = 'No jobs found';
              } else {
                // No search/filters but still no jobs
                message = 'No jobs found. Create your first job!';
              }

              return (
                <div className="p-6 text-center text-gray-500 font-poppins">
                  {message}
                </div>
              );
            })()
          ) : (
            <>
              <div className="pt-6 px-6 mb-6 grid gap-6 grid-cols-3 bg-white">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job._id}
                    {...job}
                    onEdit={handleEditJob}
                    onDelete={handleDeleteJob}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white text-gray-600 py-4 px-6 rounded-b-2xl">
                {/* Page Info */}
                <div className="text-gray-500 font-medium">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </div>

                {/* Pagination controls */}
                {pagination.totalPages > 1 && (
                  <div className="flex px-4 justify-center items-center border border-[#BCBCBC] rounded-lg">
                    {/* Previous */}
                    <button
                      onClick={() => handlePageChange(pagination.currentPage - 1)}
                      disabled={pagination.currentPage === 1}
                      className="cursor-pointer disabled:text-gray-400 pr-2"
                    >
                      Previous
                    </button>

                    {/* Page numbers */}
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-3 py-1 ${pagination.currentPage === page
                          ? "bg-[#007BFF] text-white font-semibold"
                          : "bg-transparent text-black hover:bg-gray-200"
                          }`}
                      >
                        {page}
                      </button>
                    ))}

                    {/* Next */}
                    <button
                      onClick={() => handlePageChange(pagination.currentPage + 1)}
                      disabled={pagination.currentPage === pagination.totalPages}
                      className="cursor-pointer disabled:text-gray-400 pl-2"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          <CreateJobModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            job={editingJob}
            onSave={handleSaveJob}
            isEdit={isEdit}
          />
        </div>



        {/* confirm dialog */}
        <ConfirmDialog
          isOpen={confirmDialog.isOpen}
          jobTitle={confirmDialog.jobTitle}
          onClose={() => setConfirmDialog({ isOpen: false, jobId: null, jobTitle: "" })}
          onConfirm={confirmDelete}
        />
      </div>
      <p className="h- border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </>
  );
};

export default JobManagement;