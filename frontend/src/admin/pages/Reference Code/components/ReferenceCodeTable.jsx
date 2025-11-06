import React, { useState, useMemo } from "react";
import { Edit, Trash2, Eye, Search } from "lucide-react";

import CreateReferenceModal from "./CreateReferenceModal";
import EditButton from "./EditButton";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import { useEffect } from "react";
import axiosInstance from "../../../../config/axiosConfig";
import { toast } from 'react-toastify';


const statusColors = {
    "Ref. Code Created": "bg-orange-100 text-orange-700",
    "Account Created": "bg-blue-100 text-blue-700",
    "Membership Done": "bg-green-100 text-green-700",
};

const ReferenceCodeTable = ({ totalReference, totalAccountCreate, pendingAccountCreate }) => {
    const [search, setSearch] = useState("");

    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const filteredData = useMemo(() => {
        return data.filter(
            (item) =>
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.email.toLowerCase().includes(search.toLowerCase()) ||
                item.whatsapp.includes(search)
        );
    }, [search, data]);

    const totalPages = Math.ceil(filteredData.length / rowsPerPage);
    const paginatedData = filteredData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

    const handleDelete = async (id, user) => {
        const StringCode = String(user.refCode);
        setIsDeleting(true); // Start loading
        try {
            // backend expects referenceId, which is the id
            const res = await axiosInstance.delete(`/api/references/delete/${StringCode}`);
            if (res.data.success) {
                // remove from local state after successful deletion
                setData((prev) => prev.filter((u) => u.id !== id));
                toast.success("Reference code deleted successfully!");
                // Close the modal after successful deletion
                setIsDeleteModalOpen(false);
                setUserToDelete(null);
            }
        } catch (error) {
            console.error("Error deleting reference:", error.response?.data || error.message);
            toast.error(error.response?.data?.message || "Failed to delete reference code!");
        } finally {
            setIsDeleting(false); // Stop loading
        }
    };

    const handleDeleteClick = (user) => {
        setUserToDelete(user);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (userToDelete) {
            handleDelete(userToDelete.id, userToDelete);
        }
    };

    // Separate states for modals
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [userToDelete, setUserToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleSubmit = (newData) => {
        // Add the new reference to the local state
        const newReference = {
            id: data.length + 1,
            name: newData.name,
            email: newData.email,
            whatsapp: newData.phone,
            refCode: newData.refCode,
            status: "Ref. Code Created"
        };
        setData((prev) => [newReference, ...prev]);

        // Update counters
        const newTotalReference = data.length + 1;
        const newPendingAccountCreate = data.filter(item => item.status === "Ref. Code Created").length + 1;

        totalReference(newTotalReference);
        pendingAccountCreate(newPendingAccountCreate);
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
        setIsEditModalOpen(true);
    };


    useEffect(() => {
        const fetchReferences = async () => {
            try {
                const response = await axiosInstance.get("/api/references/list");
                const apiData = response.data.data;

                const changedResponseData = apiData.map((item, index) => ({
                    id: index + 1,
                    name: item.name,
                    email: item.email,
                    whatsapp: item.phone,
                    refCode: item.refCode,
                    status: item.status
                }));


                const userCount = await axiosInstance.get("/api/references/users/count");

                totalAccountCreate(userCount.data.totalUsers);

                const totalReferenceone = changedResponseData.length;


                const pendingAccountCreateone = changedResponseData.filter(
                    (item) => item.status === "Ref. Code Created"
                ).length;


                totalReference(totalReferenceone),
                    pendingAccountCreate(pendingAccountCreateone),



                    setData(changedResponseData);



                // setmockData(response.data.data);
            } catch (error) {
                console.error("Error fetching references:", error);
            }
        };

        fetchReferences();
    }, [isCreateModalOpen, isEditModalOpen, totalReference, totalAccountCreate, pendingAccountCreate]);

    return (
        <div className=" w-full h-auto rounded-2xl mt-6 bg-white shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)]" >
            <div className="md:p-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Reference Code Status</h2>
                    <div className="flex gap-3">
                        <div className="relative">
                            <Search
                                size={16}
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                placeholder="Search user..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10 pr-2 py-[10px] mt-[1px] border w-51 border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div
                            className='flex justify-center items-center gap-2 border border-[#095EFC] px-2 rounded-lg py-2 cursor-pointer'
                            onClick={() => {
                                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                                if (subAdminData && subAdminData.moduleAccess) {
                                    // Extract ticketsRaised module
                                    const ReferenceCode = subAdminData.moduleAccess.referenceCode;

                                    console.log(ReferenceCode);
                                    // ticketsAccess will be: { view: true, edit: false }

                                    // Example usage
                                    if (ReferenceCode.view && ReferenceCode.edit) {
                                        // Both view and edit are true → allow action
                                        setIsCreateModalOpen(true);
                                    } else if (ReferenceCode.view) {
                                        // Only view is true → deny edit
                                        toast.error("Access Denied");
                                    } else {
                                        // Neither view nor edit → deny access
                                        toast.error("Access Denied");
                                    }
                                } else {
                                    setIsCreateModalOpen(true)
                                }

                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M5.25 7.99984H10.9167M8.08333 5.1665V10.8332M15.1667 7.99984C15.1667 11.9119 11.9954 15.0832 8.08333 15.0832C4.17132 15.0832 1 11.9119 1 7.99984C1 4.08782 4.17132 0.916504 8.08333 0.916504C11.9954 0.916504 15.1667 4.08782 15.1667 7.99984Z" stroke="#095EFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <p className='text-[#095EFC]'>Create Ref. Code</p>
                        </div>
                    </div>
                </div>

                {/* Create Modal */}
                <CreateReferenceModal
                    isOpen={isCreateModalOpen}
                    onClose={() => setIsCreateModalOpen(false)}
                    onSubmit={handleSubmit}
                />

                {/* Edit Modal */}
                <EditButton
                    isOpen={isEditModalOpen}
                    onClose={() => {

                        const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                        if (subAdminData && subAdminData.moduleAccess) {
                            // Extract ticketsRaised module
                            const ReferenceCode = subAdminData.moduleAccess.referenceCode;

                            console.log(ReferenceCode);
                            // ticketsAccess will be: { view: true, edit: false }

                            // Example usage
                            if (ReferenceCode.view && ReferenceCode.edit) {
                                // Both view and edit are true → allow action
                                setIsEditModalOpen(false)
                            } else if (ReferenceCode.view) {
                                // Only view is true → deny edit
                                toast.error("Access Denied");
                            } else {
                                // Neither view nor edit → deny access
                                toast.error("Access Denied");
                            }
                        } else {
                            setIsEditModalOpen(false)
                        }


                    }}
                    initialData={selectedUser}   // ✅ pass as initialData (not "user")
                    onSubmit={(updatedUser) => {
                        setData((prev) =>
                            prev.map((user) =>
                                user.id === updatedUser.id ? { ...user, ...updatedUser } : user
                            )
                        );
                    }}
                />

                {/* Delete Confirmation Modal */}
                <DeleteConfirmationModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => {



                        const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                        if (subAdminData && subAdminData.moduleAccess) {
                            // Extract ticketsRaised module
                            const ReferenceCode = subAdminData.moduleAccess.referenceCode;

                            console.log(ReferenceCode);
                            // ticketsAccess will be: { view: true, edit: false }

                            // Example usage
                            if (ReferenceCode.view && ReferenceCode.edit) {
                                // Both view and edit are true → allow action
                                if (!isDeleting) { // Only allow close if not deleting
                                    setIsDeleteModalOpen(false);
                                    setUserToDelete(null);
                                }
                            } else if (ReferenceCode.view) {
                                // Only view is true → deny edit
                                toast.error("Access Denied");
                            } else {
                                // Neither view nor edit → deny access
                                toast.error("Access Denied");
                            }
                        } else {
                            if (!isDeleting) { // Only allow close if not deleting
                                setIsDeleteModalOpen(false);
                                setUserToDelete(null);
                            }
                        }

                    }}
                    onConfirm={handleConfirmDelete}
                    userInfo={userToDelete}
                    isLoading={isDeleting}
                />

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="text-center bg-gray-100 text-sm font-semibold">
                                <th className="p-3">S. No.</th>
                                <th className="p-3">Full Name</th>
                                <th className="p-3">Email ID</th>
                                <th className="p-3">Whatsapp</th>
                                <th className="p-3">Reference Code</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedData.map((user, index) => (
                                <tr key={user.id} className="border-t border-gray-200 text-sm hover:bg-gray-50 text-center">
                                    <td className="p-3">{(page - 1) * rowsPerPage + index + 1}.</td>
                                    <td className="p-3 font-medium">{user.name}</td>
                                    <td className="p-3">{user.email}</td>
                                    <td className="p-3">{user.whatsapp}</td>
                                    <td className="p-3">{user.refCode}</td>
                                    <td className="p-3">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusColors[user.status]}`}
                                        >
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="p-3 flex gap-2">
                                        <button
                                            className="p-1 hover:text-blue-600 cursor-pointer"
                                            onClick={() => {
                                                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                                                if (subAdminData && subAdminData.moduleAccess) {
                                                    // Extract ticketsRaised module
                                                    const ReferenceCode = subAdminData.moduleAccess.referenceCode;

                                                    console.log(ReferenceCode);
                                                    // ticketsAccess will be: { view: true, edit: false }

                                                    // Example usage
                                                    if (ReferenceCode.view && ReferenceCode.edit) {
                                                        // Both view and edit are true → allow action
                                                        if (!isDeleting) { // Only allow close if not deleting
                                                            handleEdit(user)
                                                        }
                                                    } else if (ReferenceCode.view) {
                                                        // Only view is true → deny edit
                                                        toast.error("Access Denied");
                                                    } else {
                                                        // Neither view nor edit → deny access
                                                        toast.error("Access Denied");
                                                    }
                                                } else {
                                                    if (!isDeleting) { // Only allow close if not deleting
                                                        handleEdit(user)
                                                    }
                                                }

                                            }}
                                        >
                                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M5.76172 12.8717L8.88759 12.8611L15.7103 6.10358C15.978 5.83583 16.1253 5.48025 16.1253 5.102C16.1253 4.72375 15.978 4.36817 15.7103 4.10042L14.5868 2.977C14.0513 2.4415 13.1171 2.44433 12.5858 2.97488L5.76172 9.73379V12.8717ZM13.5853 3.97858L14.7108 5.09987L13.5796 6.22046L12.4562 5.09775L13.5853 3.97858ZM7.17839 10.3245L11.4496 6.09367L12.5731 7.21708L8.30251 11.4465L7.17839 11.4501V10.3245Z" fill="#697381" /> <path d="M4.34635 15.7012H14.263C15.0443 15.7012 15.6797 15.0658 15.6797 14.2845V8.14467L14.263 9.56134V14.2845H6.58327C6.56485 14.2845 6.54573 14.2916 6.52731 14.2916C6.50394 14.2916 6.48056 14.2852 6.45648 14.2845H4.34635V4.36784H9.19631L10.613 2.95117H4.34635C3.56506 2.95117 2.92969 3.58655 2.92969 4.36784V14.2845C2.92969 15.0658 3.56506 15.7012 4.34635 15.7012Z" fill="#697381" /> </svg>                                        </button>

                                        <button
                                            className="p-1 hover:text-red-600 cursor-pointer"
                                            onClick={() => {

                                                const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                                                if (subAdminData && subAdminData.moduleAccess) {
                                                    // Extract ticketsRaised module
                                                    const ReferenceCode = subAdminData.moduleAccess.referenceCode;

                                                    console.log(ReferenceCode);
                                                    // ticketsAccess will be: { view: true, edit: false }

                                                    // Example usage
                                                    if (ReferenceCode.view && ReferenceCode.edit) {
                                                        // Both view and edit are true → allow action
                                                        if (!isDeleting) { // Only allow close if not deleting
                                                            handleDeleteClick(user)
                                                        }
                                                    } else if (ReferenceCode.view) {
                                                        // Only view is true → deny edit
                                                        toast.error("Access Denied");
                                                    } else {
                                                        // Neither view nor edit → deny access
                                                        toast.error("Access Denied");
                                                    }
                                                } else {
                                                    if (!isDeleting) { // Only allow close if not deleting
                                                        handleDeleteClick(user)
                                                    }
                                                }


                                            }}
                                        >
                                            <svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M9.11161 5.49284V13.2706H2.82589V5.49284H9.11161ZM7.93304 0.826172H4.00446L3.21875 1.60395H0.46875V3.15951H11.4688V1.60395H8.71875L7.93304 0.826172ZM10.683 3.93728H1.25446V13.2706C1.25446 14.1262 1.96161 14.8262 2.82589 14.8262H9.11161C9.97589 14.8262 10.683 14.1262 10.683 13.2706V3.93728Z" fill="#697381" /> </svg>
                                        </button>

                                    </td>
                                </tr>
                            ))}
                            {paginatedData.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="p-5 text-center text-gray-500">
                                        No results found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white text-gray-600 py-5 px-5 rounded-b-2xl">
                {/* Show entries dropdown */}
                <div className="flex gap-4 items-center justify-center">
                    <p>Show</p>
                    <select
                        className="border cursor-pointer border-[#BCBCBC] rounded-md"
                        value={rowsPerPage}
                        onChange={(e) => {
                            setRowsPerPage(Number(e.target.value));
                            setPage(1);
                        }}
                    >
                        {[5, 10, 15, 20, 25].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>
                    <p>Entries</p>
                </div>

                {/* Pagination controls */}
                {totalPages && (
                    <div className="flex h-9 justify-center items-center border border-[#BCBCBC] rounded-xl">
                        {/* Previous */}
                        <button
                            className="cursor-pointer h-full border-transparent px-4 text-sm hover:bg-gray-100 disabled:text-gray-400 "
                            disabled={page === 1}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                        >
                            Previous
                        </button>

                        {/* Page numbers */}
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                            if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) {
                                return (
                                    <button
                                        key={p}
                                        className={`px-3 h-full border-transparent text-sm ${page === p
                                            ? "bg-blue-600 text-white shadow-md"
                                            : "text-blue-600 hover:bg-gray-100"
                                            }`}
                                        onClick={() => setPage(p)}
                                    >
                                        {p}
                                    </button>
                                )
                            }
                                 // Ellipsis logic
                            if (
                                (p === page - 2 || p === page + 2) &&
                                totalPages > 4
                            ) {
                                return (
                                    <span key={p} className="px-2 text-sm hover:bg-gray-100 text-gray-500">
                                        ...
                                    </span>
                                );
                            }

                            return null;

                            })}

                        {/* Next */}
                        <button
                            className="cursor-pointer h-full px-4 text-sm hover:bg-gray-100 disabled:text-gray-400 "
                            disabled={page === totalPages}
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>


        </div>
    );
};

export default ReferenceCodeTable;
