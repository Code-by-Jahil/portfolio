import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div className="grid md:grid-cols-2 gap-12 items-center mb-32 pt-20">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <span className="inline-block px-4 py-2 bg-white/40 backdrop-blur-sm rounded-full text-indigo-600 text-sm font-medium mb-6">
                    Available for hire
                </span>
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6">
                    Designing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Future</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {portfolioData.bio}
                </p>
                <motion.a
                    href="#work"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block px-8 py-4 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 transition-colors shadow-lg hover:shadow-indigo-500/30 cursor-pointer"
                >
                    View My Projects
                </motion.a>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative hidden md:block"
            >
                <div className="aspect-[4/5] bg-white/20 backdrop-blur-xl border border-white/50 rounded-[40px] shadow-2xl p-4 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent" />

                    {/* Image Container */}
                    <div className="w-full h-full rounded-[30px] overflow-hidden relative z-10">
                        <img
                            src={portfolioData.profileImage}
                            alt={portfolioData.name}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                            onError={(e) => {
                                e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop";
                            }}
                        />

                        {/* Overlay Card */}
                        <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                            <h2 className="font-bold text-gray-900 text-lg mb-1">{portfolioData.name}</h2>
                            <p className="font-medium text-gray-600 text-sm">Full Stack Developer</p>
                            <p className="text-xs text-gray-500">Based in India</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Hero;
