import { Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import React, { useState, useEffect } from 'react';
import CareerGuidanceNavbar from '../../studentSideNavBar';
import api from '../../../utils/axiosInstance';
import { toast, ToastContainer } from 'react-toastify';



const RequestNewGuidance = () => {
  const [activeTab, setActiveTab] = useState('request');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [hasActiveRequest, setHasActiveRequest] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Check for existing active requests when component loads
  useEffect(() => {
    const checkExistingRequests = async () => {
      try {
        // const token = localStorage.getItem("token");
      const response = await api.get('/api/careerGuidence/getCareerGuidenceinfo');
       // , {
          // headers: { Authorization: `Bearer ${token}` },
        // });
        
        const existingRequests = response.data.data;
        const hasActive = existingRequests.some(request => 
          request.status === 'Pending' || request.status === 'In Process'
        );
        
        setHasActiveRequest(hasActive);
        setLoading(false);
      } catch (error) {
        console.error('Error checking existing requests:', error);
        setLoading(false);
      }
    };

    checkExistingRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!subject || !description || !preferredTime) {
      toast.error("Please fill all the fields!");
      return;
    }

    // Double-check for active request (shouldn't happen due to form being disabled)
    if (hasActiveRequest) {
      toast.error("You can have only one career guidance at a time. Cancel or complete the previous guidance to request a new one.");
      return;
    }

    const payload = {
      subject,
      description,
      preferredTime,
    };

    try {
    // ✅ Corrected: The interceptor will add the token automatically
    const response = await api.post('/api/careerGuidence/createCareerGuidence', payload);

    console.log('Response:', response.data);
    setSuccessMessage('Request submitted successfully!');

      // Clear form
      setSubject('');
      setDescription('');
      setPreferredTime('');
  
       
      // Hide success message after 2 seconds
      setTimeout(() => {
        setSuccessMessage('')
        navigate('/careerGuidance');
      }, 2000);
      
    } catch (error) {
      console.error('Error:', error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <div className="w-full md:w-[300px] flex-shrink-0">
        <CareerGuidanceNavbar activeTab="requestNewGuidance" />
      </div>
      <div className="w-full md:w-[78%] p-4 overflow-y-auto md:ml-8 pb-0">
         
        <ToastContainer/>
        {/* ✅ Top-right Success Toast */}
        {successMessage && (
          <div className="fixed top-5 right-5 z-50 transition-opacity duration-500 ease-in-out bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg shadow-lg flex items-center space-x-2 animate-fade-out">
            <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span>{successMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Career Guidance</h1>
          <p className="text-black">Get personalized career advice from industry experts</p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex space-x-6 border-b border-gray-200">
            <button
              className={`pb-2 px-1 cursor-pointer font-medium ${activeTab === 'my-requests'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
                }`}
              onClick={() => {
                setActiveTab('my-requests');
                navigate('/careerGuidance');
              }}
            >
              My Guidance Request
            </button>

            <button
              className={`pb-2 px-1 cursor-pointer font-medium ${activeTab === 'request'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
                }`}
              onClick={() => {
                setActiveTab('request');
                navigate('/requestnewguidance');
              }}
            >
              Request New Guidance
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
          
          {/* Loading state */}
          {loading && (
            <div className="flex justify-center items-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-gray-600">Checking existing requests...</span>
            </div>
          )}

          {/* Show content only when not loading */}
          {!loading && (
            <>
              {/* Show message if user has active request */}
              {hasActiveRequest && (
                <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-6 py-4 rounded-lg mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <svg className="w-5 h-5 text-yellow-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <span className="font-medium">
                      You already have an active career guidance request.
                    </span>
                  </div>
                  <p className="mb-3">
                    Please complete or cancel your existing request before submitting a new one.
                  </p>
                  <button
                    onClick={() => navigate('/careerGuidance')}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
                  >
                    View My Requests
                  </button>
                </div>
              )}

              <div className="bg-blue-200 rounded-lg p-6 mb-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-blue-900">How Career Guidance Works:</h3>
                  <span className="text-blue-800 font-medium px-2.5 py-0.5 rounded-full">Scheduled</span>
                </div>
                <ul className="space-y-2 text-blue-700">
                  <li>• Submit your guidance request with specific questions or topics</li>
                  <li>• Our team will assign an expert career mentor based on your needs</li>
                  <li>• You'll receive a scheduled time for your guidance session</li>
                  <li>• Sessions take place via video call and last approximately 30-45 minutes</li>
                </ul>
              </div>

              {/* Request Form */}
              <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl mx-auto">
                <div>
                  <label htmlFor="subject" className="text-sm font-medium text-gray-700 mb-2 block">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Eg. Career Guidance"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={hasActiveRequest}
                    className={`w-full border text-black border-gray-400 rounded-md px-4 py-2 focus:outline-none ${hasActiveRequest ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                  />
                </div>

                <div>
                  <label htmlFor="description" className="text-sm font-medium text-gray-700 mb-2 block">Description</label>
                  <textarea
                    id="description"
                    placeholder="Describe what you need..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={hasActiveRequest}
                     className={`w-full h-10 px-4 py-2 border border-gray-400 rounded-md  resize-none focus:outline-none focus:ring-1 focus:ring-blue-500 ${hasActiveRequest ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                  />
                </div>

                <div>
                  <label htmlFor="time" className="text-sm font-medium text-gray-700 mb-2 block">Preferred Time for Guidance</label>
                  <input
                    id="time"
                    type="text"
                    placeholder="Eg. Weekdays after 5pm"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    disabled={hasActiveRequest}
                    className={`w-full border border-gray-400 rounded-md px-4 py-2 focus:outline-none ${hasActiveRequest ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                  />
                </div>

                

                <div className="flex justify-end gap-4 pt-4">
                  <button 
                    type="button" 
                    className="px-6 py-2 border font-medium border-gray-400 text-gray-700 rounded-md hover:bg-gray-100 transition"
                    onClick={() => navigate('/careerGuidance')}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={hasActiveRequest}
                    className={`px-6 py-2 font-medium rounded-md transition ${
                      hasActiveRequest 
                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Resources */}
        
        {/* <div className="mt-8 text-center text-sm text-gray-500">
          © 2025 CRTD Technologies. All rights reserved.
        </div> */}
          <p className=" text-center text-gray-400 text-base font-normal p-[24px] font-poppins mt-8">
              © 2025 CRTD Technologies. All rights reserved.
          </p>
      </div>
    </div>
    
  );
  };

export default RequestNewGuidance;
