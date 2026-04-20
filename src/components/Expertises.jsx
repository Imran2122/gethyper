import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const expertiseData = [
  {
    id: "01",
    title: "Social strategy",
    subtitle: "Unleashing Brand Impact Through Strategic Content",
    desc: "We craft compelling stories and immersive content that resonates with your audience. Leverage data-driven insights for views and growth.",
    video: "https://gethyped.b-cdn.net/MD/MD%20Loop%20Schaken.mp4",
    bgColor: "bg-white",
    textColor: "text-black",
    accentColor: "bg-red-600"
  },
  {
    id: "02",
    title: "Content creation",
    subtitle: "Visual.Content That Drives Engagement",
    desc: "From high-end video production to social-first formats, we create content that isn't just seen—it's felt.",
    video: "https://gethyped.b-cdn.net/Expertises/Loop%20BTS%20comp.mp4",
    bgColor: "bg-gray-50",
    textColor: "text-black",
    accentColor: "bg-red-600"
  }
];

export default function ExpertiseSection() {
  return (
    <section className="py-20 bg-[#0a0a0a] min-h-screen">
      <div className="flex flex-col items-center gap-24">
        {expertiseData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            /* Card Width 95% */
            className={`sticky w-[95%] mx-auto min-h-[550px] md:h-[70vh] 
              ${item.bgColor} ${item.textColor} 
              rounded-[3rem] shadow-[0_0_50px_rgba(255,255,255,0.05)] 
              flex flex-col md:flex-row items-stretch overflow-hidden border border-white/10`}
            style={{ top: `${60 + index * 40}px` }}
          >
            
            {/* LEFT CONTENT (70% Width) */}
            <div className="w-full md:w-[70%] p-10 md:p-20 flex flex-col justify-center">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-[2px] bg-red-600"></div>
                  <span className="uppercase text-sm font-bold tracking-widest text-red-600">Expertise {item.id}</span>
                </div>
                
                <h2 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
                  {item.subtitle.split(" ").map((word, i) => 
                    word.toLowerCase() === "brand" || word.toLowerCase() === "content" ? 
                    <span key={i} className="text-red-600"> {word} </span> : word + " "
                  )}
                </h2>
                
                <p className="text-lg md:text-xl opacity-70 mb-10 leading-relaxed max-w-xl">
                  {item.desc}
                </p>
                
                <button className="group flex items-center gap-4 bg-red-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-black transition-all duration-300 w-fit shadow-lg shadow-red-600/20">
                  MEER OVER DATA
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>

            {/* RIGHT MEDIA SECTION (30% Width) */}
            <div className="w-full md:w-[30%] bg-white border-l border-gray-100 p-6 md:p-8 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-black text-xl tracking-tighter italic">MEDIA HUB</h4>
                <div className="flex gap-2">
                   <div className="p-2 bg-red-100 rounded-lg text-red-600"><Play size={16} fill="currentColor"/></div>
                </div>
              </div>

              {/* Video Container */}
              <div className="relative flex-grow rounded-3xl overflow-hidden shadow-2xl group/media">
                <video
                  src={item.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/media:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                   <p className="text-white font-bold text-lg uppercase tracking-tighter">Visual.Content</p>
                </div>
              </div>

              <div className="mt-6 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest opacity-40">
                <span>Production | Strategy</span>
                <span className="bg-black text-white px-3 py-1 rounded-full">{item.id}</span>
              </div>
            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
}