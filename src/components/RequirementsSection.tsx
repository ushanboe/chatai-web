"use client";

import { motion } from "framer-motion";
import { Smartphone, HardDrive, Cpu, AlertTriangle } from "lucide-react";

const specs = [
    { platform: "Android", minOS: "Android 10+", minRAM: "4 GB", storage: "500 MB" },
];

export default function RequirementsSection() {
  return (
    <section id="requirements" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f73b3b] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#f73b3b] bg-[#f73b3b]/5 mb-6">
            <span className="text-[#f73b3b] text-xs font-bold uppercase tracking-wider">System Requirements</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            WHAT YOU <span className="text-[#f73b3b]">NEED</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Minimum device specifications to run this app and its AI features.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-8 mb-16">
          {specs.map((spec, i) => (
            <motion.div
              key={spec.platform}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-white/5 border-2 border-white/10 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Smartphone className="w-6 h-6 text-[#f73b3b]" />
                <h3 className="text-xl font-black text-white">{spec.platform}</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Cpu className="w-4 h-4 text-white/40 shrink-0" />
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wide">Min OS</p>
                    <p className="text-white text-sm font-medium">{spec.minOS}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <HardDrive className="w-4 h-4 text-white/40 shrink-0" />
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wide">Min RAM</p>
                    <p className="text-white text-sm font-medium">{spec.minRAM}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <HardDrive className="w-4 h-4 text-white/40 shrink-0" />
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wide">Storage</p>
                    <p className="text-white text-sm font-medium">{spec.storage}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-amber-500/5 border-2 border-amber-500/20 p-8"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
            <div>
              <h3 className="text-amber-400 font-bold text-lg mb-2">AI Content Disclaimer</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                ChatAI uses cloud API-based AI models to generate text, images, and other content; outputs may contain inaccuracies, errors, or outdated information and should not be treated as professional, medical, legal, or financial advice. Always verify important information from authoritative and qualified sources before acting on it. The developers of ChatAI are not responsible for any decisions made or actions taken based on AI-generated content produced by the app.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
