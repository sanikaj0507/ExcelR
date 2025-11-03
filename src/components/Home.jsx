import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Home() {
  return (
    <motion.section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-8 bg-gradient-to-b from-black via-gray-900 to-gray-950 text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* --- Left Content --- */}
      <motion.div
        className="flex-1 text-center md:text-left space-y-6"
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Hi, I’m <span className="text-teal-400">Sanika Jadhav</span> 👋
        </h1>

        <TypeAnimation
          sequence={[
            "Frontend Developer 💻",
            1500,
            "Java & Spring Boot Developer ☕",
            1500,
            "Android App Developer 📱",
            1500,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="text-2xl md:text-3xl text-gray-300 font-semibold"
        />

        <p className="text-gray-400 max-w-lg">
          I’m a passionate developer who loves crafting beautiful and functional
          user experiences — from dynamic web interfaces to powerful backend systems.
        </p>

        <div className="flex gap-4 mt-6 justify-center md:justify-start">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-teal-500 px-6 py-3 rounded-full font-semibold text-white shadow-lg hover:bg-teal-600 transition"
          >
            View Projects 🚀
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-teal-500 px-6 py-3 rounded-full font-semibold text-teal-400 hover:bg-teal-500 hover:text-white transition"
          >
            Contact Me 📩
          </motion.a>
        </div>

        {/* Social Links */}
        <motion.div
          className="flex gap-6 text-2xl mt-8 justify-center md:justify-start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-teal-400 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-teal-400 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:yourmail@example.com"
            className="hover:text-teal-400 transition"
          >
            <FaEnvelope />
          </a>
        </motion.div>
      </motion.div>

      {/* --- Right Image --- */}
      <motion.div
        className="flex-1 flex justify-center"
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.img
          src="https://avatars.githubusercontent.com/u/9919?s=200&v=4" // Replace with your image
          alt="Sanika Jadhav"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-teal-400 shadow-[0_0_30px_rgba(20,184,166,0.6)] hover:scale-105 transition-all duration-500"
          whileHover={{ scale: 1.05, rotate: 2 }}
        />
      </motion.div>
    </motion.section>
  );
}
