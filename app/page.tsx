"use client"
import React from "react";

//import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Procedure from "./components/Procedure";
import Facelift from "./components/Facelift" 
import FaceRejuvenation from "./components/FaceRejuvenation"
import Benefits from "./components/Benefits"
import Beforeandafter from "./components/Beforeandafter"

//import Types from "./components/Types"
import Key from "./components/Key"
import AboutYourSurgeon from "./components/AboutYourSurgeon"
import Feedback from "./components/Feedback"
import Readyto from "./components/Readyto"
import Consultant from "./components/Consultant"
import Footer from "./components/Footer"
import TrustBar from "./components/TrustBar"
//import Backtotop from "./components/Backtotop"
const Page = () => {
  return (
   
    <div>
      
    
      <HeroSection/>
      <TrustBar/>
      <Procedure/>
      <Beforeandafter/>
      <Facelift/>
      <FaceRejuvenation/>
      <Benefits/>
      
      
      
      <Key/>
      <AboutYourSurgeon/>
      <Feedback/>
      <Readyto/>
      <Consultant/>
      <Footer/>
   </div>
  );
};

export default Page;

