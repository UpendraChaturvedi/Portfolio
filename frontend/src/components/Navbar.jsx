import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center px-4"
    >
      {/* Intense Glass Effect: high blur, low opacity white background, distinct border */}
      <div className="w-full max-w-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] rounded-full px-6 sm:px-8 py-3 sm:py-4 flex justify-between items-center">
        <div className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500 cursor-pointer">
          UC.
        </div>

        {/* Hidden on very small mobile screens, visible on sm and up */}
        <ul className="hidden sm:flex gap-6 md:gap-8 text-slate-300 font-medium text-sm tracking-wide">
          <li>
            <a
              href="#home"
              className="hover:text-emerald-400 transition-colors"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-emerald-400 transition-colors"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="hover:text-emerald-400 transition-colors"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-emerald-400 transition-colors"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Menu Icon (Placeholder for functionality) */}
        <div className="sm:hidden text-slate-300 cursor-pointer">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            ></path>
          </svg>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
