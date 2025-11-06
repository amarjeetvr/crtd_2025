import { FiClock } from "react-icons/fi";
import React, { useState, useEffect, useRef } from "react";
import { AlertCircle, Upload, ChevronDown, Loader2Icon } from "lucide-react";
import api from "../../../utils/axiosInstance";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import CareerGuidanceNavbar from "../../studentSideNavBar";


const EducationalInfo = () => {
  const [resume, setResume] = useState(null);
  const [resumeUrl, setResumeUrl] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const [loadingButton, setLoadingButton] = useState(null); // null | 'back' | 'submit'
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [isShowSuccess, setisShowSuccess] = useState(false)

  const [formData, setFormData] = useState({
    highestEducation: "",
    passingYear: "",
    collegeName: "",
    marksOrCGPA: "",
    skills: "",
    collageState: "",
  });



  const yeardropdown = useRef(null);
  useEffect(() => {
    const handleclickoutside = (event) => {
      if (yeardropdown.current && !yeardropdown.current.contains(event.target)) {
        setShowYearDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleclickoutside);
    return () => { document.removeEventListener("mousedown", handleclickoutside); };
  }, [])



  const userId = JSON.parse(localStorage.getItem("user"))?._id;

  // Fetch existing education data on mount
  useEffect(() => {
    async function fetchEducation() {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(
          `/api/education/getEducationalinfo?userId=${userId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        let edu = null;
        if (res.data && res.data.data[0]) {
          edu = res.data.data[0];
        } else if (Array.isArray(res.data) && res.data.length > 0) {
          edu = res.data[0];
        }

        if (edu) {
          // Save to localStorage with passingYear as string
          localStorage.setItem(
            "educationalDetails",
            JSON.stringify({
              highestQualification: edu.highestQualification || "",
              passingYear:
                edu.yearOfPassing !== undefined && edu.yearOfPassing !== null
                  ? String(edu.yearOfPassing)
                  : "",
            })
          );

          setFormData({
            highestEducation: edu.highestQualification || "",
            passingYear:
              edu.yearOfPassing !== undefined && edu.yearOfPassing !== null
                ? String(edu.yearOfPassing)
                : "",
            collegeName: edu.collegeName || "",
            marksOrCGPA: edu.marksOrCGPA || "",
            skills: Array.isArray(edu.skills)
              ? edu.skills.join(", ")
              : edu.skills || "",
            collageState: edu.collageState || "",
          });

          if (edu.resume) {
            setResumeUrl(edu.resume);
          }
        }
      } catch (err) {
        // Optional error handling
        console.error(err);
        toast.error("Something went wrong while submitting");
      }
    }

    fetchEducation();
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];

    // If no file is selected (user canceled), do nothing
    if (!file) {
      return;
    }

    // Check if file.size is a valid number
    if (typeof file.size !== 'number' || isNaN(file.size)) {
      toast.error("Invalid file. Please try selecting the file again.");
      e.target.value = '';
      return;
    }

    // Check file size - 10MB = 10 * 1024 * 1024 bytes
    const maxSizeBytes = 10 * 1024 * 1024;
    const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);

    if (file.size > maxSizeBytes) {
      toast.error(`File size is ${fileSizeMB}MB. Please select a file smaller than 10MB.`);
      // Clear the file input to prevent the same file from being selected again
      e.target.value = '';
      return;
    }

    // File is valid, proceed with upload
    setResume(file);
    setisShowSuccess(true);
  };
  // Handle "Continue" click
  const handleContinue = () => {
    if (!resume) {
      toast.error("Please upload a resume before continuing.");
      return;
    }


    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.highestEducation) {
      toast.error("Please select your highest qualification");
      return;
    }
    if (!formData.collegeName) {
      toast.error("Please enter your college/university name");
      return;
    }
    if (!formData.passingYear) {
      toast.error("Please select your passing year");
      return;
    }
    if (!formData.marksOrCGPA) {
      toast.error("Please enter your marks/CGPA");
      return;
    }
    if (!formData.skills) {
      toast.error("Please enter your skills");
      return;
    }
    if (!resume && !resumeUrl) {
      toast.error("Please upload your resume");
      return;
    }

    const data = new FormData();
    data.append("highestQualification", formData.highestEducation);
    data.append("yearOfPassing", formData.passingYear);
    data.append("collegeName", formData.collegeName);
    data.append("marksOrCGPA", formData.marksOrCGPA);
    data.append("skills", formData.skills);
    if (resume) data.append("resume", resume);
    data.append("userId", userId);
    data.append("collageState", formData.collageState);

    try {
      setLoadingButton("submit");
      const token = localStorage.getItem("token");
      const res = await api.put(
        "/api/education/updateEducationalinfo",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Save to localStorage with passingYear as string
      const educationalDetails = {
        highestQualification: formData.highestEducation,
        passingYear: String(formData.passingYear), // Ensure passingYear is string
      };
      localStorage.setItem(
        "educationalDetails",
        JSON.stringify(educationalDetails)
      );

      const userData = JSON.parse(localStorage.getItem("userData")) || {};
      localStorage.setItem(
        "userData",
        JSON.stringify({
          ...userData,
          educationalDetailsCompleted: true,
        })
      );


      if (res.status === 200 || res.status === 201) {
        setSuccessMessage("Education Details Updated Successfully!");
        // toast.success("Educational details updated successfully!");
      }
      localStorage.setItem("educationProfileComplete", "true");

      // Reset form
      setFormData({
        highestEducation: "",
        passingYear: "",
        collegeName: "",
        marksOrCGPA: "",
        skills: "",
        collageState: "",
      });
      setResume(null);

      window.dispatchEvent(new Event("storage"));

      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while submitting");
    } finally {
      setLoadingButton(null);
    }
  };

  return (

    <div className="flex flex-col md:flex-row h-screen bg-gray-50 w-full ">

      <div className="md:w-72 w-full">
        <CareerGuidanceNavbar />
      </div>

      <div className="w-full md:w-[78%] md:pl-10 py-6 px-4 md:px-8 overflow-y-auto flex-1 md:ml-5 pt-8 md:pb-0">
        {successMessage && (
          <div className="fixed top-5 right-5 z-50 bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg shadow-lg flex items-center space-x-2 animate-fade-out">
            <svg
              className="w-5 h-5 text-green-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="font-medium">{successMessage}</span>
          </div>


        )}




        <h2 className="text-2xl font-semibold text-black mb-5px">
          Educational Information
        </h2>
        <p className="text-gray-600 mb-6">
          Please provide your academic background and skills
        </p>

        <div className="bg-white rounded-lg shadow-xl p-6 ">

          <form
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>

                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">
                  Highest Qualification*
                </label>

                <div className="relative">
                  <img
                    src="/educationinfo.svg"
                    alt="Qualification Icon"
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                  />
                  <select
                    name="highestEducation"
                    value={formData.highestEducation}
                    onChange={handleChange}
                    className={`hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none appearance-none w-full border-[1px] border-[#cccccc] bg-white cursor-pointer rounded pl-8 pr-8 py-2 ${formData.highestEducation === "" ? "text-[#6b6b6b]" : "text-black"
                      }`}
                    required
                  >
                    <option value="" disabled hidden>Select Qualification</option>
                    <option value="B.tech / B.E (Engineering)">B.tech / B.E (Engineering)</option>
                    <option value="MCA">MCA</option>
                    <option value="BCA">BCA</option>
                    <option value="M.Tech">M.Tech</option>
                    <option value="BSC">BSC</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-black pointer-events-none w-4 h-4" />
                </div>
              </div>

              <div>
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">
                  College/University Name*
                </label>
                <div className="relative">
                  <img
                    src="/educationinfo2.svg"
                    alt="Qualification Icon"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 pointer-events-none"
                  />
                  <input
                    type="text"
                    name="collegeName"
                    value={formData.collegeName}
                    onChange={handleChange}
                    placeholder="Enter college or university name"
                    className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full border-[1px] border-[#cccccc] text-black bg-white rounded pl-9 py-2"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">
                  Year of Passing*
                </label>
                <div className="relative" ref={yeardropdown}>
                  <div
                    onClick={() => setShowYearDropdown(!showYearDropdown)}
                    className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none flex justify-between items-center w-full border-[1px] border-[#cccccc] text-black bg-white rounded px-3 py-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <FiClock className="w-4 h-4 text-[#6b6b6b]" /> {/* Icon */}
                      <span
                        className={
                          formData.passingYear ? "text-black" : "text-[#6b6b6b]"
                        }
                      >
                        {formData.passingYear || "Select year"}
                      </span>
                    </div>
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </div>

                  {showYearDropdown && (
                    <div className="absolute z-10 bg-white border border-black rounded mt-1 w-full max-h-40 overflow-y-auto shadow-lg">
                      {Array.from({ length: 9 }, (_, i) => 2021 + i).map(
                        (year) => (
                          <div
                            key={year}
                            onClick={() => {
                              setFormData({
                                ...formData,
                                passingYear: String(year),
                              }); // Save as string
                              setShowYearDropdown(false);
                            }}
                            className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                          >
                            {year}
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">
                  Percentage/CGPA*
                </label>

                <div className="relative">
                  {/* SVG Icon */}
                  <img
                    src="/educationinfo4.svg"
                    alt="%"
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-3 pointer-events-none"
                  />

                  {/* Input Field */}
                  <input
                    type="number"
                    name="marksOrCGPA"
                    value={formData.marksOrCGPA}
                    onChange={handleChange}
                    onKeyDown={(e) => {
                      if (e.key.toLowerCase() === "e" || e.key === "-" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    min="1"
                    step="any"
                    placeholder="Enter Percentage or CGPA"
                    className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full border-[1px] border-[#cccccc] text-black bg-white rounded pl-8 py-2 pr-3"
                    required
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">{`Skills (select multiple)`}</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="Enter skills (comma separated)"
                  className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none w-full border-[1px] border-[#cccccc] text-black bg-white rounded px-3 py-2"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Example: JavaScript, React, Node.js
                </p>
              </div>

              {/* College State */}
              <div className="w-full md:w-1/2">
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black font-[Poppins] mb-4 md:mb-[16px]">
                  College State*
                </label>
                <div className="relative">
                  <select
                    name="collageState"
                    value={formData.collageState}
                    onChange={handleChange}
                    className={`hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none appearance-none w-full border border-[#cccccc] bg-white cursor-pointer rounded pl-3 pr-8 py-2 ${formData.collageState === "" ? "text-[#6b6b6b]" : "text-black"
                      }`}
                    required
                  >
                    <option value="">Select State</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                    <option value="Assam">Assam</option>
                    <option value="Bihar">Bihar</option>
                    <option value="Chhattisgarh">Chhattisgarh</option>
                    <option value="Goa">Goa</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Haryana">Haryana</option>
                    <option value="Himachal Pradesh">Himachal Pradesh</option>
                    <option value="Jharkhand">Jharkhand</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Manipur">Manipur</option>
                    <option value="Meghalaya">Meghalaya</option>
                    <option value="Mizoram">Mizoram</option>
                    <option value="Nagaland">Nagaland</option>
                    <option value="Odisha">Odisha</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Sikkim">Sikkim</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Tripura">Tripura</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Uttarakhand">Uttarakhand</option>
                    <option value="West Bengal">West Bengal</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-black pointer-events-none w-4 h-4" />
                </div>
              </div>


              <div className="md:col-span-2">
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">
                  Upload Resume*
                </label>
                <div className="flex items-center gap-4">
                  <div
                    className="hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none border-2 flex items-center gap-2 text-black border-gray-300 rounded-lg px-4 py-2 w-[150px] cursor-pointer"
                    onClick={() => {
                      setIsModalOpen(true)
                      setisShowSuccess(false)
                    }}
                  >
                    <Upload className="w-5 h-5 text-black flex-shrink-0" />
                    <span className="text-black text-sm truncate">
                      {resume
                        ? resume.name
                        : resumeUrl
                          ? resumeUrl.split("/").pop()
                          : "Choose File"}
                    </span>
                  </div>
                  {(resume || resumeUrl) && (
                    <span className="text-sm text-green-600">
                      File selected:{" "}
                      {resume ? resume.name : resumeUrl.split("/").pop()}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Accepted formats: PDF, DOC, DOCX (Max 10MB)
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col mt-3px gap-2 sm:gap-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setLoadingButton("back");
                  navigate("/educational-info");
                }}
                disabled={loadingButton === "back"}
                className={`cursor-pointer bg-gray-200 font-semibold text-gray-800 rounded px-6 py-3 transition ${loadingButton === "back" ? "opacity-70 cursor-not-allowed" : "hover:bg-gray-300"
                  }`}
              >
                {loadingButton === "back" ? (
                  <span className="flex items-center">
                    <Loader2Icon className="w-4 h-4 mr-2 animate-spin" /> Back
                  </span>
                ) : (
                  "Back"
                )}
              </button>
              <button
                type="submit"
                disabled={loadingButton === "submit"}
                className={`cursor-pointer bg-blue-600 font-semibold text-white rounded px-6 py-3 transition ${loadingButton === "submit" ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"
                  }`}
              >
                {loadingButton === "submit" ? (
                  <span className="flex items-center">
                    <Loader2Icon className="w-4 h-4 mr-2 animate-spin" /> Confirm
                  </span>
                ) : (
                  "Confirm your Details"
                )}
              </button>
            </div>
          </form>
        </div>

        {/* <hr className="my-6" /> */}
        <div className="mt-8 text-center">
          {/* <p className="text-sm text-gray-500">
            © 2025 CRTD Technologies. All rights reserved.
          </p> */}
          <p className="text-center text-gray-400 text-base font-normal p-[24px] font-poppins mt-6">
            © 2025 CRTD Technologies. All rights reserved.
          </p>
        </div>
      </div>

      {/* Resume Upload Modal */}


      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/20 z-50">
          <div className="bg-white rounded-xl p-6 w-[95%] max-w-md shadow-xl">
            <h2 className="text-lg font-semibold text-black mb-4">File Upload</h2>

            {/* Upload Box */}
            <label
              htmlFor="resume-upload"
              className="text-sm text-gray-600 cursor-pointer text-center"
            >
              <div
                className={`border border-dashed border-gray-300 rounded-lg px-4 py-6 mb-4 
            ${isShowSuccess ? "bg-[#dafce4]" : "bg-gray-100"}`}
              >
                <div className="flex flex-col items-center justify-center gap-2">
                  {/* Upload Icon */}
                  {isShowSuccess && (<div className="flex gap-2 py-5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 48 48">
                      <circle cx="24" cy="24" r="21" fill="#4caf50" stroke-width="1" stroke="#4caf50" />
                      <path fill="#ccff90" d="M34.6 14.6L21 28.2l-5.6-5.6l-2.8 2.8l8.4 8.4l16.4-16.4z" stroke-width="1" stroke="#ccff90" />
                    </svg>
                    <h1>File Uploaded successfully</h1>
                  </div>)}

                  {!isShowSuccess && <img
                    src="/resumeframe.svg"
                    alt="Upload Icon"
                    className="h-6 w-6"
                  />}
                  {/* Upload Text */}

                  {!isShowSuccess && (<span className="text-black font-medium">
                    Click or drag file to this area to upload
                  </span>)}
                  <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                    className="hidden"
                  />

                </div>
              </div>
            </label>

            {/* Format Text */}
            <p className="text-xs text-gray-500 text-center mb-6">
              Formats accepted are PDF or Word document (Max. 10MB)
            </p>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setIsModalOpen(false)
                  setisShowSuccess(false)
                }}
                className="cursor-pointer px-5 py-2 rounded-md text-black bg-white border border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleContinue}
                className="cursor-pointer px-5 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                {isShowSuccess ? "Continue" : "Upload"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};


export default EducationalInfo;