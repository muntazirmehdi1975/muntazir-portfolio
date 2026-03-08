import { motion } from "framer-motion";

function About() {
  return (
    <section className="py-20 bg-white dark:bg-gray-800 dark:text-white">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto px-10 text-center"
      >
        <h2 className="text-4xl font-bold mb-6">About Me</h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
          I am Muntazir Mehdi, a passionate React Developer with 1 year of
          hands-on experience building modern, responsive web applications.
          I specialize in React, JavaScript, Node.js, and Tailwind CSS.
          I love turning ideas into real products and continuously improving
          my skills to deliver the best results.
        </p>

        <div className="flex justify-center gap-10 mt-10">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-500">1+</h3>
            <p className="text-gray-500">Year Experience</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-500">3+</h3>
            <p className="text-gray-500">Projects Completed</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-500">100%</h3>
            <p className="text-gray-500">Dedication</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;