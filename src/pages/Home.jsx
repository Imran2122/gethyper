import React from "react";
import { Hero } from "../components/Hero";
import { Stats } from "../components/Stats";
import Title from "../components/Title";
import NextPage from "../components/Section";
import Section from "../components/Section";
import Expertises from "../components/Expertises";
import ContentShowcase from "../components/ContentShowcase";
import LandingPage from "../components/LandingPage";
import Brand from "../components/LogoSlider";
import LogoSlider from "../components/LogoSlider";
import Footer from "../components/Footer";
import Effect020 from "../components/Effect020";

const Home = () => {
  return (
    <div className="mt-16">
      <Hero></Hero>
      <Stats></Stats>
      <Title />
      <Section />
      <Expertises />
      <ContentShowcase />
    
      <LandingPage />
      <LogoSlider />
      <Effect020/>
    <Footer/>
    </div>
  );
};

export default Home;
