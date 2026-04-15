import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "Braj Darshan Smart Tourism",
    tech: ["React.js", "Node.js", "MongoDB", "JWT"],
    desc: "A full-stack web application for the Braj region, streamlining spiritual tourism. Features intelligent route optimization and secure Role-Based Access Control.",
    image:
      "https://images.unsplash.com/photo-1707938328097-4d3a7c8e46f9?q=80&w=735&auto=format&fit=crop",
    github: "https://github.com/UpendraChaturvedi",
    live: "https://braj-darshan.vercel.app/",
  },
  {
    title: "Realtime Chat Application",
    tech: ["React.js", "Node.js", "Socket.io", "Tailwind CSS"],
    desc: "A responsive chat application enabling instant messaging using WebSockets. Implemented live typing indicators, dynamic message updates, and a gorgeous UI.",
    image:
      "https://images.unsplash.com/photo-1633354931133-27ac1ee5d853?q=80&w=880&auto=format&fit=crop",
    github: "https://github.com/UpendraChaturvedi/chatapp",
    live: null,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
          Featured Work
        </h2>
        <div className="h-[1px] bg-gradient-to-r from-emerald-500/50 to-transparent w-full max-w-xs ml-6"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -8 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl bg-white/[0.02] backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:border-emerald-500/30 transition-all duration-500"
          >
            {/* FIXED IMAGE CONTAINER: Added aspect-video and removed padding */}
            <div className="relative w-full aspect-video overflow-hidden border-b border-white/10">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050b14]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none"></div>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-grow">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
                {project.title}
              </h3>
              <p className="text-slate-400 mb-6 text-sm sm:text-base leading-relaxed font-light flex-grow">
                {project.desc}
              </p>

              <ul className="flex flex-wrap gap-2 font-mono text-xs text-emerald-400 mb-8">
                {project.tech.map((tech, i) => (
                  <li
                    key={i}
                    className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 mt-auto">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-emerald-500 text-[#050b14] hover:bg-emerald-400 px-5 py-2.5 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                  >
                    <FiExternalLink className="text-xl" /> Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-slate-300 hover:text-white bg-white/5 border border-white/10 px-5 py-2.5 rounded-xl transition-all font-medium"
                  >
                    <FiGithub className="text-xl" /> Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
