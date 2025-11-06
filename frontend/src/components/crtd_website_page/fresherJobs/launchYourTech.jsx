import React, { useEffect, useRef, useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { Briefcase, Building2, ChevronsLeftRight, Globe, UserPlus, Users } from "lucide-react";

import './LAunchYourTech.css';
import useTotalCollaborations from "../../../hooks/useTotalCollaborations";
import useFresherjobs from "../../../hooks/useFresherjobs.jsx"

const LAunchYourTech = () => {
  const navigate = useNavigate();
  const { totalCollaborations, loading: loadingCollabs } = useTotalCollaborations();
const {openings,freshersjoballdata} = useFresherjobs();
const [jobsdata,setJobsdata]=useState([]);
  const handleApplyClick = () => {
    navigate('/login');
  };
const icon=<ChevronsLeftRight style={{color:'#2563eb',width:'32px',height:'32px'}} />

  const sliderRef = useRef(null);


  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };
useEffect(()=>{
setJobsdata(freshersjoballdata)
},[freshersjoballdata])
  return (
    <div className='launch-tech-container'>
      <div className='flex justify-center items-center pt-4'>
        <div className='badge'>
          <p>#1 Fresher Hiring Platform</p>
        </div>
      </div>

      <div className='heading-container'>
        <h1 className='main-heading'>Launch Your Tech Career</h1>
        <h1 className='main-heading mt-2'>{openings}+ Immediate Openings</h1>
        <p className='sub-heading'>
          Get direct placement opportunities with top tech companies. No experience required.
        </p>
      </div>

      <div className="features-container">
        <div className="top-features-row">
          <div className="feature-badge">
            <Building2 size={24} stroke='#93C5FD' className="feature-icon" />
            <p>{loadingCollabs ? "Loading..." : `${totalCollaborations}+`} Client Companies</p>
          </div>
          <div className="feature-badge">
            <Briefcase size={24} stroke='#93C5FD' className="feature-icon" />
            <p>Pan India Opportunities</p>
          </div>
          <div className="feature-badge">
            <UserPlus size={24} stroke='#93C5FD' className="feature-icon" />
            <p>Immediate Joining</p>
          </div>
        </div>
        <div className="bottom-feature">
          <div className="feature-badge">
            <Users size={24} stroke='#93C5FD' className="feature-icon" />
            <p>Zero Placement Fee</p>
          </div>
        </div>
      </div>

     
      <div className="relative w-full max-w-6xl mx-auto">
       
        <button
          className="absolute -left-20 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 cursor-pointer z-10 hidden sm:block"
          onClick={scrollLeft}
        >
         
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        
        <div
          ref={sliderRef}
          className="job-cards-container"
        >

         
          {jobsdata.map((job, idx) => (
            <div key={idx} className="job-card">
              <div>
                <div className="job-header">
                  <span className="job-icon">
                    <div
                      style={{
                        background: "#f5f6f8",
                        borderRadius: "5px",
                        padding: "8px",
                        width: "40px",
                        height: "40px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      {icon}
                    </div>
                  </span>
                  <div>
                    <h3 className="job-title">{job.role}</h3>
                    <p className="job-subtitle">{job.description}</p>
                  </div>
                </div>
                <div className="job-details">
                  <div className="detail-row"><span>Openings</span><span className="detail-value">{job.openings}+</span></div>
                  <div className="detail-row"><span>Client Companies</span><span className="detail-value">{job.clientCompanies}+</span></div>
                  <div className="detail-row location"><span>Location</span><span className="detail-value">{job.location}</span></div>
                  <div className="detail-row"><span>Package</span><span className="detail-value">{job.packageMin}-{job.packageMax} LPA</span></div>
                </div>
                <div className="skills-container">
                  <p className="skills-title">Required Skills:</p>
                  <div className="skills-list">
                    {job.requiredSkills.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              <button className="apply-button" onClick={handleApplyClick}>
                <span style={{display:'inline-flex',alignItems:'center',gap:'8px'}}>
                Apply Now
                <svg width="25" height="25" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11 18H25" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
                  <path d="M19 12L25 18L19 24" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              </button>
            </div>
          ))}
        </div>

       
        <button
          className="absolute -right-20 top-1/2 -translate-y-1/2 bg-white shadow-md cursor-pointer rounded-full p-2 z-10 hidden sm:block"
          onClick={scrollRight}
        >
           
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 6L15 12L9 18" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default LAunchYourTech;