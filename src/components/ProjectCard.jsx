import React from "react";

const ProjectCard = ({ title, brand, video, layoutClasses }) => {
  return (
    <div
      className={`relative w-full max-w-[880px] h-[1000px] rounded-[40px] border-[6px] border-[#38c695] overflow-hidden shadow-xl ${layoutClasses}`}
    >
      {/* Background Video */}
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />

      {/* Floating Green Box */}
      <div className="absolute bottom-4 left-4 right-4 bg-[#38c695] rounded-[30px] p-6 text-white">
        {/* Brand */}
        <div className="inline-block bg-white/30 px-3 py-1 rounded-lg text-sm font-medium mb-3">
          {brand}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold leading-tight pr-12">{title}</h3>

        {/* Arrow */}
        <div className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md">
          <svg
            className="w-5 h-5 text-black"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 7l-10 10M17 7H7M17 7v10"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
