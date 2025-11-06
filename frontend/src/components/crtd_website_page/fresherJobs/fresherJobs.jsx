import React from "react";
import Navbar from "../../navbar";
import LaunchYourTech from "./launchYourTech";
import Simple from "./simple";
import CrtdAdvantage from "./crtdAdvantage";
import Footer from "../footer";
const fresherJobs = () => {
  return (
    <div className="iAmFreshersJobs bg-white text-black ">
      <Navbar />
      <LaunchYourTech />
      <Simple/>
      <CrtdAdvantage/>
      <Footer/>
    </div>
  );
};


export default fresherJobs;
