import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  // 1. State to hold form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // 2. State for handling UI feedback
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 3. Handle input changes dynamically
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // 4. Submit logic to connect with the Backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("Sending...");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // Reset form on success
      } else {
        setStatus(data.error || "Failed to send message.");
      }
    } catch (error) {
      setStatus("Server error. Please try again later.");
    } finally {
      setIsSubmitting(false);
      // Automatically clear the status message after 5 seconds
      setTimeout(() => setStatus(""), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 px-4">
      {/* Animated Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center mb-16 text-center"
      >
        <p className="text-emerald-400 font-mono mb-4 tracking-wider text-sm">
          What's Next?
        </p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-6">
          Get In Touch
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl font-light leading-relaxed">
          I'm currently looking for new opportunities and my inbox is always
          open. Whether you have a question, a project idea, or just want to say
          hi, I'll try my best to get back to you!
        </p>
      </motion.div>

      {/* Glossy Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto bg-white/[0.02] backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] rounded-3xl p-8 md:p-12"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-sm font-medium text-slate-300 ml-1 tracking-wide"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-3.5 text-slate-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all placeholder:text-slate-600 font-light"
                placeholder="Upendra Babu"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-slate-300 ml-1 tracking-wide"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-3.5 text-slate-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all placeholder:text-slate-600 font-light"
                placeholder="upendra@example.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="message"
              className="text-sm font-medium text-slate-300 ml-1 tracking-wide"
            >
              Message
            </label>
            <textarea
              id="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-3.5 text-slate-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all resize-none placeholder:text-slate-600 font-light"
              placeholder="Tell me about your project..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full mt-4 font-bold py-4 rounded-xl transition-all duration-300 ${
              isSubmitting
                ? "bg-emerald-500/5 text-emerald-400/50 border border-emerald-500/10 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 hover:from-emerald-500 hover:to-emerald-400 border border-emerald-500/30 hover:border-emerald-400 text-emerald-400 hover:text-[#050b14] shadow-[0_0_15px_rgba(16,185,129,0.1)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]"
            }`}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-center mt-4 font-mono text-sm ${
                status.includes("successfully")
                  ? "text-emerald-400"
                  : "text-red-400"
              }`}
            >
              {status}
            </motion.p>
          )}
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
