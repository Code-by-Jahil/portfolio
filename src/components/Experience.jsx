import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="mb-32">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12 flex items-center gap-4"
            >
                <div className="p-3 bg-white/50 dark:bg-white/10 rounded-xl shadow-sm"><Briefcase className="text-gray-700 dark:text-gray-200" size={24} /></div>
                <h3 className="text-3xl font-bold text-gray-800 dark:text-white">Experience</h3>
            </motion.div>

            <div className="space-y-8 relative">
                {/* Vertical Line */}
                <div className="absolute left-[28px] top-4 bottom-4 w-0.5 bg-gray-300/50 dark:bg-gray-700/50 hidden md:block" />

                {portfolioData.experience.map((exp, index) => (
                    <motion.div
                        key={exp.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="relative md:pl-20"
                    >
                        {/* Dot on Line */}
                        <div className="absolute left-[20px] top-6 w-4 h-4 rounded-full bg-white border-4 border-indigo-400 shadow-md z-10 hidden md:block" />

                        <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/50 dark:border-white/10 p-6 rounded-[20px] shadow-sm hover:shadow-md transition-shadow group">
                            <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm overflow-hidden p-1 flex items-center justify-center">
                                        <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain rounded-lg" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{exp.company}</h4>
                                        <p className="font-medium text-gray-600 dark:text-gray-300">{exp.role}</p>
                                    </div>
                                </div>
                                <span className="inline-block mt-2 md:mt-0 px-3 py-1 bg-white/60 dark:bg-white/10 rounded-full text-xs font-bold text-indigo-500 dark:text-indigo-300 uppercase tracking-widest shadow-inner">
                                    {exp.duration}
                                </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{exp.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
