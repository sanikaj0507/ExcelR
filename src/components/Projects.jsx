import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCode } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "AI Fire Detection System 🔥",
      description:
        "An AI-powered system using Deep Learning and OpenCV to detect fires in real-time, improving safety and response speed.",
      tech: ["Python", "TensorFlow", "OpenCV"],
      github: "https://github.com/yourname/fire-detection",
      demo: "#",
      image:
        "https://cdn.dribbble.com/users/2425089/screenshots/14109291/media/3cc93a6ad33de1411b444d39efb1b497.png",
    },
    {
      id: 2,
      title: "Hospital Management System 🏥",
      description:
        "A full-stack web app with Spring Boot and MySQL that manages appointments, prescriptions, and patient data.",
      tech: ["Java", "Spring Boot", "MySQL"],
      github: "https://github.com/yourname/hospital-management",
      demo: "#",
      image:
        "https://cdn.dribbble.com/users/1044993/screenshots/2864190/media/13e3196a1dc2aa290ddfc9637dca89f9.png",
    },
    {
      id: 3,
      title: "Portfolio Website 💼",
      description:
        "My personal portfolio built with React, Tailwind CSS, and Framer Motion — showcasing my skills, projects, and journey.",
      tech: ["React", "Tailwind", "Framer Motion"],
      github: "https://github.com/yourname/portfolio",
      demo: "#",
      image:
        "https://cdn.dribbble.com/users/32512/screenshots/16826871/media/7bb47f7416c4b7c13a3b087f64bb238b.png",
    },
    {
      id: 4,
      title: "E-Commerce App 🛍️",
      description:
        "A dynamic shopping app with product filtering, cart management, and order tracking using React and Firebase.",
      tech: ["React", "Firebase", "Redux"],
      github: "https://github.com/yourname/ecommerce-app",
      demo: "#",
      image:
        "https://cdn.dribbble.com/users/1187277/screenshots/14221632/media/3f34a30bfaaf9b47cb83dbd6cf5c51b9.png",
    },
    {
      id: 5,
      title: "Smart Attendance App 📱",
      description:
        "Android app using face recognition for smart attendance tracking — ensures security and automation.",
      tech: ["Kotlin", "Firebase", "ML Kit"],
      github: "https://github.com/yourname/attendance-app",
      demo: "#",
      image:
        "https://cdn.dribbble.com/userupload/4386507/file/original-81377a89ae6f2e30961ef8b5a5471b50.png",
    },
    {
      id: 6,
      title: "Weather Forecast Dashboard ☁️",
      description:
        "Interactive weather web app fetching real-time data with animations and responsive design.",
      tech: ["JavaScript", "React", "API"],
      github: "https://github.com/yourname/weather-dashboard",
      demo: "#",
      image:
        "https://cdn.dribbble.com/users/247458/screenshots/18410776/media/b44b991bcf26a8de7200c0a6e38e8d58.png",
    },
  ];

  return (
    <motion.section
      id="projects"
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-900 to-black text-white px-6 py-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
        &lt; Projects /&gt;
      </h2>

      <p className="text-gray-400 text-center mb-12 max-w-2xl">
        Here’s a showcase of my most impactful work — from real-time AI systems
        to full-stack web applications and interactive frontends.
      </p>

      {/* Project Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-gray-800/60 backdrop-blur-lg border border-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-teal-500/30 transition-all duration-500 group"
          >
            {/* Project Image */}
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-6 transition-opacity duration-500">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white text-2xl hover:text-teal-400"
                >
                  <FaGithub />
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white text-2xl hover:text-teal-400"
                >
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>

            {/* Project Details */}
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-semibold text-teal-400 flex items-center gap-2">
                <FaCode /> {project.title}
              </h3>
              <p className="text-gray-300 text-sm">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gray-900/80 text-xs px-3 py-1 rounded-full border border-gray-700 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
