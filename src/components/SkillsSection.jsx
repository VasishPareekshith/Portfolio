'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, 
  Database, 
  Cloud, 
  Smartphone, 
  Palette, 
  Wrench
} from 'lucide-react';

const skillCategories = [
  {
    id: 'languages',
    name: 'Languages',
    icon: Code,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'JavaScript', description: 'Advanced proficiency in modern ES6+ features' },
      { name: 'Python', description: 'Data science and backend development' },
      { name: 'Java', description: 'Object-oriented programming and Algorithms' },
      { name: 'C++', description: 'Basic programming' },
      { name: 'C', description: 'Basic programming' },
    ]
  },
  {
    id: 'frontend',
    name: 'Frontend',
    icon: Palette,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'React', description: 'Hooks, Context, and modern patterns' },
      { name: 'Next.js', description: 'SSR, SSG, and App Router' },
      { name: 'Tailwind CSS', description: 'Utility-first styling and responsive design' },
      { name: 'HTML', description: 'Structuring the web' },
      { name: 'CSS', description: 'Styling the web' },
      { name: 'AWS', description: 'Amplify, S3, CloudFront, Route 53' },
    ]
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: Database,
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Node.js', description: 'Express, Fastify, and middleware' },
      { name: 'Express.js', description: 'RESTful APIs and routing' },
      { name: 'MongoDB', description: 'NoSQL database design and optimization' },
      { name: 'MySQL', description: 'Relational database management' },
      { name: 'AWS', description: 'Lambda, API Gateway, DynamoDB, S3' },
    ]
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    icon: Cloud,
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'AWS', description: 'Cloud Services' },
      { name: 'Azure', description: 'AI Fundamentals' },
      { name: 'GitHub', description: 'GitHub Actions, CI/CD' },
    ]
  },
  {
    id: 'tools',
    name: 'Tools',
    icon: Wrench,
    color: 'from-gray-500 to-slate-500',
    skills: [
      { name: 'Git', description: 'Version control and collaboration' },
      { name: 'VS Code', description: 'Advanced IDE configuration' },
      { name: 'Figma', description: 'UI/UX design and prototyping' },
      { name: 'Canva', description: 'Designing' },
    ]
  }
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('languages');

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Skills & Technologies
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {skillCategories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <category.icon size={20} />
              <span className="font-medium">{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skillCategories
              .find(cat => cat.id === activeCategory)
              ?.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group relative"
                >
                  <div className="glass rounded-2xl p-6 h-full shadow-lg hover:shadow-xl transition-all duration-300">
                    {/* Skill Header */}
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                        {skill.name}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {skill.description}
                    </p>

                    {/* Hover Effect */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl pointer-events-none"
                    />
                  </div>
                </motion.div>
              ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
