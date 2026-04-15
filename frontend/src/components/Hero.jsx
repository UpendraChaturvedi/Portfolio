import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGeeksforgeeks, SiLeetcode } from "react-icons/si";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-start pt-20 overflow-hidden"
    >
      {/* Glowing Background Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/20 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-3 z-10"
      >
        <p className="text-emerald-400 font-mono text-lg tracking-wide">
          Hi, my name is
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight pb-2">
          Upendra Babu Chaturvedi.
        </h1>
        <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500 pb-2">
          I build dynamic web experiences.
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-slate-300 max-w-2xl text-xl mt-8 mb-12 leading-relaxed z-10 backdrop-blur-sm"
      >
        I am a B.Tech Computer Science student specializing in the MERN stack. I
        turn complex problems into beautiful, high-performance, and scalable web
        applications.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="flex gap-8 text-3xl text-slate-300 z-10"
      >
        <a
          href="https://www.linkedin.com/in/upendra-chaturvedi-3753512b5/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-500 hover:scale-125 transition-all duration-300 shadow-blue-500/50 drop-shadow-lg"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/UpendraChaturvedi"
          target="_blank"
          rel="noreferrer"
          className="hover:text-white hover:scale-125 transition-all duration-300 drop-shadow-lg"
        >
          <FaGithub />
        </a>
        <a
          href="https://leetcode.com/u/UpendraChaturvedi/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-yellow-500 hover:scale-125 transition-all duration-300 drop-shadow-lg"
        >
          <SiLeetcode />
        </a>
        <a
          href="https://www.geeksforgeeks.org/profile/upendrachat1rn8?tab=activity"
          target="_blank"
          rel="noreferrer"
          className="hover:text-green-500 hover:scale-125 transition-all duration-300 drop-shadow-lg"
        >
          <SiGeeksforgeeks />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
