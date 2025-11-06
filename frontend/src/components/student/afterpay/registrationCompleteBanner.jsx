import React from "react";

const RegistrationCompleteBanner = ({validate}) => (
  <div
    style={{
      width: '100%',
      maxWidth: 1036,
      minHeight: 78,
      background: "#F0FFF6",
      borderRadius: 0,
      display: "flex",
      alignItems: "center",
      fontFamily: "Poppins, sans-serif",
      fontWeight: 400,
      fontSize: 18,
      boxSizing: "border-box",
      
    }}
  >
    <div className="bg-[#22C55E] h-20 w-2"></div>
    <div
      style={{

        width: 8,
        height: "100%",
        background: "#FFFBEB03",
        borderRadius: "2px 0 0 2px",
        marginRight: 32
      }}
    />
    <div>
      <div
        style={{
          fontWeight: 500,
          color: "#396534",
          fontSize: 18,
          fontFamily: "Poppins",
          
        }}
      >
        Registration Complete
      </div>
      <div
        style={{
          color: "#23803D",
          fontFamily: "Poppins",
          fontWeight: 300,
          fontSize: 17,
          marginTop: 2,
        }}
      >
        Your account is fully active with premium access until {validate}.
      </div>
    </div>
  </div>
);

export default RegistrationCompleteBanner;