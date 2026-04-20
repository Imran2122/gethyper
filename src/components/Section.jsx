import React from "react";
import { ArrowRight, ArrowDown } from "lucide-react";

const Section = () => {
  return (
    <section className="py-20 px-6 md:px-16 relative">
      <div className="mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT IMAGE */}
        <div className="max-w-[520px] rounded-[2rem] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="max-w-xl">
          <p className="text-lg md:text-xl lg:text-2xl font-medium leading-relaxed text-black mb-8">
            We stoppen niet bij mooie plaatjes en vette beelden. We maken het
            meetbaar. Zo weet je precies wat werkt en wat niet. Nooit meer
            content zonder strategie. Nooit meer content zonder resultaat.
          </p>

          {/* CTA BUTTON */}
          <button className="flex items-center gap-4 border border-black rounded-full px-6 py-3 group hover:bg-black hover:text-white transition">
            <span className="font-semibold">Leer ons kennen</span>

            <span className="bg-black text-white p-2 rounded-full group-hover:bg-white group-hover:text-black transition">
              <ArrowRight size={16} />
            </span>
          </button>
        </div>
      </div>

      {/* 🔥 ANIMATED DOWN ICON */}
     <div className="absolute right-10 bottom-10 group cursor-pointer">
  {/* Main Container */}
  <div className="w-12 h-12 border border-black rounded-xl overflow-hidden relative flex items-center justify-center bg-white">
    
    {/* Animation Wrapper */}
    <div className="flex flex-col transition-transform duration-500 ease-in-out transform translate-y-1/4 group-hover:-translate-y-1/4">
      
      {/* ICON 2 (Initial position: Uporer baire thakbe) */}
      <div className="h-12 flex items-center justify-center">
        <ArrowDown size={20} className="text-red-500" />
      </div>

      {/* ICON 1 (Initial position: Middle-e thakbe) */}
      <div className="h-12 flex items-center justify-center">
        <ArrowDown size={20} className="text-red-500" />
      </div>

    </div>
  </div>
</div>
    </section>
  );
};

export default Section;