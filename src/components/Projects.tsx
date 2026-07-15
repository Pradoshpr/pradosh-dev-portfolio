"use client";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "AI-Powered Knowledge Assistant",
    desc: "Enterprise RAG application using LangChain, OpenAI, and Pinecone for intelligent document Q&A with citation support.",
    tech: ["Next.js", "LangChain", "OpenAI", "Pinecone", "Python"],
    github: "#",
    live: "#",
  },
  {
    title: "Real-Time Analytics Dashboard",
    desc: "Scalable dashboard with real-time data visualization, WebSocket integration, and role-based access control.",
    tech: ["React", "Node.js", "PostgreSQL", "Redis", "D3.js"],
    github: "#",
    live: "#",
  },
  {
    title: "GenAI Content Platform",
    desc: "Multi-tenant content generation platform leveraging multiple LLMs with prompt management and A/B testing.",
    tech: ["Next.js", "FastAPI", "AWS", "Docker", "OpenAI"],
    github: "#",
    live: "#",
  },
  {
    title: "Microservices E-Commerce",
    desc: "Event-driven microservices architecture with payment integration, inventory management, and order processing.",
    tech: ["Node.js", "Kubernetes", "MongoDB", "RabbitMQ", "React"],
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
        >
          Projects
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "4rem" }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12 rounded-full"
        />
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/30 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-bold text-lg group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-3">
                  <a href={project.github} className="text-gray-400 hover:text-cyan-400 transition-colors">
                    <FaGithub size={18} />
                  </a>
                  <a href={project.live} className="text-gray-400 hover:text-cyan-400 transition-colors">
                    <FaExternalLinkAlt size={16} />
                  </a>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 bg-cyan-400/10 text-cyan-400 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
