import { motion } from "framer-motion";

const educationData = [
  {
    degree: "Bachelor of Technology in Computer Science & Engineering",
    institution: "GLA University, Mathura",
    timeline: "Aug 2023 - May 2027",
    score: "CPI: 8.69",
    status: "Currently Pursuing",
  },
  {
    degree: "Senior Secondary (Class XII)",
    institution: "Kanha Makhan Public School, Mathura",
    timeline: "Apr 2022 - Apr 2023",
    score: "Completed",
    status: "Graduated",
  },
  {
    degree: "Secondary (Class X)",
    institution: "Kanha Makhan Public School, Mathura",
    timeline: "Completed 2021",
    score: "Score: 97.4%",
    status: "Graduated",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
          Education History
        </h2>
        <div className="h-[1px] bg-gradient-to-r from-emerald-500/50 to-transparent w-full max-w-xs ml-6"></div>
      </motion.div>

      <div className="relative border-l border-emerald-500/30 ml-4 md:ml-6 space-y-12">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Glowing Timeline Dot */}
            <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] border-2 border-[#050b14]"></div>

            {/* Glossy Data Card */}
            <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] hover:bg-white/[0.04] hover:border-emerald-500/30 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  {edu.degree}
                </h3>
                <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs rounded-full whitespace-nowrap">
                  {edu.timeline}
                </span>
              </div>

              <h4 className="text-lg text-slate-300 mb-2 font-medium">
                {edu.institution}
              </h4>

              <div className="flex items-center gap-4 mt-6">
                <span className="text-emerald-300 font-mono text-sm bg-emerald-500/5 px-3 py-1.5 rounded-lg border border-emerald-500/10">
                  {edu.score}
                </span>
                <span className="text-slate-400 text-sm italic">
                  {edu.status}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
