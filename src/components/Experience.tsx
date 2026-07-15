"use client";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Senior Fullstack GenAI Developer",
    company: "Accenture",
    period: "2022 – Present",
    points: [
      "Leading GenAI integration across multiple enterprise projects",
      "Architecting RAG pipelines and LLM-powered applications",
      "Mentoring junior developers and conducting code reviews",
      "Driving adoption of Next.js and modern frontend practices",
    ],
  },
  {
    role: "Fullstack Developer",
    company: "Accenture",
    period: "2020 – 2022",
    points: [
      "Built scalable React/Next.js applications for global clients",
      "Designed and implemented RESTful APIs and microservices",
      "Managed end-to-end delivery of 3+ concurrent projects",
      "Implemented CI/CD pipelines and cloud deployments on AWS",
    ],
  },
  {
    role: "Software Engineer",
    company: "Accenture",
    period: "2018 – 2020",
    points: [
      "Developed responsive web applications using React and Node.js",
      "Collaborated with cross-functional teams in Agile environment",
      "Optimized application performance and reduced load times by 40%",
      "Contributed to component library and design system",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
      >
        Experience
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "4rem" }}
        viewport={{ once: true }}
        className="h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12 rounded-full"
      />
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 to-purple-500" />
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.period}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`relative mb-12 pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"}`}
          >
            <div className="absolute left-2.5 md:left-auto md:right-auto top-2 w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 md:hidden" />
            <div className={`hidden md:block absolute top-2 w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 ${i % 2 === 0 ? "right-[-6px]" : "left-[-6px]"}`} />
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/30 transition-colors">
              <span className="text-cyan-400 text-sm font-mono">{exp.period}</span>
              <h3 className="text-white font-bold text-lg mt-1">{exp.role}</h3>
              <p className="text-purple-400 text-sm mb-3">{exp.company}</p>
              <ul className="space-y-2">
                {exp.points.map((point) => (
                  <li key={point} className="text-gray-400 text-sm flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">▹</span> {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
