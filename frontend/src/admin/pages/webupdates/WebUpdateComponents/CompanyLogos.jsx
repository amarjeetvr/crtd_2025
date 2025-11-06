import React, { useState, useEffect } from 'react';
import axiosInstance from "../../../../config/axiosConfig";
import { toast } from 'react-toastify';
import ConfirmDeleteModal from './ConfirmDeleteModal1';
// import NewLogoUpload from './NewLogoUpload'; 

function CompanyLogos({ addLogo, editLogo, showEdit, value, refreshData }) {
    const [logos, setLogos] = useState(value || []);
    const [pageSize, setPageSize] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState({
        totalRecords: 0,
        totalPages: 1,
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [logoToDeleteId, setLogoToDeleteId] = useState(null);

    // Fetch logos from backend
    const fetchLogos = async (page = 1, size = pageSize) => {
        try {
            const res = await axiosInstance.get(
                `/api/webUpdate/get-all-logos?page=${page}&limit=${size}`
            );
            if (res.data.success) {
                setLogos(res.data.data);
                setPagination({
                    totalRecords: res.data.pagination?.totalRecords || res.data.totalRecords || 0,
                    totalPages: res.data.pagination?.totalPages || res.data.totalPages || 1,
                });
            }
        } catch (err) {
            console.error("Error fetching logos:", err);
            toast.error("Failed to fetch logos");
        }
    };

    // New function to handle the deletion only after confirmation
    const onConfirmDelete = async () => {
        if (!logoToDeleteId) return; // Exit if no ID is set

        try {
            const res = await axiosInstance.delete(`/api/webUpdate/delete-logo/${logoToDeleteId}`);
            if (res.data.success) {
                toast.success("Logo deleted successfully");
                // Refresh data. If last item on page is deleted, go back one page.
                if (logos.length === 1 && currentPage > 1) {
                    setCurrentPage((p) => p - 1);
                } else {
                    fetchLogos(currentPage, pageSize);
                }
            }
        } catch (err) {
            console.error("Error deleting logo:", err);
            toast.error("Failed to delete logo");
        } finally {
            // Close the modal and reset state, regardless of success or failure
            setIsModalOpen(false);
            setLogoToDeleteId(null);
        }
    };

    // Updated handleDelete to open the modal instead of deleting directly
    const handleDelete = (id) => {
        setLogoToDeleteId(id); // Set the ID of the logo to be deleted
        setIsModalOpen(true); // Open the modal
    };

    //Edit logo
    const handleEdit = (logo) => {
        const maxLength = 30; //making short to not exceed cards
        const shortLogo = logo.companyLogo.length > maxLength
            ? logo.companyLogo.slice(0, maxLength) + "..."
            : logo.companyLogo;

        editLogo([logo.companyName, shortLogo, logo.status, logo.companyLogo, logo.id]);
        showEdit(true);
    };

    useEffect(() => {
        fetchLogos(currentPage, pageSize);
    }, [currentPage, pageSize]);


    useEffect(() => {
        if (value && value.length) {
            setLogos(value);
        }
    }, [value]);

    return (
        <div className='bg-white w-auto shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)] rounded-2xl'>
            <div className='flex justify-between items-center px-6 pt-6 '>
                <p className='text-[22px] font-extrabold'>Manage Company Logos</p>
                <div className='flex justify-center items-center gap-2 border border-[#095EFC] px-2 rounded-lg py-2 cursor-pointer' onClick={() => {
                    const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));
                    if (subAdminData && subAdminData.moduleAccess) {
                        const WebUpdate = subAdminData.moduleAccess.webUpdate;
                        if (WebUpdate.view && WebUpdate.edit) {
                            addLogo(true)
                        } else if (WebUpdate.view) {
                            toast.error("Access Denied");
                        } else {
                            toast.error("Access Denied");
                        }
                    } else {
                        addLogo(true)
                    }
                }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M5.25 7.99984H10.9167M8.08333 5.1665V10.8332M15.1667 7.99984C15.1667 11.9119 11.9954 15.0832 8.08333 15.0832C4.17132 15.0832 1 11.9119 1 7.99984C1 4.08782 4.17132 0.916504 8.08333 0.916504C11.9954 0.916504 15.1667 4.08782 15.1667 7.99984Z" stroke="#095EFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p className='text-[#095EFC] font-semibold'>Add New Logo</p>
                </div>
            </div>
            <div className='pt-5'>
                <div className="overflow-x-auto block  bg-[#F5F5F7]">
                    <table className="w-full">
                        <thead className=" text-[#7C7F86] text-[13px] font-semibold">
                            <tr>
                                <th className="p-3 text-center w-[10%]">S. No.</th>
                                <th className="p-3 w-[25%] "><div className='text-left ml-40'>Company Name</div></th>
                                <th className="p-3 text-center w-[30%]">Logo</th>
                                <th className="p-3 text-center w-[20%]">Status</th>
                                <th className="p-3 text-center w-[15%]">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-[13px] bg-white  text-[#7C7F86] ">
                            {logos.map((logo, idx) => (
                                <tr key={logo.id} className="border-y border-[#F5F7F6]">
                                    {/* S. No. */}
                                    <td className="p-3 text-center">
                                        {(currentPage - 1) * pageSize + (idx + 1)}.
                                    </td>
                                    {/* Company name */}
                                    <td className="p-3 font-medium w-auto">
                                        <div className='text-left ml-40'>{logo.companyName}</div>
                                    </td>
                                    {/* Logo */}
                                    <td className="p-3 text-center">
                                        <img
                                            src={logo.companyLogo}
                                            alt={logo.companyName}
                                            className="h-8 mx-auto"
                                        />
                                    </td>
                                    {/* Status */}
                                    <td className="p-3 text-center">
                                        <span
                                            className={`text-[11px] font-semibold font-poppins inline-flex items-center justify-center py-1 w-[90px] rounded-full
                                                ${logo.status === 'Active'
                                                    ? 'bg-[#DDFAE6] text-[#478560]'
                                                    : 'bg-[#FFDED2] text-[#E74F35]'}`}
                                        >
                                            {logo.status}
                                        </span>
                                    </td>
                                    {/* Action buttons */}
                                    <td className="p-3 space-x-4 text-center flex flex-row justify-center items-center mt-2">
                                        {/* Edit */}
                                        <button
                                            type="button"
                                            className="text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                                            onClick={() => {
                                                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));
                                                if (subAdminData && subAdminData.moduleAccess) {
                                                    const WebUpdate = subAdminData.moduleAccess.webUpdate;
                                                    if (WebUpdate.view && WebUpdate.edit) {
                                                        handleEdit(logo)
                                                    } else if (WebUpdate.view) {
                                                        toast.error("Access Denied");
                                                    } else {
                                                        toast.error("Access Denied");
                                                    }
                                                } else {
                                                    handleEdit(logo)
                                                }
                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                                                <path d="M4.95703 12.0455L8.08291 12.0349L14.9056 5.27741C15.1733 5.00966 15.3207 4.65408 15.3207 4.27583C15.3207 3.89758 15.1733 3.54199 14.9056 3.27424L13.7822 2.15083C13.2467 1.61533 12.3124 1.61816 11.7811 2.1487L4.95703 8.90762V12.0455ZM12.7806 3.15241L13.9061 4.2737L12.7749 5.39429L11.6515 4.27158L12.7806 3.15241ZM6.3737 9.49837L10.6449 5.26749L11.7684 6.39091L7.49782 10.6204L6.3737 10.6239V9.49837Z" fill="#697381" />
                                                <path d="M3.54167 14.875H13.4583C14.2396 14.875 14.875 14.2396 14.875 13.4583V7.3185L13.4583 8.73517V13.4583H5.77858C5.76017 13.4583 5.74104 13.4654 5.72263 13.4654C5.69925 13.4654 5.67587 13.459 5.65179 13.4583H3.54167V3.54167H8.39162L9.80829 2.125H3.54167C2.76037 2.125 2.125 2.76037 2.125 3.54167V13.4583C2.125 14.2396 2.76037 14.875 3.54167 14.875Z" fill="#697381" />
                                            </svg>
                                        </button>
                                        {/* Delete - Updated onClick handler */}
                                        <button
                                            type="button"
                                            className="text-red-600 hover:text-red-800 transition-colors cursor-pointer"
                                            onClick={() => {
                                                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));
                                                if (subAdminData && subAdminData.moduleAccess) {
                                                    const WebUpdate = subAdminData.moduleAccess.webUpdate;
                                                    if (WebUpdate.view && WebUpdate.edit) {
                                                        handleDelete(logo.id);
                                                    } else if (WebUpdate.view) {
                                                        toast.error("Access Denied");
                                                    } else {
                                                        toast.error("Access Denied");
                                                    }
                                                } else {
                                                    handleDelete(logo.id);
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
                            {logos.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-6 text-gray-500">
                                        No logos found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white text-gray-600 py-5 px-5 rounded-b-2xl">
                    <div className="flex gap-4 items-center justify-center">
                        <p>Show</p>
                        <select
                            className="cursor-pointer border border-[#BCBCBC] rounded-md"
                            value={pageSize}
                            onChange={(e) => {
                                const newSize = Number(e.target.value);
                                setPageSize(newSize);
                                setCurrentPage(1);
                            }}
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={15}>15</option>
                            <option value={20}>20</option>
                            <option value={25}>25</option>
                        </select>
                        <p>Entries</p>
                    </div>

                    <div className="flex h-9 justify-center items-center border border-[#BCBCBC] rounded-xl">
                        <button
                            className="cursor-pointer px-4 h-full border-transparent hover:bg-gray-100 disabled:text-gray-400 "
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        >
                            Previous
                        </button>
                        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => {
                            if (page === 1 || page === pagination.totalPages || (Math.abs(page - currentPage) <= 1)) {
                              return  (
                                    <button
                                        key={page}
                                        className={`px-3 text-sm h-full border-transparent ${currentPage === page
                                            ? "bg-blue-600 text-white shadow-md"
                                            : "text-blue-600 hover:bg-gray-100"
                                            }`}
                                        onClick={() => setCurrentPage(page)}
                                    >
                                        {page}
                                    </button>
                                )
                            }
                            // Ellipsis logic
                            if (
                                (page === currentPage - 2 || page === currentPage + 2) &&
                                pagination.totalPages > 4
                            ) {
                                return (
                                    <span key={page} className="px-2 text-sm text-gray-500">
                                        ...
                                    </span>
                                );
                            }


                        }
                        )}
                        <button
                            className="cursor-pointer px-4 h-full border-transparent hover:bg-gray-100 disabled:text-gray-400 "
                            disabled={currentPage === pagination.totalPages}
                            onClick={() =>
                                setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))
                            }
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <ConfirmDeleteModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={onConfirmDelete}
            />
        </div>
    );
}

export default CompanyLogos;