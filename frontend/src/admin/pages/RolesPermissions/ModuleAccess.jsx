import React, { useState, useCallback } from "react";
import {
  KeyRound, User, Star,
  LayoutDashboard, CloudUpload, BriefcaseBusiness,
  ChartNoAxesCombined, Ticket, CreditCard,Asterisk,FileText,BellRing, Headset
} from 'lucide-react';
import barsicon from "../assets/menu.svg";

const GridIcon = () => <LayoutDashboard className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const BarsIcon = () => <img src={barsicon} alt="bars" className="w-5 h-5 md:w-6 md:h-4" />;
const AsteriskIcon = () => <Asterisk className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const TicketIcon = () => <Ticket className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const ChartIcon = () => <ChartNoAxesCombined className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const PaymentIcon = () => <CreditCard className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const UserIcon = () => <User className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const WebUpdateIcon = () => <CloudUpload className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const BagIcon = () => <BriefcaseBusiness className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const StarIcon = () => <Star className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const FileTextIcon = () => <FileText className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const BellRingIcon = () => <BellRing className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const HeadsetIcon = () => <Headset className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />;
const CareerGuidanceIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-orange-500 w-5 h-5 md:w-6 md:h-6"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <circle cx="12" cy="15" r="3"/>
    <line x1="12" y1="12" x2="12" y2="18"/>
    <line x1="9" y1="15" x2="15" y2="15"/>
  </svg>
);

const DEFAULT_MODULES = [
  { id: "dashboard", name: "Dashboard", count: 15, Icon: GridIcon },
   { id: "referenceCode", name: "Reference Code", count: 8, Icon: AsteriskIcon },
  // { id: "activityLogs", name: "Activity Logs", count: 6, Icon: BarsIcon },
  { id: "ticketsRaised", name: "Tickets Raised", count: 7, Icon: TicketIcon },
  { id: "analytics", name: "Analytics", count: 7, Icon: ChartIcon },
  { id: "payment", name: "Payment", count: 7, Icon: PaymentIcon },
  { id: "userManagement", name: "User Management", count: 8, Icon: UserIcon },
  { id: "webUpdate", name: "Web Update", count: 7, Icon: WebUpdateIcon },
  { id: "careerGuidanceUpdate", name: "Career Guidance Update", count: 6, Icon: CareerGuidanceIcon },
   { id: "applications", name: "Applications", count: 7, Icon: FileTextIcon },
  { id: "jobManagement", name: "Job Management", count: 8, Icon: BagIcon },
  { id: "membershipPlan", name: "Membership Plan", count: 7, Icon: StarIcon },
   { id: "emailAndWhatsApp", name: "Email / WhatsApp Notifications", count: 7, Icon: BellRingIcon },
    { id: "contactInquiry", name: "Contact Inquiry", count: 7, Icon: HeadsetIcon },
];

/** Toggle switch */
function OrangeToggle({ checked, onChange, disabled = false }) {
  return (
    <div className="flex-shrink-0">
      <button
        type="button"
        onClick={() => !disabled && onChange(!checked)}
        className={`relative w-10 h-6 sm:w-12 sm:h-7 rounded-full transition-colors 
          ${checked ? "bg-gradient-to-r from-orange-600 to-orange-400" : "bg-gray-200"}
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        aria-pressed={checked}
        disabled={disabled}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full shadow 
            transition-transform ${checked ? "translate-x-4 sm:translate-x-5" : ""}`}
        />
      </button>
    </div>
  );
}



/** Access segment */
function AccessSegment({ value, onChange, disabled }) {
  console.log("dis",disabled);
  
  const base = "flex items-center gap-2 px-2 sm:px-3 py-1 rounded-lg  transition text-xs sm:text-sm";
  const pill = "flex items-center bg-white text-gray-600 border border-orange-200 rounded-lg px-1 sm:px-1.5 py-1";
  const radioDot = (checked) =>
    `w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full border ${checked ? "bg-blue-800 border-blue-600" : "border-none"}`;

  return (
    <div className={`${pill} ${disabled ? "opacity-50 pointer-events-none" : ""}`}>
      <label className={`${base} ${value === "view" ? "bg-white " : "border-transparent"}`}>
        <input type="radio" name="access"   className="hidden sr-only" checked={value === "view"} onChange={() => onChange("view")} />
        <div
        className={` w-3 h-3 sm:w-4 sm:h-4 flex items-center justify-center rounded-full border shrink-0 transition-colors 
          ${value==="view" ? "border-blue-700" : "border-gray-400"}`}
      >
        <span className={radioDot(value === "view")} /> </div>
        <span>View access</span>
      </label>

      <label className={`${base} ${value === "edit" ? "bg-white " : "border-transparent "}`}>
        <input type="radio" name="access" className="hidden sr-only" checked={value === "edit"} onChange={() => onChange("edit")} />
       <div
        className={`w-3 h-3 sm:w-4 sm:h-4 align-center flex items-center justify-center shrink-0 rounded-full border transition-colors 
          ${value==="edit" ? "border-blue-700" : "border-gray-400"}`}
      >
        <span className={radioDot(value === "edit")} /> </div>
        <span>Edit access</span>
      </label>
    </div>
  );
}

function ModuleRow({ row, onChange, disabled = false }) {
  const { Icon } = row;

  const handleToggle = useCallback((enabled) => {
    onChange({ ...row, enabled });
  }, [row, onChange]);

  return (
    <div className={`rounded-xl border px-3 sm:px-5 py-1.5 sm:py-2 flex items-center justify-between flex-wrap gap-3
      ${row.enabled ? "bg-orange-100 border-orange-300" : "bg-white border-orange-100"}`}>
      
      {/* Left: icon + name */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className={`grid place-items-center rounded-xl border border-none
          ${row.enabled ? "border-orange-300 " : " bg-white"}`}>
          <Icon />
        </div>
        
          
        <div className="leading-tight">
          <p className="text-sm md:text-base lg:text-lg font-semibold text-gray-900">{row.name}</p>
          <p className="text-xs sm:text-sm text-gray-500">{row.count} permissions available</p>
        </div>
        
      </div>

      

      {/* Right: toggle only */}
      <div className="flex items-center gap-3 sm:gap-5">
        {row.enabled && (
            <>
              <AccessSegment value={row.access} onChange={(val) => onChange({ ...row, access: val })} disabled={disabled} /> 
            </>
          )}
        <OrangeToggle 
          checked={row.enabled} 
          onChange={handleToggle}
          disabled={disabled}
        />
      </div>
    </div>
  );
}

export default function ModuleAccess({ value = {}, onChange, disabled = false }) {
 const updateRow = useCallback(
    (nextRow) => {
      if (!onChange) return;

      let view = false;
      let edit = false;

      if (nextRow.enabled) {
        if (nextRow.access === "view") {
          view = true;
        } else if (nextRow.access === "edit") {
          view = true;
          edit = true;
        }
      }

      const updatedPermissions = {
        ...value,
        [nextRow.id]: {
          enabled: nextRow.enabled,   // ✅ store enabled
          access: nextRow.access,     // ✅ store access
          view,
          edit,
        },
      };
      

      onChange(updatedPermissions);
    },
    [value, onChange]
  );

  console.log(value);
  
  

  return (
    <section className="rounded-3xl border border-orange-200 bg-[#FFF3EC] p-4 sm:p-7">
      {/* Header */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl grid place-items-center text-orange-500">
          <KeyRound className="rotate-270 w-6 h-6 sm:w-7 sm:h-7" />
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">Module Access</h3>
      </div>

      {/* Rows */}
      <div className="space-y-3 overflow-x-auto">
        {DEFAULT_MODULES.map((module) => {
  const modVal = value[module.id] || {};

  // 🔑 derive enabled and access from backend values
  let enabled = false;
  let access = "view";

  if (modVal.view || modVal.edit) {
    enabled = true;
    access = modVal.edit ? "edit" : "view";
  }

  return (
    <ModuleRow 
      key={module.id} 
      row={{
        ...module,
        enabled,
        access,
      }} 
      onChange={updateRow}
      disabled={disabled}
    />
  );
})}
      </div>
    </section>
  );
}