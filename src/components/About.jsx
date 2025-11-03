import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-white dark:bg-gray-900 transition-colors duration-500"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl font-bold mb-4 text-teal-600 dark:text-teal-400">
        About Me
      </h2>

      <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed">
        Hi! I’m <span className="font-semibold text-teal-500">Sanika Jadhav</span>, 
        a passionate and creative developer currently pursuing my studies in 
        <span className="font-medium"> Electronics and Telecommunication Engineering</span>.  
        I love building interactive and modern web applications using 
        technologies like <span className="font-semibold">React</span>, 
        <span className="font-semibold"> Java</span>, and 
        <span className="font-semibold"> Kotlin</span>.
      </p>

      <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mt-4 leading-relaxed">
        My interests lie in exploring AI applications, software development, and UI/UX design.  
        I enjoy transforming ideas into functional, visually appealing products that provide 
        a great user experience.
      </p>

      <div className="mt-6 flex gap-4">
        <a
          href="#projects"
          className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition-all duration-300 shadow-md"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="border border-teal-500 text-teal-500 dark:text-teal-400 px-6 py-2 rounded-lg hover:bg-teal-500 hover:text-white transition-all duration-300 shadow-md"
        >
          Contact Me
        </a>
      </div>
    </motion.section>
  );
}
