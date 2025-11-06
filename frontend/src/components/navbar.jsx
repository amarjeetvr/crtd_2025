import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="flex flex-col lg:flex-row justify-between items-center py-4 px-4 lg:px-5  shadow-lg font-semibold text-black bg-white">
      {/* Logo and Hamburger/Close */}
      <div className="flex items-center w-full lg:w-auto justify-between mb-2 lg:mb-0">
        <div className="flex items-center">
          <img
            src="/crtdLogo.png"
            alt="Logo"
            className="h-13 lg:h-16 mr-[8px] ml-[10px]"
          />
          <div className="flex flex-col items-start">
            <p className="font-bold text-xl">CRTD Technologies</p>
            <p className="text-sm font-[500]">Connecting Freshers</p>
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="lg:hidden text-black focus:outline-none border-2 border-blue-800 p-1 rounded"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Buttons */}
      <div className=" lg:hidden flex gap-5 w-full px-10 mt-2 justify-start">
        <NavLink to="/login">
          <button className="text-black px-2 py-2 h-[35px] rounded border border-black w-[130px] font-semibold text-[14px] cursor-pointer">
            LOGIN
          </button>
        </NavLink>
        <NavLink to="/newUserRegistration" className="w-[130px]">
          <button
            type="button"
            className="text-white px-2 py-2 rounded h-[35px] w-full font-semibold text-[14px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] flex items-center justify-center mr-[15px] whitespace-nowrap cursor-pointer"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(0,130,193,1), rgba(3,62,145,1))",
              textAlign: "center",
            }}
            tabIndex={-1}
          >
            Register Now
          </button>
        </NavLink>
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden lg:flex md:gap-10 text-sm font-medium mx-2">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-colors duration-200 text-[16px] font-[600] ${
                isActive ? "text-[rgba(3,62,145,1)]" : "text-black"
              }`
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/fresherJobs"
            className={({ isActive }) =>
              `transition-colors duration-200 text-[16px] font-[600] ${
                isActive ? "text-[rgba(3,62,145,1)]" : "text-black"
              }`
            }
          >
            Fresher Jobs
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `transition-colors duration-200 text-[16px] font-[600] ${
                isActive ? "text-[rgba(3,62,145,1)]" : "text-black"
              }`
            }
          >
            Services
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              `transition-colors duration-200 text-[16px] font-[600] ${
                isActive ? "text-[rgba(3,62,145,1)]" : "text-black"
              }`
            }
          >
            Pricing
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact-Us"
            className={({ isActive }) =>
              `transition-colors duration-200 text-[16px] font-[600] ${
                isActive ? "text-[rgba(3,62,145,1)]" : "text-black"
              }`
            }
          >
            Contact Us
          </NavLink>
        </li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden lg:flex gap-5 ">
        <NavLink to="/login">
          <button className="text-black font-medium px-4 py-2 rounded border border-black w-[133px] h-[48px] text-[16px] cursor-pointer">
            LOGIN
          </button>
        </NavLink>

        <button
          onClick={() => navigate("/newUserRegistration")}
          className="bg-gradient-to-r from-[#0082C1] to-[#033E91] text-white px-4 py-2 rounded w-[140px]
 h-[47px] font-semibold text-[16px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] mr-[15px] cursor-pointer"
        >
          Register Now
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="lg:hidden w-full mt-4">
          <ul className="flex flex-col w-screen text-[18px] font-[600]">
            <div className="h-[3px] bg-[#034092] -ml-5"></div>

            <li className="py-3">
              <NavLink to="/" onClick={toggleMenu}>
                Home
              </NavLink>
            </li>
            <div className="h-[3px] bg-[#034092] -ml-5"></div>
            <li className="py-3">
              <NavLink to="/fresherJobs" onClick={toggleMenu}>
                Fresher Jobs
              </NavLink>
            </li>
            <div className="h-[3px] bg-[#034092] -ml-5"></div>
            <li className="py-3">
              <NavLink to="/services" onClick={toggleMenu}>
                Services
              </NavLink>
            </li>

            <div className="h-[3px] bg-[#034092] -ml-5"></div>

            <li className="py-3">
              <NavLink to="/pricing" onClick={toggleMenu}>
                Pricing
              </NavLink>
            </li>

            <div className="h-[3px] bg-[#034092] -ml-5 "></div>

            <li className="py-3">
              <NavLink to="/contact-Us" onClick={toggleMenu}>
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
