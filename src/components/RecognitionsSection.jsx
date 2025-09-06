'use client';

import { motion } from 'framer-motion';
import { Heart, Users, Award, Calendar, MapPin } from 'lucide-react';

const recognitions = [
  {
    id: 'fine-arts-club',
    title: 'Fine Arts Club Member',
    organization: 'VIT Fine Arts Club',
    type: 'Volunteering',
    duration: '2022 - Present',
    description: 'Active member of the Fine Arts Club, contributing to cultural events and promoting artistic expression within the campus community.',
    achievements: [
      'Organized multiple cultural events and exhibitions',
      'Mentored junior students in various art forms',
      'Contributed to campus decoration for major events',
      'Collaborated with other clubs for inter-college competitions'
    ],
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    location: 'VIT, Chennai'
  },
  {
    id: 'vibrance-volunteer',
    title: 'Vibrance Volunteer',
    organization: 'VIT Cultural Fest',
    type: 'Event Management',
    duration: '2023 - 2024',
    description: 'Volunteered for Vibrance, the annual cultural fest of VIT, managing various events and ensuring smooth execution of activities.',
    achievements: [
      'Managed registration and coordination for multiple events',
      'Assisted in stage setup and technical requirements',
      'Coordinated with external performers and guests',
      'Ensured smooth execution of cultural competitions'
    ],
    icon: Users,
    color: 'from-purple-500 to-indigo-500',
    location: 'VIT, Chennai'
  }
];

export default function RecognitionsSection() {
  return (
    <section id="recognitions" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Recognitions & Volunteering
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My contributions to community and campus life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {recognitions.map((recognition, index) => (
            <motion.div
              key={recognition.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="glass rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                {/* Header */}
                <div className="flex items-start space-x-4 mb-6">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`p-4 rounded-2xl bg-gradient-to-r ${recognition.color}`}
                  >
                    <recognition.icon size={32} className="text-white" />
                  </motion.div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                        {recognition.title}
                      </h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs rounded-full font-medium">
                        {recognition.type}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-gray-600 dark:text-gray-300">
                      {recognition.organization}
                    </p>
                  </div>
                </div>

                {/* Meta Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <Calendar size={16} />
                    <span className="text-sm">{recognition.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <MapPin size={16} />
                    <span className="text-sm">{recognition.location}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {recognition.description}
                </p>

                {/* Achievements */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Key Contributions
                  </h4>
                  <ul className="space-y-2">
                    {recognition.achievements.map((achievement, achievementIndex) => (
                      <motion.li
                        key={achievementIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: achievementIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start space-x-3"
                      >
                        <Award size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {achievement}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        
      </div>
    </section>
  );
}
