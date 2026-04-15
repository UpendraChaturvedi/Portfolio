import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const LiveStats = () => {
  const [githubData, setGithubData] = useState({ repos: 0, followers: 0 });
  const [leetcodeData, setLeetcodeData] = useState({
    totalSolved: 0,
    easy: 0,
    medium: 0,
    hard: 0,
  });

  const [ghLoading, setGhLoading] = useState(true);
  const [lcLoading, setLcLoading] = useState(true);

  const [ghError, setGhError] = useState(null);
  const [lcError, setLcError] = useState(null);

  useEffect(() => {
    // 1. Fetch GitHub Stats
    const fetchGitHub = async () => {
      try {
        const res = await fetch(
          "https://api.github.com/users/UpendraChaturvedi"
        );
        if (!res.ok) throw new Error("Rate limited or not found");
        const data = await res.json();
        setGithubData({ repos: data.public_repos, followers: data.followers });
      } catch (err) {
        setGhError("Stats unavailable");
      } finally {
        setGhLoading(false);
      }
    };

    // 2. Fetch LeetCode Stats (Upgraded to Alfa API)
    const fetchLeetCode = async () => {
      try {
        // Appended /solved to get the specific difficulty counts directly
        const res = await fetch(
          "https://alfa-leetcode-api.onrender.com/UpendraChaturvedi/solved"
        );

        if (!res.ok) throw new Error("API not responding");
        const data = await res.json();

        // The Alfa API returns data in this specific structure
        if (data && data.solvedProblem !== undefined) {
          setLeetcodeData({
            totalSolved: data.solvedProblem,
            easy: data.easySolved,
            medium: data.mediumSolved,
            hard: data.hardSolved,
          });
        } else {
          throw new Error("Invalid data format");
        }
      } catch (err) {
        setLcError("API unavailable");
      } finally {
        setLcLoading(false);
      }
    };

    fetchGitHub();
    fetchLeetCode();
  }, []);

  return (
    <section className="py-12 relative z-10">
      <div className="grid md:grid-cols-2 gap-6">
        {/* GitHub Live Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:bg-white/[0.04] transition-all"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <FaGithub className="text-3xl text-white" />
              <h3 className="text-xl font-bold text-slate-200">GitHub</h3>
            </div>
            {ghLoading ? (
              <span className="text-xs font-mono text-emerald-400 animate-pulse">
                Fetching...
              </span>
            ) : ghError ? (
              <span className="text-xs font-mono text-red-400">{ghError}</span>
            ) : (
              <span className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                Live
              </span>
            )}
          </div>

          <div className="flex justify-around text-center">
            <div>
              <p className="text-4xl font-extrabold text-white">
                {githubData.repos}
              </p>
              <p className="text-sm text-slate-400 font-mono mt-1">
                Repositories
              </p>
            </div>
            <div className="w-[1px] bg-white/10"></div>
            <div>
              <p className="text-4xl font-extrabold text-white">
                {githubData.followers}
              </p>
              <p className="text-sm text-slate-400 font-mono mt-1">Followers</p>
            </div>
          </div>
        </motion.div>

        {/* LeetCode Live Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:bg-white/[0.04] transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <SiLeetcode className="text-3xl text-yellow-500" />
              <h3 className="text-xl font-bold text-slate-200">LeetCode</h3>
            </div>
            {lcLoading ? (
              <span className="text-xs font-mono text-yellow-500 animate-pulse">
                Fetching...
              </span>
            ) : lcError ? (
              <span className="text-xs font-mono text-red-400">{lcError}</span>
            ) : (
              <span className="text-xs font-mono text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded-md">
                Live
              </span>
            )}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-4xl font-extrabold text-white">
                {leetcodeData.totalSolved}
              </p>
              <p className="text-sm text-slate-400 font-mono mt-1">
                Total Solved
              </p>
            </div>

            {/* Easy/Medium/Hard Badges */}
            <div className="flex gap-2">
              <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl text-center">
                <p className="text-xs text-slate-400 mb-1">Easy</p>
                <p className="text-lg font-bold text-emerald-400">
                  {leetcodeData.easy}
                </p>
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500/20 px-3 py-2 rounded-xl text-center">
                <p className="text-xs text-slate-400 mb-1">Medium</p>
                <p className="text-lg font-bold text-yellow-400">
                  {leetcodeData.medium}
                </p>
              </div>
              <div className="bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-xl text-center">
                <p className="text-xs text-slate-400 mb-1">Hard</p>
                <p className="text-lg font-bold text-red-400">
                  {leetcodeData.hard}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveStats;
