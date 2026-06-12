import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap } from "lucide-react";

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const education = [
    {
      degree: "B.Sc. in Artificial Intelligence (BIO)",
      institution: "Kafr El-Sheikh University",
      period: "Aug 2021 – Jun 2024",
      description:
        "Focused on machine learning, data structures and algorithms, and software engineering principles, with practical experience in building intelligent systems and data-driven solutions.",
    },
    {
      degree: "Open Source Application Intership",
      institution: "National Telecommunication Institute",
      period: "2026",
      description:
        "Focused on data structures and algorithms, web development, and software engineering, applying these concepts to build scalable, responsive, and user-focused web applications.",
    },
  ];

  return (
    <section
      id="education"
      ref={ref}
      className="py-20 bg-white dark:bg-gray-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Education
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="flex items-center mb-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mr-4"
                >
                  <GraduationCap className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-purple-600 dark:text-purple-400">
                    {edu.institution}
                  </p>
                </div>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
                {edu.period}
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                {edu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
