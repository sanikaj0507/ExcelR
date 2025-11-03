import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-900 to-black text-white px-6 py-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
        &lt; Contact Me /&gt;
      </h2>

      <p className="text-gray-400 text-center mb-12 max-w-xl">
        Let’s build something great together! Whether you have a question, a project idea,
        or just want to connect, feel free to reach out. I’ll respond as soon as possible 🚀
      </p>

      <motion.form
        className="w-full max-w-lg bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-gray-700"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-2 text-gray-300">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 transition duration-300"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-300">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 transition duration-300"
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm mb-2 text-gray-300">Message</label>
          <textarea
            rows="4"
            placeholder="Write your message..."
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 transition duration-300"
          ></textarea>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="mt-8 w-full py-3 rounded-lg bg-teal-500 hover:bg-teal-600 text-white font-semibold text-lg shadow-md transition-all"
        >
          Send Message 🚀
        </motion.button>
      </motion.form>

      {/* Social Links */}
      <motion.div
        className="flex gap-6 mt-10 text-2xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        <a
          href="mailto:yourmail@example.com"
          className="hover:text-teal-400 transition"
        >
          <FaEnvelope />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-teal-400 transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-teal-400 transition"
        >
          <FaGithub />
        </a>
        <a href="tel:+1234567890" className="hover:text-teal-400 transition">
          <FaPhoneAlt />
        </a>
      </motion.div>

      <p className="text-gray-500 text-sm mt-8 text-center">
        © {new Date().getFullYear()} Your Name | All rights reserved
      </p>
    </motion.section>
  );
}
