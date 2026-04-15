import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    items: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Web Technologies",
    items: ["HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  { title: "Frameworks & Libs", items: ["React.js", "Node.js", "Express.js"] },
  { title: "Databases", items: ["MySQL", "MongoDB"] },
  { title: "Developer Tools", items: ["Git", "GitHub", "VS Code"] },
  {
    title: "Core CS Fundamentals",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
          Technical Arsenal
        </h2>
        <div className="h-[1px] bg-gradient-to-r from-emerald-500/50 to-transparent w-full max-w-xs ml-6"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] hover:bg-white/[0.04] hover:border-emerald-500/30 transition-all duration-300"
          >
            <h3 className="text-xl font-bold text-white mb-4 tracking-wide">
              {category.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {category.items.map((item, i) => (
                <li
                  key={i}
                  className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-mono px-3 py-1.5 rounded-lg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
