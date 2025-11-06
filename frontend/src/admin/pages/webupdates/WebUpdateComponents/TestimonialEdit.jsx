import React, { useState, useEffect } from "react";
import axiosInstance from "../../../../config/axiosConfig";
import { toast } from "react-toastify";

function TestimonialEdit({ TestimonialEdit, finalTerminaldata, refreshData, totalp }) {
  const [formData, setFormData] = useState(finalTerminaldata);

  // Sync when parent sends new data
  useEffect(() => {
    setFormData(finalTerminaldata);
  }, [finalTerminaldata]);

  const handleUpdate = async () => {
    try {
      await axiosInstance.put(
        `/api/webUpdate/update-testimonial/${formData.id}`,
        formData
      );
      toast.success("Testimonial updated successfully!");
      TestimonialEdit(false);
      refreshData(totalp);
    } catch (error) {
      console.error("Error updating testimonial:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Restrict numbers for userName & jobTitle
    if (name === "userName" || name === "jobTitle") {
      const onlyLetters = value.replace(/[0-9]/g, ""); // remove digits
      setFormData({ ...formData, [name]: onlyLetters });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };


  return (
    <div className="fixed inset-0 flex justify-center items-center z-50 p-4">
      <div className="w-[701px] h-auto rounded-[20px] bg-white shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">

        {/* Header */}
        <div className="flex justify-between items-center px-6 pt-5">
          <p className="font-poppins font-semibold text-[20px] text-black px-2">
            Testimonial Edit
          </p>
          <div
            className="cursor-pointer"
            onClick={() => TestimonialEdit(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M1.78922 0.294524L6 4.50513L10.189 0.316341C10.2815 0.217858 10.393 0.139075 10.5167 0.0847163C10.6404 0.0303576 10.7738 0.00154281 10.9089 0C11.1983 0 11.4757 0.114926 11.6803 0.319497C11.8849 0.524067 11.9998 0.801524 11.9998 1.09083C12.0024 1.22457 11.9776 1.35742 11.9269 1.48122C11.8763 1.60502 11.8008 1.71717 11.7053 1.81078L7.46177 5.99957L11.7053 10.2429C11.8851 10.4188 11.9905 10.657 11.9998 10.9083C11.9998 11.1976 11.8849 11.4751 11.6803 11.6796C11.4757 11.8842 11.1983 11.9991 10.9089 11.9991C10.7699 12.0049 10.6312 11.9817 10.5016 11.931C10.3721 11.8803 10.2544 11.8032 10.1562 11.7046L6 7.49401L1.80012 11.6937C1.70795 11.7889 1.59784 11.8649 1.47614 11.9173C1.35444 11.9698 1.22356 11.9976 1.09105 11.9991C0.801736 11.9991 0.524267 11.8842 0.319688 11.6796C0.115109 11.4751 0.000177493 11.1976 0.000177493 10.9083C-0.00236588 10.7746 0.0224482 10.6417 0.0730971 10.5179C0.123746 10.3941 0.199161 10.282 0.294714 10.1884L4.53822 5.99957L0.294714 1.75624C0.114921 1.58035 0.00949316 1.34217 0.000177493 1.09083C0.000177493 0.801524 0.115109 0.524067 0.319688 0.319497C0.524267 0.114926 0.801736 0 1.09105 0C1.35286 0.00327249 1.60377 0.109083 1.78922 0.294524Z"
                fill="#7F7F7F"
              />
            </svg>
          </div>
        </div>

        <hr className="border-0.5 border-neutral-400 my-4" />

        {/* Form Fields */}
        <div className="grid grid-cols-3 gap-6 px-8  text-[#4B4B4B]">
          <div>
            <p className="text-[14px] font-semibold mb-1">User Name</p>
            <input
              type="text"
              name="userName"
              onChange={handleChange}
              value={formData.userName || ""}
              placeholder="Regal Kumar"
              className="border-1 text-[#4B4B4B] px-2 py-1 border-neutral-700 w-full rounded-md"
              onKeyDown={(e) => {
                if (/[0-9]/.test(e.key)) {
                  e.preventDefault();
                }
              }}
            />
          </div>
          <div>
            <p className="text-[14px] font-semibold mb-1">Company Name</p>
            <input
              type="text"
              name="companyName"
              onChange={handleChange}
              value={formData.companyName || ""}
              placeholder="Apple Inc"
              className="border-1 text-[#4B4B4B] px-2 py-1 border-neutral-700 w-full rounded-md"
            />
          </div>
          <div className="flex flex-col relative">
            <p className="text-[14px] font-semibold mb-1">Status</p>
            <select
              name="status"
              onChange={handleChange}
              value={formData.status || ""}
              className="border-1 text-[#4B4B4B] px-2 py-1 border-neutral-700 w-full rounded-md appearance-none cursor-pointer"
            >
              <option value="">Select Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <span className="pointer-events-none absolute right-2 bottom-1"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down-icon lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg></span>
          </div>
        </div>

        <div className="px-8  mt-6">
          <p className="text-[14px] text-[#4B4B4B] font-semibold mb-1">JobTitle</p>
          <input
            type="text"
            name="jobTitle"
            onChange={handleChange}
            value={formData.jobTitle || ""}
            placeholder="Active"
            className="border-1 text-[#4B4B4B] px-2 py-1 border-neutral-700 w-full rounded-md"
          />
        </div>

        {/* Feedback */}
        <div className="px-8 mt-6">
          <p className="pb-2 text-[#4B4B4B] font-semibold">Feedback</p>
          <textarea
            rows="3"
            value={formData.feedback || ""}
            name="feedback"
            onChange={handleChange}
            placeholder="Visually consistent with company branding - looks professional and Perfect resolution and format. Great job!"
            className="border-1 text-[#4B4B4B] border-neutral-700 rounded-md px-2 py-2 w-full text-sm resize-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end px-8 pt-6 pb-6 gap-3">
          <button
            onClick={() => TestimonialEdit(false)}
            className="bg-[#6C757D] w-[80px] h-[40px] rounded-[7px] text-white font-semibold text-sm shadow-sm hover:opacity-90 transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleUpdate}
            className="bg-[#0769fc] w-[80px] h-[40px] rounded-[7px] text-white font-semibold text-sm shadow-sm hover:opacity-90 transition cursor-pointer"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}

export default TestimonialEdit;