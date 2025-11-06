import React, { useState } from "react";
import "../styles/CServices.css";
import { HiOutlineChevronDown, HiOutlineChevronUp } from "react-icons/hi";
import {
  FaUsers,
  FaLaptopCode,
  FaGraduationCap,
  FaLightbulb,
  FaUniversity,
  FaGlobe,
  FaTools,
  FaUserFriends,
  FaUserTie,
  FaProjectDiagram,
  FaMoneyCheckAlt,
  FaClipboardList,
  FaChartBar,
} from "react-icons/fa";
import {
  Users,
  ChevronsLeftRight,
  BookOpen,
  Lightbulb,
  GraduationCap,
  Globe,
  UserPlus,
  Briefcase,
  ClipboardList,
  CreditCard,
  ChartColumn,
  Building2,
  Wallet,
} from "lucide-react";
const servicesData = [
  {
    icon: <Users strokeWidth={1.5} />,
    title: "Mass Hiring Solutions",
    description:
      "High-volume recruitment drives aimed at helping businesses scale their teams quickly and efficiently.",
    benefits: [
      "Rapid team scaling",
      "Lower cost per hire",
      "Efficient onboarding support",
    ],
  },
  {
    icon: <ChevronsLeftRight strokeWidth={1.5} />,
    title: "Fresher Tech Talent Program",
    description:
      "Comprehensive recruitment program specifically designed for hiring and training fresh engineering graduates for tech roles.",
    benefits: [
      "Access to top campus talent",
      "Ready-to-train engineers",
      "Structured onboarding support",
    ],
  },
  {
    icon: <BookOpen strokeWidth={1.5} />,
    title: "Graduate Development Program",
    description:
      "Structured program for identifying, hiring, and developing fresh graduates across various disciplines.",
    benefits: [
      "Diverse talent sourcing",
      "Training and mentorship plans",
      "Faster productivity ramp-up",
    ],
  },
  {
    icon: <Lightbulb strokeWidth={1.5} />,
    title: "Innovation Hiring Program",
    description:
      "Specialized recruitment for R&D and innovation roles, targeting fresh minds with creative potential.",
    benefits: [
      "Creative problem solvers",
      "R&D specific assessments",
      "Culture-fit matching",
    ],
  },
  {
    icon: <GraduationCap strokeWidth={1.5} />,
    title: "Campus Drive Recruitment",
    description:
      "We organize and manage placement drives at top colleges and universities, connecting businesses with fresh talent.",
    benefits: [
      "On-campus branding",
      "Streamlined event logistics",
      "Pre-screened candidate pools",
    ],
  },
  {
    icon: <Globe strokeWidth={1.5} />,
    title: "Global Remote Talent Hiring",
    description:
      "Tap into a global talent pool with our pre-vetted professionals ready for remote and hybrid roles.",
    benefits: [
      "Global sourcing networks",
      "Compliance and payroll support",
      "Flexible hiring models",
    ],
  },
  {
    icon: <Building2 strokeWidth={1.5} />,
    title: "GCC Hiring & Setup Support",
    description:
      "Specialized recruitment and staffing solutions for setting up and scaling Global Capability Centers (GCCs).",
    benefits: [
      "Talent market insights",
      "End-to-end GCC setup advisory",
      "Scale-up hiring teams quickly",
    ],
  },
  {
    icon: <UserPlus strokeWidth={1.5} />,
    title: "Staff Augmentation",
    description:
      "Expand your team with on-demand skilled professionals to quickly scale with the talent you need.",
    benefits: ["Zero bench cost", "Quick onboarding", "Access to niche skills"],
  },
  {
    icon: <Briefcase strokeWidth={1.5} />,
    title: "Direct Placements",
    description:
      "End-to-end hiring for permanent, full-time roles, ensuring candidates match your organization's culture and needs.",
    benefits: [
      "High retention candidates",
      "Cultural fit focus",
      "Cost-effective hiring",
    ],
  },
  {
    icon: <ClipboardList strokeWidth={1.5} />,
    title: "Managed Talent Services",
    description:
      "Our offerings cover the entire workforce management lifecycle — from sourcing and onboarding to ongoing administration.",
    benefits: [
      "Lifecycle talent management",
      "Unified service stack",
      "Scalable support model",
    ],
  },
  {
    icon: <CreditCard strokeWidth={1.5} />,
    title: "Third-Party Payroll Services",
    description:
      "Hire and manage your workforce on CRTD's payroll while reducing administrative overhead.",
    benefits: [
      "Regulatory compliance",
      "Reduced admin burden",
      "Faster onboarding",
    ],
  },
  {
    icon: <Wallet strokeWidth={1.5} />,
    title: "On-Payroll Staffing Solutions",
    description:
      "Employees are onboarded directly under your company's payroll, with complete compliance support.",
    benefits: [
      "Custom contracts",
      "Policy alignment",
      "Local regulation support",
    ],
  },
  {
    icon: <ChartColumn strokeWidth={1.5} />,
    title: "Recruitment Process Outsourcing",
    description:
      "Outsource your entire recruitment cycle to our expert team for scalable and efficient results.",
    benefits: [
      "Process automation",
      "Performance tracking",
      "Talent pipeline ownership",
    ],
  },
];

const CServices = () => {
  const [visibleIndex, setVisibleIndex] = useState(null);

  const toggleBenefits = (index) => {
    setVisibleIndex(visibleIndex === index ? null : index);
  };

  return (
    <section className="services" id="services-section">
      <div className="services__header">
        <h2>
          Our <span className="services__highlight">Services</span>
        </h2>
        <p>
          At CRTD Technologies, we understand that every career journey is
          unique, that’s why we support everything from mass hiring to
          specialized fresher programs, helping organizations of all sizes
          connect with the right talent.
        </p>
      </div>
      <div className="services__grid">
        {servicesData.map((service, index) => (
          <div
            className={`services__card ${
              visibleIndex === index ? "active" : ""
            }`}
            key={index}
          >
            <div className="bg-blue-100 w-[34px] h-8 rounded-[5px] rotate-0 opacity-100 top-[23px] left-[21px] flex items-center justify-center">
              <div className="text-[2.5rem] text-[#007bff] mb-4 mt-[1rem]">
                {service.icon}
              </div>
            </div>
            <h3 className="services__title">{service.title}</h3>
            <p className="services__description">{service.description}</p>
            <a
              href="#"
              className="services__link"
              onClick={(e) => {
                e.preventDefault();
                toggleBenefits(index);
              }}
            >
              {visibleIndex === index ? (
                <span className="inline-flex items-end gap-1">
                  Hide Benefits{" "}
                  <HiOutlineChevronUp className="text-blue-500 text-xl" />
                </span>
              ) : (
                <span className="inline-flex items-end gap-1">
                  Show Benefits{" "}
                  <HiOutlineChevronDown className="text-blue-500 text-xl" />
                </span>
              )}
            </a>
            <div
              className="services__benefits-wrapper"
              style={{
                maxHeight: visibleIndex === index ? "500px" : "0",
                overflow: "hidden",
                transition: "max-height 0.3s ease",
              }}
            >
              {visibleIndex === index && (
                <ul className="services__benefits">
                  {service.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CServices;
