import React, { useState } from "react";
import { PasswordVisibilityToggle } from "./PasswordVisibilityToggle";

// --- Reusable Password Validation Logic ---
export const validatePasswordFields = ({ password, confirmPassword }) => {
  const errors = {};

  if (!password.trim()) {
    errors.password = "Password is required";
  } else if (
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@!%*?&#])[A-Za-z\d@!%*?&#]{8,}$/.test(
      password
    )
  ) {
    errors.password =
      "Password must be at least 8 characters, with uppercase, lowercase, number, and symbol (allowed symbols: @ ! % * ? & #)";
  }

  if (!confirmPassword.trim()) {
    errors.confirmPassword = "Please confirm your password";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
};

// --- Reusable PasswordValidation Component ---
export const PasswordValidation = ({ password, confirmPassword, setPassword, setConfirmPassword, errors, inputStyle }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <>
      <style>
          {`
            @media (max-width: 768px) {
              .password-visibility-group.input-group input {
                padding-left: 2.7rem !important;
              }
            }
          `}
        </style>
      <div className={`input-group password-visibility-group`}>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value.trim())}
          className={errors.password ? "input-error" : ""}
          style={inputStyle}
        />
        <span className="password-visibility-icon">
          <PasswordVisibilityToggle visible={showPassword} onToggle={() => setShowPassword(v => !v)} />
        </span>
      </div>
      {errors.password && <p className="error-text">{errors.password}</p>}

      <div className={`input-group password-visibility-group`}>
        <input
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          className={errors.confirmPassword ? "input-error" : ""}
          style={inputStyle}
        />
        <span className="password-visibility-icon">
          <PasswordVisibilityToggle visible={showConfirmPassword} onToggle={() => setShowConfirmPassword(v => !v)} />
        </span>
      </div>
      {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
    </>
  );
};
