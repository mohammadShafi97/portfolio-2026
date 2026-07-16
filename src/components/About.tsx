"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Briefcase, Award, Code2 } from "lucide-react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax scrolling adjustments for About section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const textY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative py-24 md:py-32 overflow-hidden bg-[#030712]"
    >
      {/* Background decorations */}
      <div className="absolute right-[5%] top-[10%] w-[300px] h-[300px] glow-blob-cyan filter blur-[100px] opacity-20" />
      <div className="absolute left-[5%] bottom-[10%] w-[350px] h-[350px] glow-blob-purple filter blur-[100px] opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center md:justify-start gap-2 text-accent-cyan text-sm font-semibold tracking-widest uppercase mb-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Crafting Digital Solutions With{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-purple">
              Precision
            </span>
          </motion.h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Photo Showcase (Left on Desktop, or Right depending on preference - Let's place it left for visual balance) */}
          <motion.div
            style={{ y: photoY }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Parallax Layered Photo Card */}
            <div className="relative group w-[280px] sm:w-[350px] aspect-[2/3] rounded-3xl overflow-hidden glass-panel border-white/10 p-3 shadow-2xl shadow-black/80">
              {/* Animated corner glowing lights */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 via-transparent to-accent-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0" />

              {/* Black & White Photo Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/5">
                <Image
                  src="/shafi.jpg"
                  alt="Mohammad Shafi S"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-750 scale-102 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Floating tech highlight badges */}
              {/* <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-5 -right-5 bg-slate-950/90 border border-white/20 backdrop-blur-md px-5 py-3 rounded-2xl flex items-center gap-3 shadow-[0_20px_45px_rgba(0,0,0,0.45)] z-20"
              >
                <div className="p-2 bg-accent-purple/20 rounded-lg text-accent-purple">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                    5+ Years
                  </div>
                  <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.25em]">
                    Experience
                  </div>
                </div>
              </motion.div> */}

              {/* <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -top-5 -left-5 bg-slate-950/90 border border-white/20 backdrop-blur-md px-5 py-3 rounded-2xl flex items-center gap-3 shadow-[0_20px_45px_rgba(0,0,0,0.45)] z-20"
              >
                <div className="p-2 bg-accent-cyan/20 rounded-lg text-accent-cyan">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                    30+ APIs
                  </div>
                  <div className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.25em]">
                    Optimized
                  </div>
                </div>
              </motion.div> */}
            </div>
          </motion.div>

          {/* Bio Text & Details (Right on Desktop) */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <div className="text-zinc-300 space-y-6 text-base md:text-lg leading-relaxed">
              <p>
                Hello! I am{" "}
                <strong className="text-white font-semibold">
                  Mohammad Shafi S
                </strong>
                , a dedicated MERN Stack Web Developer driven by solving complex
                logic challenges and engineering scalable, high-performance
                backends. I thrive on translating intricate client problems into
                robust, user-centric products.
              </p>
              <p>
                Over the past 5+ years, I have honed my skills using{" "}
                <strong className="text-accent-cyan">
                  MongoDB, Express.js, React.js, and Node.js
                </strong>
                . I possess a proven track record of designing highly secure
                RESTful APIs, integrating database transactions to preserve data
                consistency in financial workflows, and fabricating complex
                aggregation pipelines to deliver real-time data metrics.
              </p>
              <p>
                My professional philosophy centers on continuous improvement.
                From maximizing data-fetching efficiency by{" "}
                <strong className="text-accent-purple">
                  30-40% using React Query
                </strong>{" "}
                caching to scaling servers for over a thousand concurrent users,
                I build solutions that remain performant under load.
              </p>
            </div>

            {/* Quick Metadata grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              {/* Location Badge */}
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass-panel border-white/5 p-5 rounded-2xl flex items-start gap-4 hover:border-accent-cyan/30 transition-all duration-300"
              >
                <div className="p-3 bg-accent-cyan/10 rounded-xl text-accent-cyan shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-400 mb-1">
                    Based In
                  </h4>
                  <p className="text-sm font-bold text-white leading-snug">
                    Kollam, Kerala, India
                  </p>
                </div>
              </motion.div>

              {/* Specialization Badge */}
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass-panel border-white/5 p-5 rounded-2xl flex items-start gap-4 hover:border-accent-purple/30 transition-all duration-300"
              >
                <div className="p-3 bg-accent-purple/10 rounded-xl text-accent-purple shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-400 mb-1">
                    Status
                  </h4>
                  <p className="text-sm font-bold text-white leading-snug">
                    Remote & Onsite Work
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
