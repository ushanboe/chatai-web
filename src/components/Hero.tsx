"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Globe, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, white 2px, white 4px)`, backgroundSize: '50px 50px' }} />
      </div>
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#f73b3b] opacity-10 blur-[120px] rounded-full" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 7 }} className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#f73b3b] bg-[#f73b3b]/5">
              <span className="w-2 h-2 bg-[#f73b3b] rounded-full animate-pulse" />
              <span className="text-[#f73b3b] text-xs font-bold uppercase tracking-wider">AI Chat &amp; Creation Suite</span>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 7.1 }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight">YOUR AI<br /><span className="text-[#f73b3b]">UNIVERSE,</span><br />ONE APP</h1>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 7.2 }} className="text-lg md:text-xl text-white/70 max-w-lg leading-relaxed">ChatAI is an Android app that combines personality-driven character roleplay with practical AI tools for writing, image generation, language learning, and more. Powered by cloud AI APIs, it brings together chat personas, smart summarization, web search, and creative assistance in a single platform. Whether you want to learn, create, or explore, ChatAI connects you to a full suite of AI-powered capabilities.</motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 7.3 }} className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10"><MessageCircle className="w-4 h-4 text-[#f73b3b]" /><span className="text-white text-sm font-medium">Character Chat</span></div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10"><Sparkles className="w-4 h-4 text-[#f73b3b]" /><span className="text-white text-sm font-medium">Image Generation</span></div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10"><Globe className="w-4 h-4 text-[#f73b3b]" /><span className="text-white text-sm font-medium">Language Tutor</span></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 7.4 }} className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#download" className="group flex items-center justify-center gap-3 bg-[#f73b3b] hover:bg-[#d42e2e] text-white px-8 py-5 font-bold text-lg transition-all hover:scale-[1.02]">GET CHATAI FREE<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 7.2 }} className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-64 bg-[#f73b3b]/10 border-2 border-[#f73b3b]/30 flex flex-col items-center justify-center gap-3">
                <div className="w-20 h-20 bg-[#f73b3b] flex items-center justify-center">
                  <span className="text-white text-2xl font-black tracking-tight">CA</span>
                </div>
                <span className="text-white text-xl font-black tracking-widest uppercase">ChatAI</span>
              </div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 7.5 }} className="absolute -top-5 -right-5 bg-black border-2 border-[#f73b3b] px-4 py-3 flex flex-col items-center min-w-[90px]">
                <span className="text-[#f73b3b] text-2xl font-black leading-none">9</span>
                <span className="text-white/60 text-[10px] font-bold uppercase tracking-wider text-center mt-1">AI TOOLS BUILT IN</span>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 7.6 }} className="absolute -bottom-5 -left-5 bg-black border-2 border-[#f73b3b] px-4 py-3 flex flex-col items-center min-w-[90px]">
                <span className="text-[#f73b3b] text-2xl font-black leading-none">Android</span>
                <span className="text-white/60 text-[10px] font-bold uppercase tracking-wider text-center mt-1">PLATFORM</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}