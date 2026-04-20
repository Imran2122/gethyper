import React from "react";

const logos = [
  "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/69241146b4df63c4ca966552_Bullit%20Digital.svg",
  "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68c194e6d1b186563459b107_morssinkhof.svg",
  "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d88f755388cc2c74ecff_salontopper.svg",
  "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d880bed5996600cbc586_seesing-flex.svg",
  "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d86cd6ba384af3c14e58_graafschap-college.svg",
  "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d85341bf0d7476e56a8c_fides.svg",
];

const ClientSlider = () => {
  return (
    <div className="w-full py-16 bg-[#FDFBF7]">
      {/* Animation Style */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-slider {
          display: flex;
          width: max-content;
          animation: scroll 25s linear infinite;
        }
      `}</style>

      <div className="relative overflow-hidden">
        {/* The Sliding Track */}
        <div className="animate-slider hover:[animation-play-state:paused]">
          {/* Render twice for seamless loop */}
          {[...logos, ...logos].map((logo, index) => (
            <div key={index} className="flex-shrink-0 mx-3">
              {/* The Card Style from the image */}
              <div className="w-[300px] h-[280px] bg-[#F9F7F2] border border-stone-200 rounded-2xl flex items-center justify-center p-12 transition-transform duration-300 hover:scale-[1.02]">
                <img
                  src={logo}
                  alt="Client logo"
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientSlider;
