"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Monitor, Cpu, Code } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Scroll parallax effects using framer-motion
  const { scrollY } = useScroll();

  // Background blobs shift slower
  const bgY = useTransform(scrollY, [0, 800], [0, 150]);
  // Title content shifts slightly
  const textY = useTransform(scrollY, [0, 800], [0, 80]);
  // Foreground shapes drift faster for depth
  const fgY = useTransform(scrollY, [0, 800], [0, -100]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { width, height } = containerRef.current.getBoundingClientRect();
      const x = (clientX / width - 0.5) * 40; // max shift 20px
      const y = (clientY / height - 0.5) * 40;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030712] pt-20"
    >
      {/* 1. Background Grid & Glow Blobs (Layer 1 - Deepest) */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        {/* Subtle grid background */}
        <div className="absolute inset-0 grid-bg opacity-40" />

        {/* Ambient Neon Glows */}
        <div className="absolute top-[20%] left-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] glow-blob-purple rounded-full filter blur-[80px] md:blur-[120px] animate-pulse-glow" />
        <div
          className="absolute bottom-[10%] right-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] glow-blob-cyan rounded-full filter blur-[80px] md:blur-[120px] animate-pulse-glow"
          style={{ animationDelay: "-3s" }}
        />
      </motion.div>

      {/* 2. Interactive Mouse Parallax Floating Symbols (Layer 2) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {/* Particle 1: Cyan Monitor */}
        <motion.div
          animate={{
            x: mousePosition.x * 0.8,
            y: mousePosition.y * 0.8,
          }}
          transition={{ type: "spring", stiffness: 75, damping: 25 }}
          className="absolute top-[25%] right-[20%] text-accent-cyan/20 hidden md:block"
        >
          <Monitor className="w-16 h-16 transform -rotate-12" />
        </motion.div>

        {/* Particle 2: Purple CPU */}
        <motion.div
          animate={{
            x: mousePosition.x * -0.6,
            y: mousePosition.y * -0.6,
          }}
          transition={{ type: "spring", stiffness: 75, damping: 25 }}
          className="absolute bottom-[30%] left-[15%] text-accent-purple/20 hidden md:block"
        >
          <Cpu className="w-20 h-20 transform rotate-45" />
        </motion.div>

        {/* Particle 3: Blue Code Tag */}
        <motion.div
          animate={{
            x: mousePosition.x * 1.2,
            y: mousePosition.y * 1.2,
          }}
          transition={{ type: "spring", stiffness: 75, damping: 25 }}
          className="absolute top-[60%] right-[15%] text-accent-blue/15 hidden md:block"
        >
          <Code className="w-12 h-12 transform rotate-12" />
        </motion.div>
      </div>

      {/* 3. Main Text Content (Layer 3) */}
      <motion.div
        style={{ y: textY }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center justify-center pointer-events-auto"
      >
        {/* Intro Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-white/5 text-xs md:text-sm font-medium tracking-wider text-accent-cyan mb-8 uppercase"
        >
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-ping" />
          Available for Opportunities
        </motion.div>

        {/* Headline */}
        <h1 className="text-5xl md:text-8xl font-black tracking-tight text-white mb-6">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
            Mohammad Shafi S
          </span>
        </h1>

        {/* Subheadline & Description */}
        <h2 className="text-xl md:text-3xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple mb-8">
          MERN Stack Web Developer
        </h2>

        <p className="max-w-2xl text-base md:text-lg text-zinc-400 leading-relaxed mb-12">
          5+ years of experience building scalable, high-performance web
          applications. Specialized in designing atomic database workflows,
          optimizing REST APIs, and sculpting premium UI/UX experiences.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-semibold tracking-wider text-white rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple group-hover:from-accent-cyan group-hover:to-accent-purple hover:text-white focus:ring-2 focus:outline-none focus:ring-cyan-800 transition-all duration-300 shadow-lg shadow-accent-cyan/10"
          >
            <span className="relative flex items-center gap-2 px-8 py-4 bg-zinc-950 rounded-full transition-all duration-300 group-hover:bg-opacity-0">
              View My Work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          <a
            href="#contact"
            className="flex items-center justify-center px-8 py-4 rounded-full border border-zinc-700 text-sm font-semibold tracking-wider text-white bg-transparent hover:bg-zinc-900/40 hover:border-zinc-500 transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </motion.div>

      {/* 4. Foreground floating elements (Layer 4 - Scroll Parallax depth) */}
      <motion.div
        style={{ y: fgY }}
        className="absolute bottom-10 left-[45%] z-30 pointer-events-none hidden md:flex flex-col items-center gap-2 text-zinc-500"
      >
        <span className="text-xs uppercase tracking-widest text-zinc-500">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-accent-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
}
