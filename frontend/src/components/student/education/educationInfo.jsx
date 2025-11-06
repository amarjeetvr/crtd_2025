import { FiClock } from "react-icons/fi";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Upload, ChevronDown, Loader2Icon } from "lucide-react";
import api from "../../../utils/axiosInstance";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import CareerGuidanceNavbar from "../../studentSideNavBar";
import ProfileCompletion from "./profileComplete";

const EducationalInfo = () => {
  const [resume, setResume] = useState(null);
  const [resumeUrl, setResumeUrl] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [profileComplete, setProfileComplete] = useState(false);
  const [hasExisting, setHasExisting] = useState(false); // track whether an education record exists on server
  const navigate = useNavigate();
  const [loadingButton, setLoadingButton] = useState(null); // null | 'edit' | 'submit'
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [readOnly, setreadOnly] = useState(false);
  const [skillsArray, setSkillsArray] = useState([]); // Added state to get split skills
  // lastAddedSkill no longer needed; the input fully controls tags
  const [isShowSuccess, setisShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    highestEducation: "",
    passingYear: "",
    collegeName: "",
    marksOrCGPA: "",
    skills: "",
    collageState: "",
  });

  // Error state for each field
  const [fieldErrors, setFieldErrors] = useState({});
  // Refs for scrolling
  const fieldRefs = {
    highestEducation: useRef(),
    collegeName: useRef(),
    passingYear: useRef(),
    marksOrCGPA: useRef(),
    skills: useRef(),
    collageState: useRef(),
    resume: useRef(),
  };

  const yeardropdown = useRef(null);
  useEffect(() => {
    const handleclickoutside = (event) => {
      if (
        yeardropdown.current &&
        !yeardropdown.current.contains(event.target)
      ) {
        setShowYearDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleclickoutside);
    return () => {
      document.removeEventListener("mousedown", handleclickoutside);
    };
  }, []);

  const userId = JSON.parse(localStorage.getItem("user"))?._id;
  // Fetch existing education data (reusable) and populate form state
  const fetchEducation = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get(
        `/api/education/getEducationalinfo?userId=${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      let edu = null;
      if (res.data && res.data.data && Array.isArray(res.data.data) && res.data.data[0]) {
        edu = res.data.data[0];
      } else if (Array.isArray(res.data) && res.data.length > 0) {
        edu = res.data[0];
      }

      if (edu) {
        // mark that an existing education record was loaded from server
        setHasExisting(true);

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
          skills: Array.isArray(edu.skills) ? edu.skills.join(", ") : edu.skills || "",
          collageState: edu.collageState || "",
        });

        // Populate skillsArray so tags render when loading saved data
        if (edu.skills) {
          const existingSkills = Array.isArray(edu.skills)
            ? edu.skills
            : String(edu.skills)
                .split(",")
                .map((s) => s.trim())
                .filter((s) => s !== "");
          setSkillsArray(existingSkills);
        }

        if (edu.resume) {
          setResumeUrl(edu.resume);
        }

        // Only set profile complete if user has CONFIRMED by clicking the button
        const educationProfileComplete = localStorage.getItem("educationProfileComplete");
        if (educationProfileComplete === "true" || edu.isCompleted) {
          setProfileComplete(true);
          setreadOnly(true);
        } else {
          setreadOnly(false);
        }
      }
    } catch (err) {
      console.error("Error fetching education data:", err);
    }
  }, [userId]);

  useEffect(() => {
    fetchEducation();
  }, [fetchEducation]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Special handling for skills: treat the input as the full comma-separated skills string
    if (name === "skills") {
      // Update the full skills string in formData
      setFormData((prev) => ({ ...prev, skills: value }));

      // Parse the comma-separated values into tags and keep them unique (case-insensitive)
      const parts = value
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s !== "");

      const unique = [];
      const seen = new Set();
      parts.forEach((s) => {
        const key = s.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(s);
        }
      });
      setSkillsArray(unique);

      // Clear skills validation error immediately
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy.skills;
        return copy;
      });

      // Reset profile completion status when editing skills
      if (profileComplete) {
        setProfileComplete(false);
        localStorage.setItem("educationProfileComplete", "false");
      }

      return;
    }

    // Default behavior for other fields
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field when user edits
    setFieldErrors((prev) => {
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });

    // Reset profile completion status when user makes changes
    if (profileComplete) {
      setProfileComplete(false);
      localStorage.setItem("educationProfileComplete", "false");
    }
    // If all errors cleared, nothing else to do (inline errors handle visibility)
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 10 * 1024 * 1024) {
      setResume(file);
      setisShowSuccess(true);

      // Clear resume error immediately when a file is selected
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy.resume;
        return copy;
      });

      // Reset profile completion status when user uploads new resume
      if (profileComplete) {
        setProfileComplete(false);
        localStorage.setItem("educationProfileComplete", "false");
      }
    } else {
      toast.error("File size should be 10MB or less");
    }
  };

  // Skills input is parsed on every change via handleChange; no separate finalize handlers needed.

  // addFragmentToTags removed: input now fully controls tag parsing on every change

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

    // Validate all fields and collect errors
    const errors = {};
    if (!formData.highestEducation) errors.highestEducation = "Please select your highest qualification";
    if (!formData.collegeName) errors.collegeName = "Please enter your college/university name";
    if (!formData.passingYear) errors.passingYear = "Please select your passing year";
    const marks = Number(formData.marksOrCGPA);
  if (!formData.marksOrCGPA) {
    errors.marksOrCGPA = "Please enter your marks/CGPA";
  } else if (isNaN(marks) || marks < 0 || marks > 100) {
    errors.marksOrCGPA = "Please enter a valid marks/CGPA between 0 and 100";
  }

    if (!formData.skills) errors.skills = "Please enter your skills";
    if (!formData.collageState) errors.collageState = "Please select your college state";
    // Accept either a newly selected file (resume) or an existing resume URL from the server
    if (!resume && !resumeUrl) errors.resume = "Please upload your resume";

    setFieldErrors(errors);

    // If errors, show summary, scroll to first error and highlight
    const errorKeys = Object.keys(errors);
    if (errorKeys.length > 0) {
      const firstErrorKey = errorKeys[0];
      const ref = fieldRefs[firstErrorKey];
      if (ref && ref.current) {
        ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
        ref.current.focus && ref.current.focus();
      }
      return;
    }

  // Merge existing tags with the current input fragment and store skills before submit
    const fragmentSkills = formData.skills
      ? formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill !== "")
      : [];

    const mergedSkills = [...skillsArray];
    fragmentSkills.forEach((s) => {
      if (!mergedSkills.some((ms) => ms.toLowerCase() === s.toLowerCase())) {
        mergedSkills.push(s);
      }
    });

  setSkillsArray(mergedSkills);

  const data = new FormData();
    data.append("highestQualification", formData.highestEducation);
    data.append("yearOfPassing", formData.passingYear);
    data.append("collegeName", formData.collegeName);
    data.append("marksOrCGPA", formData.marksOrCGPA);
    // Send normalized skills (merged tags + any fragment) as a comma-separated string
    data.append("skills", mergedSkills.join(", "));
    // Append resume file only if the user selected a new file. If resume is not provided
    // but resumeUrl exists, assume backend will keep the existing resume.
    if (resume) data.append("resume", resume);
    data.append("userId", userId);
  data.append("collageState", formData.collageState);
    try {
      setLoadingButton("submit");
      const token = localStorage.getItem("token");
      // If we previously loaded an existing education record, always call update endpoint.
      // This is more reliable than depending on profileComplete or resumeUrl alone.
      let res = null;
      if (hasExisting) {
        res = await api.put(
          "/api/education/updateEducationalinfo",
          data,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        res = await api.post(
          "/api/education/createEducationalinfo",
          data,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        // After creating, mark that we now have an existing record
        setHasExisting(true);
      }

      // If server returned the updated/created record, use it to update UI immediately
      try {
        const returned = res && (res.data?.data || res.data || null);
        let newEdu = null;
        if (Array.isArray(returned) && returned.length > 0) {
          newEdu = returned[0];
        } else if (returned && typeof returned === 'object') {
          // some endpoints return { data: {...} } or { data: [ {...} ] }
          newEdu = returned.data ? (Array.isArray(returned.data) ? returned.data[0] : returned.data) : returned;
        }

        if (newEdu) {
          // update form fields from returned object
          setFormData({
            highestEducation: newEdu.highestQualification || "",
            passingYear: newEdu.yearOfPassing !== undefined && newEdu.yearOfPassing !== null ? String(newEdu.yearOfPassing) : "",
            collegeName: newEdu.collegeName || "",
            marksOrCGPA: newEdu.marksOrCGPA || "",
            skills: Array.isArray(newEdu.skills) ? newEdu.skills.join(", ") : newEdu.skills || "",
            collageState: newEdu.collageState || "",
          });

          // update skillsArray and resumeUrl if present
          const newSkills = newEdu.skills
            ? (Array.isArray(newEdu.skills) ? newEdu.skills : String(newEdu.skills).split(',').map(s => s.trim()).filter(Boolean))
            : [];
          setSkillsArray(newSkills);
          if (newEdu.resume) setResumeUrl(newEdu.resume);
          setHasExisting(true);
        }
      } catch (e) {
        // ignore parsing errors, fallback to fetch
        console.warn('Could not parse server response for education update', e);
      }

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

      // Set profile complete status
      setProfileComplete(true);
      localStorage.setItem("educationProfileComplete", "true");

      setSuccessMessage("Education Details Updated Successfully!");
      toast.success("Educational details updated successfully!");

      // Reload latest data from server so view shows updated values
      await fetchEducation();

      // Notify other tabs/components that storage changed
      window.dispatchEvent(new Event("storage"));

      // Navigate after a short delay if you still want to redirect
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
    <div className="flex flex-col md:flex-row min-h-screen bg-white w-full">
      <div className="md:w-72 w-full">
        <CareerGuidanceNavbar />
      </div>

      <div className="w-full md:w-[78%] md:pl-10 py-4 px-4 md:px-8 overflow-y-auto flex-1 md:ml-5 md:pb-0">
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

        <ProfileCompletion isComplete={profileComplete} />

        <h2 className="text-2xl font-semibold text-black mb-5px">
          Educational Information
        </h2>
        <p className="text-gray-600 mb-6">
          Please provide your academic background and skills
        </p>

        <div className="bg-white rounded-lg shadow-xl p-6">
          {/* Inline field errors will show below each field; no global summary */}
          <form noValidate onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
              <div>
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">
                  Highest Qualification*
                </label>

                <div className="relative " ref={fieldRefs.highestEducation}>
                  <img
                    src="/educationinfo.svg"
                    alt="Qualification Icon"
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                  />

                  <select
                    name="highestEducation"
                    value={formData.highestEducation}
                    onChange={handleChange}
                    disabled={readOnly}
                    className={`hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none appearance-none w-full border-[1px] ${fieldErrors.highestEducation ? "border-red-500" : "border-[#cccccc]"} bg-white rounded pl-8 pr-8 py-2 ${formData.highestEducation === ""
                      ? "text-[#6b6b6b]"
                      : "text-black"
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
                {fieldErrors.highestEducation && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.highestEducation}</p>
                )}
              </div>

              <div>
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">
                  College/University Name*
                </label>
                <div className="relative" ref={fieldRefs.collegeName}>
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
                    className={`w-full border-[1px] ${fieldErrors.collegeName ? "border-red-500" : "border-[#cccccc]"} text-black bg-white rounded pl-9 py-2 hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none`}
                    readOnly={readOnly}
                    required
                  />
                </div>
                {fieldErrors.collegeName && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.collegeName}</p>
                )}
              </div>

              <div>
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black font-[Poppins] mb-4 md:mb-[16px]">
                  Year of Passing*
                </label>
                <div className="relative" ref={fieldRefs.passingYear}>
                  <div
                    required
                    onClick={() => {
                      if (!readOnly) {
                        setShowYearDropdown(!showYearDropdown);
                      }
                    }}
                    className={`${readOnly
                      ? "bg-white hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400"
                      : "cursor-pointer hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400"
                      } outline-none flex justify-between items-center w-full border-[1px] ${fieldErrors.passingYear ? "border-red-500" : showYearDropdown
                        ? "border-[2.5px] border-black"
                        : "border-[#cccccc]"
                      } text-black bg-white rounded px-3 py-2`}
                  >
                    <div className="flex items-center gap-2">
                      <FiClock className="w-4 h-4 text-[#6b6b6b]" />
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

                  {fieldErrors.passingYear && (
                    <p className="text-red-500 text-xs mt-1">{fieldErrors.passingYear}</p>
                  )}
                  {showYearDropdown && !readOnly && (
                    <div className="absolute z-10 bg-white border border-black rounded mt-1 w-full max-h-40 overflow-y-auto shadow-lg">
                      {Array.from({ length: 9 }, (_, i) => 2021 + i).map(
                        (year) => (
                          <div
                            key={year}
                            onClick={() => {
                              setFormData({
                                ...formData,
                                passingYear: String(year),
                              });
                              setShowYearDropdown(false);

                              // Clear passingYear error immediately when a year is selected
                              setFieldErrors((prev) => {
                                const copy = { ...prev };
                                delete copy.passingYear;
                                return copy;
                              });

                              if (profileComplete) {
                                setProfileComplete(false);
                                localStorage.setItem(
                                  "educationProfileComplete",
                                  "false"
                                );
                              }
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

                <div className="relative" ref={fieldRefs.marksOrCGPA}>
                  {/* SVG Icon */}
                  <img
                    src="/educationinfo4.svg"
                    alt="%"
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-3 pointer-events-none"
                  />

                  {/* Input Field */}
                  <input
                    type="number"
                    min="1"
                    step="any"
                    name="marksOrCGPA"
                    readOnly={readOnly}
                    value={formData.marksOrCGPA}
                    onChange={handleChange}
                    onKeyDown={(e) => {
                      if (e.key.toLowerCase() === "e") {
                        e.preventDefault();
                      }
                    }}
                    placeholder="Enter Percentage or CGPA"
                    className={`w-full border-[1px] ${fieldErrors.marksOrCGPA ? "border-red-500" : "border-[#cccccc]"} text-black bg-white rounded pl-9 py-2 hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none`}
                    required
                  />
                </div>
                {fieldErrors.marksOrCGPA && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.marksOrCGPA}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black  font-[Poppins] mb-4 md:mb-[16px]">{`Skills (select multiple)*`}</label>

                {/* Skill tags display after submit */}
                {skillsArray.length > 0 && (
                  <div className="md:col-span-2 flex flex-wrap gap-2 mt-3 mb-3">
                    {skillsArray.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-[#eff6ff] text-[#2563EB] font-light px-3 py-2 rounded text-[12px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Show input when creating a new profile or when in edit mode */}
                {(!profileComplete || !readOnly) && (
                  <>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        name="skills"
                        value={formData.skills}
                        readOnly={readOnly}
                        onChange={handleChange}
                        placeholder="Enter skills (comma separated)"
                        className={`w-full border-[1px] ${fieldErrors.skills ? "border-red-500" : "border-[#cccccc]"} text-black bg-white rounded pl-4 py-2 hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none`}
                        required
                        ref={fieldRefs.skills}
                      />
                    </div>
                    {fieldErrors.skills && (
                      <p className="text-red-500 text-xs mt-1">{fieldErrors.skills}</p>
                    )}
                    <p className="text-sm text-gray-500 mt-1">
                      Example: JavaScript, React, Node.js
                    </p>
                  </>
                )}
                {fieldErrors.skills && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.skills}</p>
                )}

              </div>

              <div className="md:col-span-2">
                <label className="block font-[500] text-[16px] mb-4">
                  College State*
                </label>

                {/* responsive container */}
                <div className="relative inline-block w-[180px] sm:w-[200px] md:w-[220px] lg:w-[260px]" ref={fieldRefs.collageState}>
                  <select
                    name="collageState"
                    value={formData.collageState || ""}
                    onChange={handleChange}
                    disabled={readOnly}
                    className={`appearance-none w-full box-border border-[1px] ${fieldErrors.collageState ? "border-red-500" : "border-[#cccccc]"} bg-white rounded px-3 py-2 pr-10 
                      hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400 outline-none ${formData.collageState === "" ? "text-[#6b6b6b]" : "text-black"
                      }`}
                    required
                    ref={fieldRefs.collageState}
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
                  </select>

                  {/* chevron always aligned */}
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none w-4 h-4 text-black" />
                </div>
                {fieldErrors.collageState && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.collageState}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block font-[500] text-[16px] leading-[100%] tracking-[-3%] text-black font-[Poppins] mb-4 md:mb-[16px]">
                  Upload Resume*
                </label>
                <div className="md:flex items-center gap-4" ref={fieldRefs.resume}>
                  <div
                    className={`border-2 flex items-center gap-2 text-black border-gray-300 rounded-lg px-4 py-2 w-[150px] outline-none ${readOnly
                      ? "bg-gray-100 cursor-not-allowed"
                      : "cursor-pointer hover:border-[#2563EB] hover:shadow-md hover:shadow-gray-400"
                      }`}
                    onClick={() => {
                      if (!readOnly) {
                        setIsModalOpen(true);
                        setisShowSuccess(false);
                      }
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

                  {fieldErrors.resume && (
                    <p className="text-red-500 text-xs mt-1">{fieldErrors.resume}</p>
                  )}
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
              {/* Show Edit only when profile is complete and currently in view mode (readOnly) */}
              {profileComplete && readOnly && (
                <button
                  type="button"
                  onClick={() => {
                    setLoadingButton("edit");
                    // toggle to editable mode on the same page
                    setreadOnly(false);
                    // Scroll to top so user sees editable form immediately
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    // focus the first editable input (highestEducation select)
                    if (fieldRefs.highestEducation && fieldRefs.highestEducation.current) {
                      const el = fieldRefs.highestEducation.current.querySelector('select, input, textarea');
                      if (el) el.focus();
                    }
                    // small delay not needed; clear loading immediately
                    setLoadingButton(null);
                  }}
                  disabled={loadingButton === "edit"}
                  className={`cursor-pointer bg-blue-600 font-semibold text-white rounded px-6 py-3 transition ${loadingButton === "edit" ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-600"
                    }`}
                >
                  {loadingButton === "edit" ? (
                    <span className="flex items-center">
                      <Loader2Icon className="w-4 h-4 mr-2 animate-spin" /> Edit
                    </span>
                  ) : (
                    "Edit your Details"
                  )}
                </button>
              )}

              {/* Show Confirm when user is new (profileComplete === false) or when editing (readOnly === false) */}
              {(!profileComplete || !readOnly) && (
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
              )}
            </div>
          </form>
        </div>
        <p className="mt-1 border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
          © 2025 CRTD Technologies. All rights reserved.
        </p>
      </div>

      {/* Resume Upload Modal */}

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/20 z-50">
          <div className="bg-white rounded-xl p-6 w-[95%] max-w-md shadow-xl">
            <h2 className="text-lg font-semibold text-black mb-4">
              File Upload
            </h2>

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
                  {isShowSuccess && (
                    <div className="flex gap-2 py-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 48 48"
                      >
                        <circle
                          cx="24"
                          cy="24"
                          r="21"
                          fill="#4caf50"
                          stroke-width="1"
                          stroke="#4caf50"
                        />
                        <path
                          fill="#ccff90"
                          d="M34.6 14.6L21 28.2l-5.6-5.6l-2.8 2.8l8.4 8.4l16.4-16.4z"
                          stroke-width="1"
                          stroke="#ccff90"
                        />
                      </svg>
                      <h1>File Uploaded successfully</h1>
                    </div>
                  )}

                  {!isShowSuccess && (
                    <img
                      src="/resumeframe.svg"
                      alt="Upload Icon"
                      className="h-6 w-6"
                    />
                  )}
                  {/* Upload Text */}

                  {!isShowSuccess && (
                    <span className="text-black font-medium">
                      Click or drag file to this area to upload
                    </span>
                  )}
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
                  setIsModalOpen(false);
                  setisShowSuccess(false);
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
    </div>
  );
};

export default EducationalInfo;
