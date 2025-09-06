'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  ExternalLink, 
  X, 
  Calendar,
  Users,
  Monitor,
  Smartphone,
  Brain
} from 'lucide-react';

const projects = [
  {
    id: 'resolveradar',
    title: 'ResolveRadar',
    subtitle: 'Complaint Management System',
    category: 'Web',
    image: '/api/placeholder/600/400',
    description: 'A comprehensive complaint management system built with React and Node.js, featuring real-time updates, user authentication, and admin dashboard.',
    longDescription: 'ResolveRadar is a full-stack web application designed to streamline complaint management processes. The system includes user registration, complaint submission, real-time status tracking, and comprehensive admin controls. Built with modern technologies and deployed on AWS.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'AWS'],
    features: [
      'User Authentication & Authorization',
      'Real-time Complaint Tracking',
      'Admin Dashboard with Analytics',
      'Email Notifications',
      'File Upload Support',
      'Responsive Design'
    ],
    github: 'https://github.com/vasishpareekshith/resolveradar',
    live: 'https://resolveradar.vercel.app',
    date: '2024',
    team: 'Solo Project',
    icon: Monitor,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'lifelens',
    title: 'LifeLens',
    subtitle: 'Personal Diary Application',
    category: 'Web',
    image: '/api/placeholder/600/400',
    description: 'A beautiful and intuitive diary app built with React Native, featuring rich text editing, mood tracking, and data visualization.',
    longDescription: 'LifeLens is a cross-platform mobile application that helps users maintain a personal diary with advanced features like mood tracking, photo attachments, and insightful analytics. The app provides a secure and private space for personal reflection.',
    technologies: ['React Native', 'Expo', 'Firebase', 'AsyncStorage', 'React Navigation'],
    features: [
      'Rich Text Editor',
      'Mood Tracking & Analytics',
      'Photo & Media Support',
      'Search & Filter Entries',
      'Data Export',
      'Offline Support'
    ],
    github: 'https://github.com/vasishpareekshith/lifelens',
    live: 'https://lifelens.app',
    date: '2024',
    team: 'Solo Project',
    icon: Smartphone,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'nutrimatch',
    title: 'NutriMatch',
    subtitle: 'Food Recommendation System',
    category: 'Web',
    image: '/api/placeholder/600/400',
    description: 'An intelligent food recommendation system using machine learning algorithms to suggest personalized meals based on user preferences and nutritional needs.',
    longDescription: 'NutriMatch leverages machine learning to provide personalized food recommendations. The system analyzes user preferences, dietary restrictions, and nutritional requirements to suggest optimal meal plans. Built with Python and deployed on Azure.',
    technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Flask', 'Azure', 'PostgreSQL'],
    features: [
      'ML-based Recommendations',
      'Nutritional Analysis',
      'Dietary Restriction Support',
      'Meal Planning',
      'Calorie Tracking',
      'Recipe Database'
    ],
    github: 'https://github.com/vasishpareekshith/nutrimatch',
    live: 'https://nutrimatch.azurewebsites.net',
    date: '2023',
    team: 'Team of 3',
    icon: Brain,
    color: 'from-green-500 to-emerald-500'
  }
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A showcase of my recent work and side projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project.id)}
              >
                <div className="glass rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Project Image */}
                  <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <project.icon size={64} className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${project.color}`}>
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                        {project.title}
                      </h3>
                      <div className="flex space-x-2">
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                        >
                          <Github size={18} />
                        </motion.a>
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors duration-200"
                        >
                          <ExternalLink size={18} />
                        </motion.a>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      {project.subtitle}
                    </p>

                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Project Meta */}
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{project.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users size={14} />
                        <span>{project.team}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const project = projects.find(p => p.id === selectedProject);
                if (!project) return null;

                return (
                  <div className="p-8">
                    {/* Modal Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                          {project.title}
                        </h3>
                        <p className="text-lg text-gray-600 dark:text-gray-300">
                          {project.subtitle}
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedProject(null)}
                        className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                      >
                        <X size={24} />
                      </motion.button>
                    </div>

                    {/* Project Image */}
                    <div className="relative h-64 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-2xl mb-6">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <project.icon size={80} className="text-gray-400 dark:text-gray-500" />
                      </div>
                    </div>

                    {/* Project Description */}
                    <div className="mb-6">
                      <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        About This Project
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {project.longDescription}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Key Features
                      </h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {project.features.map((feature, index) => (
                          <motion.div
                            key={feature}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                          >
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-4">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2 px-6 py-3 bg-gray-800 dark:bg-gray-700 text-white rounded-full hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-200"
                      >
                        <Github size={20} />
                        <span>View Code</span>
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                      >
                        <ExternalLink size={20} />
                        <span>Live Demo</span>
                      </motion.a>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
