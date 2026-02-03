import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';
import { User, Code } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="mb-32 scroll-mt-28">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 rounded-xl">
                        <User size={24} />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-800 dark:text-white">About Me</h3>
                </div>

                <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/50 dark:border-white/10 p-8 rounded-[30px] shadow-sm relative overflow-hidden">
                    <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed relative z-10">
                        {portfolioData.about}
                    </p>
                    <div className="absolute top-0 right-0 p-10 opacity-5 dark:opacity-10 dark:text-white">
                        <Code size={120} />
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
