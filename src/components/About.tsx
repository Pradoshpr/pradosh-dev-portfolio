"use client";
import { motion } from "framer-motion";
import { FaRobot, FaCode, FaProjectDiagram } from "react-icons/fa";

const highlights = [
  { icon: <FaCode size={28} />, title: "7+ Years", desc: "Professional Experience" },
  { icon: <FaRobot size={28} />, title: "GenAI", desc: "LLMs, RAG, AI Agents" },
  { icon: <FaProjectDiagram size={28} />, title: "10+", desc: "Projects Delivered" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
      >
        About Me
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "4rem" }}
        viewport={{ once: true }}
        className="h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12 rounded-full"
      />
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            I&apos;m a Fullstack GenAI Developer at <span className="text-cyan-400 font-semibold">Accenture</span> with 
            7+ years of experience building enterprise-grade web applications. I specialize in crafting 
            intelligent solutions using Next.js, React, Node.js, and cutting-edge AI technologies.
          </p>
          <p className="text-gray-400 leading-relaxed">
            I lead and manage multiple projects simultaneously, delivering scalable architectures 
            that integrate Generative AI capabilities — from LLM-powered chatbots to RAG pipelines 
            and AI-driven automation tools. Passionate about clean code, modern UI/UX, and pushing 
            the boundaries of what&apos;s possible with AI.
          </p>
        </motion.div>
        <div className="grid gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center gap-4 p-5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 transition-colors"
            >
              <div className="text-cyan-400">{item.icon}</div>
              <div>
                <h3 className="text-white font-bold text-lg">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
