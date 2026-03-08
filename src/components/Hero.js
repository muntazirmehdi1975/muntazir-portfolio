import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
      <motion.h1 initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-5xl font-bold mb-4">
        Hi, I'm Muntazir Mehdi 👋
      </motion.h1>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-xl text-gray-300 mb-2">
        React Developer
      </motion.p>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-gray-400 mb-8">
        Building modern web experiences with React and Tailwind CSS
      </motion.p>

      <div className="flex gap-4">
        <a href="#projects" className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 transition">View Projects</a>
        <a href="#contact" className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-gray-900 transition">Contact Me</a>
      </div>
    </section>
  );
}

export default Hero;