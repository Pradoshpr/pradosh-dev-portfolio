"use client";
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
      >
        Get In Touch
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "4rem" }}
        viewport={{ once: true }}
        className="h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8 rounded-full"
      />
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-gray-400 text-center max-w-lg mx-auto mb-12"
      >
        I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of something amazing.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-6"
      >
        <a
          href="mailto:pradosh.ranjan.panda@gmail.com"
          className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all flex items-center gap-3"
        >
          <FaEnvelope /> Say Hello
        </a>
        <div className="flex gap-6 mt-4">
          <a href="https://github.com/Pradoshpr" target="_blank" className="text-gray-400 hover:text-cyan-400 transition-colors">
            <FaGithub size={28} />
          </a>
          <a href="https://linkedin.com/in/pradosh-ranjan-panda" target="_blank" className="text-gray-400 hover:text-cyan-400 transition-colors">
            <FaLinkedin size={28} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
