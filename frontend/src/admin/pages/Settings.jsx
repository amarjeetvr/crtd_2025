import React, { useState, useEffect } from 'react';
import { Edit } from 'lucide-react';
import { useRef } from 'react';
import usericon from "../assets/Settings/usericon.svg"
import mailicon from "../assets/Settings/mailicon.svg"
import phoneicon from "../assets/Settings/phoneicon.svg"
import calendaricon from "../assets/Settings/calendaricon.svg"
import profilepic from "../assets/Settings/profilepic.png"


export default function Settings() {
  const initialData = JSON.parse(localStorage.getItem("sformData")) || {
    username: 'eldora.s',
    birthday: 'June 5, 2007',
    email: 'eldora.starling@gmail.com',
    phone: '+1 (555) 748-2206',
    password: '',
    timezone: 'UTC (GMT)',
    language: 'English',
    twoFactorEnabled: false
  };

  const [formData, setFormData] = useState(initialData);

  const [editableFields, setEditableFields] = useState({});
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isTimezoneDropdownOpen, setIsTimezoneDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [selectedTimezone, setSelectedTimezone] = useState('UTC (GMT)');
  const [profilePic, setProfilePic] = useState(profilepic);


  const languages = [
    { name: 'English', flag: 'https://tse4.mm.bing.net/th/id/OIP.M0fEPkv0x2mQ4xu0sOa2XQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3' }
  ];

  const timezones = [
    { name: 'UTC (GMT)', offset: '+00:00' }
  ];

const handleInputChange = (field, value) => {
  setFormData((prev) => ({
    ...prev,
    [field]: value, // always allow typing
  }));

  let isValid = true;

  if (field === "email") {
    isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (field === "phone") {
  value = value.replace(/[a-zA-Z]/g, ""); 
  isValid = /^\+?[0-9\s\-()]{7,15}$/.test(value);
}

  if (!isValid) {
    console.warn(`${field} is invalid`);
   
  }
};



  const inputRefs = {
    username: useRef(null),
    birthday: useRef(null),
    email: useRef(null),
    phone: useRef(null),
    password: useRef(null)
  };

  const toggleEdit = (field) => {
    setEditableFields((prev) => {
      const updated = {
        ...prev,
        [field]: !prev[field],
      };

      if (updated[field] && inputRefs[field]?.current) {
        setTimeout(() => {
          inputRefs[field].current.focus();
        }, 0);
      }

      return updated;
    });
  };



  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
  };

  const toggleTimezoneDropdown = () => {
    setIsTimezoneDropdownOpen(!isTimezoneDropdownOpen);
  };

  const selectLanguage = (language) => {
    setSelectedLanguage(language.name);
    setFormData(prev => ({
      ...prev,
      language: language.name
    }));
    setIsLanguageDropdownOpen(false);
  };

  const selectTimezone = (timezone) => {
    setSelectedTimezone(timezone.name);
    setFormData(prev => ({
      ...prev,
      timezone: timezone.name
    }));
    setIsTimezoneDropdownOpen(false);
  };



  // Save to localStorage whenever formData changes
  useEffect(() => {
    localStorage.setItem("sformData", JSON.stringify(formData));
  }, [formData]);



  return (
    <div className='bg-white flex w-full flex-col'>
      <div className="w-[1150px] mt-8 ml-8 rounded-tr-[12px] rounded-tl-[12px] bg-white border border-gray-200 shadow-md">
        <div className="relative overflow-hidden p-8">

          {/* Profile Section */}
          <div className="mb-8">
            <h2 className="text-xl font-medium text-black mb-2">Profile</h2>
            <p className="text-sm text-[#6B6B6B] mb-6">
              View and edit your personal profile information, including your name, profile picture, and role within the organization.
            </p>

            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center">
                <img
                  src={profilePic}
                  alt="User Icon"
                  className="w-full h-full object-cover rounded-full"
                />

                {/* Pencil/Edit Icon */}
                <label
                  htmlFor="profile-upload"
                  className="absolute bottom-0 right-0 bg-white rounded-full p-1 cursor-pointer border border-gray-300 hover:bg-gray-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.232 5.232l3.536 3.536M4 20h4l12-12-4-4L4 20z"
                    />
                  </svg>
                  <input
                    id="profile-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => setProfilePic(e.target.result);
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </label>
              </div>

              <div>
                <div className="text-[16px] font-medium text-black">{formData.username}</div>
                <div className="text-[16px] text-[#6B6B6B]">Project Manager</div>
              </div>
            </div>
          </div>

          <div className='w-full mt-1 h-[0px] absolute top-[176px] left-[1px] border-[1px] border-[#E5E7EB] drop-shadow-[0_0px_2px_rgba(0,1px,2px,0.05)]'>
          </div>

          {/* Personal Information Section */}
          <div className="mb-8 mt-10">
            <h2 className="text-xl font-medium text-black mb-2">Personal Information</h2>
            <p className="text-sm text-[#6B6B6B] mb-6">
              Manage your information details, including username, birthday, email address, and phone number, to ensure your account is up to date.
            </p>

            <div className="grid grid-cols-2 gap-12 mb-6">
              <div>
                <label className="block text-sm font-medium text-black mb-3">Username</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <img src={usericon} alt="User Icon" className="w-5 h-5" />
                  </div>
                  <input
                    ref={inputRefs.username}
                    type="text"
                    value={formData.username}
                    onChange={(e) => handleInputChange("username", e.target.value)}
                    readOnly={!editableFields.username}
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-md text-[16px] font-poppins font-medium leading-none text-[#7f7f7f] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter username"
                  />
                  <div
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                    onClick={() => toggleEdit("username")}
                  >
                    <Edit className="w-4 h-4 text-[#6B6B6B]" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-3">Birthday</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <img src={calendaricon} alt="User Icon" className="w-4 h-4" />
                  </div>
                  <input
                    ref={inputRefs.birthday}
                    type="text"
                    value={formData.birthday}
                    onChange={(e) => handleInputChange('birthday', e.target.value)}
                    readOnly={!editableFields.birthday}
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-md text-[16px] font-poppins font-medium leading-none text-[#7f7f7f] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Select birthday"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer" onClick={() => toggleEdit('birthday')}>
                    <Edit className="w-4 h-4 text-[#6B6B6B]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12">
              <div>
                <label className="block text-sm font-medium text-black mb-3">Email</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <img src={mailicon} alt="User Icon" className="w-4 h-4" />
                  </div>
                  <input
                    ref={inputRefs.email}
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    readOnly={!editableFields.email}
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-md text-[16px] font-poppins font-medium leading-none text-[#7f7f7f] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter email address"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer" onClick={() => toggleEdit('email')}>
                    <Edit className="w-4 h-4 text-[#6B6B6B]" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-3">Phone Number</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <img src={phoneicon} alt="User Icon" className="w-4 h-4" />
                  </div>
                  <input
                    ref={inputRefs.phone}
                    type="tel"
                    maxLength={15}
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    readOnly={!editableFields.phone}
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-md text-[16px] font-poppins font-medium leading-none text-[#7f7f7f] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter phone number"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer" onClick={() => toggleEdit('phone')}>
                    <Edit className="w-4 h-4 text-[#6B6B6B]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='w-full h-[0px] absolute left-[1px] border-[1px] border-[#E5E7EB] drop-shadow-[0_0px_2px_rgba(0,1px,2px,0.05)]'>
          </div>

          {/* Account Section */}
          <div className="mb-8 mt-15">
            <h2 className="text-xl font-medium text-black mb-2">Account</h2>
            <p className="text-sm text-[#6B6B6B] mb-6">
              Update your password and select your preferred language for a personalized experience
            </p>

            <div className="mb-6 w-[471px]">
              <label className="block text-sm font-medium text-black mb-2">Password</label>
              <div className="relative">
                <input
                  ref={inputRefs.password}
                  type={editableFields.password ? 'password' : 'text'}
                  value={editableFields.password ? formData.password : '********'}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  readOnly={!editableFields.password}
                  className="w-full p-2 pr-10 py-2.5 border border-[#CCCCCC] rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-[#7f7f7f] font-medium"
                  placeholder={'********'}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer" onClick={() => toggleEdit('password')}>
                  <Edit className="w-4 h-4 text-[#6B6B6B]" />
                </div>
              </div>
            </div>
          </div>

          <div className='w-full h-[0px] absolute left-[1px] border-[1px] border-[#E5E7EB] drop-shadow-[0_0px_2px_rgba(0,1px,2px,0.05)]'>
          </div>

          {/* System Preferences Section */}
          <div className="mb-8 mt-15">
            <h2 className="text-xl font-medium text-black mb-2">System Preferences</h2>
            <p className="text-sm text-[#6B6B6B] mb-6">
              Customize your language, time zone, and region and personalize basic settings to match your location and style.
            </p>

            <div className="grid grid-cols-2 gap-12">
              <div>
                <label className="block text-sm font-medium text-black mb-2">Time Zone</label>
                <div className="relative">
                  <div
                    onClick={toggleTimezoneDropdown}
                    className="w-full py-2.5 px-3 border border-[#CCCCCC] rounded-md text-sm bg-white flex items-center justify-between cursor-pointer"
                  >
                    <span>{selectedTimezone}</span>
                    {isTimezoneDropdownOpen ? (
                      <img src='https://www.svgrepo.com/show/334957/up-arrow.svg' className='mt-1 w-3 h-3' />
                    ) : (
                      <img src='https://www.svgrepo.com/show/334624/down-arrow.svg' className='mt-1 w-3 h-3' />
                    )}
                  </div>

                  {isTimezoneDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#CCCCCC] rounded-md shadow-lg z-10">
                      {timezones.map((timezone, index) => (
                        <div
                          key={index}
                          onClick={() => selectTimezone(timezone)}
                          className="px-3 py-2 hover:bg-gray-50 hover:border-[#CCCCCC] hover:rounded-md cursor-pointer gap-2"
                        >
                          <span className="text-sm">{timezone.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">Language</label>
                <div className="relative">
                  <div
                    onClick={toggleLanguageDropdown}
                    className="w-full py-2.5 px-3 border border-[#CCCCCC] rounded-md text-sm bg-white flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={languages.find(lang => lang.name === selectedLanguage)?.flag || 'https://th.bing.com/th/id/OIP.Ou6SIDBvZv_IqNn35DS2tgHaDt?w=313&h=175&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'}
                        alt="Flag"
                        className='w-4 h-4 rounded-full object-cover'
                      />
                      <span>{selectedLanguage}</span>
                    </div>
                    {isLanguageDropdownOpen ? (
                      <img src='https://www.svgrepo.com/show/334957/up-arrow.svg' className='mt-1 w-3 h-3' />
                    ) : (
                      <img src='https://www.svgrepo.com/show/334624/down-arrow.svg' className='mt-1 w-3 h-3' />
                    )}
                  </div>

                  {isLanguageDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#CCCCCC] rounded-md shadow-lg z-10">
                      {languages.map((language, index) => (
                        <div
                          key={index}
                          onClick={() => selectLanguage(language)}
                          className="px-3 py-2.5 hover:bg-gray-50 hover:border-[#CCCCCC] hover:rounded-md cursor-pointer flex items-center gap-2"
                        >
                          <img
                            src={language.flag}
                            alt={`${language.name} Flag`}
                            className='w-4 h-4 rounded-full object-cover'
                          />
                          <span className="text-sm">{language.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

           <div className='w-full h-[0px] absolute left-[1px] border-[1px] border-[#E5E7EB] drop-shadow-[0_0px_2px_rgba(0,1px,2px,0.05)]'>
          </div>

          {/* Security Settings Section */}
          <div className='mt-15'>
            <h2 className="text-xl font-medium text-black mb-2">Security Settings</h2>
            <p className="text-sm text-[#6B6B6B] mb-6">
              Customize your language, time zone, and region and personalize basic settings to match your location and style.
            </p>

            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-black">Two-Factor Authentication</h3>
                  <p className="text-sm text-[#6B6B6B]">Add an extra layer of security</p>
                </div>
                <div className="relative">

                  <div
                    onClick={() => handleInputChange('twoFactorEnabled', !formData.twoFactorEnabled)}
                    className={`relative inline-flex h-5 w-10 items-center rounded-full cursor-pointer transition-colors duration-200 ${formData.twoFactorEnabled ? 'bg-[#3770EC]' : 'bg-gray-300'
                      }`}
                  >

                    <div
                      className={`inline-block h-3 w-3 bg-white rounded-full shadow-sm transform transition-transform duration-200 ${formData.twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-black">Login History</h3>
                <p className="text-sm text-[#6B6B6B]">View your recent login activity</p>
              </div>
              <button className="text-[#3770ec] text-sm font-medium hover:text-blue-700 flex items-center gap-2">
                View History
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M9 18C6.9 18 5.04167 17.3627 3.425 16.088C1.80833 14.8133 0.758333 13.184 0.275 11.2C0.208333 10.95 0.258333 10.721 0.425 10.513C0.591667 10.305 0.816667 10.184 1.1 10.15C1.36667 10.1167 1.60833 10.1667 1.825 10.3C2.04167 10.4333 2.19167 10.6333 2.275 10.9C2.675 12.4 3.5 13.625 4.75 14.575C6 15.525 7.41667 16 9 16C10.95 16 12.6043 15.321 13.963 13.963C15.3217 12.605 16.0007 10.9507 16 9C15.9993 7.04933 15.3203 5.39533 13.963 4.038C12.6057 2.68067 10.9513 2.00133 9 2C7.85 2 6.775 2.26667 5.775 2.8C4.775 3.33333 3.93333 4.06667 3.25 5H5C5.28333 5 5.521 5.096 5.713 5.288C5.905 5.48 6.00067 5.71733 6 6C5.99933 6.28267 5.90333 6.52033 5.712 6.713C5.52067 6.90567 5.28333 7.00133 5 7H1C0.716667 7 0.479333 6.904 0.288 6.712C0.0966668 6.52 0.000666667 6.28267 0 6V2C0 1.71667 0.0960001 1.47933 0.288 1.288C0.48 1.09667 0.717333 1.00067 1 1C1.28267 0.999333 1.52033 1.09533 1.713 1.288C1.90567 1.48067 2.00133 1.718 2 2V3.35C2.85 2.28333 3.88767 1.45833 5.113 0.875C6.33833 0.291667 7.634 0 9 0C10.25 0 11.421 0.237667 12.513 0.713C13.605 1.18833 14.555 1.82967 15.363 2.637C16.171 3.44433 16.8127 4.39433 17.288 5.487C17.7633 6.57967 18.0007 7.75067 18 9C17.9993 10.2493 17.762 11.4203 17.288 12.513C16.814 13.6057 16.1723 14.5557 15.363 15.363C14.5537 16.1703 13.6037 16.812 12.513 17.288C11.4223 17.764 10.2513 18.0013 9 18ZM10 8.6L12.5 11.1C12.6833 11.2833 12.775 11.5167 12.775 11.8C12.775 12.0833 12.6833 12.3167 12.5 12.5C12.3167 12.6833 12.0833 12.775 11.8 12.775C11.5167 12.775 11.2833 12.6833 11.1 12.5L8.3 9.7C8.2 9.6 8.125 9.48767 8.075 9.363C8.025 9.23833 8 9.109 8 8.975V5C8 4.71667 8.096 4.47933 8.288 4.288C8.48 4.09667 8.71733 4.00067 9 4C9.28267 3.99933 9.52033 4.09533 9.713 4.288C9.90567 4.48067 10.0013 4.718 10 5V8.6Z"
                    fill="#3770EC"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <p className="text-center text-[rgba(200,200,200,1)] mt-15 mb-5 text-md font-[400] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </div>
  );
}