import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website built with React and Tailwind CSS showcasing my skills and projects.",
    tech: "React | Tailwind CSS | Framer Motion",
  },
  {
    title: "Weather Forecasting Website",
    description:
      "A weather forecasting app that shows real-time weather data for any city using a weather API.",
    tech: "React | Weather API | JavaScript",
  },
  {
    title: "Restaurant Website",
    description:
      "A modern restaurant website with menu, reservations section and responsive design.",
    tech: "React | Tailwind CSS | Node.js",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-800">
      <h2 className="text-4xl font-bold text-center mb-12 dark:text-white">
        My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-100 dark:bg-gray-700 p-6 rounded-xl shadow-lg"
          >
            <h3 className="text-xl font-bold mb-2 dark:text-white">
              {project.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              {project.description}
            </p>
            <p className="text-sm text-blue-500 font-medium">{project.tech}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;