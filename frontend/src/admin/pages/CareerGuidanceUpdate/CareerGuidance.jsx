import React, { useState } from "react";
import { Pencil, Save, Plus, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import axiosInstance from "../../../config/axiosConfig";
import { useEffect } from "react";

function EditableCard({ title, children, onSave, onAdd, allowAdd = true }) {
  const [isEditing, setIsEditing] = useState(false);

  

  return (
    <div className="bg-white shadow rounded-lg p-6 relative">
      <div className=" bg-white absolute top-4 right-4 flex space-x-2">
        {/* + Button only when editing */}
        {isEditing && allowAdd && (
          <button
            onClick={onAdd}
            className="flex items-center justify-center bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded-md text-sm"
          >
            <Plus className="cursor-pointer w-4 h-4" />
          </button>
        )}

        {/* Edit / Save */}
        <button
          onClick={() => {
            if (isEditing && onSave) onSave();
          
          const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

            if (subAdminData && subAdminData.moduleAccess) {
                // Extract ticketsRaised module
                const JobManagement = subAdminData.moduleAccess.careerGuidanceUpdate;
                                            
             // Example usage
             if (JobManagement.view && JobManagement.edit) {
                // Both view and edit are true → allow action
                  setIsEditing(!isEditing);
                } else if (JobManagement.view) {
                    // Only view is true → deny edit
                    toast.error("Access Denied");
                } else {
                    // Neither view nor edit → deny access
                    toast.error("Access Denied");
                }
            }else{
                 setIsEditing(!isEditing);
            }
            
          }}
          className={`flex items-center space-x-2 ${
            isEditing
              ? "cursor-pointer bg-green-600 hover:bg-green-700"
              : "cursor-pointer bg-blue-600 hover:bg-blue-700"
          } text-white px-3 py-1 rounded-md text-sm`}
        >
          {isEditing ? <Save className="cursor-pointer w-4 h-4" /> : <Pencil className="w-4 h-4" />}
          <span>{isEditing ? "Save" : "Edit"}</span>
        </button>
      </div>

      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div>{children(isEditing)}</div>
    </div>
  );
}

export default function CareerGuidance() {
  const [subjects, setSubjects] = useState([
    
  ]);


  

  const [slots, setSlots] = useState([
  ]);

  const [mentors, setMentors] = useState([
   
  ]);

  const [amount, setAmount] = useState("100");
  const [isFree, setIsFree] = useState(false);
  const [previousAmount, setPreviousAmount] = useState("100"); // Store previous amount when toggling free

  // Handle free checkbox toggle
  const handleFreeToggle = (checked) => {
    if (checked) {
      // Store current amount before setting to free
      setPreviousAmount(amount);
      setAmount("0");
    } else {
      // Restore previous amount
      setAmount(previousAmount);
    }
    setIsFree(checked);
  };


  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const response = await axiosInstance.get("/api/admin-guidance/getSubject");
     

        // Transform { title, benefits } => { name, benefits }
        const transformed = response.data.data.subjects.map((subj) => ({
          name: subj.title,
          benefits: subj.benefits,
        }));

        

        setSubjects(transformed);
      } catch (error) {
        console.error(error.response?.data || error.message);
        alert(error.response?.data?.message || "Error fetching subjects");
      }
    };



    const fetchSlots = async () => {
        try {
          const response = await axiosInstance.get("/api/admin-guidance/getTimeSlot");
         

          // transform shift -> label
          const formatted = response.data.data.map(slot => ({
            label: slot.shift,
            time: slot.time,
          }));
          
          setSlots(formatted);
        } catch (error) {
          console.error(error.response?.data || error.message);
          toast.error(error.response?.data?.message || "Error fetching slots");
        }
      };



      const fetchMentor = async () => {
          try {
            const response = await axiosInstance.get("/api/admin-guidance/getMentor");
            
            
            // Ensure it's an array
            setMentors([
              {
                name: response.data.data[0]?.name || "",
                role: response.data.data[0]?.role || ""
              }
            ]);
          } catch (error) {
            console.error(error.response?.data || error.message);
            toast.error(error.response?.data?.message || "Error fetching mentors");
          }
        };

        const fetchPricing = async () => {
          try {
            const response = await axiosInstance.get("/api/admin-guidance/getPricing");

            const pricingData = response.data.data;
            const isCurrentlyFree = pricingData === "0" || pricingData === 0;
            
            setAmount(pricingData);
            setIsFree(isCurrentlyFree);
            
            // If it's currently free, set a default previous amount, otherwise use current amount
            if (isCurrentlyFree) {
              setPreviousAmount("100"); // Default fallback
            } else {
              setPreviousAmount(pricingData);
            }
          
           
          } catch (error) {
            console.error(error.response?.data || error.message);
            toast.error(error.response?.data?.message || "Error fetching mentors");
          }
        };

    fetchPricing()
    fetchSubjects();
    fetchSlots();
    fetchMentor()
  }, []);



  const handleSubmitSubject = async (subjects) => {
    
    try {
      const response = await axiosInstance.post(
        "/api/admin-guidance/addSubject", 
        {
          subjects
        }
      );

      console.log("✅ Subject added:", response.data);
      toast.success("Subject added successfully!");

      // reset form
      
    } catch (error) {
      console.error("❌ Error adding subject:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to add subject");
    }
  };



  const handleSubmitSlots = async (slots) => {
    
    try {
      const response = await axiosInstance.post(
        "/api/admin-guidance/addTimeSlot", 
        {
          slots
        }
      );

      console.log("✅ Slots added:", response.data);
      toast.success("Slots added successfully!");

      // reset form
      
    } catch (error) {
      console.error("❌ Error adding slots:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to add Slots");
    }
  };



  const handleSubmitMento = async (Mentor) => {
    
    try {
      const response = await axiosInstance.post(
        "/api/admin-guidance/addMentor", 
        {
          name:Mentor.name,
          role:Mentor.role
        }
      );

      console.log("✅ Mentor Changed:", response.data);
      toast.success("Mentor Changed successfully!");

      // reset form
      
    } catch (error) {
      console.error("❌ Error adding Mentor:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to add Mentor");
    }
  };

  const handleSubmitPricing = async (pricing) => {
    // If isFree is checked, send 0 as pricing, otherwise send the amount
    const finalPricing = pricing.isFree ? "0" : pricing.amount;
    
    // console.log("pricing", finalPricing);
    
    try {
      const response = await axiosInstance.post(
        "/api/admin-guidance/addPricing", 
        {
          pricing: finalPricing
        }
      );

      console.log("✅ Pricing Changed:", response.data);
      toast.success("Pricing Changed successfully!");

      // reset form
      
    } catch (error) {
      console.error("❌ Error adding Pricing:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to add Pricing");
    }
  };


  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Subjects */}
        <EditableCard
          title="Subjects"
          onSave={() => handleSubmitSubject(subjects)}
          onAdd={() =>
            setSubjects([...subjects, { name: "", benefits: [""] }])
          }
        >
          {(isEditing) =>
            isEditing ? (
              <div className="space-y-4">
                {subjects.map((subject, i) => (
                  <div
                    key={i}
                    className="space-y-3 border p-4 rounded-md bg-gray-50"
                  >
                    {/* Subject name */}
                    <input
                      type="text"
                      value={subject.name}
                      onChange={(e) => {
                        const updated = [...subjects];
                        updated[i].name = e.target.value;
                        setSubjects(updated);
                      }}
                      placeholder="Enter subject name"
                      className="w-full font-semibold border rounded p-2"
                    />

                    {/* Label */}
                    <p className="text-sm text-gray-600 font-medium">
                      Benefits (What you'll get with {subject.name || "subject"}):
                    </p>

                    {/* Benefits */}
                    {subject.benefits.map((benefit, j) => (
                      <div key={j} className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={benefit}
                          onChange={(e) => {
                            const updated = [...subjects];
                            updated[i].benefits[j] = e.target.value;
                            setSubjects(updated);
                          }}
                          placeholder={`Benefit ${j + 1}`}
                          className="flex-1 border rounded p-2"
                        />
                        {/* Add benefit */}
                        <button
                          onClick={() => {
                            const updated = [...subjects];
                            updated[i].benefits.push("");
                            setSubjects(updated);
                          }}
                          className="cursor-pointer text-green-500 hover:text-green-700"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        {/* Delete benefit */}
                        <button
                          onClick={() => {
                            const updated = [...subjects];
                            updated[i].benefits.splice(j, 1);
                            setSubjects(updated);
                          }}
                          className="cursor-pointer text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}

                    {/* Delete subject */}
                    <button
                      onClick={() =>
                        setSubjects(subjects.filter((_, idx) => idx !== i))
                      }
                      className="cursor-pointer text-red-500 hover:text-red-700 mt-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {subjects.map((subject, i) => (
                  <div
                    key={i}
                    className="p-3 bg-gray-50 rounded-lg"
                  >
                    <p className="font-medium">{subject.name || "No Subject"}</p>
                    {subject.benefits?.length > 0 && (
                      <ul className="list-disc pl-5 text-sm text-gray-600">
                        {subject.benefits.map((benefit, idx) => (
                          <li key={idx}>{benefit || `Benefit ${idx + 1}`}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )
          }
        </EditableCard>

        {/* Time Slots */}
        <EditableCard
          title="Time Slots"
          onSave={() => handleSubmitSlots( slots)}
          onAdd={() => setSlots([...slots, { label: "", time: "" }])}
        >
          {(isEditing) =>
            isEditing ? (
              <div className="space-y-3">
                {slots.map((slot, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <div className="flex-1 space-y-1">
                      <input
                        value={slot.label}
                        onChange={(e) => {
                          const updated = [...slots];
                          updated[i].label = e.target.value;
                          setSlots(updated);
                        }}
                        placeholder="Enter label"
                        className="p-2 border rounded w-full"
                      />
                      <input
                        value={slot.time}
                        onChange={(e) => {
                          const updated = [...slots];
                          updated[i].time = e.target.value;
                          setSlots(updated);
                        }}
                        placeholder="Enter time"
                        className="p-2 border rounded w-full"
                      />
                    </div>
                    <button
                      onClick={() =>
                        setSlots(slots.filter((_, idx) => idx !== i))
                      }
                      className="cursor-pointer text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {slots.map((slot, i) => (
                  <div key={i} className="p-3 bg-gray-50 rounded-lg flex justify-between">
                    <div>
                      <p className="font-medium">{slot.label}</p>
                      <p className="text-sm text-gray-500">{slot.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )
          }
        </EditableCard>

        {/* Mentors */}
        <EditableCard
  title="Mentor"
  onSave={() => handleSubmitMento(mentors[0])}
   allowAdd={false}
>
  {(isEditing) =>
    isEditing ? (
      <div className="space-y-3">
        <div className="flex flex-col space-y-1">
          <input
            value={mentors[0]?.name || ""}
            onChange={(e) => {
              const updated = [...mentors];
              updated[0] = { ...updated[0], name: e.target.value };
              setMentors(updated);
            }}
            placeholder="Enter name"
            className="p-2 border rounded w-full"
          />
          <input
            value={mentors[0]?.role || ""}
            onChange={(e) => {
              const updated = [...mentors];
              updated[0] = { ...updated[0], role: e.target.value };
              setMentors(updated);
            }}
            placeholder="Enter role"
            className="p-2 border rounded w-full"
          />
        </div>
      </div>
    ) : (
      <div className="p-3 bg-gray-50 rounded-lg">
        <p className="font-medium">{mentors[0]?.name}</p>
        <p className="text-sm text-gray-500">{mentors[0]?.role}</p>
      </div>
    )
  }
</EditableCard>


        {/* Pricing */}
        <EditableCard
          title="Pricing"
          onSave={() => handleSubmitPricing({ isFree, amount })}
          allowAdd={false}
        >
          {(isEditing) =>
            isEditing ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={isFree}
                    onChange={(e) => handleFreeToggle(e.target.checked)}
                  />
                  <span className="text-sm">Free Career Guidance</span>
                </div>
                {!isFree && (
                  <>
                    <label className="block text-sm font-medium">
                      Amount (₹)
                    </label>
                    <input
                      type="text"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full border rounded-lg p-2"
                    />
                  </>
                )}
              </div>
            ) : (
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <input type="checkbox" checked={isFree} readOnly />
                  <span className="text-sm">Free Career Guidance</span>
                </div>
                {!isFree && (
                  <>
                    <p className="text-sm">Amount (₹): {amount}</p>
                    <p className="text-sm text-gray-500">Current: ₹{amount}</p>
                  </>
                )}
              </div>
            )
          }
        </EditableCard>
      </div>
    </div>
  );
}
