import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CreateJobModal = ({ isOpen, onClose, job, onSave, isEdit }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    salaryRange: '',
    skills: '',
    employmentType: 'Full-Time',
    workMode: 'On-Site',
    location: '',
    vacancies: '',
    clientCompany: '',
    jobDescription: '',
    hiringStatus: '' 
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (job && isEdit) {
      setFormData({
        title: job.jobTitle ?? "",
        category: job.jobCategory ?? "",
        salaryRange: job.salaryPackage ?? "",
        skills: Array.isArray(job.requiredSkills)
          ? job.requiredSkills.join(", ")
          : job.requiredSkills ?? "",
        employmentType: job.employmentType ?? "Full-Time",
        workMode: job.workMode ?? "On-Site",
        action: job.jobStatus ?? "",
        location: job.location ?? job.jobLocation ?? "",
        vacancies: job.numberOfVacancies ?? job.vacancies
          ? String(job.numberOfVacancies ?? job.vacancies)
          : "",
        clientCompany: job.clientCompany ?? job.clientCompanies ?? "",
        jobDescription: job.jobDescription ?? job.description ?? "",
        hiringStatus: job.hiringStatus ?? "Hiring Closed" 
      });
    } else {
      setFormData({
        title: "",
        category: "",
        salaryRange: "",
        skills: "",
        employmentType: "Full-Time",
        workMode: "On-Site",
        action: "",
        location: "",
        vacancies: "",
        clientCompany: "",
        jobDescription: "",
        hiringStatus: "Hiring Closed" 
      });
    }
    setErrors({});
  }, [job, isEdit, isOpen]);

  const validateForm = () => {
    const newErrors = {};

    // Regex for alphanumeric and spaces
    const alphanumericRegex = /^[a-zA-Z0-9\s]*$/;
    // Regex for numbers, commas, and hyphens
    const salaryRegex = /^[a-zA-Z\d,\s-]+$/;
    // Regex for location (allowing letters, numbers, spaces, hyphens, commas, and periods)
    const locationRegex = /^[a-zA-Z0-9\s,.-]*$/;

    if (!formData.title.trim()) {
      newErrors.title = 'Job title is required';
    } else if (!alphanumericRegex.test(formData.title)) {
      newErrors.title = 'Job title cannot contain special characters';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    } else if (!alphanumericRegex.test(formData.category)) {
      newErrors.category = 'Category cannot contain special characters';
    }

    if (!formData.salaryRange.trim()) {
      newErrors.salaryRange = 'Salary range is required';
    } else if (!salaryRegex.test(formData.salaryRange)) {
      newErrors.salaryRange = 'Salary range can only contain numbers';
    }

    if (!formData.skills.trim()) {
      newErrors.skills = 'Skills are required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    } else if (!locationRegex.test(formData.location)) {
      newErrors.location = 'Location contains only letters, numbers, spaces, hyphens, commas.';
    }
    
    if (!formData.vacancies || parseInt(formData.vacancies) <= 0) {
      newErrors.vacancies = 'Valid number of vacancies is required';
    }
    
    if (!formData.clientCompany.trim()) {
      newErrors.clientCompany = 'Client company is required';
    }

    if (!formData.jobDescription.trim()) {
      newErrors.jobDescription = 'Job description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const submissionData = { ...formData };
      if (!isEdit) {
        submissionData.action = "Active";
      }
      onSave(submissionData);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-brightness-70"
    >
      <div
        className="bg-white rounded-2xl w-auto max-h-[90vh] overflow-y-auto shadow-xl relative flex flex-col box-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="py-4 px-4 flex justify-between items-center sticky top-0 bg-gray-100 py-2 z-10 border-b border-gray-300">
          <h2 className="text-xl font-semibold text-blue-800 font-poppins m-0">
            {isEdit ? 'Edit Job Post' : 'Create Job Post'}
          </h2>
          <button
            className="bg-none border-none cursor-pointer text-blue-800 p-1 font-poppins"
            onClick={onClose}
          >
            <X size={20} color="#214DC1" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          {/* Job Title */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins">
              Job Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={`w-full p-1.5 border ${errors.title ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none text-gray-700 mb-1 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
              placeholder="e.g., Frontend Developer"
            />
            {errors.title && <p className="text-red-500 text-xs mb-2">{errors.title}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins">
              Category *
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className={`w-full p-1.5 border ${errors.category ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none text-gray-700 mb-1 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
              placeholder="e.g., Web Development"
            />
            {errors.category && <p className="text-red-500 text-xs mb-2">{errors.category}</p>}
          </div>

          {/* Salary Range */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins">
              Salary Range *
            </label>
            <input
              type="text"
              name="salaryRange"
              value={formData.salaryRange}
              onChange={handleInputChange}
              className={`w-full p-1.5 border ${errors.salaryRange ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none text-gray-700 mb-1 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
              placeholder="e.g., 5,00,000 - 10,00,000"
            />
            {errors.salaryRange && <p className="text-red-500 text-xs mb-2">{errors.salaryRange}</p>}
          </div>

          {/* Skills */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins">
              Skills Required * (comma separated)
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              className={`w-full p-1.5 border ${errors.skills ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none text-gray-700 mb-1 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
              placeholder="e.g., HTML, CSS, JavaScript"
            />
            {errors.skills && <p className="text-red-500 text-xs mb-2">{errors.skills}</p>}
          </div>

          {/* Application Deadline
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins">
              Application Deadline *
            </label>
            <input
              type="date"
              name="applicationDeadLine"
              value={formData.applicationDeadLine}
              onChange={handleInputChange}
              className={`w-full p-1.5 border ${errors.applicationDeadLine ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none text-gray-700 mb-1 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
            />
            {errors.applicationDeadLine && <p className="text-red-500 text-xs mb-2">{errors.applicationDeadLine}</p>}
          </div>

          {/* Employment Type */}
          <div>
            <label className="block text-sm font-medium text-black mb-3 font-poppins leading-none whitespace-nowrap">Employment Type</label>
            <div className="flex gap-3 mb-2.5">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="fulltime"
                  name="employmentType"
                  value="Full-Time"
                  checked={formData.employmentType === 'Full-Time'}
                  onChange={handleInputChange}
                  className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                />
                <label htmlFor="fulltime" className="text-sm text-gray-700 font-poppins font-normal">Full-Time</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="parttime"
                  name="employmentType"
                  value="Part-Time"
                  checked={formData.employmentType === 'Part-Time'}
                  onChange={handleInputChange}
                  className="w-4 h-4 accent-blue-500"
                />
                <label htmlFor="parttime" className="text-sm text-gray-700 font-poppins font-normal">Part-Time</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="internship"
                  name="employmentType"
                  value="Internship"
                  checked={formData.employmentType === 'Internship'}
                  onChange={handleInputChange}
                  className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                />
                <label htmlFor="internship" className="text-sm text-gray-700 font-poppins font-normal">Internship</label>
              </div>
            </div>
          </div>

          {/* Work Mode */}
          <div>
            <label className="block text-sm font-medium text-black mb-3 font-poppins leading-none whitespace-nowrap">Work Mode</label>
            <div className="flex gap-3 mb-2.5">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="onsite"
                  name="workMode"
                  value="On-Site"
                  checked={formData.workMode === 'On-Site'}
                  onChange={handleInputChange}
                  className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                />
                <label htmlFor="onsite" className="text-sm text-gray-700 font-poppins font-normal">On-Site</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="hybrid"
                  name="workMode"
                  value="Hybrid"
                  checked={formData.workMode === 'Hybrid'}
                  onChange={handleInputChange}
                  className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                />
                <label htmlFor="hybrid" className="text-sm text-gray-700 font-poppins font-normal">Hybrid</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="remote"
                  name="workMode"
                  value="Remote"
                  checked={formData.workMode === 'Remote'}
                  onChange={handleInputChange}
                  className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                />
                <label htmlFor="remote" className="text-sm text-gray-700 font-poppins font-normal">Remote</label>
              </div>
            </div>
          </div>

          {/* Status (for edit mode) */}
          {isEdit && (
            <div>
              <label className="block text-sm font-medium text-black mb-3 font-poppins leading-none whitespace-nowrap">Display Status</label>
              <div className="flex gap-3 mb-2.5">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="active"
                    name="action"
                    value="Active"
                    checked={formData.action === 'Active'}
                    onChange={handleInputChange}
                    className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                  />
                  <label htmlFor="active" className="text-sm text-gray-700 font-poppins font-normal">Display</label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="inactive"
                    name="action"
                    value="Inactive"
                    checked={formData.action === 'Inactive'}
                    onChange={handleInputChange}
                    className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                  />
                  <label htmlFor="inactive" className="text-sm text-gray-700 font-poppins font-normal">Hide</label>
                </div>
              </div>
            </div>
          )}
          
          {/* Hiring Status (for edit mode) */}
          {isEdit && (
            <div className="">
              <label className="block text-sm font-medium text-black mb-3 font-poppins leading-none whitespace-nowrap">
                Hiring Status
              </label>
              <div className="flex gap-3 mb-2.5">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="hiring-open"
                    name="hiringStatus"
                    value="Hiring Open"
                    checked={formData.hiringStatus === "Hiring Open"}
                    onChange={handleInputChange}
                    className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                  />
                  <label
                    htmlFor="hiring-open"
                    className="text-sm text-gray-700 font-poppins font-normal"
                  >
                    Hiring Open
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="hiring-closed"
                    name="hiringStatus"
                    value="Hiring Closed"
                    checked={formData.hiringStatus === "Hiring Closed"}
                    onChange={handleInputChange}
                    className="w-4 h-4 accent-[#2563EB] bg-[#D9D9D9] border-none focus:outline-none focus:ring-0"
                  />
                  <label
                    htmlFor="hiring-closed"
                    className="text-sm text-gray-700 font-poppins font-normal"
                  >
                    Hiring Closed
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins leading-none whitespace-nowrap">Location *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className={`w-full p-1.5 border ${errors.location ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none box-border text-gray-700 mb-1 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
              placeholder="e.g., New York, NY"
            />
            {errors.location && <p className="text-red-500 text-xs mb-2">{errors.location}</p>}
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins">Job Description *</label>
            <textarea
              name="jobDescription"
              value={formData.jobDescription}
              onChange={handleInputChange}
              className={`w-full p-1.5 border ${errors.jobDescription ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none box-border text-gray-700 h-20 resize-none mb-1 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
              placeholder="Enter job description..."
            />
            {errors.jobDescription && <p className="text-red-500 text-xs mb-2">{errors.jobDescription}</p>}
          </div>

          {/* Vacancies and Client Company */}
          <div className="flex gap-3 mb-2.5">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins leading-none whitespace-nowrap">Number of Vacancies *</label>
              <input
                type="number"
                name="vacancies"
                value={formData.vacancies}
                onChange={handleInputChange}
                min="1"
                className={`w-full p-1.5 border ${errors.vacancies ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none box-border text-gray-700 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
              />
              {errors.vacancies && <p className="text-red-500 text-xs mb-2">{errors.vacancies}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-600 mb-1.5 font-poppins leading-none whitespace-nowrap">Total Client Companies *</label>
              <input
                type="number"
                name="clientCompany"
                value={formData.clientCompany}
                onChange={handleInputChange}
                className={`w-full p-1.5 border ${errors.clientCompany ? 'border-red-500' : 'border-gray-400'} rounded text-xs outline-none box-border text-gray-700 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]`}
                placeholder="e.g., 5"
                min={1}
              />
              {errors.clientCompany && <p className="text-red-500 text-xs mb-2">{errors.clientCompany}</p>}
            </div>
          </div>

          {/* Submit Button */}
          <button
            className="w-full bg-blue-500 text-white rounded-md text-sm font-semibold cursor-pointer font-poppins mx-auto h-9 flex items-center justify-center flex-shrink-0 transition-colors hover:bg-blue-600"
            type="submit"
          >
            {isEdit ? 'Save Changes' : 'Post Job'}
          </button>
        </form>
      </div>
    </div>
  );
};
 
export default CreateJobModal;