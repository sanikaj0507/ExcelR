import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt, FaDatabase } from "react-icons/fa";
import { SiTailwindcss, SiSpringboot, SiKotlin, SiMongodb } from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <FaReact className="text-sky-400" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Java", icon: <SiSpringboot className="text-green-400" /> },
        { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
        { name: "Kotlin", icon: <SiKotlin className="text-pink-400" /> },
        { name: "Node.js", icon: <FaNodeJs className="text-green-400" /> },
      ],
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL", icon: <FaDatabase className="text-blue-400" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
        {
          name: "Postman",
          icon: (
            <img
              src="https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg"
              alt="Postman"
              className="w-5 h-5"
            />
          ),
        },
      ],
    },
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % skillCategories.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + skillCategories.length) % skillCategories.length);

  return (
    <motion.section
      id="skills"
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-900 to-black text-white px-6 py-16 overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
        &lt; Tools &amp; Skills /&gt;
      </h2>

      <p className="text-gray-300 text-center max-w-2xl mb-10">
        My expertise combines technical proficiency with professional skills,
        enabling me to deliver comprehensive solutions while effectively collaborating
        with teams and stakeholders.
      </p>

      {/* Slider Container */}
      <div className="relative w-full max-w-md h-[320px] flex justify-center items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
            className="absolute w-full bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 text-center shadow-lg"
          >
            <h3 className="text-2xl font-semibold mb-6 text-teal-400">
              {skillCategories[index].title}
            </h3>
            <div className="grid grid-cols-2 gap-4 place-items-center">
              {skillCategories[index].skills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-center gap-2 bg-gray-900/60 px-4 py-2 rounded-lg hover:bg-gray-800 transition duration-300"
                >
                  {skill.icon}
                  <span className="text-gray-200 text-sm font-medium">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Buttons */}
      <div className="flex justify-center items-center gap-6 mt-8">
        <button
          onClick={prevSlide}
          className="px-4 py-2 bg-gray-800 rounded-full hover:bg-teal-500 hover:text-white transition duration-300"
        >
          ◀
        </button>
        <button
          onClick={nextSlide}
          className="px-4 py-2 bg-gray-800 rounded-full hover:bg-teal-500 hover:text-white transition duration-300"
        >
          ▶
        </button>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {skillCategories.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
              index === i ? "bg-teal-400 scale-125" : "bg-gray-600"
            }`}
          />
        ))}
      </div>
    </motion.section>
  );
}
