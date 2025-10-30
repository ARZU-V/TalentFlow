import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "framer-motion";

// --- DEPENDENCIES (Inlined to prevent errors) ---

// 1. Logo Component
const Logo: React.FC = () => (
  <div className="flex items-center space-x-2">
    <span className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
      <svg
        className="w-5 h-5 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </span>
    <span className="font-bold text-xl text-gray-900 dark:text-white">
      TalentFlow
    </span>
  </div>
);

// 2. Button Component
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
      "border border-gray-400 dark:border-gray-600 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800",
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

// 3. Navigation Links (NEW NAMES)
const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "Why Us?" },
  { href: "#features", label: "Solution" },
  { href: "#jobs", label: "Open Roles" },
];

// --- Animated Hamburger Icon ---
const MenuToggle: React.FC<{ isOpen: boolean; toggle: () => void }> = ({
  isOpen,
  toggle,
}) => {
  const SvgVariants: Variants = {
    closed: { rotate: 0 },
    open: { rotate: 180 },
  };
  const PathVariants: Variants = {
    closed: { d: "M 2 2.5 L 20 2.5" },
    open: { d: "M 3 16.5 L 17 2.5" },
  };
  const PathVariants2: Variants = {
    closed: { opacity: 1 },
    open: { opacity: 0 },
  };
  const PathVariants3: Variants = {
    closed: { d: "M 2 16.346 L 20 16.346" },
    open: { d: "M 3 2.5 L 17 16.346" },
  };

  return (
    <button
      onClick={toggle}
      className="md:hidden z-50 p-2 rounded-full transition-colors 
                 text-gray-900 dark:text-gray-100 
                 hover:bg-gray-100 dark:hover:bg-gray-800"
      aria-label="Toggle menu"
    >
      <motion.svg
        width="23"
        height="23"
        viewBox="0 0 23 23"
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={SvgVariants}
        className="stroke-current"
      >
        <motion.path
          strokeWidth="3"
          strokeLinecap="round"
          variants={PathVariants}
        />
        <motion.path
          d="M 2 9.423 L 20 9.423"
          strokeWidth="3"
          strokeLinecap="round"
          variants={PathVariants2}
          transition={{ duration: 0.1 }}
        />
        <motion.path
          strokeWidth="3"
          strokeLinecap="round"
          variants={PathVariants3}
        />
      </motion.svg>
    </button>
  );
};

// --- Full-Screen Mobile Nav (UPDATED) ---
const mobileNavVariants: Variants = {
  hidden: {
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

const mobileLinkContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const mobileLinkVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

const MobileNav: React.FC<{ isOpen: boolean; toggle: () => void }> = ({
  isOpen,
  toggle,
}) => {
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);
    toggle();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={mobileNavVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 z-40 flex h-screen w-screen flex-col 
                     items-center justify-center 
                     dark:bg-black/80 
                     backdrop-blur-lg" // Darker bg
        >
          <motion.nav
            variants={mobileLinkContainerVariants}
            className="flex flex-col items-center gap-8"
          >
            {/* Updated Mobile Nav Links */}
            {NAV_LINKS.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={toggle}
                variants={mobileLinkVariants}
                className="text-3xl font-semibold text-gray-800 dark:text-gray-200"
              >
                {link.label}
              </motion.a>
            ))}
            
            {/* Login Link (back in main nav) */}
            <motion.a
              key="/hr-login"
              href="/hr-login"
              onClick={() => handleNavigate("/hr-login")}
              variants={mobileLinkVariants}
              className="text-3xl font-semibold text-gray-800 dark:text-gray-200"
            >
              Login
            </motion.a>

            {/* CTA Button (Only "Book a Demo") */}
            <motion.div
              variants={mobileLinkVariants}
              className="mt-8 flex flex-col gap-4 w-60"
            >
              <Button
                variant="default"
                size="lg"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white dark:bg-teal-500 dark:hover:bg-teal-600"
                onClick={() => handleNavigate("/demo")}
              >
                Book a Demo
              </Button>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main Header Component (UPDATED) ---
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 p-3">
      {/* --- The Floating Pill (Style Updated) --- */}
      <motion.div
        className="relative max-w-7xl mx-auto rounded-full 
                   dark:bg-black/80 
                   backdrop-blur-xl 
                   shadow-xl dark:shadow-lg dark:shadow-teal-800/20
                   border border-gray-200/50 dark:border-white/10"
      >
        <div className="flex justify-between items-center px-6 py-3">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation (UPDATED) */}
          <nav className="hidden md:flex space-x-2 items-center">
            {/* Updated Desktop Nav Links */}
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.href)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white 
                           font-medium transition-colors duration-200 px-4 py-2 rounded-full"
              >
                {hoveredLink === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-0 bg-gray-100 dark:bg-gray-900 rounded-full z-0"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}

            {/* Desktop Login Link (MOVED BACK) */}
            <a
              href="/hr-login"
              onClick={(e) => {
                e.preventDefault();
                navigate("/hr-login");
              }}
              onMouseEnter={() => setHoveredLink("/hr-login")}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white 
                         font-medium transition-colors duration-200 px-4 py-2 rounded-full"
            >
              {hoveredLink === "/hr-login" && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-0 bg-gray-100 dark:bg-gray-900 rounded-full z-0"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10">Login</span>
            </a>
          </nav>

          {/* Desktop CTA Button (Only "Book a Demo") */}
          <div className="hidden md:block">
            <Button
              variant="default"
              size="default"
              className="bg-teal-600 hover:bg-teal-700 text-white dark:bg-teal-500 dark:hover:bg-teal-600
                         shadow-lg hover:shadow-teal-500/30 transition-all transform hover:-translate-y-0.5"
              onClick={() => navigate("/demo")}
            >
              Book a Demo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <MenuToggle isOpen={isMenuOpen} toggle={toggleMenu} />
          </div>
        </div>
      </motion.div>

      {/* Mobile Navigation Overlay */}
      <MobileNav isOpen={isMenuOpen} toggle={toggleMenu} />
    </header>
  );
};

export default Header;