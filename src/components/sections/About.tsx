import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";

// --- DEPENDENCIES (Inlined to prevent errors) ---

// 1. Inlined Button Component
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "lg";
};

const Button: React.FC<ButtonProps> = ({
  className,
  variant = "default",
  size = "default",
  ...props
}) => {
  const baseStyle =
    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variants: Record<string, string> = {
    default:
      "bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600",
    outline:
      "border border-gray-300 dark:border-gray-700 bg-white/50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-800",
    ghost: "hover:bg-gray-100 dark:hover:bg-gray-800",
  };
  const sizes: Record<string, string> = {
    default: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };
  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
};

// --- NEW BACKGROUND ANIMATION STYLES ---
const BackgroundStyles: React.FC = () => (
  <style>{`
    @keyframes float-1 {
      0% { transform: translateY(0px) translateX(0px); }
      50% { transform: translateY(-20px) translateX(15px); }
      100% { transform: translateY(0px) translateX(0px); }
    }
    @keyframes float-2 {
      0% { transform: translateY(0px) translateX(0px); }
      50% { transform: translateY(15px) translateX(-20px); }
      100% { transform: translateY(0px) translateX(0px); }
    }
    .float-1 {
      animation: float-1 15s ease-in-out infinite;
    }
    .float-2 {
      animation: float-2 12s ease-in-out infinite;
    }
  `}</style>
);

// --- Animation Variants ---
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
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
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
      ease: [0.25, 1, 0.5, 1], // A nice springy ease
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
      className="relative py-24 lg:py-32 bg-gray-50 dark:bg-gray-900 overflow-hidden" // Added relative
    >
      <BackgroundStyles />
      {/* --- NEW Animated Shape Background --- */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-300 dark:bg-teal-900 rounded-full opacity-20 dark:opacity-30 blur-3xl float-1"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-300 dark:bg-violet-900 rounded-full opacity-20 dark:opacity-30 blur-3xl float-2"></div>
      </div>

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
            className="w-full flex justify-center"
            variants={imageVariants}
          >
            {/* --- NEW Image Wrapper & Source --- */}
            <div
              className="w-full aspect-[4/3] bg-gray-800 rounded-2xl shadow-2xl 
                         border-8 border-white dark:border-gray-800 overflow-hidden 
                         transition-all duration-500 hover:scale-105"
            >
              <img
                className="w-full h-full object-cover"
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600&h=450"
                alt="Team collaborating in an office"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null; // Prevent infinite loop
                  target.src =
                    "https://placehold.co/600x450/334155/E2E8F0?text=Our+Team";
                }}
              />
            </div>
          </motion.div>

          {/* Right Content - Text */}
          <motion.div variants={sectionVariants}>
            <motion.h2
              className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6"
              variants={itemVariants}
            >
              Not Just a Tool.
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
                className="shadow-lg hover:shadow-teal-500/30 transition-all 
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
                <span
                  className="absolute -top-4 -left-4 w-12 h-12 flex items-center justify-center 
                                   rounded-full bg-teal-600 dark:bg-teal-500 text-white 
                                   font-bold text-xl shadow-lg"
                >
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
