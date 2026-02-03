import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';

const Skills = () => {
    return (
        <section id="skills" className="mb-32">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/30 dark:bg-black/20 backdrop-blur-md border border-white/40 dark:border-white/10 rounded-[40px] p-8 md:p-12 shadow-xl"
            >
                <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Technical Arsenal</h3>
                <div className="flex flex-wrap gap-4">
                    {portfolioData.skills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.1 }}
                            className="bg-white/40 dark:bg-white/10 border border-white/50 dark:border-white/10 px-6 py-3 rounded-2xl text-gray-700 dark:text-gray-200 font-medium cursor-default shadow-sm hover:shadow-md transition-all hover:bg-white/80 dark:hover:bg-white/20"
                        >
                            {skill}
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
