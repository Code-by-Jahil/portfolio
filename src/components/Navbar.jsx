import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';

const Navbar = () => {
    const navItemVariants = {
        hover: { scale: 1.1, color: "#000" },
        tap: { scale: 0.95 }
    };

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] md:w-auto max-w-fit h-14 bg-white/30 backdrop-blur-md border border-white/40 rounded-full flex justify-center items-center px-6 md:px-10 shadow-lg z-50 transition-all hover:bg-white/40">
            <div className="flex gap-4 md:gap-8 text-xs md:text-sm font-medium text-gray-600">
                <motion.a
                    href="#about"
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="cursor-pointer"
                >
                    About
                </motion.a>
                <motion.a
                    href="#experience"
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="cursor-pointer"
                >
                    Experience
                </motion.a>
                <motion.a
                    href="#skills"
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="cursor-pointer"
                >
                    Skills
                </motion.a>
                <motion.a
                    href="#contact"
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="cursor-pointer"
                >
                    Contact
                </motion.a>
            </div>
        </nav>
    );
};

export default Navbar;
