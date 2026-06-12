import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const experiences = [
    {
      title: "Open Source Developer",
      company: "National Telecommunication Institute",
      period: "Apr 2026 - Present",
      description:
        "Developed and maintained responsive web applications, collaborated with design teams to implement pixel-perfect UIs.",
    },
    {
      title: "Junoir Full Stack Developer",
      company: "Alexandria intelligence office",
      period: "Jul 2025 - Mar 2026",
      description:
        "Leading frontend development for enterprise applications using React, TypeScript, and modern web technologies.",
    },
    {
      title: "Freelance AI Model Reviewer",
      company: "RemoTasks",
      period: "Sep 2023 – May 2024",
      description:
        "Annotated and validated datasets to improve machine learning model training accuracy.",
    },
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
            >
              <div className="w-full md:w-3/4 lg:w-2/3">
                <div className="relative bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border-l-4 border-gradient-to-b from-blue-600 to-purple-600">
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>

                  <div className="ml-4">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                      {exp.title}
                    </h3>
                    <p className="text-purple-600 dark:text-purple-400 font-semibold mb-2">
                      {exp.company}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 flex items-center">
                      <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                      {exp.period}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-full blur-xl"
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
