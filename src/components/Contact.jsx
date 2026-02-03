import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, Twitter } from 'lucide-react';

const Contact = () => {
    const contactLinks = [
        {
            name: 'GitHub',
            icon: <Github size={24} />,
            value: 'Check my code',
            link: portfolioData.social.github,
            color: 'hover:text-gray-900'
        },
        {
            name: 'LinkedIn',
            icon: <Linkedin size={24} />,
            value: 'Connect with me',
            link: portfolioData.social.linkedin,
            color: 'hover:text-blue-700'
        },
        {
            name: 'Email',
            icon: <Mail size={24} />,
            value: portfolioData.social.email,
            link: `mailto:${portfolioData.social.email}`,
            color: 'hover:text-red-500'
        },
        {
            name: 'Phone',
            icon: <Phone size={24} />,
            value: portfolioData.social.phone,
            link: `tel:${portfolioData.social.phone.replace(/\s/g, '')}`,
            color: 'hover:text-green-600'
        }
    ];

    return (
        <section id="contact" className="mb-32">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Let's Connect</h2>
                <p className="text-gray-600">Open for opportunities and collaborations.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {contactLinks.map((item, index) => (
                    <motion.a
                        key={item.name}
                        href={item.link}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className={`bg-white/40 backdrop-blur-md border border-white/50 p-6 rounded-2xl flex flex-col items-center gap-4 shadow-sm hover:shadow-lg transition-all group ${item.color}`}
                    >
                        <div className="p-4 bg-white/60 rounded-full shadow-inner text-gray-700 group-hover:scale-110 transition-transform">
                            {item.icon}
                        </div>
                        <div className="text-center">
                            <h4 className="font-bold text-gray-800">{item.name}</h4>
                            <p className="text-sm text-gray-500 mt-1">{item.value}</p>
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    );
};

export default Contact;
