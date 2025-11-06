import React, { useState, useEffect }  from 'react'
import axiosInstance from "../../../../config/axiosConfig";
import { toast } from 'react-toastify';

function FrestPlaces({value, refreshData}) {
    const [freshersPlacedVal, setFreshersPlacedVal] = useState(""); // Default value for total freshers placed
    const [recordExists, setRecordExists] = useState(false); 
    const [loading, setLoading] = useState(false);
    
    const fetchFreshersPlaced = async () => {
    try {
      // setLoading(true);
      const res = await axiosInstance.get("/api/webUpdate/get-freshers-placed");
      setFreshersPlacedVal(res.data.data.freshersPlaced);
      setRecordExists(true);
    } catch (err) {
      console.error("No record found yet:", err.response?.data?.message);
      setRecordExists(false);
    } finally {
      setLoading(false);
    }
    };

    useEffect(() => {
        fetchFreshersPlaced();
    },[]);

    const handleSave = async () => {
    try {
      setLoading(true);

      // Send raw string value to backend so values like "11k" are preserved.
      const payloadValue = freshersPlacedVal;

      if (recordExists) {
        const res = await axiosInstance.put("/api/webUpdate/update-freshers-placed", {
          freshersPlaced: payloadValue,
        });
        toast.success(res.data.message);
      } else {
        const res = await axiosInstance.post("/api/webUpdate/create-freshers-placed", {
          freshersPlaced: payloadValue,
        });
        toast.success(res.data.message);
        setRecordExists(true);
      }
      if (refreshData) refreshData();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Error saving freshers placed");
    } finally {
      setLoading(false);
    }
  };

    return (
     <div className='w-full h-auto rounded-2xl shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)]'>
      <div className='rounded-2xl bg-white'>
        <div className='px-8 pt-6'>
          <p className='font-poppins font-bold text-[24px]'>Freshers Placement Update</p>
          <p className='text-[18px] text-[rgba(145,142,142,1)] font-medium'>Update the number of freshers placed through CRTD initiatives.</p>
        </div>
        <div className='flex flex-col justify-center p-8'>
          <div className='w-full h-[361px] border border-[#DBDBE3] rounded-lg py-4 px-6 flex flex-col items-start justify-around'>
            <div className='h-[100pxpx] w-[243px] bg-[rgb(255,235,235,1)] rounded-lg flex flex-col px-6 pt-6 pb-4 items-start justify-center'>
              <p className='font-semibold text-[#DE3232] text-[14px]'>Total Freshers Placed</p>
              <p className='font-bold text-black text-[32px]'>{freshersPlacedVal || 0}</p>
            </div>
            <div className='pt-3'>
              <p className='text-[16px] text-[rgba(98,98,98,1)] font-medium pb-2'>Update Total freshers</p>
              <input type="text" value={freshersPlacedVal} className='border-1 border-[#e9ebed] pl-7 pr-3 py-2 rounded-lg w-[450px] text-[16px]' onChange={(e)=>{
                const cleanedvalue=e.target.value.replace(/[^a-zA-Z0-9 ]/g,"");
                setFreshersPlacedVal(cleanedvalue)}} />
              
            </div>
            <div className='pt-2'>
                <p className='text-[16px] text-[rgb(98,98,98,1)] font-medium'>This value reflects the total number of students placed via CRTD</p>
              </div>
            <div className='flex gap-5 pt-6 '>
              <button
                className='bg-[#095EFC] text-[18px] text-[#FFFFFF] font-medium px-2 py-2 rounded-lg cursor-pointer disabled:opacity-50'
                onClick={()=>{
                  const subAdminData = JSON.parse(localStorage.getItem("subAdminData"));

                    if (subAdminData && subAdminData.moduleAccess) {
                        // Extract ticketsRaised module
                        const WebUpdate = subAdminData.moduleAccess.webUpdate;

                                    
                    // Example usage
                    if (WebUpdate.view && WebUpdate.edit) {
                        // Both view and edit are true → allow action
                        handleSave()
                        } else if (WebUpdate.view) {
                            // Only view is true → deny edit
                            toast.error("Access Denied");
                        } else {
                            // Neither view nor edit → deny access
                            toast.error("Access Denied");
                        }
                    }else{
                        handleSave()
                    }
            
                  
                  
                  }}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
              <button
                className='text-[#0E0E0E] border border-[#9F9F9F] px-2 py-1.5 rounded-lg cursor-pointer text-[18px'
                onClick={fetchFreshersPlaced}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* <div 
        className="mb-60">
      </div> */}
    </div>
  )
}

export default FrestPlaces