"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Code2,
  Database,
  ShieldAlert,
  Cpu,
  ShoppingBag,
  GraduationCap,
  Utensils,
  Truck,
  Car,
} from "lucide-react";

interface ProjectItem {
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  features: string[];
  gradient: string; // Tailwind gradient classes
  icon: React.ReactNode;
  githubUrl?: string;
  liveUrl?: string;
  image: string;
}

const projects: ProjectItem[] = [
  {
    title: "Deeniyat ERP + LMS",
    description:
      "Integrated Enterprise Resource Planning and Learning Management System for educational institutions.",
    longDescription:
      "A comprehensive ERP and LMS platform built for educational institutions to manage academics, student records, attendance, coursework, and administrative workflows with role-based access.",
    tags: [
      "PostgreSQL",
      "Express.js",
      "React.js",
      "Node.js",
      "Redux",
      "JWT Auth",
    ],
    features: [
      "Unified ERP and LMS modules for student management, coursework, and academic tracking.",
      "Secure role-based authentication and session handling powered by JWT tokens.",
      "Centralized state management with Redux and relational data modeling in PostgreSQL.",
    ],
    gradient: "from-[#06b6d4] to-[#3b82f6]",
    icon: <GraduationCap className="w-8 h-8 text-white" />,
    image: "/deeniyat.jpg",
    liveUrl: "https://deeniyat-dev.technoalliance.ae/"
  },
  {
    title: "VKL Logistics & Transportation Management",
    description:
      "End-to-end fleet, shipment, and transportation management platform.",
    longDescription:
      "A full-stack logistics and transportation management system designed to coordinate fleet operations, shipment tracking, dispatch scheduling, and operational reporting.",
    tags: [
      "PostgreSQL",
      "Express.js",
      "React.js",
      "Node.js",
      "Redux",
      "JWT Auth",
    ],
    features: [
      "Fleet dispatch, route scheduling, and shipment status tracking workflows.",
      "Relational PostgreSQL backend for reliable trip, vehicle, and operational records.",
      "Protected multi-role dashboards using JWT authentication and Redux state management.",
    ],
    gradient: "from-[#10b981] to-[#0891b2]",
    icon: <Truck className="w-8 h-8 text-white" />,
    liveUrl: "https://vkl-beta.technoalliance.ae/",
    image: "/vkl.jpg",
  },
  {
    title: "Motus Ride",
    description:
      "Event management and guest travel coordination platform.",
    longDescription:
      "An event management and guest travel platform built to streamline attendee transit, vehicle assignments, and itinerary scheduling for corporate and large-scale events.",
    tags: [
      "PostgreSQL",
      "Express.js",
      "React.js",
      "Node.js",
      "Redux",
      "JWT Auth",
    ],
    features: [
      "End-to-end guest travel scheduling, pickup/drop-off coordination, and event logistics.",
      "Predictable client-side state synchronization with Redux across booking and dispatch views.",
      "Secure API endpoints backed by PostgreSQL and JWT token authentication.",
    ],
    gradient: "from-[#8b5cf6] to-[#ec4899]",
    liveUrl: "https://motus-ride.technoalliance.ae/",
    icon: <Car className="w-8 h-8 text-white" />,
    image: "/motus.jpg",
  },
  {
    title: "Intermine Solutions",
    description:
      "Crypto Mining Management System with real-time analytics dashboards.",
    longDescription:
      "A full-stack crypto mining platform featuring comprehensive admin & client dashboards. Built optimized MongoDB pipelines for mining telemetry and synced data securely across multiple independent nodes.",
    tags: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "API Key Auth",
      "React Query",
    ],
    features: [
      "Real-time analytics reducing telemetry query time by 30% via Aggregation Pipelines.",
      "Secure backend-to-backend data syncing using API Key authentication.",
      "Consistency mapping via Serial Numbers and Location identifiers.",
    ],
    gradient: "from-[#2563eb] to-[#0891b2]", // Blue to Cyan
    icon: <Cpu className="w-8 h-8 text-white" />,
    liveUrl: "https://adminapp.intermine-solutions.de/",
    image: "/intermine.jpg",
  },
  {
    title: "Dahab Miners Software, Website, MiningApp",
    description: "Scalable E-commerce and Virtual Crypto Mining Platform.",
    longDescription:
      "An e-commerce and crypto mining portal allowing users to purchase virtual miners, track performance, and process payout rewards using database transaction-safe scripts.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Transactions",
      "API Validation",
    ],
    features: [
      "Atomic transactional database operations ensuring 100% wallet and ledger integrity.",
      "Cross-platform status synchronization with validation layers.",
      "Status tracking of miner health, locations, and operational telemetry.",
    ],
    gradient: "from-[#a855f7] to-[#ec4899]", // Purple to Pink
    icon: <Database className="w-8 h-8 text-white" />,
    liveUrl: "https://dahabminers.com/",
    image: "/dahab.jpg",
  },
  {
    title: "HandCar",
    description: "Automotive Car Services Platform based in the UAE.",
    longDescription:
      "Multi-role workflow dashboard (Admin, Vendor, User) managing automotive service bookings, schedules, and live order tracking statuses across the UAE.",
    tags: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "REST APIs"],
    features: [
      "Automated order booking pipelines with state-driven statuses.",
      "Interactive map overlays and real-time vendor dispatch.",
      "Custom role dashboards with unique telemetry feeds.",
    ],
    gradient: "from-[#10b981] to-[#06b6d4]", // Emerald to Cyan
    icon: <Code2 className="w-8 h-8 text-white" />,
    liveUrl: "https://handcar.ae/",
    image: "/handcar.jpg",
  },
  {
    title: "Syssense",
    description: "Enterprise Worker and Workforce Management System.",
    longDescription:
      "A secure worker logistics tracking portal. Implemented hierarchical Role-Based Access Control (RBAC) to delegate permissions across multiple organization tiers.",
    tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "RBAC Security"],
    features: [
      "Role-Based Access Control protecting enterprise modules with structural middleware.",
      "Scalable backend logistics architecture handling multiple site organizations.",
      "Real-time employee shift scheduling and check-in metrics.",
    ],
    gradient: "from-[#f59e0b] to-[#ef4444]", // Amber to Red
    icon: <ShieldAlert className="w-8 h-8 text-white" />,
    githubUrl: "https://github.com/mohammadShafi97",
    image: "/syssense.jpg",
  },
  {
    title: "Zaahi Designs",
    description:
      "Modern e-commerce website with Razorpay checkout and an admin dashboard.",
    longDescription:
      "A MERN-based ecommerce experience for showcasing products, handling secure payments via Razorpay, and managing orders through a dedicated admin panel.",
    tags: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Razorpay",
      "Admin Panel",
    ],
    features: [
      "Secure online checkout with Razorpay integration.",
      "Dedicated admin panel for inventory, orders, and content updates.",
      "Responsive storefront built for a smooth customer shopping experience.",
    ],
    gradient: "from-[#ec4899] to-[#f59e0b]", // Pink to Amber
    icon: <ShoppingBag className="w-8 h-8 text-white" />,
    liveUrl: "http://zaahidesigns.com/",
    image: "/zaahi.jpg",
  },
  {
    title: "Bemax Public School",
    description:
      "Informative school website for admissions, academics, and parent communication.",
    longDescription:
      "A polished school website designed to present academic information, events, notices, and admissions clearly for parents, students, and prospective families.",
    tags: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Responsive UI",
      "Content Pages",
    ],
    features: [
      "Clean multi-page experience for school information and communication.",
      "Easy-to-manage content sections for notices, events, and admissions.",
      "Responsive layout tailored for desktop and mobile users.",
    ],
    gradient: "from-[#14b8a6] to-[#6366f1]", // Teal to Indigo
    icon: <GraduationCap className="w-8 h-8 text-white" />,
    liveUrl: "https://bemaxpublicschool.com/",
    image: "/bemax.jpg",
  },
  {
    title: "Beryan Co.",
    description:
      "A premium portfolio and online ordering website for a biryani restaurant.",
    longDescription:
      "A visually rich restaurant landing page and digital menu featuring fluid micro-interactions, an interactive table booking system, and dynamic ordering state management.",
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "State Management",
      "Responsive UI",
    ],
    features: [
      "Interactive digital menu with category filtering and dynamic pricing calculation.",
      "Custom table reservation form with real-time slot availability validation.",
      "High-performance asset optimization for fast loading speeds and smooth scrolling animations.",
    ],
    gradient: "from-[#ea580c] to-[#b91c1c]", // Warm Orange to Deep Red (Spicy Biryani vibes)
    icon: <Utensils className="w-8 h-8 text-white" />,
    liveUrl: "https://beryanco.netlify.app",
    image: "/beryanco.jpg",
  },
];

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 overflow-hidden bg-[#030712]"
    >
      {/* Background decoration grid */}
      <div className="absolute top-[20%] left-0 w-full h-[500px] grid-bg opacity-[0.015] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center md:justify-start gap-2 text-accent-cyan text-sm font-semibold tracking-widest uppercase mb-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              Selected Portfolio
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-3xl md:text-5xl font-black text-white"
            >
              Production-Grade{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-purple">
                Applications
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-zinc-500 text-sm max-w-sm text-center md:text-left"
          >
            A collection of full-stack ecosystems, highlighting custom api
            protocols, payment networks, and transactional safety.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.8, ease: "easeOut" }}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              className="group relative rounded-3xl glass-panel border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden flex flex-col h-full bg-zinc-950/20 shadow-2xl"
            >
              {/* Top Half: Graphic Visual Placeholder */}
              <div className="relative h-60 md:h-72 overflow-hidden bg-zinc-900 flex items-center justify-center">
                {/* Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-105"
                />

                {/* Dynamic zooming background gradient pattern */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-35 transition-all duration-750 group-hover:scale-108 mix-blend-overlay`}
                />

                {/* Floating grid pattern within visual */}
                <div className="absolute inset-0 grid-bg opacity-30 group-hover:scale-105 transition-transform duration-750" />

                {/* TECH STACK OVERLAY TEXT */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 z-20">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] uppercase font-bold tracking-widest text-white/90 bg-black/65 px-2.5 py-1 rounded-md border border-white/10 backdrop-blur-sm shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Half: Details */}
              <div className="p-6 md:p-8 flex flex-col flex-grow bg-zinc-900/30">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-black text-white group-hover:text-accent-cyan transition-colors">
                    {project.title}
                  </h3>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-white/2 hover:bg-white/8 border border-white/5 hover:border-white/15 text-zinc-400 hover:text-white transition-all"
                        aria-label="GitHub Link"
                      >
                        <svg
                          className="w-4.5 h-4.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-white/2 hover:bg-white/8 border border-white/5 hover:border-white/15 text-zinc-400 hover:text-white transition-all"
                        aria-label="Live Link"
                      >
                        <ExternalLink className="w-4.5 h-4.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {project.longDescription}
                </p>

                {/* Key Achievements/Features Checklist */}
                <div className="mt-auto space-y-2.5 pt-4 border-t border-white/5">
                  <h4 className="text-[10px] tracking-widest font-black uppercase text-zinc-500 mb-2">
                    Key Highlights
                  </h4>
                  {project.features.map((feature, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-start gap-2.5 text-xs text-zinc-400 leading-snug"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0 mt-1.5" />
                      <span>{feature}</span>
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
