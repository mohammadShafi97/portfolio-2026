"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquareCode } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSending(true);

    // Format the WhatsApp message text
    const textMessage = `Hello Shafi,

My name is ${formData.name}.
My email is: ${formData.email}.
Subject: ${formData.subject}

Message:
${formData.message}`;

    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/918921519852?text=${encodedText}`;

    // Small delay to simulate sending animation
    setTimeout(() => {
      setIsSending(false);
      window.open(whatsappUrl, "_blank");
    }, 800);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-[#030712]">
      {/* Background purple glow overlay */}
      <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] glow-blob-purple filter blur-[100px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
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
            Connect With Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Let's Make Something <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-purple">Exceptional</span>
          </motion.h2>
        </div>

        {/* Form & Info Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left Column: Direct Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between p-8 md:p-10 rounded-3xl glass-panel border-white/5 bg-zinc-900/10 shadow-2xl relative overflow-hidden"
          >
            {/* Background design accents */}
            <div className="absolute -right-20 -bottom-20 w-60 h-60 glow-blob-cyan filter blur-[80px] opacity-25" />

            <div className="space-y-10 relative z-10">
              
              <div>
                <h3 className="text-2xl font-black text-white mb-2">Contact Details</h3>
                <p className="text-sm text-zinc-500">Reach out directly via email, phone, or standard socials.</p>
              </div>

              {/* Info grid */}
              <div className="space-y-6">
                
                {/* Email */}
                <a 
                  href="mailto:shafishahuldq@gmail.com"
                  className="flex items-center gap-4 group/link hover:translate-x-1 transition-transform"
                >
                  <div className="p-3.5 rounded-2xl bg-white/2 border border-white/5 group-hover/link:border-accent-cyan/30 text-zinc-400 group-hover/link:text-accent-cyan transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-0.5">Email Me</h4>
                    <p className="text-sm font-semibold text-zinc-300 group-hover/link:text-white transition-colors">shafishahuldq@gmail.com</p>
                  </div>
                </a>

                {/* Phone */}
                <a 
                  href="tel:+918921519852"
                  className="flex items-center gap-4 group/link hover:translate-x-1 transition-transform"
                >
                  <div className="p-3.5 rounded-2xl bg-white/2 border border-white/5 group-hover/link:border-accent-cyan/30 text-zinc-400 group-hover/link:text-accent-cyan transition-all duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-0.5">Call Me</h4>
                    <p className="text-sm font-semibold text-zinc-300 group-hover/link:text-white transition-colors">+91 8921519852</p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4">
                  <div className="p-3.5 rounded-2xl bg-white/2 border border-white/5 text-zinc-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-0.5">Location</h4>
                    <p className="text-sm font-semibold text-zinc-300">Kollam, Kerala, India</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 pt-8 border-t border-white/5 relative z-10">
              <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4 font-bold">Follow My Projects</h4>
              
              <div className="flex items-center gap-4">
                
                {/* LinkedIn */}
                <a 
                  href="https://www.linkedin.com/in/mohammed-shafi-5a6988201"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl bg-white/2 border border-white/5 hover:border-accent-cyan/30 text-zinc-400 hover:text-white transition-all duration-300 shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>

                {/* GitHub */}
                <a 
                  href="https://github.com/mohammadShafi97"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl bg-white/2 border border-white/5 hover:border-accent-cyan/30 text-zinc-400 hover:text-white transition-all duration-300 shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>

              </div>
            </div>

          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 p-8 md:p-10 rounded-3xl glass-panel border-white/5 bg-zinc-900/10 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Form Headline */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-accent-cyan/15 text-accent-cyan rounded-lg">
                  <MessageSquareCode className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Send WhatsApp Message</h3>
              </div>

              {/* Name field */}
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2">Your Name</label>
                <input 
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-xl bg-white/2 border ${
                    errors.name ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent-cyan/40"
                  } text-white text-sm outline-none transition-all duration-300`}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1.5">{errors.name}</p>}
              </div>

              {/* Email field */}
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2">Your Email</label>
                <input 
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="johndoe@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-white/2 border ${
                    errors.email ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent-cyan/40"
                  } text-white text-sm outline-none transition-all duration-300`}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
              </div>

              {/* Subject field */}
              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2">Subject</label>
                <input 
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Collaboration"
                  className={`w-full px-4 py-3 rounded-xl bg-white/2 border ${
                    errors.subject ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent-cyan/40"
                  } text-white text-sm outline-none transition-all duration-300`}
                />
                {errors.subject && <p className="text-xs text-red-500 mt-1.5">{errors.subject}</p>}
              </div>

              {/* Message field */}
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2">Message</label>
                <textarea 
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="I would love to discuss a project..."
                  className={`w-full px-4 py-3 rounded-xl bg-white/2 border ${
                    errors.message ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent-cyan/40"
                  } text-white text-sm outline-none transition-all duration-300 resize-none`}
                />
                {errors.message && <p className="text-xs text-red-500 mt-1.5">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSending}
                className="group relative w-full inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-semibold tracking-wider text-white rounded-xl bg-gradient-to-br from-accent-cyan to-accent-purple group-hover:from-accent-cyan group-hover:to-accent-purple hover:text-white focus:ring-2 focus:outline-none focus:ring-cyan-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-md shadow-accent-cyan/5"
              >
                <span className="relative w-full flex items-center justify-center gap-2 px-5 py-4 bg-zinc-950 rounded-xl transition-all ease-in duration-75 group-hover:bg-opacity-0">
                  {isSending ? "Redirecting..." : "Send Message"}
                  {!isSending && <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />}
                </span>
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
