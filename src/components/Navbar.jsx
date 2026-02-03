import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';
const Navbar = () => {
    const navItemVariants = {
        hover: { scale: 1.1 },
        tap: { scale: 0.95 }
    };

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] md:w-auto max-w-fit h-14 bg-white/30 dark:bg-black/30 backdrop-blur-md border border-white/40 dark:border-white/10 rounded-full flex justify-center items-center px-6 md:px-10 shadow-lg z-50 transition-all hover:bg-white/40 dark:hover:bg-black/40">
            <div className="flex gap-4 md:gap-8 text-xs md:text-sm font-medium text-gray-600 dark:text-gray-300">
                <motion.a
                    href="#about"
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="cursor-pointer hover:text-black dark:hover:text-white transition-colors"
                >
                    About
                </motion.a>
                <motion.a
                    href="#experience"
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="cursor-pointer hover:text-black dark:hover:text-white transition-colors"
                >
                    Experience
                </motion.a>
                <motion.a
                    href="#skills"
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="cursor-pointer hover:text-black dark:hover:text-white transition-colors"
                >
                    Skills
                </motion.a>
                <motion.a
                    href="#contact"
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="cursor-pointer hover:text-black dark:hover:text-white transition-colors"
                >
                    Contact
                </motion.a>
            </div>

            {/* Theme toggle removed as per request */}
        </nav>
    );
};

export default Navbar;
