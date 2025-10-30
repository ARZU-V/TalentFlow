import React, { useState } from "react";
import Logo from "../ui/Logo";
import { Button } from "../ui/Button";
import { NAV_LINKS } from "../../utils/constants";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "framer-motion";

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

// --- Full-Screen Mobile Nav ---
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
                     bg-white/90 dark:bg-gray-950/90 
                     backdrop-blur-lg"
        >
          <motion.nav
            variants={mobileLinkContainerVariants}
            className="flex flex-col items-center gap-8"
          >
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
            <motion.div
              variants={mobileLinkVariants}
              className="mt-8 flex flex-col gap-4 w-60"
            >
              <Button
                variant="default"
                size="lg"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                onClick={() => handleNavigate("/demo")}
              >
                Book a Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => handleNavigate("/hr-login")}
              >
                Login
              </Button>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main Header Component ---
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 p-4">
      {/* The Floating Pill */}
      <motion.div
        className="relative max-w-7xl mx-auto rounded-full 
                   bg-white/70 dark:bg-gray-800/70 
                   backdrop-blur-lg 
                   shadow-lg dark:shadow-2xl-dark
                   border border-white/50 dark:border-gray-700/50"
      >
        <div className="flex justify-between items-center px-6 py-3">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2 items-center">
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
                    className="absolute inset-0 bg-gray-100 dark:bg-gray-700 rounded-full z-0"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
            {/* Desktop Login Link */}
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
                  className="absolute inset-0 bg-gray-100 dark:bg-gray-700 rounded-full z-0"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10">Login</span>
            </a>
          </nav>

          {/* Desktop CTA Button */}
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