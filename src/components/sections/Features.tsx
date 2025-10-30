import React, { useState } from "react";
// import { FEATURES } from "../../utils/constants"; // <-- Removed external import
// import Card from "../ui/Card"; // <-- Removed external import
import { motion, AnimatePresence, type Variants } from "framer-motion";

// --- INLINED DEPENDENCIES (to prevent errors) ---

// 1. Inlined FEATURES constant
const FEATURES = [
  {
    id: "1",
    icon: "briefcase",
    title: "Smarter Job Posting",
    description: "Our AI helps you write job descriptions that attract the right talent.",
  },
  {
    id: "2",
    icon: "users",
    title: "Candidate Matching",
    description: "Move beyond keywords with AI-powered candidate scoring.",
  },
  {
    id: "3",
    icon: "clipboard-check",
    title: "Skills Assessments",
    description: "Verify skills with hands-on tests, not just resumes.",
  },
  {
    id: "4",
    icon: "message-circle",
    title: "Collaborative Hiring",
    description: "Tag team members, leave notes, and make decisions faster.",
  },
  // Added a few more to fill out the grid
  {
    id: "5",
    icon: "briefcase",
    title: "Automated Workflows",
    description: "Move candidates from 'Applied' to 'Hired' with ease.",
  },
  {
    id: "6",
    icon: "users",
    title: "Talent Pool",
    description: "Keep track of silver-medalists for future roles.",
  },
];

// 2. Inlined BackgroundStyles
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
// ---

// --- Icon Components (NOW FULLY DEFINED) ---
const BriefcaseIcon = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V8m8 0V6a2 2 0 00-2-2H10a2 2 0 00-2 2v2m8 0v8a2 2 0 01-2 2H10a2 2 0 01-2-2v-8"
    />
  </svg>
);
const UsersIcon = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z"
    />
  </svg>
);
const MessageCircleIcon = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);
const ClipboardCheckIcon = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
    />
  </svg>
);

const featureIcons: { [key: string]: React.ReactNode } = {
  briefcase: <BriefcaseIcon />,
  users: <UsersIcon />,
  "message-circle": <MessageCircleIcon />,
  "clipboard-check": <ClipboardCheckIcon />,
};

// --- Animation Variants (TypeScript Fixed) ---
const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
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

const previewVariants: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

// --- NEW Interactive Feature Card Component ---
interface FeatureCardProps {
  feature: (typeof FEATURES)[0];
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={cardVariants}
      layout // This prop animates layout changes (like height)
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative p-8 rounded-2xl bg-white dark:bg-gray-800
                 shadow-xl dark:shadow-2xl-dark 
                 border border-gray-100 dark:border-gray-700
                 overflow-hidden cursor-pointer"
    >
      <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-teal-600 dark:bg-teal-500 text-white shadow-lg">
        {featureIcons[feature.icon] || <BriefcaseIcon />}
      </div>

      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        {feature.title}
      </h3>

      <AnimatePresence initial={false}>
        {!isHovered && (
          <motion.p
            variants={previewVariants}
            initial="visible"
            animate="visible"
            exit="exit"
            className="text-gray-600 dark:text-gray-300 leading-relaxed"
          >
            {feature.description}
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            variants={previewVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="mt-6"
          >
            {/* --- DETAILED PREVIEWS RE-IMPLEMENTED --- */}
            {index === 0 && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-left shadow-inner">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xs bg-teal-100 dark:bg-teal-800 text-teal-800 dark:text-teal-200 px-2 py-1 rounded font-medium">
                    ENTNT
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                  Senior Software Developer
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">
                  Lead end-to-end software development...
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    4+ Positions
                  </span>
                  <span className="md:text-sm text-xs font-semibold text-gray-900 dark:text-white">
                    $2,000/Month
                  </span>
                </div>
              </div>
            )}

            {index === 1 && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-inner">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center ring-2 ring-teal-500">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      AV
                    </span>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Rahul Sharma
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Full Stack Developer
                    </p>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 bg-teal-500 rounded-full"></span>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      75%
                    </span>
                  </div>
                </div>
              </div>
            )}

            {index === 2 && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-inner">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Technical Assessment
                  </h4>
                  <span className="text-xs bg-teal-100 dark:bg-teal-800 text-teal-800 dark:text-teal-200 px-2 py-1 rounded font-medium">
                    In Progress
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600 dark:text-gray-300">
                        React
                      </span>
                      <span className="text-teal-600 dark:text-teal-400 font-medium">
                        92%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-teal-500 h-2 rounded-full"
                        style={{ width: "92%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- Main Features Component ---
const Features: React.FC = () => {
  return (
    <section
      id="features"
      className="relative flex flex-col gap-10 items-center py-24 lg:py-32 
                 bg-gray-50 dark:bg-gray-950 
                 bg-aura-light dark:bg-aura-dark overflow-hidden" // Use dark:bg-gray-950
    >
      <BackgroundStyles />
      {/* --- NEW Animated Shape Background --- */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-300 dark:bg-teal-900 rounded-full opacity-20 dark:opacity-30 blur-3xl float-1"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-300 dark:bg-violet-900 rounded-full opacity-20 dark:opacity-30 blur-3xl float-2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
            A Better Way to Build Your Team
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our powerful, AI-driven tools streamline every step of the
            recruitment process.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={gridVariants}
        >
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
