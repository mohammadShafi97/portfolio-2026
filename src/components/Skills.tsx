"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code, Server, Database, Settings } from "lucide-react";

interface Skill {
  name: string;
  level: string; // Basic / Intermediate / Advanced / Expert
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string; // cyan, purple, blue, emerald
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: <Code className="w-6 h-6" />,
    color: "from-accent-cyan to-blue-500",
    skills: [
      { name: "JavaScript (ES6+)", level: "Expert" },
      { name: "TypeScript", level: "Advanced" },
      { name: "React.js", level: "Expert" },
      { name: "Next.js", level: "Advanced" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Redux Toolkit", level: "Advanced" },
      { name: "React Query", level: "Advanced" },
    ],
  },
  {
    title: "Backend Development",
    icon: <Server className="w-6 h-6" />,
    color: "from-accent-purple to-pink-500",
    skills: [
      { name: "Node.js", level: "Expert" },
      { name: "Express.js", level: "Expert" },
      { name: "REST APIs", level: "Expert" },
      { name: "Python", level: "Intermediate" },
      { name: "Nest JS", level: "Advanced" },
      { name: "Socket IO", level: "Advanced" },
      { name: "JWT, OAuth", level: "Advanced" },
    ],
  },
  {
    title: "Database Management",
    icon: <Database className="w-6 h-6" />,
    color: "from-blue-500 to-indigo-600",
    skills: [
      { name: "MongoDB", level: "Expert" },
      { name: "Mongoose ODM", level: "Expert" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "Aggregation Pipelines", level: "Advanced" },
      { name: "Database Transactions", level: "Advanced" },
      { name: "SQL", level: "Advanced" },
      { name: "Supabase/Prisma", level: "Advanced" },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: <Settings className="w-6 h-6" />,
    color: "from-emerald-400 to-accent-cyan",
    skills: [
      { name: "Git & GitHub", level: "Advanced" },
      { name: "GitHub Actions (CI/CD)", level: "Intermediate" },
      { name: "AWS", level: "Intermediate" },
      { name: "Postman", level: "Expert" },
      { name: "Docker", level: "Advanced" },
      { name: "Agentic Engineering", level: "Advanced" },
      { name: "Claude Code / Gemini / Codex Agents", level: "Advanced" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden bg-[#030712]">
      {/* Background radial overlays */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-accent-purple/5 to-transparent filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-accent-purple text-sm font-semibold tracking-widest uppercase mb-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />
            Skills Toolkit
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Technical <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-purple">Capabilities</span> & Frameworks
          </motion.h2>
        </div>

        {/* Skill Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="relative group rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-transparent hover:from-white/20 transition-all duration-500 shadow-xl"
            >
              {/* Backglow layer on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-zinc-900 to-zinc-950 -z-10" />

              {/* Glowing corner glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-tr from-accent-purple/0 via-transparent to-accent-cyan/0 group-hover:from-accent-purple/10 group-hover:to-accent-cyan/15 opacity-0 group-hover:opacity-100 blur-sm transition-all duration-500 -z-10" />

              <div className="bg-[#0b0f19]/80 rounded-[23px] p-6 md:p-8 h-full backdrop-blur-md">

                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${category.color} text-white shadow-lg shadow-black/40`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-white">{category.title}</h3>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/2 border border-white/5 hover:border-white/15 transition-all duration-300 group/item"
                    >
                      <span className="text-sm font-medium text-zinc-300 group-hover/item:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 bg-zinc-900 px-2.5 py-1 rounded-md border border-white/5 group-hover/item:text-accent-cyan group-hover/item:border-accent-cyan/25 transition-all duration-300">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
