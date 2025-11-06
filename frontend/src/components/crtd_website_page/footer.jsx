import React from "react";
import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Mail, Phone } from "lucide-react";
import { FaUsers, FaBell, FaLinkedinIn, FaInstagram, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import footerImage from "../../assets/Home/FooterBg.jpg"
import footerMobileImage from "../../assets/Home/FooterMobileBg.jpg"

import StayUpdatedModal from "./FooterComponents/StayUpdatedModal"

export default function Footer() {
  return (
    <footer className="relative text-white px-1 md:px-3">
      {/* Background with gradient overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-center"
        style={{
          backgroundImage: `url(${window.innerWidth < 768 ? footerMobileImage : footerImage})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-[#023D8D]/30 md:bg-gradient-to-r from-black to-black/25 " />

      <div className="relative z-10">
        <div className="py-6 px-4">
          <div className="bg-[#2563EB66] md:bg-[#2563EB66] rounded-2xl text-white p-6 md:p-7 flex flex-col md:flex-row items-start gap-6 mx-auto">
            <div className="flex-shrink-0 text-3xl mt-1">
              <FaUsers />
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-xl md:text-2xl font-bold">
                Are You a Fresher Looking for a Job?
              </h2>
              <p className="text-sm md:text-base text-[#D1D5D5]">
                Start your career with an opportunity that matches your profile. Apply once and get job alerts for multiple fresher roles!
              </p>

              {/* CT Button */}
              <div className="py-6 md:py-2 flex justify-center sm:justify-start items-center ">
                <Link
                  to="/stay-updated"
                  className="bg-white text-[#023D8D] px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition font-bold"
                >
                  <FaBell />
                  Stay Updated
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="px-4 md:px-6 pb-6 py-4 grid grid-cols-1 md:[grid-template-columns:1fr_4fr_1fr] gap-7 md:gap-1 text-[#D1D5D5] mx-auto">
          {/* Company Info */}
          <div className="md:w-[317px]">
            <div className="flex items-center gap-3 mb-4">
              <img
                className="w-[39px] h-[39px]"
                src="/crtdLogo.png"
                alt="CRTD Technologies Logo"
              />
              <h3 className="font-poppins font-semibold text-[20.72px] leading-[31px] text-white">
                CRTD Technologies
              </h3>
            </div>
            <p className="text-[#9CA3AA] text-[16px] leading-[26px] tracking-[0.05em]">
              CRTD Technologies Connecting fresh talent with leading tech companies. Your gateway to a successful tech career.
            </p>
          </div>

          <div className="grid grid-cols-1 md:[grid-template-columns:2fr_1fr] gap-8 md:gap-15 md:self-center md:justify-self-center">
            {/* Our Hiring Solutions */}
            <div className="">
              <h3 className="font-poppins font-semibold text-[18px] leading-[27px] text-[white] mb-4">
                Our Hiring Solutions
              </h3>
              <ul className="font-poppins font-normal text-[#D1D5D5] text-[16px] leading-[32px] tracking-[-0.03em] space-y-1">
                <li className="flex items-start gap-3"><span>→</span><span><Link to="/services#services-section">Campus Drive Recruitment</Link></span></li>
                <li className="flex items-start gap-3"><span>→</span><span><Link to="/services#services-section">Mass Hiring Solutions</Link></span></li>
                <li className="flex items-start gap-3"><span>→</span><span><Link to="/services#services-section">Global Remote Talent Hiring</Link></span></li>
                <li className="flex items-start gap-3"><span>→</span><span><Link to="/services#services-section">On-Payroll Staffing Solutions (Entry-Level)</Link></span></li>
                <li className="flex items-start gap-3"><span>→</span><span><Link to="/services#services-section">Third-Party Payroll Services (Freshers)</Link></span></li>
                <li className="flex items-start gap-3"><span>→</span><span><Link to="/services#services-section">Recruitment Process Outsourcing (RPO) for Freshers</Link></span></li>
                <li className="flex items-start gap-3"><span>→</span><span><Link to="/services#services-section">Managed Talent Services (Fresher-Focused)</Link></span></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="">
              <h3 className="font-poppins font-semibold text-[18px] leading-[27px] text-white mb-4">
                Quick Links
              </h3>
              <ul className="font-poppins font-normal text-[16px] leading-[32px] tracking-[-0.03em] space-y-1">
                <li className="flex items-start gap-3 hover:text-white transition"><span>→</span>
                  <Link to="/"
                    onClick={() => {
                      if (window.location.pathname === "/") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                  >Home
                  </Link>
                </li>
                <li className="flex items-start gap-3 hover:text-white transition"><span>→</span>
                  <Link to="/fresherJobs" onClick={() => {
                    if (window.location.pathname === "/fresherJobs") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}>
                    Fresher Jobs
                  </Link>
                </li>
                <li className="flex items-start gap-3 hover:text-white transition"><span>→</span>
                  <Link to="/services"
                    onClick={() => {
                      if (window.location.pathname === "/services") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                  >
                    Services
                  </Link>
                </li>
                <li className="flex items-start gap-3 hover:text-white transition"><span>→</span>
                  <Link to="/pricing" onClick={() => {
                    if (window.location.pathname === "/pricing") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}>
                    Pricing
                  </Link>
                </li>
                <li className="flex items-start gap-3 hover:text-white transition"><span>→</span>
                  <Link to="/contact-us" onClick={() => {
                    if (window.location.pathname === "/contact-us") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}>
                    Contact Us
                  </Link>
                </li>
                <li className="flex items-start gap-3 hover:text-white transition"><span>→</span><Link to="/PrivacyNotice">Privacy Notice</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact Us */}
          <div className="flex md:justify-end">
            <div className="gap">
              <h3 className="font-poppins font-semibold text-[18px] leading-[27px] text-white mb-4">
                Contact Us
              </h3>
              <ul className="font-poppins font-medium text-[16px] leading-[32px] tracking-[-0.03em] space-y-2">
                <li className="flex items-center gap-2 hover:text-white transition">
                  <Mail size={16} className="text-[#60A5FA]" />
                  <a
                  // href="mailto:support@crtd.in" 
                  >
                    support@crtd.in</a>
                </li>
                <li className="flex items-center gap-2 hover:text-white transition">
                  <Phone size={16} className="text-[#60A5FA]" />
                  <a
                  // href="tel:+918815165433"
                  >
                    +91 8815165433</a>
                </li>
              </ul>
              <div className="flex gap-3 mt-4">
                <a
                  href="https://www.linkedin.com/company/crtd-technologies/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2461EA]/40 p-2 rounded-lg hover:bg-[#2563eb]"
                >
                  <FaLinkedinIn className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/crtd_technologies?igsh=NXAyajY4MjVzeTRk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2461EA]/40 p-2 rounded-lg hover:bg-[#2563eb]"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/+918815165433"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2461EA]/40 p-2 rounded-lg hover:bg-[#2563eb]"
                >
                  <FaWhatsapp className="w-5 h-5" />
                </a>
                <a
                  href="mailto:info@crtd.in"
                  className="bg-[#2461EA]/40 p-2 rounded-lg hover:bg-[#2563eb]"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="h-20 border-t border-gray-700 text-center flex items-center justify-center md:justify-end py-4 text-sm text-[#D1D5D5]">
          © 2025 CRTD Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
}


