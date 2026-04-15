const About = () => {
  const skills = [
    "JavaScript (ES6+)",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Java",
    "Python",
    "Tailwind CSS",
  ];

  return (
    <section id="about" className="py-24">
      <div className="flex items-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-200">
          About Me
        </h2>
        <div className="h-[1px] bg-slate-700 w-64 ml-6"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 text-slate-400 text-lg leading-relaxed">
        <div>
          <p className="mb-4">
            Hello! My name is Upendra and I enjoy creating things that live on
            the internet. My interest in web development evolved alongside my
            passion for competitive programming, allowing me to build
            applications that are not only visually appealing but also highly
            optimized.
          </p>
          <p className="mb-6">
            I am currently pursuing my Bachelor of Technology in Computer
            Science and Engineering, maintaining a strong focus on Data
            Structures, Algorithms, and full-stack development.
          </p>
          <ul className="grid grid-cols-2 gap-2 font-mono text-sm text-emerald-400">
            {skills.map((skill, i) => (
              <li key={i}>▹ {skill}</li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-6">
            Key Achievements
          </h3>
          <ul className="space-y-4 text-base">
            <li className="flex items-start">
              <span className="text-emerald-400 mr-3 mt-1">▹</span>
              Solved 800+ problems on LeetCode (Rating: 1700+) and 300+ on
              GeeksforGeeks.
            </li>
            <li className="flex items-start">
              <span className="text-emerald-400 mr-3 mt-1">▹</span>
              Secured 3rd place among 3000+ participants in a highly competitive
              university hackathon.
            </li>
            <li className="flex items-start">
              <span className="text-emerald-400 mr-3 mt-1">▹</span>
              Ranked among the Top 23 software teams in the internal Smart India
              Hackathon (SIH).
            </li>
            <li className="flex items-start">
              <span className="text-emerald-400 mr-3 mt-1">▹</span>
              Completed Python & Machine Learning Certification from Coding
              Blocks.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
