import React from "react";
import useFresherjobs from "../../../hooks/useFresherjobs.jsx"
const TechCareerSection = () => {
  const {openings} = useFresherjobs();
  return (
    <div className="pt-5">
    <section className="w-full pt-4 bg-white">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-[24px] md:text-[48px] font-extrabold text-[#111827px] ">
          Explore Your Tech Career
        </h2>
        <p className="text-[24px] md:text-[48px] text-[#2461EA] font-extrabold">
          {openings}+ Immediate Openings
        </p>
        <p className="text-md md:text-[20px] text-[#111827] pt-4">
          Direct placement opportunities with top tech companies. No experience needed!
        </p>
      </div>
      
    </section>
    </div>
  );
};

export default TechCareerSection;