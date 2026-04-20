
import React from "react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="pt-28 md:pt-40 px-6 mx-auto w-full flex flex-col items-start">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-5xl"
      >
        <h1 className="font-black tracking-tight mb-6 leading-[0.95]">
          
          {/* LINE 1 */}
          <span className="block text-4xl sm:text-6xl md:text-8xl lg:text-9xl">
            Get Hyped. Get
          </span>

          {/* LINE 2 */}
          <span className="block text-4xl sm:text-6xl md:text-8xl lg:text-9xl">
            Noticed. Get Results.
          </span>

        </h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="text-base sm:text-xl md:text-3xl font-bold max-w-3xl text-black/80"
        >
          Klaar met gokken op content die niets oplevert?
        </motion.p>
      </motion.div>
    </section>
  );
}
