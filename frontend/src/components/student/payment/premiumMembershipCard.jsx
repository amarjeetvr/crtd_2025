import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "../../../utils/axiosInstance";
import {
  FaCheckCircle,
  FaLock,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const PremiumMembershipCard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "User",
    email: "user@example.com",
    phone: "0000000000",
  });

  const defaultMembershipDetails = {
    heading: "1-Year Premium Membership",
    subContents: [
      "Unlimited Job Applications",
      "Personal Mentorship Support",
      "Premium Career Resources",
    ],
    highlightContents: [
      "Your payment information is encrypted",
      "100% Secure Checkout",
    ],
    price: "1,000",
    priceLabel: "per year",
    buttonName: "Pay ₹1000 & Get Access",
  };

  const [membershipDetails, setMembershipDetails] = useState(
    defaultMembershipDetails
  );
  const [amount, setAmount] = useState(1000); // Default amount

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser({
        name: storedUser.fullName || "User",
        email: storedUser.email || "user@example.com",
        phone: storedUser.phone || "0000000000",
      });
    }

    
  }, []);

  useEffect(()=>{
    const fetchMembershipDetails = async () => {
      try {
        const response = await api.get("/api/membership/membership-details");
        const data = response.data.data;
        console.log("Fetched membership details:", data);
        setMembershipDetails((prev) => ({
          heading: data.heading || prev.heading,
          subContents: Array.isArray(data.subContents)
            ? data.subContents
            : prev.subContents,
          highlightContents: Array.isArray(data.highlightContents)
            ? data.highlightContents
            : prev.highlightContents,
          pricing: data.pricing || prev.pricing,
          priceLabel: data.priceLabel || prev.priceLabel,
          buttonName: data.buttonName || prev.buttonName,
        }));
        setAmount(data.pricing || 1000);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          window.location.href = "/login";
        }
        console.error("Failed to fetch membership details:", error);
      }
    };
    fetchMembershipDetails();
  }, []);

  const handlePayNow = async (e) => {
    if (e) e.preventDefault();
    try {
      // 1. Create Razorpay Order
      const res = await api.post(
        "/api/payment/create-order",
        { amount: amount },
        // { headers: { "Content-Type": "application/json" } }
      );
      const data = res.data;
      if (!data.id) {
        alert("Failed to create Razorpay order.");
        return;
      }

      // 2. Razorpay Options Setup
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Razorpay Key ID from .env
        amount: data.amount, // In paisa
        currency: data.currency || "INR",
        name: "CRTD Technologies",
        description: "Membership Payment",
        order_id: data.id,
        handler: async function (response) {
          try {
            const verifyRes = await api.post(
              "/api/payment/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                amount: data.amount / 100, // in ₹
                email: user.email,
                name: user.name,
              },
              // { headers: { "Content-Type": "application/json" } }
            );
            const result = verifyRes.data;
            if (result.message || result.status === "success") {
              toast.info("⏳ Payment processed, activating membership...", {
                position: window.innerWidth < 600 ? "top-center" : "top-right",
                autoClose: 2000,
              });
              // Start polling membership status
              let attempts = 0;
              const interval = setInterval(async () => {
                attempts++;
                try {
                  const statusRes = await api.get(`/api/user/membership?email=${user.email}`);
                  const statusData = statusRes.data;
                  if (statusData.membershipStatus === "active") {
                    clearInterval(interval);
                    localStorage.setItem(
                      "membershipStatus",
                      JSON.stringify({
                        status: "active",
                        msId: statusData.msId,
                      })
                    );
                    window.dispatchEvent(new Event("storage"));
                    toast.success("Membership activated!", {
                      position: window.innerWidth < 600 ? "top-center" : "top-right",
                      autoClose: 1500,
                    });
                    setTimeout(() => {
                      navigate("/payment-done");
                    }, 1500);
                  } else if (attempts > 10) {
                    clearInterval(interval);
                    toast.error("⚠️ Membership activation delayed. Please refresh later.");
                  }
                } catch (err) {
                  if (err.response && err.response.status === 401) {
                    clearInterval(interval);
                    window.location.href = "/login";
                  }
                  console.error("Error checking membership:", err);
                }
              }, 3000);
            } else {
              alert("⚠️ Payment verification failed.");
            }
          } catch (err) {
            if (err.response && err.response.status === 401) {
              window.location.href = "/login";
            }
            alert("❌ Something went wrong during verification.");
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone,
        },
        theme: {
          color: "#2E7CF6",
        },
      };

      // 2.5 Check if Razorpay is loaded
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        alert(
          "Razorpay SDK not loaded. Please refresh the page and try again."
        );
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        window.location.href = "/login";
      }
      alert("❌ Razorpay error: " + (error.message || error));
    }
  };

  // Generate a random MS.Id (or use your own logic)
  function generateMembershipId() {
    return "85" + Math.floor(100000000 + Math.random() * 900000000).toString();
  }

  return (
    <>
      <div className="w-full bg-white rounded-[10px] shadow-[0_0_4px_2px_rgba(0,0,0,0.15)] border border-[#E6E6E6] px-4 sm:px-6 md:px-10 py-8 flex flex-col mt-5">
        {/* Header */}
        <div className="flex flex-row justify-between items-start sm:items-start flex-wrap gap-y-2">
          <h2 className="text-[24px] md:text-[32px] font-medium text-black">
            {membershipDetails.heading}
          </h2>
          <div className="text-right">
            <div className="text-[28px] md:text-[36px] font-black text-black font-[Poppins]">
              ₹{membershipDetails.pricing?.toLocaleString("en-IN")}
            </div>
            <div className="text-[12px] text-[#374151] md:text-[16px] font-[Poppins]">
              {membershipDetails.priceLabel}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-4 space-y-3">
          {membershipDetails.subContents.map((feature, index) => (
            <div key={index} className="flex items-center">
              <FaCheckCircle className="text-[#1DBF73] mr-2" size={19} />
              <span className="text-[13px] sm:text-[18px] text-[#374151] font-[Poppins]">
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* Security Info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#F9FAFC] rounded-md px-4 py-3 mb-7 gap-4 text-[16px] font-[Poppins] mt-4">
          <span className="flex items-center text-[12px] md:text-[16px] text-[#4B5563]">
            <div className="pr-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 17 22"
                fill="none"
              >
                <path
                  d="M14.1061 8.21243H15.1222C15.9071 8.21243 16.8847 9.26191 16.9015 10.0341C16.7039 13.2373 17.1903 16.7937 16.9113 19.9558C16.8104 21.0971 15.9996 21.8255 14.8447 21.9076C10.7017 22.2006 6.19911 21.6831 2.01822 21.9042C0.930595 21.7741 0.182154 21.0259 0.0875477 19.9565C-0.189964 16.8115 0.299886 13.2818 0.0910516 10.0964C0.0847445 9.30161 1.06865 8.21312 1.87736 8.21312H2.8935C2.93835 6.29011 2.60898 4.48143 3.63493 2.7419C5.61746 -0.619428 10.5272 -0.967198 12.9442 2.12577C14.4186 4.01318 14.0914 5.97315 14.1061 8.21312V8.21243ZM12.214 8.21243V4.89219C12.214 4.63683 11.8797 3.8968 11.7353 3.64829C10.3317 1.2317 6.67214 1.22554 5.26426 3.64829C5.1199 3.8968 4.78562 4.63683 4.78562 4.89219V8.21243H12.214Z"
                  fill="#4B5563"
                />
              </svg>
            </div>
            {membershipDetails.highlightContents[0]}
          </span>
          <span className="flex items-center text-[#1DBF73]">
            <FaShieldAlt className="mr-2 text-[19px]" />
            {membershipDetails.highlightContents[1]}
          </span>
        </div>

        {/* Button */}
        <button
          onClick={handlePayNow}
          className="cursor-pointer w-full h-[66px] py-2 text-[15px] bg-[#4B5563] md:text-[24px] text-white rounded-lg flex items-center justify-center hover:bg-[#007BFF] transition"
        >
          {membershipDetails.buttonName}
          <FaArrowRight className="ml-3 text-[18px] sm:text-[20px]" />
        </button>
      </div>

      {/* PaymentModal removed for direct API call */}
      <ToastContainer />
    </>
  );
};

export default PremiumMembershipCard;
