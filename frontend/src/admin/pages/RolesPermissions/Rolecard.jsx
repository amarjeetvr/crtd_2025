// RoleCard.jsx
import React, { useState } from "react";

function RoleCard({ 
  totalnumber, 
  cardheading, 
  desc, 
  iconBg, 
  icon,
  color, 
  textColor, 
  onClick, 
  isActive 
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Extract original border class
  const borderClass = color.split(" ").find(c => c.startsWith("border-")) || "border-gray-200";

  // Dark border mapping
  const hoverMap = {
    "border-blue": "#355AA4",
    "border-green": "#31A353",
    "border-red": "#D53B3E",
    "border-yellow": "#FF8800",
    "border-orange": "#F2BA00",
    "border-gray": "#595959",
  };

  // Detect the base color (e.g., "border-blue-200" → "border-blue")
  const baseColor = borderClass.split("-").slice(0, 2).join("-");

  // Get dark hover border (fallback to gray)
  const hoverBorderColor = hoverMap[baseColor] || "#595959";

   return (
    <div
      className={`
        ${color}
        rounded-xl
        border
        shadow-md
        px-4 pt-4 pr-5 pb-2 pl-5
        flex flex-col
        transition-all duration-300
        cursor-pointer
        ${isHovered ? "shadow-lg -translate-y-2" : ""}
        ${isActive ? "ring-2 ring-blue-500" : ""}
      `}
      style={{
        border: isHovered || isActive ? "none" : undefined,
        borderBottom: isHovered || isActive ? `2px solid ${hoverBorderColor}` : undefined,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick} // Add onClick handler
    >
      {/* Top Section */}
      <div className="flex items-start gap-5 mb-4">
        <div className={`w-20 h-20 rounded-xl flex items-center justify-center ${iconBg}`}>
          <img src={icon} alt={cardheading} className="w-30 h-30" />
        </div>

        <div>
          <div className={`text-lg font-semibold ${textColor} -ml-3`}>{cardheading}</div>
          <div className="text-3xl font-extrabold !text-black mt-2 -ml-3">{totalnumber}</div>
        </div>
      </div>

      {/* Divider */}
      <div className={`border-t ${borderClass} pt-2 -mt-2`}>
        <p className="text-base text-gray-600 leading-snug">{desc}</p>
      </div>
    </div>
  );
}

export default RoleCard;
