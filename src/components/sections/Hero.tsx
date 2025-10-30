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

// 2. Inlined PLATFORM_STATS
const PLATFORM_STATS = [
  { value: "10K+", label: "Active Jobs" },
  { value: "500+", label: "Companies Hiring" },
  { value: "2M+", label: "Qualified Candidates" },
  { value: "98%", label: "Success Rate" },
];

// 3. Inlined Logos (using live, online-accessible SVGs)
const logos = [
  { name: "Google", url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", height: "h-8" },
  { name: "Microsoft", url: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg", height: "h-7" },
  { name: "Salesforce", url: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg", height: "h-10" },
  { name: "IBM", url: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", height: "h-8" },
  { name: "Netflix", url: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg", height: "h-7" },
];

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

// --- NEW BACKGROUND ANIMATION STYLES ---
// This <style> tag ensures the animations work without config changes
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


// --- Main Hero Component ---
const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center dark:bg-gray-950 py-32 lg:py-48 overflow-hidden"
    >
      <BackgroundStyles />
      {/* --- NEW Animated Shape Background --- */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-teal-300 dark:bg-teal-600 rounded-full opacity-20 dark:opacity-30 blur-3xl float-1"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-300 dark:bg-sky-700 rounded-full opacity-20 dark:opacity-30 blur-3xl float-2"></div>
      </div>

      {/* --- Animated Gradient Background --- */}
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
        {/* --- Main Content (NEW DIALOGUE) --- */}
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-8 leading-tight"
          variants={itemVariants}
        >
          Meet Your Next{" "}
          <span className="text-teal-600 dark:text-teal-400">
            Great Hire.
          </span>
        </motion.h1>

        <motion.p
          className="text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Stop sifting, start connecting. Our intelligent platform
          identifies top-tier candidates with proven skills, so you can
          build the team that builds your future.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <Button
            variant="default"
            size="lg"
            className="shadow-lg hover:shadow-teal-500/30 transition-all 
                       transform hover:-translate-y-1"
            onClick={() => navigate("/demo")}
          >
            Book a Free Demo
          </Button>
          <Button
            variant="outline"
            size="lg"
          >
            Explore Platform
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

        {/* --- "Trusted By" Section (NEW LOGOS & DIALOGUE) --- */}
        <motion.div className="mt-24" variants={itemVariants}>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-8">
            Powering the world's most innovative teams
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
            {logos.map((logo) => (
              <img
                key={logo.name}
                className={`${logo.height} w-auto max-w-[120px] opacity-40 dark:opacity-60 dark:invert`}
                src={logo.url}
                alt={`${logo.name} Logo`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
