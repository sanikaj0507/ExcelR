import { motion } from "framer-motion";
import { FaSchool, FaUniversity, FaGraduationCap } from "react-icons/fa";

export default function Education() {
  const educationData = [
    {
      id: 1,
      title: "Secondary School",
      institution: "Maratha High School",
      year: "2018",
      percentage: "92%",
      icon: <FaSchool className="text-yellow-400 text-3xl" />,
    },
    {
      id: 2,
      title: "Higher Secondary",
      institution: "Upadhye College of Science",
      year: "2020",
      percentage: "88%",
      icon: <FaUniversity className="text-blue-400 text-3xl" />,
    },
    {
      id: 3,
      title: "Bachelor of Engineering",
      institution: "Smt. Kashibai Navale College of Engineering, Pune",
      year: "2024",
      branch : "Electronics and Telecommunication",
      percentage: "8.5 CGPA",
      icon: <FaGraduationCap className="text-green-400 text-3xl" />,
    },
  ];

  return (
    <motion.section
      id="education"
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-black to-gray-900 text-white px-6 py-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
        🎓 &lt; Education /&gt;
      </h2>

      <p className="text-gray-400 text-center mb-12 max-w-2xl">
        My academic journey reflects consistent growth and a passion for technology,
        developing strong analytical and problem-solving skills at every stage.
      </p>

      <div className="relative w-full max-w-3xl space-y-10">
        {educationData.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative bg-gray-800/60 border border-gray-700 p-6 rounded-2xl shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0">{edu.icon}</div>
              <div>
                <h3 className="text-2xl font-semibold text-teal-400">{edu.title}</h3>
                <p className="text-gray-300">{edu.institution}</p>
                <div className="flex justify-between text-gray-400 text-sm mt-2">
                  <span>{edu.year}</span>
                  <span>{edu.branch}</span>
                  <span>{edu.percentage}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12">
        <div className="w-2 h-2 bg-teal-400 rounded-full mx-auto animate-pulse"></div>
      </div>
    </motion.section>
  );
}
