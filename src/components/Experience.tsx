"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  Briefcase,
  ChevronRight,
  GraduationCap,
} from "lucide-react";

interface JobExperience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Job" | "Education" | "Internship";
  bullets: string[];
}

const experiences: JobExperience[] = [
  {
    role: "Software Developer",
    company: "Cordova Educational Solutions, Trivandrum, Kerala",
    location: "Trivandrum, Kerala",
    period: "Sept 2026 - Present",
    type: "Job",
    bullets: [
      "Developed and maintained Deeniyat ERP + LMS, an integrated enterprise resource planning and learning management platform for educational institutions.",
      "Built and enhanced the VKL Logistics and Transportation Management system to streamline fleet operations, shipment tracking, and dispatch workflows.",
      "Engineered Motus Ride, an event management and guest travel coordination platform supporting end-to-end attendee transit and scheduling.",
      "Collaborated across full-stack modules to deliver scalable, reliable features and maintain production-ready codebases.",
    ],
  },
  {
    role: "MERN Stack Web Developer",
    company: "Tron Digital, Thrissur, Kerala",
    location: "Thrissur, Kerala",
    period: "Aug 2024 - Sept 2026",
    type: "Job",
    bullets: [
      "Developed and maintained scalable full-stack applications using the MERN stack across multiple UAE-based projects.",
      "Improved API data fetching efficiency by 30–40% using React Query (caching, background sync, and reducing redundant API requests).",
      "Designed optimized MongoDB aggregation pipelines, reducing database query execution times by 25%+ .",
      "Implemented database transactions to ensure atomic operations and prevent data inconsistencies in critical workflows.",
      "Set up CI/CD workflows using GitHub Actions and deployed production applications on AWS EC2.",
      "Mentored and trained 20+ junior developers and students in MERN stack development.",
    ],
  },
  {
    role: "Junior MERN Stack Web Developer",
    company: "Learn Buds, Kochi, Kerala",
    location: "Kochi, Kerala, India",
    period: "Jan 2024 - Jul 2024",
    type: "Job",
    bullets: [
      "Built a robust job portal application featuring real-time communication modules using Socket.io.",
      "Developed high-throughput REST APIs supporting 1000+ concurrent active users.",
      "Improved frontend performance by optimizing React state management with Redux Toolkit.",
      "Collaborated on System Requirement Specifications (SRS), software development life cycle (SDLC), and architecture design planning.",
    ],
  },
  {
    role: "MERN Stack Developer Intern",
    company: "NULLCLASS Technology, Chennai, Tamil Nadu",
    location: "Chennai, Tamil Nadu, India",
    period: "Sept 2023 - Oct 2023",
    type: "Internship",
    bullets: [
      "Developed full-stack modules using React.js for client UI and Node.js for backend services.",
      "Debugged complex systems and resolved bugs, enhancing application stability by 20%.",
      "Contributed to codebase reviews and created detailed documentation for system maintainability.",
    ],
  },
  {
    role: "Technical Coordinator",
    company: "Bemax Group of Institutions, Kollam, Kerala",
    location: "Kollam, Kerala, India",
    period: "Oct 2020 - Oct 2022",
    type: "Job",
    bullets: [
      "Implemented digital learning management systems, improving student engagement by 40%.",
      "Managed infrastructure systems and online learning platforms during the pandemic transition.",
    ],
  },
  {
    role: "B-Tech in Mechanical Engineering",
    company: "TKM College of Engineering (CGPA: 7.68)",
    location: "Kollam, Kerala, India",
    period: "Aug 2016 - Jun 2020",
    type: "Education",
    bullets: [
      "Acquired strong analytical, mathematical, and algorithmic reasoning frameworks.",
      "Active participant in technical coordinates and campus technology clubs.",
    ],
  },
];

export default function Experience() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 overflow-hidden bg-[#030712]"
    >
      {/* Glow effect at bottom right */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] glow-blob-blue filter blur-[100px] opacity-15 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-accent-cyan text-sm font-semibold tracking-widest uppercase mb-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            My Journey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Work{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-purple">
              Experience
            </span>{" "}
            & Education
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative mt-12 md:mt-20">
          {/* Vertical Timeline Central Line (Desktop) / Left Line (Mobile) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-zinc-800 -translate-x-[1px]" />

          {/* Active Glowing Line Segment matching scrolling or hover */}
          <motion.div
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-accent-cyan to-accent-purple -translate-x-[1px] shadow-[0_0_8px_rgba(6,182,212,0.6)]"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Timeline Nodes */}
          <div className="space-y-16 md:space-y-24">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              const isHovered = hoveredIdx === idx;

              return (
                <div
                  key={exp.role + exp.company}
                  className={`relative flex flex-col md:flex-row items-stretch ${isEven ? "md:flex-row-reverse" : ""
                    }`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {/* Timeline Badge Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 z-20 flex items-center justify-center">
                    <motion.div
                      className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${isHovered
                          ? "bg-zinc-950 border-accent-cyan shadow-[0_0_12px_rgba(6,182,212,0.8)]"
                          : "bg-zinc-900 border-zinc-700"
                        }`}
                      animate={{ scale: isHovered ? 1.15 : 1 }}
                    >
                      {exp.type === "Education" ? (
                        <GraduationCap
                          className={`w-4.5 h-4.5 ${isHovered ? "text-accent-cyan" : "text-zinc-500"}`}
                        />
                      ) : (
                        <Briefcase
                          className={`w-4.5 h-4.5 ${isHovered ? "text-accent-cyan" : "text-zinc-500"}`}
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Left Side (Desktop: Empty or matching spacer, Mobile: hidden) */}
                  <div className="hidden md:block w-1/2" />

                  {/* Right Side (Desktop: Card layout, Mobile: card padded from timeline line) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-16 pr-0">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`relative p-6 md:p-8 rounded-3xl glass-panel border-white/5 hover:border-white/10 transition-all duration-300 cursor-default bg-zinc-900/30 overflow-hidden ${isHovered
                          ? "shadow-2xl shadow-accent-cyan/5 border-accent-cyan/20 bg-zinc-900/50"
                          : ""
                        }`}
                    >
                      {/* Sub-glow behind card */}
                      <div className="absolute -inset-px bg-gradient-to-tr from-accent-purple/10 to-accent-cyan/10 opacity-0 group-hover:opacity-100 blur-md transition-opacity pointer-events-none -z-10" />

                      {/* Header Info */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <span
                          className={`text-[10px] tracking-widest font-black uppercase px-3 py-1 rounded-full border ${exp.type === "Education"
                              ? "bg-accent-purple/10 text-accent-purple border-accent-purple/20"
                              : exp.type === "Internship"
                                ? "bg-amber-400/10 text-amber-400 border-amber-400/20"
                                : "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20"
                            }`}
                        >
                          {exp.type}
                        </span>

                        <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-medium">
                          <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <h3 className="text-xl md:text-2xl font-black text-white mb-1 leading-snug group-hover:text-accent-cyan transition-colors">
                        {exp.role}
                      </h3>
                      <h4 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-1">
                        {exp.company}
                      </h4>

                      {/* Bullet details */}
                      <ul className="space-y-3 text-sm text-zinc-400 leading-relaxed">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <ChevronRight className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Location marker */}
                      <div className="flex items-center gap-1.5 mt-6 pt-4 border-t border-white/5 text-zinc-500 text-xs font-medium">
                        <MapPin className="w-3.5 h-3.5 text-accent-purple" />
                        <span>{exp.location}</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
