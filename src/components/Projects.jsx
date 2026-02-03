import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';

const Projects = () => {
    return (
        <section id="work" className="mb-32 scroll-mt-28">
            <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-3xl font-bold text-gray-800 mb-12"
            >
                Featured Projects
            </motion.h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {portfolioData.projects.map((project, i) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -12, scale: 1.02 }}
                        className="bg-white/40 backdrop-blur-lg border border-white/60 p-4 rounded-[30px] shadow-sm hover:shadow-xl transition-all group cursor-pointer"
                    >
                        <div className="aspect-square rounded-[20px] overflow-hidden mb-4 relative">
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                        </div>
                        <div className="px-2">
                            <h4 className="text-xl font-bold text-gray-900">{project.title}</h4>
                            <p className="text-sm text-gray-500 mb-2 font-medium">{project.category}</p>
                            <p className="text-sm text-gray-700 line-clamp-2">{project.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
