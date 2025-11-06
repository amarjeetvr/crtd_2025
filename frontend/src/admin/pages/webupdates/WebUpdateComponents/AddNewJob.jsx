import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AddNewJob({ closeModal, onSave, initialData }) {
  const [jobDetails, setJobDetails] = useState({
    role: '',
    description: '',
    openings: '',
    clientCompanies: '',
    location: '',
    status: '',
    packageMin: '',
    packageMax: '',
    requiredSkills: '',
  });

  // Load initial data if editing
  useEffect(() => {
    if (initialData) {
      setJobDetails({
        ...initialData,
        requiredSkills: initialData.requiredSkills?.join(', ') || ''
      });
    } else {
      setJobDetails({
        role: '',
        description: '',
        openings: '',
        clientCompanies: '',
        location: '',
        status: '',
        packageMin: '',
        packageMax: '',
        requiredSkills: '',
      });
    }
  }, [initialData]);

  // Validation inside handleChange
  const handleChange = (e) => {
    const { name, value } = e.target;

    switch (name) {
      case "role": // Profile
      case "description": // Department
        if (!/^[A-Za-z\s]*$/.test(value)) {
          toast.error(`${name === "role" ? "Profile" : "Department"} should contain only letters.`);
          return;
        }
        break;

      // case "requiredSkills": // Letters, commas, spaces
      //   if (!/^[A-Za-z\s,]*$/.test(value)) {
      //     toast.error("Required Skills should contain only letters (comma separated).");
      //     return;
      //   }
      //   break;

      case "openings":
      case "clientCompanies":
        if (!/^\d*$/.test(value)) {
          toast.error(`${name} should contain only whole numbers.`);
          return;
        }
        break;

      case "packageMin":
      case "packageMax":
        if (!/^\d*\.?\d*$/.test(value)) {
          toast.error(`${name} should contain only numbers or decimals.`);
          return;
        }
        break;

      // Location accepts letters, numbers, and characters → no restriction
      case "location":
        break;

      default:
        break;
    }

    setJobDetails(prevDetails => ({
      ...prevDetails,
      [name]: value
    }));
  };

  const normalizeNumber = (value) => {
    let num = Number(value);
    if (num >= 10000) {
      num = num / 100000;
    }
    if (num < 10) {
      return num.toFixed(1);
    }
    return Number(num);
  };

  const handleSave = () => {
    // Check if required fields are filled out
    const { role, description, openings, clientCompanies, packageMin, packageMax, requiredSkills } = jobDetails;

    if (!role || !description || !openings || !clientCompanies || !packageMin || !packageMax || !requiredSkills) {
      toast.error('Please fill all the fields before saving.');
      return;
    }
   

    // Convert requiredSkills to array
    const finalJobDetails = {
      ...jobDetails,
      openings: Number(openings),
      clientCompanies: Number(clientCompanies),
      packageMin: normalizeNumber(packageMin),
      packageMax: normalizeNumber(packageMax),
      requiredSkills: requiredSkills.split(',').map(s => s.trim()),
    };

    // Pass the data to parent component
    onSave(finalJobDetails);
  };

  return (
    <div className='p-6 bg-white rounded-2xl shadow-xl max-w-2xl mx-auto my-10'>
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
      <h2 className='text-2xl font-bold text-gray-800 mb-6'>
        {initialData ? 'Edit Job' : 'Add New Job'}
      </h2>

      <div className='flex flex-wrap -mx-2 mb-4'>
        {/* Role */}
        <div className='w-full sm:w-1/2 px-2 mb-4'>
          <label className='block text-gray-700 text-sm font-semibold mb-2'>Profile</label>
          <input
            type='text'
            name='role'
            value={jobDetails.role}
            onChange={handleChange}
            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Description */}
        <div className='w-full sm:w-1/2 px-2 mb-4'>
          <label className='block text-gray-700 text-sm font-semibold mb-2'>Department</label>
          <input
            type='text'
            name='description'
            value={jobDetails.description}
            onChange={handleChange}
            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Openings */}
        <div className='w-full sm:w-1/2 px-2 mb-4'>
          <label className='block text-gray-700 text-sm font-semibold mb-2'>Openings</label>
          <input
            type='number'
            name='openings'
            value={jobDetails.openings}
            onChange={handleChange}
            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Client Companies */}
        <div className='w-full sm:w-1/2 px-2 mb-4'>
          <label className='block text-gray-700 text-sm font-semibold mb-2'>Client Companies</label>
          <input
            type='number'
            name='clientCompanies'
            value={jobDetails.clientCompanies}
            onChange={handleChange}
            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Package Min */}
        <div className='w-full sm:w-1/2 px-2 mb-4'>
          <label className='block text-gray-700 text-sm font-semibold mb-2'>Package Min (LPA)</label>
          <input
            type='number'
            name='packageMin'
            value={jobDetails.packageMin}
            onChange={handleChange}
            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Package Max */}
        <div className='w-full sm:w-1/2 px-2 mb-4'>
          <label className='block text-gray-700 text-sm font-semibold mb-2'>Package Max (LPA)</label>
          <input
            type='number'
            name='packageMax'
            value={jobDetails.packageMax}
            onChange={handleChange}
            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Location */}
        <div className='w-full sm:w-1/2 px-2 mb-4'>
          <label className='block text-gray-700 text-sm font-semibold mb-2'>Location</label>
          <input
            type='text'
            name='location'
            value={jobDetails.location}
            onChange={handleChange}
            placeholder="Pan India"
            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Status */}
        {initialData &&
          <div className='w-full sm:w-1/2 px-2 mb-4'>
            <label className='block text-gray-700 text-sm font-semibold mb-2'>Status</label>
            <div className="relative w-full">
              <select
                name="status"
                onChange={handleChange}
                value={jobDetails.status || "Active"}
                className='w-full px-3 appearance-none py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <span className="pointer-events-none mr-1 absolute right-2 bottom-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                  viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className="lucide lucide-chevron-down">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </div>
          </div>
        }

        {/* Required Skills */}
        <div className='w-full px-2 mb-4'>
          <label className='block text-gray-700 text-sm font-semibold mb-2'>Required Skills (comma separated)</label>
          <input
            type='text'
            name='requiredSkills'
            value={jobDetails.requiredSkills}
            onChange={handleChange}
            placeholder="React, Node.js, MongoDB"
            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
      </div>

      <div className='flex justify-end space-x-4 mt-6'>
        <button
          onClick={closeModal}
          className='px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer'
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className='px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer'
        >
          {initialData ? 'Update' : 'Save'}
        </button>
      </div>
    </div>
  );
}

export default AddNewJob;
