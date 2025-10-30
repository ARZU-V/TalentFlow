import React from "react";
import { Button } from "../ui/Button";
import { COMPANY_INFO, PLATFORM_STATS } from "../../utils/constants";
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
      ease: [0.25, 1, 0.5, 1], // Professional ease
    },
  },
};

// Placeholder logos
const logos = [
  "/logos/logo-1.svg",
  "/logos/logo-2.svg",
  "/logos/logo-3.svg",
  "/logos/logo-4.svg",
  "/logos/logo-5.svg",
];

const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center bg-white dark:bg-gray-950 py-32 lg:py-48 overflow-hidden"
    >
      {/* --- NEW Animated Background --- */}
      <div
        className="absolute inset-0 -z-10 h-full w-full 
                   bg-gradient-to-r from-teal-50 via-white to-sky-50 
                   dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/30
                   [background-size:200%_200%] 
                   animate-gradient-bg"
      />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        {/* --- Main Content --- */}
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-8 leading-tight"
          variants={itemVariants}
        >
          Find Your Next{" "}
          <span className="text-teal-600 dark:text-teal-400">Top Performer</span>
        </motion.h1>

        <motion.p
          className="text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Our AI-powered platform moves beyond resumes to find candidates
          with the skills and drive to succeed.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <Button
            variant="default"
            size="lg"
            className="bg-teal-600 hover:bg-teal-700 text-white dark:bg-teal-500 dark:hover:bg-teal-600 
                       shadow-lg hover:shadow-teal-500/30 transition-all 
                       transform hover:-translate-y-1"
            onClick={() => navigate("/demo")}
          >
            Book a Free Demo
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-gray-700 dark:text-gray-300 bg-white/50 dark:bg-gray-900/50 
                       border-gray-300 dark:border-gray-700 
                       hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            See All Features
          </Button>
        </motion.div>

        {/* --- Stats Section --- */}
        <motion.div
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          variants={sectionVariants}
        >
          {PLATFORM_STATS.map((stat, index) => (
            <motion.div key={index} variants={itemVariants}>
              <div className="text-4xl font-extrabold text-teal-600 dark:text-teal-400 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- NEW "Trusted By" Section --- */}
        <motion.div className="mt-24" variants={itemVariants}>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-6">
            Trusted by the world's best companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {logos.map((logo, index) => (
              <img
                key={index}
                className="h-6 w-auto opacity-40 dark:opacity-50 dark:invert"
                src={logo}
                alt={`Placeholder Logo ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;