"use client";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-black to-black" />
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-cyan-400 text-sm md:text-base font-mono mb-4"
        >
          Hello, I&apos;m
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-7xl font-bold text-white mb-4"
        >
          Pradosh Ranjan Panda
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-400 mb-8"
        >
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent font-semibold">
            Fullstack GenAI Developer
          </span>
          <span className="text-gray-500"> | </span>
          <span className="text-gray-300">7+ Years at Accenture</span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-gray-400 max-w-xl mx-auto mb-10 text-lg"
        >
          Building intelligent, scalable web applications powered by AI.
          Turning complex ideas into elegant digital experiences.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#contact"
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            Get In Touch
          </a>
          <a
            href="/resume.pdf"
            className="px-8 py-3 border border-cyan-400/50 rounded-full text-cyan-400 font-medium hover:bg-cyan-400/10 transition-all flex items-center gap-2"
          >
            <HiDownload /> Resume
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center gap-6 mt-10"
        >
          <a href="https://github.com/Pradoshpr" target="_blank" className="text-gray-400 hover:text-cyan-400 transition-colors">
            <FaGithub size={24} />
          </a>
          <a href="https://linkedin.com/in/pradosh-ranjan-panda" target="_blank" className="text-gray-400 hover:text-cyan-400 transition-colors">
            <FaLinkedin size={24} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
