import React from 'react';
import './CrtdAdvantage.css';
import flight from '../../../assets/CRDTADV/Vector (4).svg'
import  building from '../../../assets/CRDTADV/Vector.svg'
import location from '../../../assets/CRDTADV/Vector (1).svg'
import file from '../../../assets/CRDTADV/file.svg'
import {
  Briefcase,
  Home,
  Target,
  TrendingUp,
  MapPin,
  CircleOff,
  DollarSign,
  Users,
  Bell
} from "lucide-react";

import useTotalCollaborations from "../../../hooks/useTotalCollaborations";

const CrtdAdvantage = () => {

  const features = [
    {
      icon: <DollarSign className="w-7 h-7 text-blue-600" />,
      title: "One-time registration fee",
      desc: "for 1-year access"
    },
    {
      icon: <Users className="w-7 h-7 text-blue-600" />,
      title: "Free career guidance",
      desc: "Get expert mentorship"
    },
    {
      icon: <Target className="w-7 h-7 text-blue-600" />,
      title: "Multiple interview opportunities",
      desc: "across top companies"
    },
    {
      icon: <TrendingUp className="w-7 h-7 text-blue-600" />,
      title: "Career growth opportunities",
      desc: "Upskill and advance"
    },
    {
      icon: <Home className="w-7 h-7 text-blue-600" />,
      title: "WFH ",
      desc: "Remote options available"
    },
    {
      icon: <CircleOff className="w-7 h-7 text-blue-600" />,
      title: "Zero placement charges",
      desc: "No hidden fees"
    },
    {
      icon: <MapPin className="w-7 h-7 text-blue-600" />,
      title: "Pan India job locations",
      desc: "Across multiple cities"
    },
    {
      icon: <Bell className="w-7 h-7 text-blue-600" />,
      title: "Regular hiring updates",
      desc: "Stay informed"
    }
  ];

  const { totalCollaborations, loading: loadingCollabs } = useTotalCollaborations();

  return (
    <div className='crtd-advantage'>
      <h1 className='crtd-advantage__title'>Why Choose CRTD for Your First Job ?</h1>

      <div className='crtd-advantage__cards'>
        <div className="crtd-advantage__card">
          <div className="crtd-advantage__card-icon-container">
            <span className="crtd-advantage__card-icon"><img src={flight} alt="" /></span>
          </div>
          <h3 className="crtd-advantage__card-title">Immediate Joining</h3>
          <p className="crtd-advantage__card-description">
            Start your career right away with leading tech companies
          </p>
        </div>

        <div className="crtd-advantage__card">
          <div className="crtd-advantage__card-icon-container">
            <img
              className='crtd-advantage__card-icon-img'
              src={building}
              alt="Top Companies"
            />
          </div>
          <h3 className="crtd-advantage__card-title">Top Companies</h3>
          <p className="crtd-advantage__card-description">
            Work with industry leaders and Fortune {loadingCollabs ? "Loading..." : `${totalCollaborations}`} companies
          </p>
        </div>

        <div className="crtd-advantage__card">
          <div className="crtd-advantage__card-icon-container">
            <img
              className='crtd-advantage__card-icon-img'
              src={location}
              alt="Location Flexibility"
            />
          </div>
          <h3 className="crtd-advantage__card-title">Location Flexibility</h3>
          <p className="crtd-advantage__card-description">
            Choose from multiple office locations or work remotely.
          </p>
        </div>

        <div className="crtd-advantage__card">
          <div className="crtd-advantage__card-icon-container">
            <img
              className='crtd-advantage__card-icon-img--small'
              src={file}
              alt="1-year Access"
            />
          </div>
          <h3 className="crtd-advantage__card-title">1-year Access</h3>
          <p className="crtd-advantage__card-description">
            Apply to all openings for one full year with single registration
          </p>
        </div>
      </div>

      <div className="crtd-advantage__benefits">
        <h2 className="crtd-advantage__benefits-title">Our Benefits</h2>

        <div className="crtd-advantage__benefits-grid">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="bg-[#eff6ff] rounded-2xl shadow-md hover:shadow-lg p-6 flex items-start gap-4 transition-all duration-300 ease-in-out 
              sm:hover:bg-[#cfd6e0] 
              sm:hover:translate-x-2 sm:hover:translate-y-2 
              sm:hover:shadow-[0_6px_16px_rgba(0,0,0,0.20)] w-full border-[1px] border-[#dbeafe]"
            >
              <div className="bg-blue-50 p-3 rounded-xl">{f.icon}</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{f.title}</h3>
                {f.desc && <p className="text-sm text-gray-600">{f.desc}</p>}
              </div>
            </div>
          ))}
          
        </div>
        
        
      </div>
    </div>
  );
}

export default CrtdAdvantage;