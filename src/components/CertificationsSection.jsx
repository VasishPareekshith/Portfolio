'use client';

import { motion } from 'framer-motion';
import { Award, ExternalLink, CheckCircle } from 'lucide-react';

const certifications = [
  {
    id: 'azure-ai',
    title: 'Azure AI Fundamentals',
    issuer: 'Microsoft',
    credentialId: 'AZ-900',
    date: '2024',
    status: 'Active',
    description: 'Demonstrates foundational knowledge of artificial intelligence and machine learning concepts on Microsoft Azure.',
    skills: [
      'AI and Machine Learning Concepts',
      'Azure AI Services',
      'Computer Vision',
      'Natural Language Processing',
      'Conversational AI',
      'Knowledge Mining'
    ],
    verificationUrl: 'https://learn.microsoft.com/en-us/certifications/azure-ai-fundamentals/',
    badgeColor: 'from-blue-500 to-cyan-500',
    icon: Award
  }
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Certifications
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Professional certifications that validate my expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="glass rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                {/* Badge Header */}
                <div className="text-center mb-6">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${cert.badgeColor} mb-4`}
                  >
                    <cert.icon size={40} className="text-white" />
                  </motion.div>
                  
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                      {cert.title}
                    </h3>
                    <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs rounded-full font-medium">
                      {cert.status}
                    </span>
                  </div>
                  
                  <p className="text-lg font-semibold text-gray-600 dark:text-gray-300">
                    {cert.issuer}
                  </p>
                </div>

                {/* Credential Info */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Credential ID</span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{cert.credentialId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Issued</span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{cert.date}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>

                {/* Skills Covered */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Skills Covered
                  </h4>
                  <div className="space-y-2">
                    {cert.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-2"
                      >
                        <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Verification Link */}
                <motion.a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                >
                  <ExternalLink size={16} />
                  <span className="font-medium">Verify Credential</span>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Certifications Coming Soon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass rounded-3xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              More Certifications Coming Soon
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
              {[
                'MongoDB Associate Developer',
                'AWS Solutions Architect'
              ].map((cert, index) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-3 bg-white/50 dark:bg-gray-700/50 rounded-xl text-center"
                >
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {cert}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    In Progress
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
