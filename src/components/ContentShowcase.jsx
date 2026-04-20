import React from "react";
import { ArrowRight } from "lucide-react";

export default function ContentShowcase() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Main Wrapper (Max-width limited to 10 columns style) */}
        <div className="max-w-6xl mx-auto flex flex-col items-start text-left">
          
          {/* Heading Section */}
          <div className="max-w-4xl space-y-8">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-black">
              Content dat <span className="text-red-600">scoort.</span>
            </h2>

            {/* Paragraph Section (60ch width style) */}
            <div className="max-w-[60ch]">
              <p className="text-xl md:text-2xl text-gray-600 font-medium leading-relaxed">
                Wij vertellen jouw verhaal. Op een manier die écht past bij jouw doelgroep. 
                Met creatieve content die werkt en het verschil maakt.
              </p>
            </div>

            {/* Button Section */}
            <div className="pt-6">
              <a 
                href="/work" 
                className="group relative inline-flex items-center gap-4 px-10 py-5 bg-white border-2 border-black rounded-full overflow-hidden transition-all duration-300 hover:text-white"
              >
                {/* Button Background Animation */}
                <span className="absolute inset-0 w-0 bg-red-600 transition-all duration-500 ease-out group-hover:w-full"></span>
                
                {/* Button Content */}
                <span className="relative text-lg font-bold uppercase tracking-widest z-10">
                  Bekijk al ons werk
                </span>
                
                <div className="relative z-10 p-1 bg-black rounded-full text-white transition-colors duration-300 group-hover:bg-white group-hover:text-red-600">
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}