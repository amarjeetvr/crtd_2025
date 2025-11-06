import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo1 from "../../../../../assets/Logos/Frame1984082424.svg";
import logo2 from "../../../../../assets/Images/One.svg";
import logo3 from "../../../../../assets/Images/Two.svg";
import { AlertTriangle, CheckCircle } from "lucide-react";
import "../../../../../index.css";

const ProfileStatus = (props) => {
  const [user, setUser] = useState({ name: "" });
  const [profileCompletion, setProfileCompletion] = useState(0);
  const [personalComplete, setPersonalComplete] = useState(false);
  const [eduComplete, setEduComplete] = useState(false);
  const navigate = useNavigate();

  const infoArray = [
    {
      title: "Profile Tips",
      items: [
        "Keep your information up to date",
        "Provide accurate contact details",
        "List relevant skills",
      ],
      colors: {
        from: "from-[#90C2FF]",
        to: "to-[#DEECFE]",
        border: "border-[#60A5FA]",
        heading: "text-[#023D8D]",
        text: "text-[#023D8D]",
        svgStroke: "#1D4ED8",
        clipId: "clip0_blue",
      },
    },
    {
      title: "Benefits",
      items: [
        "Access to premium job listings",
        "Career guidance sessions",
        "Resume building support",
      ],
      colors: {
        from: "from-[#8FDFAB]",
        to: "to-[#D7FFE5]",
        border: "border-[#96D974]",
        heading: "text-[#0B732A]",
        text: "text-[#0F903F]",
        svgStroke: "#15803D",
        clipId: "clip0_green",
      },
    },
    {
      title: "Next Steps",
      items: [
        profileCompletion === 100
          ? "Start applying for jobs"
          : "Complete your profile",
        "Make registration payments",
        profileCompletion === 100 ? "Update your skills" : "Upload your resume",
      ],
      colors: {
        from: "from-[#FBE99F]",
        to: "to-[#FFF9E2]",
        border: "border-[#EE7F43]",
        heading: "text-[#B6430E]",
        text: "text-[#B6430E]",
        svgStroke: "#B45309",
        clipId: "clip0_amber",
      },
    },
  ];

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser({
        name: storedUser.fullName || storedUser.username || "User",
        email: storedUser.email || "user@example.com",
        mobile: storedUser.phone || "userPhoneNumber",
      });
    }

    const personal = JSON.parse(localStorage.getItem("personalDetails"));
    const edu = JSON.parse(localStorage.getItem("educationalDetails"));

    // Match sidebar logic: only complete if all required fields are present
    const _personalComplete =
      personal &&
      personal.fullName &&
      personal.dob &&
      personal.fathersName &&
      personal.phoneNumber;
    const _eduComplete = edu && edu.highestQualification && edu.passingYear;
    setPersonalComplete(!!_personalComplete);
    setEduComplete(!!_eduComplete);
    let completion = 0;
    if (_personalComplete) completion += 50;
    if (_eduComplete) completion += 50;
    setProfileCompletion(Number(completion));
    localStorage.setItem("profileCompletion", Number(completion));
    if (props.onStatusChange) {
      props.onStatusChange(Number(completion));
    }
  }, []);

  const navigatePage = () => {
    const userDataStr = localStorage.getItem("userData");
    if (userDataStr) {
      const userData = JSON.parse(userDataStr);
      if (userData.personalDetailsCompleted === true) {
        navigate("/personal-details");
      } else {
        navigate("/confirmprofile");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col custom-md">
      <div className="flex-1 p-4 md:p-6 overflow-y-auto md:ml-5">
        <main className="container mx-auto px-3 sm:px-6">
          {profileCompletion < 100 && (
            <div className="bg-[#FFFBEB] border-l-10 border-[#FBBF24] p-6 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  {/* <svg className="h-5 w-5 text-amber-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg> */}
                  <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                </div>
                <div className="ml-3">
                  <p className="text-base font-poppins font-normal  text-[#B23D3D]">
                    Your profile is incomplete
                  </p>
                  <p className="text-base font-poppins font-extralight text-[#E75858] mt-1">
                    Please complete your profile to access all features.
                  </p>
                </div>
              </div>
            </div>
          )}

          <h1 className="text-2xl sm:text-3xl font-bold text-[#000000] mb-6">
            Welcome to CRTD, {user.name || "User"}!
          </h1>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8">
            <div className="bg-[#1E52DB] p-4 sm:p-6 flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4 relative">
              <div className="flex-shrink-0">
                <img
                  src={logo1}
                  alt="alert"
                  className="h-12 w-12 sm:h-16 sm:w-16"
                />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-white">
                  Profile Status :{" "}
                  {profileCompletion === 100 ? "Complete" : "Incomplete"}
                </h2>
                <p className="text-blue-100 mt-1 text-sm sm:text-base">
                  {profileCompletion === 100
                    ? "Your profile is complete!"
                    : "Complete your profile to unlock exciting job opportunities"}
                </p>
                <div className="opacity-10 rounded-full w-[192px] h-[182px] bg-white absolute -top-20 -right-20 pb-11 overflow-hidden"></div>
              </div>
            </div>

            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <p className="text-base sm:text-lg font-medium text-gray-700">
                  Profile Completion
                </p>
                <span className="text-xl sm:text-2xl font-bold text-blue-600">
                  {profileCompletion}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${profileCompletion}%` }}
                ></div>
              </div>
            </div>

            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-gray-50 rounded-[30px] p-4 sm:p-6 flex gap-3 sm:gap-4 border border-gray-200 hover:border-2 hover:border-blue-500 hover:shadow-[6px_7px_6px_0px_rgba(0,_0,_0,_0.35)]">
                <div className="flex-shrink-0 bg-[#DBEAFE] p-3 sm:p-4 rounded-[15px] flex items-center justify-center w-10 h-10 sm:w-[50px] sm:h-[50px] ">
                  <img
                    src={logo2}
                    alt="icon"
                    className="h-6 w-5 sm:h-[30px] sm:w-[22px]"
                  />
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                      Personal Details
                    </h3>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium ${
                        personalComplete
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-[#E87833]"
                      }`}
                    >
                      {personalComplete ? "Completed" : "Pending"}
                    </span>
                  </div>
                  <p className="text-[#676F7A] text-sm sm:text-base mb-3 md:text-lg">
                    Basic information and contact details
                  </p>
                  <ul className="space-y-1 sm:space-y-2 text-[#7D7E7F] text-sm sm:text-base mb-3 sm:mb-4">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">→</span>
                      <span>Provide accurate contact details</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">→</span>
                      <span>Keep address information current</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => {
                      navigatePage();
                    }}
                    className="cursor-pointer mt-auto bg-[#235EE7] hover:bg-blue-700 text-white font-normal py-2 px-4 sm:py-2.5 sm:px-5 rounded-[15px] self-start transition-colors flex items-center text-sm sm:text-base"
                  >
                    {profileCompletion >= 50 ? "View Details" : "Complete Now"}{" "}
                    <span className="ml-1">&gt;</span>
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-[30px] p-4 sm:p-6 flex gap-3 sm:gap-4 border border-gray-200 hover:border-2 hover:border-blue-500 hover:shadow-[6px_7px_6px_0px_rgba(0,_0,_0,_0.35)]">
                <div className="flex-shrink-0 bg-[#DBEAFE] p-3 sm:p-4 rounded-[15px] flex items-center justify-center w-11 h-11 sm:w-[50px] sm:h-[50px] md:w-[55px] md:h-[52px]">
                  <img
                    src={logo3}
                    alt="icon"
                    className="h-7 w-7 sm:h-[35px] sm:w-[35px]"
                  />
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-[#323232]">
                      Educational Information
                    </h3>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium ${
                        eduComplete
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-[#E87833]"
                      }`}
                    >
                      {eduComplete ? "Completed" : "Pending"}
                    </span>
                  </div>
                  <p className=" text-sm sm:text-base md:text-lg mb-3 text-[#676F7A]">
                    Academic background and skills
                  </p>
                  <ul className="space-y-1 sm:space-y-2 text-[#7D7E7F] text-sm sm:text-base mb-3 sm:mb-4">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">→</span>
                      <span>Include all relevant qualifications</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">→</span>
                      <span>List your key skills</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">→</span>
                      <span>Upload your updated resume</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => navigate("/educational-info")}
                    className="cursor-pointer mt-auto bg-[#235EE7] hover:bg-blue-700 text-white font-normal py-2 px-4 sm:py-2.5 sm:px-5 rounded-[15px] self-start transition-colors flex items-center text-sm sm:text-base"
                  >
                    {profileCompletion === 100
                      ? "View Details"
                      : "Complete Now"}{" "}
                    <span className="ml-1">&gt;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {infoArray.map((card, index) => (
              <InfoCard
                key={index}
                title={card.title}
                items={card.items}
                colors={card.colors}
              />
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 text-center w-full h-auto overflow-hidden mb-8">
            <h3 className="text-2xl sm:text-[32px] font-medium text-[#000000] mb-5">
              Need Help?
            </h3>
            <p className="text-xs xs:text-sm sm:text-base text-[#78797A] font-normal mb-2 sm:mb-9 mx-auto px-4 sm:px-0">
              Our support team is available to assist you with completing your
              profile and answering any questions.
            </p>
            <div className="max-w-sm mx-auto rounded-xl border border-gray-200 bg-white shadow-md p-6">
  <h2 className="text-lg font-semibold text-gray-800 mb-4">Contact Support</h2>
  
  <div className="space-y-2">
    <p className="text-gray-600">
      <span className="font-medium">Email:</span> support@crtd.in
    </p>
    <p className="text-gray-600">
      <span className="font-medium">WhatsApp:</span> +91 8815165433
    </p>
  </div>
</div>



          </div>
        </main>
      </div>

      {/* <footer className="py-4 text-center text-xs sm:text-sm text-gray-500 bg-white border-t border-gray-200">
        © 2025 CRTD Technologies. All rights reserved.
      </footer> */}
      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[24px] bg-white font-poppins mt-6">
              © 2025 CRTD Technologies. All rights reserved.
      </p>
    </div>
  );
};

const InfoCard = ({ title, items, colors }) => (
  <>
    {/* Desktop View */}
    <div
      className={`bg-gradient-to-t ${colors.from} ${colors.to} rounded-xl p-4 sm:p-6 border-[0.5px] ${colors.border} drop-shadow-[0_0px_4px_rgba(0,0,0,0.10)] hidden sm:block`}
    >
      <h4
        className={`text-lg sm:text-xl font-medium ${colors.heading} mb-2 sm:mb-3`}
      >
        {title}
      </h4>
      <ul
        className={`space-y-1 sm:space-y-2 ${colors.text} text-[17px] sm:text-base font-normal`}
      >
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className="mr-2 text-[18px] sm:text-base">→</span>
            <span className="text-[17px] sm:text-base">{item}</span>
          </li>
        ))}
      </ul>
    </div>
    {/* mobile view */}
    <div
      className={`bg-gradient-to-t ${colors.from} ${colors.to} rounded-xl p-4 border-[0.5px] ${colors.border} block sm:hidden`}
    >
      <h4 className={`text-lg font-medium ${colors.heading} mb-2`}>
        {title}
      </h4>
      <ul className={`space-y-1 ${colors.text} text-[13px] font-normal`}>
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <span className="mr-2">
              <CheckIcon
                strokeColor={colors.svgStroke}
                clipId={colors.clipId}
              />
            </span>
            <span className="text-[13px]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </>
);

const CheckIcon = ({ strokeColor = "#1D4ED8", clipId = "clip0" }) => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 13 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath={`url(#${clipId})`}>
      <path
        d="M11.9154 6.00151V6.49985C11.9147 7.66791 11.5365 8.80446 10.8371 9.74C10.1377 10.6755 9.15464 11.3599 8.03452 11.6911C6.91439 12.0223 5.71721 11.9825 4.62154 11.5777C3.52586 11.1729 2.59039 10.4248 1.95463 9.44492C1.31888 8.46503 1.01692 7.30588 1.09377 6.14035C1.17063 4.97482 1.62219 3.86536 2.3811 2.97743C3.14001 2.0895 4.16562 1.47068 5.30497 1.21326C6.44431 0.955838 7.63634 1.07361 8.70328 1.54901"
        stroke={strokeColor}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.875 5.95964L6.5 7.58464L11.9167 2.16797"
        stroke={strokeColor}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id={clipId}>
        <rect width="13" height="13" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export default ProfileStatus;
