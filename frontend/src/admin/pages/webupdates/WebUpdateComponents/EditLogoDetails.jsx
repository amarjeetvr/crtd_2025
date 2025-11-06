import React, { useState, useRef, useEffect } from 'react';
import axiosInstance from "../../../../config/axiosConfig";
import { toast } from 'react-toastify';

function EditLogoDetails({ showEdit, editLogoDetails, refreshData }) {

    const fileInputRef = useRef(null);
    const [companyName, setCompanyName] = useState('');
    const [status, setStatus] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewLogoUrl, setPreviewLogoUrl] = useState(''); // To display current/new logo
    const [loading, setLoading] = useState(false);

    // Effect fr initialize form fields when editLogoDetails changes
    useEffect(() => {
        if (editLogoDetails && editLogoDetails.length > 0) {
            setCompanyName(editLogoDetails[0]); // Company Name
            setStatus(editLogoDetails[2]);      // Status
            setPreviewLogoUrl(editLogoDetails[3]); // Full Logo URL for display
            setSelectedFile(null); // Reset particular new edit selection
        }
    }, [editLogoDetails]);

    const handleFileClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setSelectedFile(file);
        if (file) {
            setPreviewLogoUrl(URL.createObjectURL(file)); // Create prev link for the new file
        } else {
            //revert to the original logo or an empty state if no file
            setPreviewLogoUrl(editLogoDetails[3] || '');
        }
    };

    const handleUpdate = async () => {
        const logoId = editLogoDetails[4]; //passed props id
        if (!logoId) {
            toast.error("Error: Logo ID not found for update.");
            return;
        }

        const formData = new FormData();
        formData.append('companyName', companyName);
        formData.append('status', status);

        if (selectedFile) {
            formData.append('companyLogo', selectedFile); //new file
        }

        try {
          setLoading(true);
            const res = await axiosInstance.put(`/api/webUpdate/update-logo/${logoId}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (res.data.success) {
                toast.success('Logo updated successfully!');
                showEdit(false);
                refreshData();
            } else {
                toast.error(res.data.message || 'Failed to update logo.');
            }
        } catch (err) {
            console.error('Error updating logo:', err);
            if (err.response && err.response.data && err.response.data.message) {
                toast.error(err.response.data.message);
            } else {
                toast.error('An error occurred while updating the logo.');
            }
        }finally {
            setLoading(false); // <-- stop loader
        }
    };

    return (
        <div>
            <div className='h-fit w-[80vw] md:w-[600px] bg-white border border-[#E3E3E3] rounded-xl'>
                <div className='flex justify-between items-center px-4 py-6'>
                    <p className='font-bold'>Edit Logo</p>
                    <div className='cursor-pointer' onClick={() => showEdit(false)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M1.78922 0.294524L6 4.50513L10.189 0.316341C10.2815 0.217858 10.393 0.139075 10.5167 0.0847163C10.6404 0.0303576 10.7738 0.00154281 10.9089 0C11.1983 0 11.4757 0.114926 11.6803 0.319497C11.8849 0.524067 11.9998 0.801524 11.9998 1.09083C12.0024 1.22457 11.9776 1.35742 11.9269 1.48122C11.8763 1.60502 11.8008 1.71717 11.7053 1.81078L7.46177 5.99957L11.7053 10.2429C11.8851 10.4188 11.9905 10.657 11.9998 10.9083C11.9998 11.1976 11.8849 11.4751 11.6803 11.6796C11.4757 11.8842 11.1983 11.9991 10.9089 11.9991C10.7699 12.0049 10.6312 11.9817 10.5016 11.931C10.3721 11.8803 10.2544 11.8032 10.1562 11.7046L6 7.49401L1.80012 11.6937C1.70795 11.7889 1.59784 11.8649 1.47614 11.9173C1.35444 11.9698 1.22356 11.9976 1.09105 11.9991C0.801736 11.9991 0.524267 11.8842 0.319688 11.6796C0.115109 11.4751 0.000177493 11.1976 0.000177493 10.9083C-0.00236588 10.7746 0.0224482 10.6417 0.0730971 10.5179C0.123746 10.3941 0.199161 10.282 0.294714 10.1884L4.53822 5.99957L0.294714 1.75624C0.114921 1.58035 0.00949316 1.34217 0.000177493 1.09083C0.000177493 0.801524 0.115109 0.524067 0.319688 0.319497C0.524267 0.114926 0.801736 0 1.09105 0C1.35286 0.00327249 1.60377 0.109083 1.78922 0.294524Z" fill="#7F7F7F"/>
                        </svg>
                    </div>
                </div>

                {/* Upload Box */}
                <div className='bg-[#e3fbff] h-auto mx-5 border border-dashed border-[#58A2AF]'>
                    <div className='flex flex-col justify-center items-center gap-0.5 pt-6'>
                        <div className="w-10 h-10">
                            {/* Display the current logo or a preview of the new one */}
                            {previewLogoUrl ? (
                                <img src={previewLogoUrl} alt="Company Logo" className="w-full h-full object-contain" />
                            ) : (
                                <p className="text-gray-400">No Logo</p> // Placeholder if no logo is available
                            )}
                        </div>
                        <p className='text-[#737373] text-[16px]'>
                            Drag & drop your image or
                            <span
                                className='underline text-[#007672] ml-1 cursor-pointer'
                                onClick={handleFileClick}
                            >
                                Select files
                            </span>
                        </p>
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                        />
                        {selectedFile && (
                            <p className="text-[14px]">Selected: {selectedFile.name}</p>
                        )}
                    </div>
                </div>

                {/* Form Inputs */}
                <div className='flex justify-around items-center pt-4'>
                    <div>
                        <p className='text-[16px] text-[#2F2F2F]'>Company Name</p>
                        <input
                            type="text"
                            className='border-2 border-[#919191] rounded-lg mt-1 px-2 h-[38px] text-[#717171]'
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                        /> 
                    </div>
                    <div className="flex flex-col relative">
                        <p className='text-[16px] text-[#2F2F2F]'>Status</p>
                        <select
                            className='px-2 border-2 border-[#919191] rounded-lg mt-1 h-[38px] w-[200px] appearance-none'
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="">Select</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <span className="pointer-events-none absolute right-2 bottom-2">
                            <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M13.0609 16.0599C12.7796 16.3408 12.3984 16.4986 12.0009 16.4986C11.6034 16.4986 11.2221 16.3408 10.9409 16.0599L5.28288 10.4039C5.00161 10.1225 4.84366 9.74089 4.84375 9.34304C4.84384 8.94518 5.00198 8.56365 5.28338 8.28239C5.56477 8.00113 5.94637 7.84317 6.34423 7.84326C6.74209 7.84336 7.12361 8.00149 7.40488 8.28289L12.0009 12.8789L16.5969 8.28289C16.8797 8.00952 17.2585 7.85814 17.6518 7.86137C18.0451 7.8646 18.4214 8.02218 18.6996 8.30016C18.9779 8.57815 19.1358 8.95429 19.1394 9.34759C19.143 9.74088 18.992 10.1199 18.7189 10.4029L13.0619 16.0609L13.0609 16.0599Z"
                                fill="#7A7A7A"
                            />
                            </svg>
                        </span>
                    </div>
                </div>

                {/* Buttons */}
                <div className='flex justify-end mr-5 pt-5 gap-4 mb-4'>
                    <button className='bg-[#6C757D] w-[82px] h-[35px] rounded-lg text-white font-semibold cursor-pointer' onClick={() => showEdit(false)}>
                        Cancel
                    </button>
                    <button
                        className='bg-blue-600 w-[122px] h-[35px] rounded-lg text-white font-semibold flex items-center justify-center cursor-pointer'
                        onClick={handleUpdate}
                        disabled={loading}
                    >
                        {loading ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                            </svg>
                        ) : "Update Logo"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EditLogoDetails;
