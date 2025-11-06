import React, { useState, useEffect } from 'react';
import axiosInstance from "../../../../config/axiosConfig";// Import useEffect if needed for more complex pagination scenarios, but not strictly necessary for this basic one
import { toast } from 'react-toastify';
import ConfirmDeleteModal2 from './ConfirmDeleteModal2';

function TestimonialsUpdated({ addTestimonial, TestimonialEdit, setterminalData, alltestimonial, refreshData, totalp }) {
    const [companyData, setCompanyData] = useState(alltestimonial);

    //delete State
    const [isOpenDelete , setisOpenDelete] = useState(false)
    const [data , setdata]  = useState()

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5); // Default to 5 items per page

    // Calculate the indices for slicing the data
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = companyData;

    // Calculate total pages
    // const totalPages = Math.ceil(companyData.length / itemsPerPage);
    const totalPages = totalp;
    // Function to change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Go to prev page
    const goToPrevPage = () => {
        if (currentPage > 1) {
            const prevPage = currentPage - 1;
            setCurrentPage(prevPage);
        }
    };

    // Go to next page
    const goToNextPage = () => {
        if (currentPage < totalPages) {
            const nextPage = currentPage + 1;
            setCurrentPage(nextPage);
        }
    };

    // Update itemsPerPage and fetch testimonials
    const handleItemsPerPageChange = (event) => {
        const newItemsPerPage = Number(event.target.value);
        setItemsPerPage(newItemsPerPage);
        setCurrentPage(1); // Reset to first page when items per page changes
        refreshData(1, newItemsPerPage); // Fetch data with updated itemsPerPage
    };

    // Delete testimonial
    const handledelete = async (id) => {
        try {
            const result = await axiosInstance.delete(`/api/webUpdate/delete-testimonial/${id}`);
            if (result.data.success) {
                toast.success(" Testimonial deleted successfully");
            }
            refreshData(currentPage); // Refresh data after deletion

        } catch (error) {
            console.error(" Error deleting testimonial:", error);
        }
    };


    useEffect(() => {
        setCompanyData(alltestimonial);
    }, [alltestimonial]);

    useEffect(() => {
        refreshData(currentPage, itemsPerPage); // Fetch data whenever currentPage or itemsPerPage changes
        console.log("Current Page Updated:", currentPage);
    }, [currentPage, itemsPerPage]);

    return (
        <div className="w-full h-auto shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)] rounded-2xl">
            <div className="flex justify-between items-center pt-6 px-6 bg-white rounded-tr-2xl rounded-tl-2xl pb-5">
                <p class="w-[272px] h-[36px] font-poppins font-bold text-[24px] leading-[100%] tracking-[0px] text-black">Testimonials Updated</p>
                <div className="flex gap-4">
                    <div
                        className="flex justify-center items-center gap-2 border border-[#095EFC] px-4 rounded-lg py-2 cursor-pointer"
                        onClick={() => {


                            const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                            if (subAdminData && subAdminData.moduleAccess) {
                                // Extract ticketsRaised module
                                const WebUpdate = subAdminData.moduleAccess.webUpdate;


                                // Example usage
                                if (WebUpdate.view && WebUpdate.edit) {
                                    // Both view and edit are true → allow action
                                    addTestimonial(true)
                                } else if (WebUpdate.view) {
                                    // Only view is true → deny edit
                                    toast.error("Access Denied");
                                } else {
                                    // Neither view nor edit → deny access
                                    toast.error("Access Denied");
                                }
                            } else {
                                addTestimonial(true)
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
                        <p className="text-[#095EFC] font-poppins font-medium text-[18px] w-[201px] h-[27px]">Add New Testimonials</p>
                    </div>
                </div>
            </div>
                        
            <div>
                <div className="overflow-x-auto block bg-[#F5F5F7]">
                    <table className="w-full">
                        <thead className="text-[#7C7F86] text-[13px] font-semibold">
                            <tr>
                                <th className="text-center p-3 w-16">S. No.</th>
                                <th className="text-left p-3 pl-10">User Name</th>
                                <th className="text-left p-3">Company Name</th>
                                <th className="text-left p-3">Role</th>
                                <th className="text-left p-3">Feedback</th>
                                <th className="text-center p-3">Status</th>
                                <th className="text-center p-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-[13px] bg-white text-[#7C7F86]">
                            {currentItems.map((company, idx) => (
                                <tr key={idx} className="border-y border-[#F5F7F6]">
                                    <td className="text-center p-3">{company.serialNo}.</td>
                                    <td className="text-left p-3  pl-10 font-medium text-center text-black">{company.userName}</td>
                                    <td className="text-left p-3 ">{company.companyName}</td>
                                    <td className="text-left p-3">{company.jobTitle}</td>
                                    <td className="text-left p-3 max-w-[100px] text-left">
                                        <span className="block truncate">{company.feedback}</span>
                                    </td>
                                    <td className="text-center p-3">
                                        <span
                                            className={`text-[11px] font-semibold font-poppins inline-flex items-center justify-center py-1 w-[90px] rounded-full text-xs font-normal
                                                  ${company.status === 'Active'
                                                    ? 'bg-[#DDFAE6] text-[#478560]'
                                                    : 'bg-[#FFDED2] text-[#E74F35]'
                                                }`}
                                        >
                                            {company.status}
                                        </span>
                                    </td>
                                    <td className="p-3 space-x-4 text-center flex flex-row justify-center items-center">
                                        <button
                                            type="button"
                                            className="text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                                            onClick={() => {

                                                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                                                if (subAdminData && subAdminData.moduleAccess) {
                                                    // Extract ticketsRaised module
                                                    const WebUpdate = subAdminData.moduleAccess.webUpdate;


                                                    // Example usage
                                                    if (WebUpdate.view && WebUpdate.edit) {
                                                        // Both view and edit are true → allow action
                                                        TestimonialEdit(true);
                                                        setterminalData(company);
                                                        refreshData(currentPage);
                                                    } else if (WebUpdate.view) {
                                                        // Only view is true → deny edit
                                                        toast.error("Access Denied");
                                                    } else {
                                                        // Neither view nor edit → deny access
                                                        toast.error("Access Denied");
                                                    }
                                                } else {
                                                    TestimonialEdit(true);
                                                    setterminalData(company);
                                                    refreshData(currentPage);
                                                }





                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                                                <path d="M4.95703 12.0455L8.08291 12.0349L14.9056 5.27741C15.1733 5.00966 15.3207 4.65408 15.3207 4.27583C15.3207 3.89758 15.1733 3.54199 14.9056 3.27424L13.7822 2.15083C13.2467 1.61533 12.3124 1.61816 11.7811 2.1487L4.95703 8.90762V12.0455ZM12.7806 3.15241L13.9061 4.2737L12.7749 5.39429L11.6515 4.27158L12.7806 3.15241ZM6.3737 9.49837L10.6449 5.26749L11.7684 6.39091L7.49782 10.6204L6.3737 10.6239V9.49837Z" fill="#697381" />
                                                <path d="M3.54167 14.875H13.4583C14.2396 14.875 14.875 14.2396 14.875 13.4583V7.3185L13.4583 8.73517V13.4583H5.77858C5.76017 13.4583 5.74104 13.4654 5.72263 13.4654C5.69925 13.4654 5.67587 13.459 5.65179 13.4583H3.54167V3.54167H8.39162L9.80829 2.125H3.54167C2.76037 2.125 2.125 2.76037 2.125 3.54167V13.4583C2.125 14.2396 2.76037 14.875 3.54167 14.875Z" fill="#697381" />
                                            </svg>
                                        </button>
                                        <button
                                            type="button"
                                            className="text-red-600 hover:text-red-800 transition-colors cursor-pointer"
                                            onClick={() => {
                                                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                                                if (subAdminData && subAdminData.moduleAccess) {
                                                    // Extract ticketsRaised module
                                                    const WebUpdate = subAdminData.moduleAccess.webUpdate;


                                                    // Example usage
                                                    if (WebUpdate.view && WebUpdate.edit) {
                                                        // Both view and edit are true → allow action
                                                        setisOpenDelete(true)
                                                        setdata(company.id)
                                                    } else if (WebUpdate.view) {
                                                        // Only view is true → deny edit
                                                        toast.error("Access Denied");
                                                    } else {
                                                        // Neither view nor edit → deny access
                                                        toast.error("Access Denied");
                                                    }
                                                } else {
                                                    setisOpenDelete(true)
                                                    setdata(company.id)
                                                }   



                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="14" viewBox="0 0 11 14" fill="none">
                                                <path d="M8.64286 4.66667V12.4444H2.35714V4.66667H8.64286ZM7.46429 0H3.53571L2.75 0.777778H0V2.33333H11V0.777778H8.25L7.46429 0ZM10.2143 3.11111H0.785714V12.4444C0.785714 13.3 1.49286 14 2.35714 14H8.64286C9.50714 14 10.2143 13.3 10.2143 12.4444V3.11111Z" fill="#697381" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <ConfirmDeleteModal2 isOpen={isOpenDelete} onClose={setisOpenDelete} onConfirm={handledelete} deletedData={data}  />
                

                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white text-gray-600 py-5 px-5 rounded-b-2xl">
                    {/* Show entries dropdown */}
                    <div className="flex gap-4 items-center justify-center">
                        <p>Show</p>
                        <select
                            className="border border-[#BCBCBC] rounded-md"
                            value={itemsPerPage}
                            onChange={handleItemsPerPageChange}
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={15}>15</option>
                            <option value={20}>20</option>
                            <option value={25}>25</option>
                        </select>
                        <p>Entries</p>
                    </div>

                    {/* Pagination controls */}
                    <div className="flex h-9 justify-center items-center border border-[#BCBCBC] rounded-xl">
                        {/* Previous */}
                        <button
                            className="cursor-pointer px-4 h-full text-sm hover:bg-gray-100 disabled:text-gray-400 "
                            disabled={currentPage === 1}
                            onClick={goToPrevPage}
                        >
                            Previous
                        </button>

                        {/* Page numbers */}
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {

                            if (page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1) {
                                return (
                                    <button
                                        key={page}
                                        className={`px-3 text-sm h-full border-transparent ${currentPage === page
                                            ? "bg-blue-600 text-white shadow-md"
                                            : "text-blue-600 hover:bg-gray-100"
                                            }`}
                                        onClick={() => paginate(page)}
                                    >
                                        {page}
                                    </button>)
                            }

                            // Ellipsis logic
                            if (
                                (page === currentPage - 2 || page === currentPage + 2) &&
                                totalPages > 4
                            ) {
                                return (
                                    <span key={page} className="px-2  text-sm hover:bg-gray-100 text-gray-500">
                                        ...
                                    </span>
                                );
                            }

                            return null;

                        }

                        )
                        }

                        {/* Next */}
                        <button
                            className="cursor-pointer px-4 h-full text-sm hover:bg-gray-100 disabled:text-gray-400 "
                            disabled={currentPage === totalPages}
                            onClick={goToNextPage}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TestimonialsUpdated;








