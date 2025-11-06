import React, { useState } from "react";
import { PasswordValidation, validatePasswordFields } from "../common/PasswordValidation";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./ResetPassword.css";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();


    // Use reusable validation logic
    const newErrors = validatePasswordFields({ password, confirmPassword, toast });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);

    try {
      const res = await fetch(`/api/users/reset-password/${token}`, {
     method: "POST",
     headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, confirmPassword }), // ✅ include both fields
    });

      const data = await res.json();

      if (res.ok) {
        toast.success("Password reset successfully!");
        navigate("/login");
      } else {
        toast.error(data.message || "Invalid or expired token");
      }
    } catch (err) {
      toast.error("Server error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-password-page">
      <div className="reset-password-container">
        <h2>Reset Your Password</h2>
        <form onSubmit={handleSubmit}>
          <PasswordValidation
            password={password}
            confirmPassword={confirmPassword}
            setPassword={setPassword}
            setConfirmPassword={setConfirmPassword}
            errors={errors}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
