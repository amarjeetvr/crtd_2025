import React, { useState } from 'react';
import CompanyLogos from './WebUpdateComponents/CompanyLogos';
import NewLogoUpload from './WebUpdateComponents/NewLogoUpload';
import EditLogoDetails from './WebUpdateComponents/EditLogoDetails';
import FrestPlaces from './WebUpdateComponents/FrestPlaces';
import TotalCollaborations from './WebUpdateComponents/TotalCollaborations';
import TestimonialsUpdated from './WebUpdateComponents/TestimonialsUpdated';
import AddTestimonial from './WebUpdateComponents/AddTestimonial';
import TestimonialEdit from './WebUpdateComponents/TestimonialEdit';
import ModalWrapper from './WebUpdateComponents/ModalWrapper';
import FresherJobUpdate from './WebUpdateComponents/FresherJobUpdate';
import axiosInstance from '../../../config/axiosConfig';
import { useEffect } from 'react';
import { Weight } from 'lucide-react';
import {toast} from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Webupdates() {
  const [addNewLogo, setAddNewLogo] = useState(false);
  const [allLogos, setAllLogos] = useState([]);
  const [showEditLogo, setshowEditLogo] = useState(false);
  const [editLogoDetails, setEditLogoDetails] = useState();
  const [totalLogosCount, setTotalLogosCount] = useState(0);
  const [testimon, setTestimon] = useState(null);
  const [displayTotalLogos, setDisplayTotalLogos] = useState(true);
  const [freshersPlaced, setfreshersPlaced] = useState(false);
  const [freshersPlacedCount, setFreshersPlacedCount] = useState(0);
  const [totalCollaborations, settotalCollaborations] = useState(false);
  const [collaborationsCount, setCollaborationsCount] = useState(0);
  const [testimonialsUpdated, settestimonialsUpdated] = useState(false);
  const [tpages, setTpages] = useState(null);
  const [AddTestimonialComp, setAddTestimonialComp] = useState(false);
  const [AddTestimonialEdit, setTestimonialEdit] = useState(false);
  const [alltestimonial, setAlltestimonial] = useState([]);
  const [TestimonialData, setTestimonialData] = useState();
  const [editcurrpage, setEditcurrpage] = useState(null);
  const [showFresherJobUpdate, setShowFresherJobUpdate] = useState(false);
const [totalfreshersjobcount,setTotalfreshersjobcount]=useState(0);
const [freshersjobdata,setFreshersjobdata]=useState([]);
const [totalfresherclients,setTotalfresherclients]=useState(0);

  const fetchLogos = async () => {
    try {
      const response = await axiosInstance.get('/api/webUpdate/get-all-logos/');
      setAllLogos(response.data.data);
      setTotalLogosCount(response.data.pagination?.totalRecords || response.data.data.length);
    } catch (error) {
      console.error('Error fetching logos:', error);
    }
  };

  const fetchFreshersPlaced = async () => {
    try {
      const response = await axiosInstance.get('/api/webUpdate/get-freshers-placed');
      setFreshersPlacedCount(response.data.data.freshersPlaced);
    } catch (error) {
      console.error('Error fetching freshers placed:', error);
      setFreshersPlacedCount(0);
    }
  };

  const fetchCollaborations = async () => {
    try {
      const response = await axiosInstance.get('/api/webUpdate/get-all-collaborations');
      setCollaborationsCount(response.data.data.totalCollaborations);
    } catch (error) {
      console.error('Error fetching collaborations:', error);
      setCollaborationsCount(0);
    }
  };

  const fetchTestimonials = async (page = 1, pageSize = 5) => {
    try {
      const response = await axiosInstance.get(`/api/webUpdate/get-all-testimonials?page=${page}&pageSize=${pageSize}`);
      setEditcurrpage(page);
      setAlltestimonial(response.data.data);
      setTestimon(response.data.pagination.totalRecords);
      setTpages(response.data.pagination.totalPages);
    } catch (error) {
      console.error(' Error fetching testimonials:', error);
    }
  };

   const fetchfreshersjob = async (page = 1, pageSize = 5) => {
    try {
      const response = await axiosInstance.get(`/api/webUpdate/getall-freshersjobs?page=${page}&pageSize=${pageSize}`);
     
      setFreshersjobdata(response.data.data);
      setTotalfreshersjobcount(response.data.pagination?.totalRecords);
      setTotalfresherclients(response.data.pagination?.totalopenings);
     } catch (error) {
      console.error(' Error fetching freshersjob:', error);
    }
  };

  useEffect(() => {
    fetchLogos();
  }, []);

  useEffect(() => {
    fetchFreshersPlaced();
  }, []);

  useEffect(() => {
    fetchCollaborations();
  }, []);

  useEffect(() => {
    fetchTestimonials();
  }, []);
  useEffect(() => {
    fetchfreshersjob();
  }, []);

  return (
    <>
     <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 9999 }}
      />
      <div className='flex flex-col justify-baseline align-middle bg-white w-full relative p-6'>
        <div className='w-full h-auto rounded-2xl bg-white shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)] flex-col justify-between '>
          <div className='flex px-5 pt-4 gap-2'>
            <div className='pt-2'>
              <div className='bg-[#0035FF] h-[43px] w-[46px] flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]'>
                <svg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29' fill='none'>
                  <path d='M22.9596 4.83854H20.543V3.63021C20.543 3.30974 20.4157 3.00239 20.1891 2.77579C19.9625 2.54918 19.6551 2.42188 19.3346 2.42188C19.0142 2.42188 18.7068 2.54918 18.4802 2.77579C18.2536 3.00239 18.1263 3.30974 18.1263 3.63021V4.83854H10.8763V3.63021C10.8763 3.30974 10.749 3.00239 10.5224 2.77579C10.2958 2.54918 9.98844 2.42188 9.66797 2.42188C9.3475 2.42188 9.04015 2.54918 8.81355 2.77579C8.58694 3.00239 8.45963 3.30974 8.45963 3.63021V4.83854H6.04297C5.08156 4.83854 4.15953 5.22046 3.47971 5.90028C2.79989 6.5801 2.41797 7.50213 2.41797 8.46354V22.9635C2.41797 23.9249 2.79989 24.847 3.47971 25.5268C4.15953 26.2066 5.08156 26.5885 6.04297 26.5885H22.9596C23.921 26.5885 24.8431 26.2066 25.5229 25.5268C26.2027 24.847 26.5846 23.9249 26.5846 22.9635V8.46354C26.5846 7.50213 26.2027 6.5801 25.5229 5.90028C24.8431 5.22046 23.921 4.83854 22.9596 4.83854ZM24.168 22.9635C24.168 23.284 24.0407 23.5914 23.8141 23.818C23.5875 24.0446 23.2801 24.1719 22.9596 24.1719H6.04297C5.7225 24.1719 5.41515 24.0446 5.18855 23.818C4.96194 23.5914 4.83464 23.284 4.83464 22.9635V14.5052H24.168V22.9635ZM24.168 12.0885H4.83464V8.46354C4.83464 8.14307 4.96194 7.83573 5.18855 7.60912C5.41515 7.38251 5.7225 7.25521 6.04297 7.25521H8.45963V8.46354C8.45963 8.78401 8.58694 9.09136 8.81355 9.31796C9.04015 9.54457 9.3475 9.67187 9.66797 9.67187C9.98844 9.67187 10.2958 9.54457 10.5224 9.31796C10.749 9.09136 10.8763 8.78401 10.8763 8.46354V7.25521H18.1263V8.46354C18.1263 8.78401 18.2536 9.09136 18.4802 9.31796C18.7068 9.54457 19.0142 9.67187 19.3346 9.67187C19.6551 9.67187 19.9625 9.54457 20.1891 9.31796C20.4157 9.09136 20.543 8.78401 20.543 8.46354V7.25521H22.9596C23.2801 7.25521 23.5875 7.38251 23.8141 7.60912C24.0407 7.83573 24.168 8.14307 24.168 8.46354V12.0885Z' fill='white' />
                </svg>
                <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
              </div>
            </div>

            <div className='ml-2'>
              <p className='font-bold text-[24px]'>Website Highlights</p>
              <p className='text-[rgb(145,142,142,1)] font-medium text-[18px] -mt-1'>Real Time Activity Summary</p>
            </div>
          </div>
          <div className='px-5 py-6 flex justify-between space-x-4'>

            {/* Total Logos Card */}
            <div className='flex-1 min-w-0 h-[145px] bg-[#F6E8FF] shadow-[2px_8px_5px_-2px_rgba(0,_0,_0,_0.1)] rounded-2xl mx-'>
              <div className='flex justify-between items-start px-4 pt-4'>
                <div>
                  <p className='text-[#626262] text-[16px] font-bold'>Total Logos </p>
                  <p className='text-[#626262] text-[16px] font-bold'>Updated</p>
                </div>
                <div className='bg-[#9B00FF] h-[41px] w-[40px]  flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]' >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M10.5001 1C9.36106 1 8.53006 1.431 7.99506 2.104C7.47406 2.759 7.27206 3.594 7.27206 4.359C7.27206 4.783 7.39406 5.306 7.58006 5.829C7.77006 6.361 8.03806 6.93 8.36006 7.455C8.68006 7.977 9.06506 8.473 9.49306 8.845C9.91506 9.212 10.4301 9.5 11.0001 9.5C11.6101 9.5 12.0961 9.14 12.4541 8.716C12.8161 8.286 13.1061 7.723 13.3321 7.15C13.7791 6.013 14.0251 4.693 14.0001 3.982C13.9752 3.20031 13.6441 2.45972 13.0781 1.92C12.4781 1.35 11.6081 1 10.5001 1ZM22.4741 7.842C22.1541 6.882 21.4321 5.963 20.4441 5.485C19.4301 4.995 18.1801 4.992 16.9021 5.808C15.9981 6.385 15.0291 7.336 14.3681 8.319C14.0381 8.811 13.7681 9.333 13.6321 9.839C13.4971 10.343 13.4781 10.887 13.7311 11.364C13.9921 11.857 14.5261 12.158 15.0631 12.346C15.6191 12.541 16.2861 12.653 16.9551 12.701C18.2751 12.795 19.7511 12.649 20.5831 12.28C22.2601 11.534 23.1211 9.782 22.4741 7.842ZM17.8311 15.351C18.2761 15.665 18.6771 16.026 18.9261 16.398C19.4121 17.128 19.6851 17.958 19.5931 18.778C19.4981 19.616 19.0311 20.374 18.1741 20.945C17.3541 21.492 16.5081 21.75 15.6711 21.648C14.8341 21.546 14.0801 21.092 13.4291 20.362C13.1231 20.02 12.8951 19.508 12.7331 18.975C12.5609 18.3977 12.4506 17.8037 12.4041 17.203C12.3571 16.601 12.3741 15.99 12.4831 15.473C12.5861 14.983 12.8001 14.449 13.2591 14.18C13.6791 13.935 14.2191 13.93 14.7091 14.006C15.2211 14.085 15.7801 14.266 16.3151 14.5C16.8466 14.7338 17.3543 15.0194 17.8311 15.351ZM9.65506 14.069C9.24506 13.826 8.73006 13.876 8.29706 13.986C7.83706 14.103 7.33006 14.323 6.83506 14.589C5.84507 15.119 4.81707 15.877 4.17807 16.516C2.99607 17.698 2.77607 18.902 3.05007 19.931C3.31107 20.913 4.00006 21.658 4.50306 22.039C6.05707 23.219 8.45506 23.006 9.79606 21.269C10.1761 20.778 10.4121 20.121 10.5501 19.444C10.6901 18.76 10.7391 18.014 10.7171 17.31C10.6951 16.608 10.6021 15.928 10.4471 15.376C10.3781 15.1159 10.2801 14.8643 10.1551 14.626C10.0401 14.417 9.88006 14.203 9.65506 14.069ZM3.13607 8.014C3.80507 7.658 4.63207 7.632 5.48007 7.915C6.17307 8.146 6.99306 8.701 7.61006 9.318C7.92006 9.63 8.20007 9.977 8.39007 10.332C8.57507 10.678 8.70606 11.094 8.61506 11.51C8.44706 12.284 7.75906 12.693 7.04606 12.91C6.31406 13.133 5.38706 13.21 4.43507 13.21C3.26907 13.21 2.52507 12.71 2.14207 11.977C1.78307 11.292 1.77807 10.479 1.87807 9.872C2.01607 9.034 2.46007 8.374 3.13607 8.014Z" fill="white" />
                  </svg>
                  <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>

                </div>
              </div>
              <div className='px-4'>
                <h1 className='text-[30px] font-bold text-[#000000]'>{totalLogosCount}</h1>
              </div>
              <hr class="border-[0.5px] border-[#9D06FF4A] opacity-44" />
              <div className='flex justify-between px-4 pt-2 cursor-pointer'
                onClick={() => {
                  setDisplayTotalLogos(true)
                  setfreshersPlaced(false)
                  settotalCollaborations(false)
                  settestimonialsUpdated(false)
                  setAddNewLogo(false)
                  setshowEditLogo(false)
                  setAddTestimonialComp(false)
                  setTestimonialEdit(false)
                  setShowFresherJobUpdate(false)
                }}
              >
                <p className='text-[11.74px] font-medium text-[#A416FF]'>View Logos</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13" fill="none " className='cursor-pointer'
                >
                  <path d="M1 6.5H15M15 6.5L8 1M15 6.5L8 12" stroke="#9B00FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>


            <div className='flex-1 min-w-0 h-[145px] bg-[#FFEBEB] shadow-[2px_8px_5px_-2px_rgba(0,_0,_0,_0.1)] rounded-2xl mx-'>
              <div className='flex justify-between items-start px-4 pt-4'>
                <div>
                  <p className='text-[#626262] text-[16px] font-bold'>Freshers</p>
                  <p className='text-[#626262] text-[16px] font-bold'>Placed</p>

                </div>


                <div className='bg-[#FD4E4E] h-[41px] w-[40px]  flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 27 27" fill="none">
                    <path d="M18.67 13.7646C20.7996 13.7646 22.6318 11.863 22.6318 9.3867C22.6318 6.9403 20.79 5.12793 18.67 5.12793C16.5505 5.12793 14.7083 6.97984 14.7083 9.40647C14.7083 11.863 16.5404 13.7646 18.67 13.7646ZM7.26975 13.9926C9.11202 13.9926 10.7171 12.3283 10.7171 10.1789C10.7171 8.04972 9.10189 6.47455 7.26975 6.47455C5.42796 6.47455 3.80314 8.08925 3.81327 10.1991C3.81327 12.3283 5.41784 13.9926 7.27023 13.9926M1.74343 22.9364H9.27064C8.24079 21.4407 9.4987 18.4298 11.6283 16.7857C10.529 16.0528 9.11202 15.508 7.26011 15.508C2.79305 15.5075 0 18.8054 0 21.5492C0 22.4412 0.495161 22.9364 1.74343 22.9364ZM12.4403 22.9364H24.8901C26.4451 22.9364 27 22.4904 27 21.6187C27 19.0633 23.8005 15.5374 18.6604 15.5374C13.5299 15.5374 10.3304 19.0633 10.3304 21.6191C10.3304 22.4904 10.8849 22.9364 12.4403 22.9364Z" fill="white" />
                  </svg>
                  <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
                </div>
              </div>
              <div className='px-4 '>
                <h1 className='text-[30px] font-black'>{freshersPlacedCount}</h1>
              </div>
              <hr class="border-[0.5px] border-[#FD4E4E45] opacity-44" />
              <div className='flex justify-between px-4 pt-2 cursor-pointer'
                onClick={() => {
                  setfreshersPlaced(true)
                  setDisplayTotalLogos(false)
                  settestimonialsUpdated(false)
                  settotalCollaborations(false)
                  setAddNewLogo(false)
                  setshowEditLogo(false)
                  setAddTestimonialComp(false)
                  setTestimonialEdit(false)
                  setShowFresherJobUpdate(false)
                }}
              >
                <p className='text-[11.74px] font-medium  text-[#FD4E4E]'>View Freshers placed</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13" fill="none" className='cursor-pointer'>
                  <path d="M1 6.5H15M15 6.5L8 1M15 6.5L8 12" stroke="#FD4E4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>




            <div className='flex-1 min-w-0 h-[145px] bg-[#DCFFF9] shadow-[2px_8px_5px_-2px_rgba(0,_0,_0,_0.1)] rounded-2xl mx-'>
              <div className='flex justify-between items-start px-4 pt-4'>
                <div>
                  <p className='text-[#626262] text-[16px] font-bold'>Total</p>
                  <p className='text-[#626262] text-[16px] font-bold'>Collaborations</p>
                </div>


                <div className='bg-[#1ECEB0] h-[41px] w-[40px]  flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M18 15H16V17H18M18 11H16V13H18M20 19H12V17H14V15H12V13H14V11H12V9H20M10 7H8V5H10M10 11H8V9H10M10 15H8V13H10M10 19H8V17H10M6 7H4V5H6M6 11H4V9H6M6 15H4V13H6M6 19H4V17H6M12 7V3H2V21H22V7H12Z" fill="white" />
                  </svg>
                  <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
                </div>
              </div>
              <div className='px-4'>
                <h1 className='text-[30px] font-black'>{collaborationsCount}</h1>
              </div>
              <hr class="border-[0.5px] border-[#00B79870] opacity-44" />
              <div className='flex justify-between px-4  pt-2 cursor-pointer'
                onClick={
                  () => {
                    settotalCollaborations(true)
                    setDisplayTotalLogos(false)
                    setfreshersPlaced(false)
                    settestimonialsUpdated(false)
                    setAddNewLogo(false)
                    setshowEditLogo(false)
                    setAddTestimonialComp(false)
                    setTestimonialEdit(false)
                    setShowFresherJobUpdate(false)
                  }
                }
              >
                <p className='text-[11.74px] font-medium  text-[#1ECEB0]'>View Collaborations</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13" fill="none">
                  <path d="M1 6.5H15M15 6.5L8 1M15 6.5L8 12" stroke="#1ECEB0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>


            <div className='flex-1 min-w-0 h-[145px] bg-[#FFEEDA] shadow-[2px_8px_5px_-2px_rgba(0,_0,_0,_0.1)] rounded-2xl mx-'>
              <div className='flex justify-between items-start px-4 pt-4'>
                <div>
                  <p className='text-[#626262] text-[16px] font-bold'>Testimonials </p>
                  <p className='text-[#626262] text-[16px] font-bold'>Updated</p>
                </div>


                <div className='bg-[#FF8A00] h-[41px] w-[40px]  flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M4.80039 3.60156H19.2004C19.8604 3.60156 20.4244 3.84156 20.8924 4.30956C21.3604 4.77756 21.6004 5.34156 21.6004 6.00156V14.4016C21.6004 15.0616 21.3604 15.6256 20.8924 16.0936C20.4244 16.5616 19.8604 16.8016 19.2004 16.8016H18.0004L12.0004 22.8016V16.8016H4.80039C4.14039 16.8016 3.57639 16.5616 3.10839 16.0936C2.64039 15.6256 2.40039 15.0616 2.40039 14.4016V6.00156C2.40039 5.34156 2.64039 4.77756 3.10839 4.30956C3.57639 3.84156 4.14039 3.60156 4.80039 3.60156ZM18.0004 6.00156H4.80039V7.20156H18.0004V6.00156ZM19.2004 9.60156H4.80039V10.8016H19.2004V9.60156ZM15.6004 13.2016H4.80039V14.4016H15.6004V13.2016Z" fill="white" />
                  </svg>
                  <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
                </div>
              </div>
              <div className='px-4'>
                <h1 className='text-[30px] font-black'>{testimon}</h1>
              </div>
              <hr class="border-[0.5px] border-[#F5AB5996] opacity-44" />
              <div className='flex justify-between px-4  pt-2 cursor-pointer'
                onClick={() => {
                  settestimonialsUpdated(true)
                  setDisplayTotalLogos(false)
                  setfreshersPlaced(false)
                  settotalCollaborations(false)
                  setAddNewLogo(false)
                  setshowEditLogo(false)
                  setAddTestimonialComp(false)
                  setTestimonialEdit(false)
                  setShowFresherJobUpdate(false)
                }}
              >
                <p className='text-[11.74px] font-medium  text-[#E88006]'>View Testimonials</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13" fill="none">
                  <path d="M1 6.5H15M15 6.5L8 1M15 6.5L8 12" stroke="#FF8A00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
            
            {/* NEW: Fresher Job Updates Card with corrected UI */}
            <div className='flex-1 min-w-0 h-[145px] bg-[#E6F3FF] shadow-[2px_8px_5px_-2px_rgba(0,_0,_0,_0.1)] rounded-2xl'>
              <div className='flex justify-between items-start px-4 pt-4'>
                <div>
                  <p className='text-[#626262] text-[16px] font-bold'>Fresher</p>
                  <p className='text-[#626262] text-[16px] font-bold'>Job Updates</p>
                </div>
                {/* Updated background color and icon */}
                <div className='bg-[#007BFF] h-[41px] w-[40px] flex justify-center items-center rounded-[10px] relative'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                    <path d="M12 2L20 8V16L12 22L4 16V8L12 2Z" />
                  </svg>
                  <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
                </div>
              </div>
              <div className='px-4 pt-0'>
                <h1 className='text-[30px] font-black'>{totalfreshersjobcount}</h1>
              </div>
              <hr className="border-[0.5px] border-[#007BFF45] opacity-44" />
              <div
                className='flex justify-between px-4 pt-2 cursor-pointer'
                onClick={() => {
                  setShowFresherJobUpdate(true);
                  setDisplayTotalLogos(false);
                  setfreshersPlaced(false);
                  settestimonialsUpdated(false);
                  settotalCollaborations(false);
                  setAddNewLogo(false);
                  setshowEditLogo(false);
                  setAddTestimonialComp(false);
                  setTestimonialEdit(false);
                }}
              >
                <p className='text-[11.74px] font-medium text-[#007BFF]'>View Jobs</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="0 0 16 13" fill="none">
                  <path d="M1 6.5H15M15 6.5L8 1M15 6.5L8 12" stroke="#007BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Conditional Rendering of Components */}
        {displayTotalLogos && (<div className='pt-6'>
          <CompanyLogos addLogo={setAddNewLogo} editLogo={setEditLogoDetails} showEdit={setshowEditLogo} value={allLogos} refreshData={fetchLogos} />
        </div>)}
        {addNewLogo && (<div className='absolute left-64 top-80'>
          <ModalWrapper>
            <NewLogoUpload addLogo={setAddNewLogo} refreshData={fetchLogos} />
          </ModalWrapper>
        </div>)}

        {showEditLogo && (<div className='absolute left-64 top-80'>
          <ModalWrapper>
            <EditLogoDetails showEdit={setshowEditLogo} editLogoDetails={editLogoDetails} refreshData={fetchLogos} />
          </ModalWrapper>
        </div>)}

        {freshersPlaced && (<div className='pt-6'>
          <FrestPlaces refreshData={fetchFreshersPlaced} />
        </div>)}

        {totalCollaborations && (<div className='pt-6'>
          <TotalCollaborations refreshData={fetchCollaborations} />
        </div>)}

        {testimonialsUpdated && (<div className='pt-6'>
          <TestimonialsUpdated addTestimonial={setAddTestimonialComp} TestimonialEdit={setTestimonialEdit} setterminalData={setTestimonialData} alltestimonial={alltestimonial} refreshData={fetchTestimonials} totalp={tpages} />
        </div>)}

        {AddTestimonialComp && (<div className='absolute left-64 top-64'>
          <ModalWrapper>
            <AddTestimonial addTestimonial={setAddTestimonialComp} refreshData={fetchTestimonials} />
          </ModalWrapper>
        </div>)}

        {AddTestimonialEdit && (<div className='absolute  left-64 top-64'>
          <ModalWrapper>
            <TestimonialEdit TestimonialEdit={setTestimonialEdit} finalTerminaldata={TestimonialData} refreshData={fetchTestimonials} totalp={editcurrpage} />
            </ModalWrapper>
        </div>)}
        
        {showFresherJobUpdate && (<div className='pt-6'>
          <FresherJobUpdate freshersjobdata={freshersjobdata} refreshjobs={fetchfreshersjob} totalCount={totalfreshersjobcount} totalclients={totalfresherclients}/>
        </div>)}
      </div>

      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </>
  )
}

export default Webupdates;