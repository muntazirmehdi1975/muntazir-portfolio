import { motion } from "framer-motion";

const skills = [
  { name: "React", level: 80 },
  { name: "JavaScript", level: 85 },
  { name: "Node.js", level: 70 },
  { name: "Tailwind CSS", level: 75 },
];

function Skills() {
  return (
    <section className="py-20 bg-gray-100 dark:bg-gray-900 dark:text-white">
      <h2 className="text-4xl font-bold text-center mb-12">Skills</h2>

      <div className="max-w-2xl mx-auto px-10">
        {skills.map((skill, index) => (
          <div key={index} className="mb-6">
            <div className="flex justify-between mb-1">
              <span className="font-semibold">{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="bg-blue-500 h-3 rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;