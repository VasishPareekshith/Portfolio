'use client';

import { motion } from 'framer-motion';
import {  Gamepad2, Music, Camera, BookOpen, Pencil } from 'lucide-react';

const interests = [
  { icon: Gamepad2, label: 'Gaming', color: 'text-green-500' },
  { icon: Music, label: 'Music', color: 'text-purple-500' },
  { icon: Camera, label: 'Photography', color: 'text-pink-500' },
  { icon: BookOpen, label: 'Reading', color: 'text-indigo-500' },
  { icon: Pencil, label: 'Editing', color: 'text-orange-500' },
];


export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Get to know the person behind the code
          </p>
        </motion.div>

        {/* Top Row - Who am I (Left) and What I do (Right) */}
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Left Side - Who am I */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-3xl p-8 shadow-2xl h-full">
              {/* Profile Image */}
              <div className="relative mx-auto w-32 h-32 mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse-slow" />
                <img 
                  src="/profilegpt.png" 
                  alt="Vasish Pareekshith" 
                  className="w-full h-full object-cover rounded-full"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 border-4 border-transparent border-t-blue-500 border-r-purple-500 rounded-full"
                />
              </div>

              <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200 text-center">
                Who am I?
              </h3>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  Hi, I'm Vasish Pareekshith, a Computer Science student at VIT Chennai with a strong interest 
                  in full-stack development. I enjoy building practical applications that solve real problems 
                  and add value to users.
                </p>
                <p>
                  My technical skills include working with the MERN stack (MongoDB, Express.js, React.js, Node.js), 
                  cloud platforms like AWS and Azure, and programming in C, C++, Java, Python, and JavaScript. 
                  I also have experience with SQL, UI/UX design, and building scalable applications.
                </p>
                <p>
                  I'm always looking to learn new technologies and improve my skills, with the goal of creating 
                  solutions that are both useful and user-friendly.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - What I do */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-3xl p-8 shadow-2xl h-full">
              <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200 text-center">
                What I Do
              </h3>
              <div className="grid gap-4">
                {[
                  {
                    title: 'Frontend Development',
                    description: 'Creating responsive and interactive user interfaces with React, TypeScript, and modern CSS frameworks.',
                  },
                  {
                    title: 'Backend Development',
                    description: 'Building scalable APIs and server-side applications using Node.js, Express, and various databases.',
                  },
                  {
                    title: 'Cloud & DevOps',
                    description: 'Deploying applications on cloud platforms like AWS and Azure, implementing CI/CD pipelines.',
                  },
                  {
                    title: 'Machine Learning',
                    description: 'Developing intelligent solutions using Python, TensorFlow, and various ML algorithms.',
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="p-4 bg-white/50 dark:bg-gray-700/50 rounded-xl hover:bg-white/70 dark:hover:bg-gray-700/70 transition-colors duration-200"
                  >
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row - When I'm not coding */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="glass rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200 text-center">
              When I'm not coding
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="flex items-center space-x-3 px-6 py-3 bg-white/70 dark:bg-gray-600/70 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <interest.icon className={`w-6 h-6 ${interest.color}`} />
                  <span className="text-base font-medium text-gray-700 dark:text-gray-300">
                    {interest.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
