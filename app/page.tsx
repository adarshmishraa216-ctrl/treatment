"use client"
import React from "react";
import TopHeading from "./components/TopHeading";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Procedure from "./components/Procedure";
import Facelift from "./components/Facelift" 
import FaceRejuvenation from "./components/FaceRejuvenation"
import Benefits from "./components/Benefits"
import Beforeandafter from "./components/Beforeandafter"
import Enquire from "./components/Enquire"
import Types from "./components/Types"
import Key from "./components/Key"
import AboutYourSurgeon from "./components/AboutYourSurgeon"
import Feedback from "./components/Feedback"
import Readyto from "./components/Readyto"
import Consultant from "./components/Consultant"
import Footer from "./components/Footer"
import StickyConsultationButton from "./components/StickyConsultationButton"
const Page = () => {
  return (
   
    <div>
      <TopHeading/>
      <Navbar/>
      <HeroSection/>
      <Procedure/>
      <Facelift/>
      <FaceRejuvenation/>
      <Benefits/>
      <Beforeandafter/>
      <Enquire/>
      <Types/>
      <Key/>
      <AboutYourSurgeon/>
      <Feedback/>
      <Readyto/>
      <Consultant/>
      <Footer/>
      <StickyConsultationButton/>
   </div>
  );
};

export default Page;

