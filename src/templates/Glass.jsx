import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';

const Glass = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 font-sans selection:bg-purple-200">

            {/* Background Orbs */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-400 rounded-full blur-[120px] opacity-30 animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-400 rounded-full blur-[120px] opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] md:w-auto md:min-w-[400px] h-14 bg-white/30 backdrop-blur-md border border-white/40 rounded-full flex justify-between items-center px-6 shadow-sm z-50">
                <span className="font-bold text-gray-800">{portfolioData.name}</span>
                <div className="flex gap-4 text-sm text-gray-600">
                    <a href="#" className="hover:text-black transition-colors">Work</a>
                    <a href="#" className="hover:text-black transition-colors">Skills</a>
                </div>
            </nav>

            <main className="pt-40 px-6 pb-20 max-w-5xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <span className="inline-block px-4 py-2 bg-white/40 backdrop-blur-sm rounded-full text-indigo-600 text-sm font-medium mb-6">
                            Available for hire
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6">
                            Where Logic Meets  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Creativity</span>
                        </h1>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            {portfolioData.bio}
                        </p>
                        <button className="px-8 py-4 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl">
                            View My Projects
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] bg-white/20 backdrop-blur-xl border border-white/50 rounded-[40px] shadow-2xl p-6 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent" />
                            <div className="relative z-10 h-full flex flex-col justify-end">
                                <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm">
                                    <p className="font-medium text-gray-800">Latest Commit</p>
                                    <div className="flex gap-2 mt-2">
                                        {portfolioData.skills.slice(0, 3).map(skill => (
                                            <span key={skill} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <section className="mb-24">
                    <h3 className="text-2xl font-bold text-gray-800 mb-10">Featured Projects</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {portfolioData.projects.map((project) => (
                            <motion.div
                                key={project.id}
                                whileHover={{ y: -10 }}
                                className="bg-white/40 backdrop-blur-lg border border-white/60 p-4 rounded-[30px] shadow-sm hover:shadow-md transition-all group"
                            >
                                <div className="aspect-square rounded-[20px] overflow-hidden mb-4 relative">
                                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                </div>
                                <div className="px-2">
                                    <h4 className="text-xl font-bold text-gray-900">{project.title}</h4>
                                    <p className="text-sm text-gray-500 mb-2">{project.category}</p>
                                    <p className="text-sm text-gray-700 line-clamp-2">{project.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Glass;
