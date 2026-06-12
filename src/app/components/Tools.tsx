import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Code2, Figma, GitBranch, Package, Terminal, Zap } from "lucide-react";

export function Tools() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const tools = [
    { name: "VS Code", icon: Code2, color: "from-blue-500 to-blue-600" },
    { name: "Git", icon: GitBranch, color: "from-orange-500 to-red-600" },
    { name: "Figma", icon: Figma, color: "from-purple-500 to-pink-600" },
    { name: "NPM", icon: Package, color: "from-red-500 to-red-600" },
    { name: "Webpack", icon: Zap, color: "from-blue-400 to-cyan-500" },
    { name: "Terminal", icon: Terminal, color: "from-gray-700 to-gray-900" },
  ];

  return (
    <section id="tools" ref={ref} className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Tools & Technologies
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  type: "spring",
                  bounce: 0.5
                }}
                whileHover={{
                  scale: 1.15,
                  rotate: [0, -10, 10, 0],
                  transition: { duration: 0.3 }
                }}
                className="relative bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all text-center group"
              >
                <motion.div
                  className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center shadow-lg`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>
                <p className="text-gray-800 dark:text-white font-semibold">{tool.name}</p>

                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`}
                ></motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
