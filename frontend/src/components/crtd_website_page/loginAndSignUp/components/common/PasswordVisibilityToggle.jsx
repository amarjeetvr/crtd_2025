import React from "react";
import { Eye, EyeOff } from "lucide-react";

export function PasswordVisibilityToggle({ visible, onToggle, size = 18, className = "" }) {
const iconClass = `
  icon input-icon-right 
  ml-1
  sm:ml-3.5 
  md:ml-0
  cursor-pointer ${className}
`.trim();



  return visible ? (
    <Eye
      className={iconClass}
      onClick={onToggle}
      
      title="Hide Password"
      size={size}
    />
  ) : (
    <EyeOff
      className={iconClass}
      onClick={onToggle}
      
      title="Show Password"
      size={size}
    />
  );
}
