

import React, { useState, useEffect } from "react";
import api from "../../../utils/axiosInstance"; // ✅ Your custom Axios instance is used here

const benefits = {
  // Your benefits data will be populated here by the API call
};

const Requist = () => {
  const [time, setTime] = useState("");
  const [subject, setSubject] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [Amount, setAmount] = useState("");
  const [Mentor, setMentors] = useState("");
  const [error, setError] = useState("");
  const [allSubjects, setAllSujects] = useState([]);
  const [allTimeSlots, setAllTimeSlots] = useState([]);
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  const handlePaymentClick = () => setIsOpen(true);
  const closePopup = () => {
    setIsOpen(false);
    setLoading(false);
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      // For free sessions, directly save to the database
      if (Amount === "0" || Amount === 0) {
        await handleFreeSession();
      } else {
        // For paid sessions, proceed with Razorpay
        await handlePaidSession();
      }
    } catch (error) {
      alert("❌ Error: " + (error.response?.data?.message || error.message));
      console.error(error);
      setLoading(false);
    }
  };

  const handleFreeSession = async () => {
    try {
      // ✅ CHANGED: Replaced fetch with api.post
      const response = await api.post("/api/careerGuidence/createCareerGuidence", {
        subject: subject,
        description: description,
        preferredTime: time,
        mentor: Mentor,
      });

      // NOTE: Axios response data is in response.data
      if (response.data.success) {
        setLoading(false);
        setIsOpen(false);
        setPaymentSuccess(true);
      } else {
        alert("⚠️ Failed to book free session: " + response.data.message);
        setLoading(false);
      }
    } catch (error) {
      // NOTE: Axios automatically throws on network/server errors
      alert("❌ Something went wrong while booking the free session.");
      console.error(error.response?.data || error.message);
      setLoading(false);
    }
  };

  const handlePaidSession = async () => {
    // 1. Create Razorpay Order using your Axios instance
    // ✅ CHANGED: Replaced fetch with api.post
    const orderRes = await api.post("/api/payment/create-career-guidance-order", {
      amount: Amount,
      guidanceDetails: {
        subject,
        time,
        description,
        mentor: Mentor,
      },
    });

    // NOTE: Axios data is directly in .data
    const orderData = orderRes.data;

    if (!orderData.id) {
      alert("Failed to create payment order.");
      setLoading(false);
      return;
    }

    // 2. Razorpay Options Setup (no changes needed here, except for the handler)
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: orderData.amount,
      currency: orderData.currency || "INR",
      name: "CRTD Technologies",
      description: `Career Guidance - ${subject}`,
      order_id: orderData.id,
      handler: async function (response) {
        try {
          // ✅ CHANGED: Replaced fetch with api.post inside the handler
          const verifyRes = await api.post("/api/payment/verify-career-guidance-payment", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          const result = verifyRes.data;

          if (result.success) {
            setLoading(false);
            setIsOpen(false);
            setPaymentSuccess(true);
          } else {
            alert("⚠️ Payment verification failed.");
            setLoading(false);
          }
        } catch (err) {
          alert("❌ Something went wrong during verification.");
          console.error(err.response?.data || err.message);
          setLoading(false);
        }
      },
      prefill: {
        name: storedUser?.fullName || "User",
        email: storedUser?.email || "user@example.com",
        contact: storedUser?.phone || "0000000000",
      },
      theme: {
        color: "#2E7CF6",
      },
    };

    // 3. Open Razorpay
    if (window.Razorpay) {
      const rzp = new window.Razorpay(options);
      rzp.open();
       rzp.on('payment.failed', function (response){
              alert(response.error.description);
              setLoading(false)
        });
    } else {
      alert("Razorpay SDK not loaded. Please refresh the page and try again.");
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    const newErrors = {};
    if (!subject) newErrors.subject = true;
    if (!time) newErrors.time = true;
    if (!description.trim()) newErrors.description = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    // NOTE: These functions already use `api`, so they are perfect! No changes needed.
    const fetchSubjects = async () => {
      try {
        const response = await api.get("/api/admin-guidance/getSubject");
        const transformed = response.data.data.subjects.map((subj) => ({
          name: subj.title,
          benefits: subj.benefits,
        }));
        const benefitsData = transformed.reduce((acc, curr) => {
          acc[curr.name] = curr.benefits;
          return acc;
        }, {});
        Object.assign(benefits, benefitsData);
        setAllSujects(transformed);
      } catch (error) {
        console.error("Failed to fetch subjects:", error.response?.data || error.message);
      }
    };

    const fetchSlots = async () => {
      try {
        const response = await api.get("/api/admin-guidance/getTimeSlot");
        const formatted = response.data.data.map((slot) => ({
          label: slot.shift,
          time: slot.time,
        }));
        setAllTimeSlots(formatted);
      } catch (error) {
        console.error("Failed to fetch time slots:", error.response?.data || error.message);
      }
    };
    
    const fetchMentor = async () => {
      try {
        const response = await api.get("/api/admin-guidance/getMentor");
        setMentors(response.data.data[0]?.name + " " + response.data.data[0]?.role);
      } catch (error) {
        console.error("Failed to fetch mentor:", error.response?.data || error.message);
      }
    };

    const fetchPricing = async () => {
      try {
        const response = await api.get("/api/admin-guidance/getPricing");
        setAmount(response.data.data);
      } catch (error) {
        console.error("Failed to fetch pricing:", error.response?.data || error.message);
      }
    };

    fetchPricing();
    fetchMentor();
    fetchSubjects();
    fetchSlots();
  }, []);
  


  
  
  if (paymentSuccess) {
    return (
      
      
          <div className="w-full bg-white max-h-[90vh] m-0 overflow-auto">
            <div className="text-center">
              <h1 className="flex items-center justify-center gap-2 text-2xl font-bold text-green-600 mt-15">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-20 w-20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="green"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" stroke="green" fill="none" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12l2 2 4-4" />
                </svg>
              </h1>
      
              <h1 className="flex items-center justify-center gap-2 text-xl sm:text-2xl font-bold text-green-600 mb-8">
                Successful!
              </h1>
              <p className="text-gray-700  mb-6">
                Your guidance session for{" "}
                <span className="font-semibold">{subject || "Career Planning"}</span> at{" "}
                <span className="font-semibold">{time || "Morning (10:00 AM – 12:00 PM)"}</span>
                <br /> is confirmed.
              </p>
      
              {/* Session Details */}
              <div className="bg-gray-50 p-4 max-w-2xl border border-gray-300 m-auto rounded-lg mb-6">
                <h2 className="text-lg font-semibold text-center mb-3">Session Details</h2>
                <div className="space-y-2 text-[11px] xs:text-sm sm:text-base">
                  <div className="flex justify-between">
                    <span className="font-light text-gray-500">Subject: </span>
                    <span className="font-semibold text-gray-600">{ subject || "Career Planning"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-light text-gray-500">Preferred Time:</span>
                    <span className="font-semibold text-gray-600">{time || "Morning (10:00 AM – 12:00 PM)"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-light text-gray-500">Status:</span>
                    <span className="bg-amber-200 text-yellow-800 px-3 py-0.5 sm:py-1 rounded-2xl">Pending</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-light text-gray-500">Assigned Mentor:</span>
                    <span className="font-semibold text-gray-600">{Mentor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-light text-gray-500">Amount:</span>
                    <span className="font-semibold text-gray-600">
                      {Amount === "0" || Amount === 0 ? "FREE" : `₹${Amount}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* What happens next */}
              <div className="text-left bg-blue-50 p-4 sm:p-6 max-w-2xl mx-auto  rounded-lg">
                <h2 className="text-lg text-center text-blue-900 font-medium mb-3">What happens next?</h2>
                <ul className="list-disc text-[14px] sm:text-sm ml-2 sm:ml-0 text-blue-800 space-y-1">
                  <li>Our team will review your request and assign a mentor</li>
                  <li>You'll receive a confirmation email with session details</li>
                  <li>Your mentor will contact you to schedule the session</li>
                </ul>
              </div>
      
              <button
                onClick={() => window.location.reload()} // reset form
                className="mt-6 bg-blue-600 font-semibold text-white py-2 px-6 rounded-lg cursor-pointer hover:bg-blue-700 transition"
              >
                Go to Career Guidance
              </button>
            </div>
          </div>
        );
      }
      

  return (
    <div className="mt-7 px-4 sm:px-6 md:px-8 py-6 max-w-full sm:max-w-xl md:max-w-2xl border border-gray-300 mx-auto bg-white rounded-2xl shadow-lg">
       <h1 className="text-3xl font-bold text-center pt-4">Request New Guidance</h1>
      <h6 className="text-base font-medium text-gray-500 text-center pb-6">
        Fill out the form to book your career guidance session
      </h6>

      
      <form className="space-y-4 sm:space-y-6">
        {/* Subject */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
            Subject *
          </label>
          <select
        value={subject}
        onChange={(e) => {
          setSubject(e.target.value);
          setError(""); // reset error if user selects
          // Clear subject error when user selects
          if (errors.subject) {
            setErrors(prev => ({ ...prev, subject: false }));
          }
        }}
        className={`w-full border ${errors.subject ? 'border-red-500' : 'border-gray-300'} rounded-md p-3 pr-10 bg-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
      >
            <option value="" disabled>
            Select preferred subject
          </option>

          {allSubjects.map((subject, index) => (
            <option key={index} value={subject.name}>
              {subject.name}
            </option>
          ))}
          </select>
          <div className="pointer-events-none absolute pt-5 inset-y-0 right-0 flex items-center px-3 text-gray-400">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          {errors.subject && <p className="text-red-500 text-sm mt-1">Please select a subject</p>}
        </div>

        {/* Preferred Time */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
            Preferred Time for Guidance *
          </label>
          <select
            value={time}
            onChange={(e) => {
              setTime(e.target.value);
              // Clear time error when user selects
              if (errors.time) {
                setErrors(prev => ({ ...prev, time: false }));
              }
            }}
            className={`w-full border ${errors.time ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3 pr-10 bg-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
          >
          <option value="" disabled>
            Select preferred time
          </option>

        {allTimeSlots.map((slot, index) => (
          <option key={index} value={slot.label.toLowerCase()+" "+slot.time}>
            {slot.label} ({slot.time})
          </option>
        ))}
          </select>
          <div className="pointer-events-none absolute pt-5 inset-y-0 right-0 flex items-center px-3 text-gray-400">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          {errors.time && <p className="text-red-500 text-sm mt-1">Please select a preferred time</p>}
          
        </div>

        {/* Description */}
        <div>
      <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
        Description / Query *
      </label>
      <textarea
        className={`w-full border ${errors.description ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none`}
        rows="5"
        placeholder="Briefly describe your query or topic"
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
          // Clear description error when user types
          if (errors.description) {
            setErrors(prev => ({ ...prev, description: false }));
          }
        }}
      ></textarea>
      {errors.description && <p className="text-red-500 text-sm mt-1">Please provide a description</p>}
    </div>
        {/* Conditional Benefits */}
        {subject && (
          <div className="w-full bg-blue-50 rounded-xl p-4 shadow-sm mt-2">
            <h2 className="text-md font-semibold text-blue-900 mb-3">
              What you'll get with{" "}
              {subject}
              
            </h2>
            <ul className="space-y-2">
              {benefits[subject].map((item, idx) => (
                <li key={idx} className="flex items-start text-blue-800 gap-3 text-[12px]">
                  <span className="w-1.5 h-1.5 bg-blue-700 rounded-full mt-1.5 flex-shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        {/* Button */}
        <div className="flex flex-col items-center mt-4">
          <button
            type="button"
            onClick={()=>{
              if (handleSubmit()) {
                handlePaymentClick();
              }
            }}
            className="w-full  sm:w-60 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md cursor-pointer transition duration-300"
          >
            Continue to Payment
          </button>
        </div>

        {/* Popup */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center p-4 justify-center z-50">          
            <div className="relative bg-white rounded-lg shadow-lg w-full max-w-sm sm:max-w-md md:max-w-lg  p-4 sm:p-5 md:p-6  overflow-y-auto"
>
              {/* Close Button */}
              <button
                onClick={closePopup}
                className="absolute top-3 right-3 text-gray-500 cursor-pointer hover:text-gray-800"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Content */}
              {Amount === "0" || Amount === 0 ? (
                // Free Session UI
                <>
                  <h2 className="text-xl font-bold mb-4 text-center">Confirm Payment</h2>
                  
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-green-600 mb-4">
                      Your Career Guidance session is FREE!
                    </h3>
                  </div>

                  {/* Session Details */}
                  <div className="mb-6">
                    <p className="mb-2">
                      <span className="font-semibold">Subject:</span> {subject}
                    </p>
                    <p>
                      <span className="font-semibold">Time:</span> {time}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={closePopup}
                      className="w-auto hover:bg-gray-400 border-2 border-gray-400 text-gray-800 font-semibold cursor-pointer py-2 px-6 sm:px-15 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handlePayment}
                      className="w-auto bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 sm:px-15 cursor-pointer rounded-lg flex items-center justify-center"
                      disabled={loading}
                    >
                      {loading ? (
                        <svg
                          className="animate-spin h-5 w-5 mr-2 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v8z"
                          ></path>
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      )}
                      {loading ? "Processing..." : "Confirm Free Session"}
                    </button>
                  </div>
                </>
              ) : (
                // Paid Session UI
                <>
                  <h2 className="text-lg font-bold mb-3">Confirm Payment</h2>
                  <p className="text-gray-700 mb-4">
                    To confirm your Career Guidance session, kindly pay{" "}
                    <span className="font-semibold text-green-500">₹{Amount}</span>.
                  </p>

                  {/* Payment Details */}
                  <div className="bg-gray-100 p-4 rounded-md mb-4 text-left">
                    <p className="mb-2">
                      <span className="font-semibold">Subject:</span> {subject}
                    </p>
                    <p>
                      <span className="font-semibold">Time:</span> {time}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={closePopup}
                      className="w-auto hover:bg-gray-400 border-2 border-gray-400 text-gray-800 cursor-pointer font-semibold py-2 px-6 sm:px-15 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handlePayment}
                      className="w-auto bg-green-500 text-white font-semibold py-2 px-6 sm:px-15 cursor-pointer rounded-lg flex items-center justify-center"
                      disabled={loading}
                    >
                      {loading ? (
                        <svg
                          className="animate-spin h-5 w-5 mr-2 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v8z"
                          ></path>
                        </svg>
                      ) : null}
                      {loading ? "Processing..." : "Pay Now"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default Requist;