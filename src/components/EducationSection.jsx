'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

const educationData = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering Core',
    institution: 'Vellore Institute of Technology, Chennai Campus',
    location: 'Chennai, Tamil Nadu',
    duration: '2022 - 2026',
    status: 'Pursuing',
    grade: 'CGPA: 8.01/10',
    description: 'Currently pursuing B.Tech in Computer Science and Engineering Core with focus on software development and AI/ML',
    achievements: [
      'Participated in multiple hackathons and coding competitions',
      'Completed various projects in web development and machine learning'
    ],
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: '12th',
    degree: 'Higher Secondary Education',
    field: 'Physics, Chemistry, Mathematics and Computer Science',
    institution: 'Maharishi Vidya Mandir',
    location: 'Chennai, Tamil Nadu',
    duration: '2020 - 2022',
    status: 'Completed',
    grade: 'Percentage: 69%',
    description: 'Completed 12th standard with Physics, Chemistry, Mathematics and Computer Science as core subjects, laying strong foundation for engineering.',
    icon: Award,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: '10th',
    degree: 'Secondary Education',
    field: 'General Studies',
    institution: 'Kendriya Vidyalaya',
    location: 'Bangalore, Karnataka',
    duration: '2017 - 2019',
    status: 'Completed',
    grade: 'Percentage: 88%',
    description: 'Completed 10th standard with excellent performance across all subjects, developing strong analytical and problem-solving skills.',
    achievements: [
      'Secured 88% in board examinations',
      'Participated in inter-school competitions',
      'Active member of school science club',
      'Demonstrated leadership qualities in group activities'
    ],
    icon: Award,
    color: 'from-green-500 to-emerald-500'
  }
];

export default function EducationSection() {
  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Education
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My academic journey and achievements
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 transform md:-translate-x-0.5" />

          <div className="space-y-12">
            {educationData.map((education, index) => (
              <motion.div
                key={education.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-white dark:bg-gray-900 rounded-full border-4 border-blue-500 transform -translate-x-2 md:-translate-x-2 z-10" />

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="glass rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {/* Header */}
                    <div className="flex items-start space-x-4 mb-6">
                      <div className={`p-3 rounded-2xl bg-gradient-to-r ${education.color}`}>
                        <education.icon size={24} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                            {education.degree}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            education.status === 'Completed'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                          }`}>
                            {education.status}
                          </span>
                        </div>
                        <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {education.field}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 font-medium">
                          {education.institution}
                        </p>
                      </div>
                    </div>

                    {/* Meta Information */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                        <Calendar size={16} />
                        <span className="text-sm">{education.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                        <MapPin size={16} />
                        <span className="text-sm">{education.location}</span>
                      </div>
                    </div>

                    {/* Grade */}
                    <div className="mb-4">
                      <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-medium">
                        {education.grade}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                      {education.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              Beyond formal education, I'm committed to continuous learning through online courses, 
              certifications, and hands-on projects. I believe in staying updated with the latest 
              technologies and best practices in software development.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">50+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Online Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">10+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Certifications</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">100+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Hours of Learning</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
