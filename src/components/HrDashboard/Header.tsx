import React, { useState, useEffect, useRef } from "react";
import Logo from "../ui/Logo";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "framer-motion";

// --- Animation for the Dropdown ---
const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transition: {
      duration: 0.15,
      ease: "easeIn",
    },
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

// --- Helper Icon Components for Readability ---
const BellIcon: React.FC = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
    />
  </svg>
);

const ChatIcon: React.FC = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.582 15.847 3 14.071 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);

const SettingsIcon: React.FC = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const HelpIcon: React.FC = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const LogoutIcon: React.FC = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
    />
  </svg>
);

// --- Main Header Component ---
const Header: React.FC = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement>(null);

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            onClick={() => navigate("/dashboard")}
            className="cursor-pointer"
          >
            <Logo />
          </div>

          {/* --- NEW Global Search Bar --- */}
          <div className="flex-1 px-4 lg:px-12">
            <div className="relative w-full max-w-lg mx-auto">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search candidates, jobs, or keywords..."
                className="w-full pl-10 pr-4 py-2 rounded-lg 
                           bg-gray-800 text-gray-300
                           border border-gray-700 
                           focus:outline-none focus:ring-2 focus:ring-teal-500 
                           placeholder-gray-500"
              />
            </div>
          </div>

          {/* --- Right-side Icons & Profile --- */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Notification */}
            <button
              className="p-2 rounded-full text-gray-400 
                         hover:text-teal-400 hover:bg-gray-800 
                         transition-colors duration-200"
              aria-label="Notifications"
            >
              <BellIcon />
            </button>

            {/* Chat */}
            <button
              className="p-2 rounded-full text-gray-400 
                         hover:text-teal-400 hover:bg-gray-800 
                         transition-colors duration-200"
              aria-label="Messages"
            >
              <ChatIcon />
            </button>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={toggleProfile}
                className="cursor-pointer flex items-center 
                           w-10 h-10 
                           bg-teal-500 
                           rounded-full 
                           justify-center 
                           text-white font-semibold
                           hover:ring-2 hover:ring-teal-400 hover:ring-offset-2 hover:ring-offset-gray-900
                           transition-all"
                aria-label="Open user menu"
              >
                AV
              </button>

              {/* --- NEW Animated Profile Dropdown Card --- */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    className="absolute right-0 mt-3 w-72 
                               bg-gray-800 
                               rounded-xl shadow-2xl 
                               border border-gray-700 
                               py-2 z-50 overflow-hidden"
                  >
                    {/* User Info Section */}
                    <div className="px-4 py-3 border-b border-gray-700">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-10 h-10 bg-teal-500 rounded-full 
                                     flex items-center justify-center 
                                     text-white font-semibold flex-shrink-0"
                        >
                          AV
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">
                            Arjit Verma
                          </p>
                          <p className="text-xs text-gray-400 truncate">
                            arjit.verma@talentflow.com
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1">
                      <button
                        className="w-full px-4 py-2.5 text-left text-sm 
                                   text-gray-300 hover:bg-gray-700 
                                   transition-colors duration-200 
                                   flex items-center space-x-3"
                      >
                        <SettingsIcon />
                        <span>Account Settings</span>
                      </button>

                      <button
                        className="w-full px-4 py-2.5 text-left text-sm 
                                   text-gray-300 hover:bg-gray-700 
                                   transition-colors duration-200 
                                   flex items-center space-x-3"
                      >
                        <HelpIcon />
                        <span>Help Center</span>
                      </button>
                    </div>

                    {/* Logout Section */}
                    <div className="border-t border-gray-700 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2.5 text-left text-sm 
                                   text-red-500 hover:bg-red-900/50 
                                   transition-colors duration-200 
                                   flex items-center space-x-3"
                      >
                        <LogoutIcon />
                        <span>Logout</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;