import React, { useState, useEffect } from 'react';
import ModalWrapper from './ModalWrapper.jsx';
import AddNewJob from './AddNewJob.jsx';
import { toast, ToastContainer } from 'react-toastify';
import axiosInstance from '../../../../config/axiosConfig';
import 'react-toastify/dist/ReactToastify.css';
import ConfirmDeleteModal from "./ConfirmDeleteModal.jsx";

function FresherJobUpdate({ freshersjobdata, refreshjobs, totalCount, totalclients }) {
  const [showAddNewJob, setShowAddNewJob] = useState(false);

  const [jobs, setJobs] = useState(freshersjobdata);

  const [selectedJob, setSelectedJob] = useState(null);
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Calculate total pages
  const totalPages = Math.ceil(totalCount / rowsPerPage);



  const handleSave = async (jobDetails) => {
    if (selectedJob) {
      const response = await axiosInstance.put(
        `/api/webUpdate/update-freshersjobs/${selectedJob.id}`,
        jobDetails
      );

      // Update local state with the response from backend
      setJobs(jobs.map(job => job.id === selectedJob.id ? { ...response.data.data } : job));

      setShowAddNewJob(false);
      setSelectedJob(null);
      refreshjobs(currentPage, rowsPerPage);
      toast.success("Job updated successfully!");
    } else {
      try {
        const response = await axiosInstance.post("/api/webUpdate/create-freshersjobs", jobDetails);
        const newJob = { ...jobDetails, id: response.data.data._id };
        setJobs([newJob, ...jobs]);
        setShowAddNewJob(false);
        refreshjobs(1, rowsPerPage);
        toast.success("New job addded successfully");
      }
      catch (error) {
        console.log(error);
        toast.error("error in adding fresher job");
      }

    }
  };

  const handleEdit = (job) => {
    setSelectedJob(job);
    setShowAddNewJob(true);
  };

  const handleDelete = async (jobId) => {
    try {
      await axiosInstance.delete(`/api/webUpdate/delete-fresherjobs/${jobId}`);
      setJobs(jobs.filter(job => job.id !== jobId));
      refreshjobs(currentPage, rowsPerPage);
      // toast.info('Job deleted successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete job!');
    }

  };

  const handleRowsChange = (e) => {
    const newRowsPerPage = Number(e.target.value);
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
    refreshjobs(1, newRowsPerPage); // Use new values directly
  };


  // const currentJobs = jobs.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  useEffect(() => {
    if (freshersjobdata && Array.isArray(freshersjobdata)) {
      setJobs(freshersjobdata);
    }
  }, [freshersjobdata]);
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [jobs, rowsPerPage]);
  useEffect(() => {
    refreshjobs(currentPage, rowsPerPage);
  }, [currentPage])

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
      refreshjobs(currentPage - 1, rowsPerPage);
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
      refreshjobs(currentPage + 1, rowsPerPage);
    }
  }

  const [jobToDelete, setJobToDelete] = useState(null);
const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <div className='w-full h-auto shadow-[0px_2px_10px_-1px_rgba(0,0,0,0.25)] rounded-2xl relative'>
      
      {/* Header */}

      <div className='flex justify-between items-center pt-6 px-6 bg-white rounded-tr-2xl rounded-tl-2xl pb-5'>
        <div className='flex items-center gap-4'>
          {/* Total Clients Box */}
          <div className='bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-poppins font-semibold text-sm shadow'>
            Total Openings: <span className='font-bold text-lg'>{totalclients}</span>
          </div>

          {/* Title */}
          <p className='font-poppins font-bold text-[24px] text-black'>Fresher Job Update</p>
        </div>
        <div
          className='flex justify-center items-center gap-2 border border-[#095EFC] px-4 rounded-lg py-2 cursor-pointer'
          onClick={() => {
            const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
              // Extract ticketsRaised module
              const WebUpdate = subAdminData.moduleAccess.webUpdate;


              // Example usage
              if (WebUpdate.view && WebUpdate.edit) {
                // Both view and edit are true → allow action
                setSelectedJob(null);
                setShowAddNewJob(true);
              } else if (WebUpdate.view) {
                // Only view is true → deny edit
                toast.error("Access Denied");
              } else {
                // Neither view nor edit → deny access
                toast.error("Access Denied");
              }
            } else {
              setSelectedJob(null);
              setShowAddNewJob(true);
            }




          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M5.25 7.99984H10.9167M8.08333 5.1665V10.8332M15.1667 7.99984C15.1667 11.9119 11.9954 15.0832 8.08333 15.0832C4.17132 15.0832 1 11.9119 1 7.99984C1 4.08782 4.17132 0.916504 8.08333 0.916504C11.9954 0.916504 15.1667 4.08782 15.1667 7.99984Z"
              stroke="#095EFC"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className='text-[#095EFC] font-poppins font-medium text-[18px]'>Add New Job</p>
        </div>
      </div>

      {/* Table */}
      <div className='overflow-x-auto block bg-[#F5F5F7]'>
        <table className='w-full text-center'>
          <thead className='text-[#7C7F86] text-[13px] font-semibold'>
            <tr>
              <th className='text-center p-3 w-16'>S. No.</th>
              <th className='text-center p-3 pl-10'>Profile</th>
              <th className='text-center p-3'>Openings</th>
              <th className='text-center'>Client Companies</th>
              <th className='text-center'>Location</th>
              <th className='text-center p-3'>Packages</th>
              <th className='text-center p-3'>Required Skills</th>
              <th className='text-center p-3'>Action</th>
            </tr>
          </thead>
          <tbody className='text-[13px] bg-white text-[#7C7F86]'>
            {jobs.map((job, index) => (
              <tr key={job.id} className='border-y border-[#F5F7F6]'>
                <td className='text-center p-3'>{(currentPage - 1) * rowsPerPage + index + 1}.</td>
                <td className='text-center p-3 pl-10 font-medium text-black'>{job.role}</td>
                <td className='text-center p-3'>{job.openings}</td>
                <td className='text-center p-3'>{job.clientCompanies}</td>
                <td className='text-center p-3'>{job.location}</td>
                <td className='text-center p-3'>{job.packageMin}-{job.packageMax} LPA</td>
                 <td className='text-center p-3'>
                {Array.isArray(job.requiredSkills) ? job.requiredSkills.join(", ") : job.requiredSkills}</td>
                <td className='p-3 flex items-center justify-center gap-5'>

                  {/* Edit SVG */}
                  <button onClick={() => {
                    const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                    if (subAdminData && subAdminData.moduleAccess) {
                      // Extract ticketsRaised module
                      const WebUpdate = subAdminData.moduleAccess.webUpdate;


                      // Example usage
                      if (WebUpdate.view && WebUpdate.edit) {
                        // Both view and edit are true → allow action
                        handleEdit(job)
                      } else if (WebUpdate.view) {
                        // Only view is true → deny edit
                        toast.error("Access Denied");
                      } else {
                        // Neither view nor edit → deny access
                        toast.error("Access Denied");
                      }
                    } else {
                      handleEdit(job)
                    }



                  }} className='hover:text-blue-700 cursor-pointer'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                      <path d="M4.95703 12.0455L8.08291 12.0349L14.9056 5.27741C15.1733 5.00966 15.3207 4.65408 15.3207 4.27583C15.3207 3.89758 15.1733 3.54199 14.9056 3.27424L13.7822 2.15083C13.2467 1.61533 12.3124 1.61816 11.7811 2.1487L4.95703 8.90762V12.0455ZM12.7806 3.15241L13.9061 4.2737L12.7749 5.39429L11.6515 4.27158L12.7806 3.15241ZM6.3737 9.49837L10.6449 5.26749L11.7684 6.39091L7.49782 10.6204L6.3737 10.6239V9.49837Z" fill="#697381" />
                      <path d="M3.54167 14.875H13.4583C14.2396 14.875 14.875 14.2396 14.875 13.4583V7.3185L13.4583 8.73517V13.4583H5.77858C5.76017 13.4583 5.74104 13.4654 5.72263 13.4654C5.69925 13.4654 5.67587 13.459 5.65179 13.4583H3.54167V3.54167H8.39162L9.80829 2.125H3.54167C2.76037 2.125 2.125 2.76037 2.125 3.54167V13.4583C2.125 14.2396 2.76037 14.875 3.54167 14.875Z" fill="#697381" />
                    </svg>
                  </button>
                  {/* Delete SVG */}
                  <button onClick={() => {

                    const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                    if (subAdminData && subAdminData.moduleAccess) {
                      // Extract ticketsRaised module
                      const WebUpdate = subAdminData.moduleAccess.webUpdate;


                      // Example usage
                      if (WebUpdate.view && WebUpdate.edit) {
                         setJobToDelete(job.id);
                         setShowDeleteConfirm(true);
                      } else if (WebUpdate.view) {
                        // Only view is true → deny edit
                        toast.error("Access Denied");
                      } else {
                        // Neither view nor edit → deny access
                        toast.error("Access Denied");
                      }
                    } else {
                         setJobToDelete(job.id);
                         setShowDeleteConfirm(true);
                    }


                  }} className='hover:text-red-700 cursor-pointer'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="14" viewBox="0 0 11 14" fill="none">
                      <path d="M8.64286 4.66667V12.4444H2.35714V4.66667H8.64286ZM7.46429 0H3.53571L2.75 0.777778H0V2.33333H11V0.777778H8.25L7.46429 0ZM10.2143 3.11111H0.785714V12.4444C0.785714 13.3 1.49286 14 2.35714 14H8.64286C9.50714 14 10.2143 13.3 10.2143 12.4444V3.11111Z" fill="#697381" />
                    </svg>
                  </button>

                  {/* Status badge */}
                  <div className="flex items-center">
                    <div className="relative group inline-block">
                      <span
                        title= {job.status && job.status.toLowerCase() === 'inactive' ? 'Inactive' : 'Active'}
                        className={`inline-block w-3 h-3 rounded-full 
                        ${job.status && job.status.toLowerCase() === 'inactive'
                            ? 'bg-red-500 shadow-[0_0_6px_#f87171,0_0_12px_#f87171,0_0_20px_#f87171]'
                            : 'bg-green-500 shadow-[0_0_6px_#22c55e,0_0_12px_#22c55e,0_0_20px_#22c55e] animate-pulse'}`}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className='flex justify-between items-center bg-white text-gray-600 py-5 px-5 rounded-b-2xl'>
        {/* Rows per page dropdown on left */}
        <div className='flex items-center gap-2'>
          <label className='text-gray-700 text-sm'>Show</label>
          <select
            value={rowsPerPage}
            onChange={handleRowsChange}
            className='border rounded px-2 py-1'
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
          <label className='text-gray-700 text-sm'>Entries</label>
        </div>

        {/* Pagination buttons on right */}
        <div className="flex h-9 justify-center items-center border border-[#BCBCBC] rounded-xl">
          <button
            className="cursor-pointer px-4 h-full hover:bg-gray-100 text-sm disabled:text-gray-400 "
            disabled={currentPage <= 1}
            onClick={handlePrev}
          >
            Previous
          </button>
          {[...Array(totalPages)].map((_, i) => {
           const pageNum = i + 1;
           if(pageNum === 1 || pageNum === totalPages || (Math.abs(pageNum - currentPage) <=1)
           ){
              return (
                  <button
              key={pageNum}
              className={`px-3 text-sm h-full border-transparent  ${currentPage === i + 1  ? "bg-blue-600 text-white shadow-md"
                      : "text-blue-600 hover:bg-gray-100"
                }`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
              )}
            
          // Ellipsis logic
              if (
                (pageNum === currentPage - 2 || pageNum === currentPage + 2) &&
                totalPages > 4
              ) {
                return (
                  <span key={pageNum} className="px-2 text-sm text-gray-500">
                    ...
                  </span>
                );
              }
             
              return null;
          }
          )}
          
          
          <button
            className="cursor-pointer h-full px-4 hover:bg-gray-100 text-sm disabled:text-gray-400 "
            disabled={currentPage === totalPages}
            onClick={handleNext}
          >
            Next
          </button>
        </div>
      </div>

      {/* Add/Edit Job Modal */}
      {showAddNewJob && (
        <div className='absolute inset-0 z-50 flex items-center justify-center bg-black/30'>
          <ModalWrapper>
            <AddNewJob
              initialData={selectedJob}
              onSave={handleSave}
              closeModal={() => { setShowAddNewJob(false); setSelectedJob(null); }}
            />
          </ModalWrapper>
        </div>
      )}

                   <ConfirmDeleteModal
                isOpen={showDeleteConfirm}
                 onClose={() => {
                setShowDeleteConfirm(false);
                   setJobToDelete(null);
                }}
                onConfirm={async () => {
                  await handleDelete(jobToDelete);
                     setShowDeleteConfirm(false);
                       setJobToDelete(null);
               }}
              />
      {/* <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      /> */}
    </div>
  );
}

export default FresherJobUpdate;
