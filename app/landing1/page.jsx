import React from "react";
import HeroSection from "./components/HeroSection";
import Procedure from "./components/Procedure";
import Facelift from "./components/Facelift";
import FaceRejuvenation from "./components/FaceRejuvenation";
import Benefits from "./components/Benefits";
import Key from "./components/Key";
import AboutYourSurgeon from "./components/AboutYourSurgeon";
import Feedback from "./components/Feedback";
import Readyto from "./components/Readyto";
import Consultant from "./components/Consultant";
import TrustBar from "./components/TrustBar";

export const metadata = {
  title: "Face Rejuvenation & Contouring | Leeds Private Hospital",
  description: "Present home page moved to /landing1 route.",
};

const Page = () => {
  return (
    <div>
      <HeroSection />
      <TrustBar />
      <Procedure />
      <Facelift />
      <FaceRejuvenation />
      <Benefits />
      <Key />
      <AboutYourSurgeon />
      <Feedback />
      <Readyto />
      <Consultant />
    </div>
  );
};

export default Page;