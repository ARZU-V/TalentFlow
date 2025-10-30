import React from "react";
import { Button } from "../ui/Button";
import { useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion"; // <-- Import Variants

// --- Animation Variants (TypeScript Fixed) ---
const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

const featureList = [
  {
    title: "Post & Distribute",
    description:
      "Craft perfect job descriptions and post them to dozens of boards in one click.",
  },
  {
    title: "Assess & Filter",
    description:
      "Automatically screen candidates with custom assessments and AI-powered filtering.",
  },
  {
    title: "Interview & Hire",
    description:
      "Collaborate with your team, schedule interviews, and send offers.",
  },
];

const About: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section
      id="about"
      className="py-24 lg:py-32 bg-gray-50 dark:bg-gray-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- Top Section: Image & Mission --- */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24 lg:mb-32"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          {/* Left Content - Image */}
          <motion.div
            className="w-full flex justify-center group"
            variants={imageVariants}
          >
            <img
              className="rounded-2xl shadow-2xl border-8 border-white dark:border-gray-800 
                         transition-all duration-500 group-hover:scale-105"
              src="/dashboard-preview.png"
              alt="Platform Dashboard Preview"
            />
          </motion.div>

          {/* Right Content - Text */}
          <motion.div variants={sectionVariants}>
            <motion.h2
              className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6"
              variants={itemVariants}
            >
              We're Not Just a Tool.
              We're Your Hiring Partner.
            </motion.h2>

            <motion.p
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
              variants={itemVariants}
            >
              We built this platform to fix a broken process. Hiring
              should be about finding the right *people*, not just filtering
              resumes.
            </motion.p>

            {/* NEW Mission Statement */}
            <motion.blockquote
              className="relative pl-6 border-l-4 border-teal-500 dark:border-teal-400 text-lg 
                         font-medium text-gray-700 dark:text-gray-300 italic mb-8"
              variants={itemVariants}
            >
              "Our mission is to make hiring more human. To give companies
              the tools to see beyond keywords and find truly exceptional
              talent."
            </motion.blockquote>

            <motion.div variants={itemVariants}>
              <Button
                variant="default"
                size="lg"
                onClick={() => navigate("/features")}
                className="bg-teal-600 hover:bg-teal-700 text-white dark:bg-teal-500 dark:hover:bg-teal-600 
                           shadow-lg hover:shadow-teal-500/30 transition-all 
                           transform hover:-translate-y-1"
              >
                Explore Features
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* --- NEW 3-Column Process Section --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Your Entire Workflow, Simplified
            </h3>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              From the first post to the final offer, we've got you covered.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featureList.map((item, index) => (
              <motion.div
                key={index}
                className="relative bg-white dark:bg-gray-800 p-8 rounded-2xl 
                           shadow-lg border border-gray-100 dark:border-gray-700"
                variants={itemVariants}
              >
                <span className="absolute -top-4 -left-4 w-12 h-12 flex items-center justify-center 
                                   rounded-full bg-teal-600 dark:bg-teal-500 text-white 
                                   font-bold text-xl shadow-lg">
                  0{index + 1}
                </span>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-4">
                  {item.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;