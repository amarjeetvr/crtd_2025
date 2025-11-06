import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MarqueeLogos() {
  const [logos, setLogos] = useState([]);

  useEffect(() => {
    const fetchLogos = async () => {
      try {
        const response = await axios.get("/api/webUpdate/get-logos-for-website/"); // Adjust the endpoint if needed
        if (response.data.success) {
          // Map API data to match the format for images
          const activeLogos = response.data.data.map((logo) => ({
            src: logo.companyLogo, // Ensure this is the URL/path to the logo
            alt: logo.companyName,
          }));
          setLogos(activeLogos);
        }
      } catch (error) {
        console.error("Error fetching logos:", error);
      }
    };

    fetchLogos();
  }, []);

  if (logos.length === 0) return null; // Optionally show a loader or nothing if no logos
const repeatCount = Math.ceil(window.innerWidth / (logos.length * 120));
  return (
    <div className="overflow-hidden bg-white py-6 relative">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            display: flex;
            gap: 4rem;
            width: max-content;
            animation: marquee 20s linear infinite;
          }
          
          /* Faster animation for mobile devices */
          @media (max-width: 768px) {
            .marquee-track {
              animation: marquee 12s linear infinite;
            }
          }
        `}
      </style>
      <div className="w-full">
        <div className="marquee-track">
          {Array.from({length:repeatCount+1}).flatMap(()=>logos).map((logo, idx) => (
            <img
              key={idx}
              src={logo.src}
              alt={logo.alt}
              className="h-14 w-auto object-contain"
              draggable={false}
              style={{ userSelect: "none" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}