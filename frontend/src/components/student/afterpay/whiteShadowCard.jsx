import React, { useEffect, useState } from "react";
import api from '../../../utils/axiosInstance';

const WhiteShadowCard = ({ validate }) => {
  const [jobsAppliedCount, setJobsAppliedCount] = useState(() => {
    try {
      const raw = localStorage.getItem('appliedJobIds');
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  });
  const [Guidancesessions,setGuidancesessions]=useState(0);

  useEffect(() => {
    let mounted = true;

    const refreshFromServer = async () => {
      try {
        const res = await api.get('/api/my-applications', { withCredentials: true });
        // expected shape: { success: true, data: [applicationObjects] }
        if (res?.data?.success && Array.isArray(res.data.data)) {
          if (!mounted) return;
          setJobsAppliedCount(res.data.data.length);
          // update localStorage for consistency
          try {
            const ids = res.data.data.map(a => String(a?.job?._id || a?.jobId || a?._id)).filter(Boolean);
            localStorage.setItem('appliedJobIds', JSON.stringify(ids));
          } catch {
            /* ignore localStorage errors */
          }
          return;
        }

        // fallback: if server returned an array directly
        if (Array.isArray(res.data)) {
          if (!mounted) return;
          setJobsAppliedCount(res.data.length);
        }
      } catch (err) {
        // keep local value on error (likely unauthenticated) — no-op
        console.debug('WhiteShadowCard: failed to refresh applied jobs', err?.message || err);
      }
    };

    refreshFromServer();
    return () => { mounted = false; };
  }, []);


  useEffect(()=>{
    const getguidance=async() => {
      try{
        const res=await api.get("/api/careerGuidence/getCareerGuidenceinfo", { withCredentials: true });
        const gdata=await res.data;
        setGuidancesessions(gdata?.data.length || 0);
      }
      catch(error){
        console.log("Failed to fetch guidance sessions:", error);
      setGuidancesessions(0);
      }
    }
    getguidance();
  },[])

  return (
    <>
    <p className="font-poppins font-black text-[16px] leading-[100%] tracking-[-0.03em] mb-4  text-black">
  Accounts Overview
</p>
  
    <div className="w-full max-w-[1025px] min-h-[157px] bg-white shadow-md rounded-[20px] px-8 py-6 md:py-8 ">
      {/* Heading */}
      

      {/* Stats Bar */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-2 justify-between w-full">
        {/* Stat 1 */}
        <div className="flex flex-col gap-1 p-3 md:p-2 bg-[#F7F8FA] rounded-[14px] flex-1  md:shadow-none shadow-[0px_11px_6px_0px_rgba(0,_0,_0,_0.1)]">
          <div className="text-[#4B5563] text-[15px] font-poppins">Profile Completion</div>
          <div className="text-[#111] text-[20px] font-semibold font-poppins">100%</div>
        </div>

        {/* Stat 2 */} 
        <div className="flex flex-col gap-1 p-3 md:p-2 bg-[#F7F8FA] rounded-[14px] flex-1  md:shadow-none shadow-[0px_11px_6px_0px_rgba(0,_0,_0,_0.1)]">
          <div className="text-[#4B5563] text-[15px] font-poppins">Membership Valid Till</div>
          <div className="text-[#111] text-[20px] font-semibold font-poppins">{validate}</div>
        </div>

        {/* Stat 3 */}
        <div className="flex flex-col gap-1 p-3 md:p-2 bg-[#F7F8FA] rounded-[14px] flex-1  md:shadow-none shadow-[0px_11px_6px_0px_rgba(0,_0,_0,_0.1)]">
          <div className="text-[#4B5563] text-[15px] font-poppins">Jobs Applied</div>
          <div className="text-[#111] text-[20px] font-semibold font-poppins">{jobsAppliedCount}</div>
        </div>

        {/* Stat 4 */}
        <div className="flex flex-col gap-1 p-3 md:pr-6 md:pl-3 bg-[#F7F8FA] rounded-[14px]  md:shadow-none flex-1 shadow-[0px_11px_6px_0px_rgba(0,_0,_0,_0.1)]">
          <div className="text-[#4B5563] text-[15px] font-poppins">Guidance Sessions</div>
          <div className="text-[#111] text-[20px] font-semibold font-poppins">{Guidancesessions}</div>
        </div>
      </div>
    </div>
      </>
  );
};

export default WhiteShadowCard;
