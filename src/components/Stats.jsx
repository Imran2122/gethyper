
import React from "react";
import { motion } from "framer-motion";

export function Stats() {
  const cards = [
    {
      type: "stat",
      value: "10M+",
      label: "Views Generated",
      color: "bg-blue-500",
      textColor: "text-black",
      rotation: -7,
      zIndex: 10,
    },
    {
      type: "media",
      thumbnail: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf",
      src: "https://gethyped.b-cdn.net/Salontopper/Loop%20Salontopper.mp4",
      rotation: 9,
      zIndex: 20,
    },
    {
      type: "stat",
      value: "30+",
      label: "Brands Served",
      color: "bg-green-500",
      textColor: "text-black",
      rotation: 6,
      zIndex: 30,
    },
    {
      type: "media",
      thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
      src: "https://gethyped.b-cdn.net/Petrol%20Head/petrolhead-loop.mp4",
      rotation: -5,
      zIndex: 40,
    },
  ];

  return (
    <section className="py-12 md:py-24 overflow-hidden w-full bg-white">
      <div className="px-6 md:px-12">
        {/* 
          MOBILE: Vertical stack with negative space to overlap cards vertically
          DESKTOP: Horizontal stack with negative space to overlap cards horizontally
        */}
        <div className="flex flex-col justify-evenly md:flex-row  -space-y-32 md:space-y-0 md:-space-x-16 lg:-space-x-24">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                rotate: card.rotation 
              }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                type: "spring",
                bounce: 0.4,
              }}
              // Interaction: Bring to front and straighten on hover/tap
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 100 }}
              whileTap={{ scale: 0.98 }}
              className={`
                group relative 
                w-full max-w-[280px] sm:max-w-[320px] 
                md:w-[400px] md:max-w-none 
                aspect-[4/5] md:h-[550px] lg:h-[650px]
                rounded-[2rem] shadow-2xl flex-shrink-0 overflow-hidden 
                border-2 border-white/20
                ${card.type === "stat" ? card.color : "bg-gray-200"}
              `}
              style={{ zIndex: card.zIndex }}
            >
              {/* STAT CARD */}
              {card.type === "stat" && (
                <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end">
                  <h3 className={`text-4xl md:text-7xl font-black ${card.textColor} tracking-tighter mb-1`}>
                    {card.value}
                  </h3>
                  <p className={`text-sm md:text-xl font-bold ${card.textColor} uppercase opacity-80`}>
                    {card.label}
                  </p>
                </div>
              )}

              {/* MEDIA CARD */}
              {card.type === "media" && (
                <div className="relative w-full h-full">
                  <img
                    src={card.thumbnail}
                    alt=""
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <video
                    src={card.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  {/* Visual hint for mobile that it's a video */}
                  <div className="absolute top-4 right-4 md:hidden bg-black/20 backdrop-blur-md p-2 rounded-full">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
