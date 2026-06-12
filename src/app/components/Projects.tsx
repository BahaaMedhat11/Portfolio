import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const projects = [
    {
      title: "Eat-'N-Split",
      description:
        "A simple and interactive bill splitting app built with React that helps you manage shared expenses with friends.",
      tags: ["React", "Java Script", "Tailwind"],
      color: "from-blue-400 to-blue-600",
      image: "images/Eat.png",
    },
    {
      title: "Travel List Packing",
      description:
        "A simple and interactive Travel Packing List app built with React to help users organize and track items for their trips.",
      tags: ["React.js", "Redux", "Tailwind"],
      color: "from-purple-400 to-purple-600",
      image: "images/Travel.png",
    },
    // {
    //   title: "Weather Dashboard",
    //   description:
    //     "Interactive weather application with location-based forecasts, historical data, and beautiful visualizations.",
    //   tags: ["React", "API Integration", "Charts"],
    //   color: "from-cyan-400 to-cyan-600",
    // },
    // {
    //   title: "Portfolio Template",
    //   description:
    //     "Modern, responsive portfolio template for developers and creatives with customizable themes.",
    //   tags: ["React", "Tailwind", "Animations"],
    //   color: "from-pink-400 to-pink-600",
    // },
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15, scale: 1.02 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <motion.span
                      key={tagIndex}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.1 + tagIndex * 0.1 + 0.3 }}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <Github className="w-5 h-5 mr-2" />
                    Code
                  </a>
                  <a
                    href="#"
                    className="flex items-center text-purple-600 hover:text-purple-700 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
