import React from "react";
import ProjectCard from "./ProjectCard";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#fdf8f1] px-6 md:px-12 py-12">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
        
        <ProjectCard
          title="Van nul naar vol, binnen 3 weken"
          brand="Bullit"
          video="https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4"
          layoutClasses="mt-20"
        />

        <ProjectCard
          title="Zacht in smaak, sterk in beeld"
          brand="Roasta"
          video="https://gethyped.b-cdn.net/Roasta/roasta-loop.mp4"
        />

        <ProjectCard
          title="Content die écht smaakt (en raakt)"
          brand="Loco"
          video="https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4"
          layoutClasses="-mt-30"
        />

      </div>
    </div>
  );
};

export default LandingPage;