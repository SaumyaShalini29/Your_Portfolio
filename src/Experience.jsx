/*import React from 'react';
import { motion } from 'framer-motion';
import nhpcLogo from './assets/nhpc-logo.png';
import heliosysLogo from './assets/heliosys-logo.png';
import certificate from './assets/certificate.png';
const experiences = [
  {
    company: "NHPC Limited",
    location: "Faridabad, Haryana",
    period: "December 2024 – January 2025",
    mode: "On-Site",
    role: "Web Development Intern",
    projectTitle: "📈 NHPC Stock Dashboard",
    description: "Developed a real-time stock monitoring dashboard for NHPC using PHP, MySQL & JavaScript. Integrated live BSE/NSE data tracking and created dynamic frontend views.",
    tech: ["PHP", "MySQL", "JavaScript"],
    logo: nhpcLogo,
    certificate: certificate,  // Link to certificate image
    learnings: [
      "Enhanced skills in PHP-MySQL integration and dynamic UI building.",
      "Learned to work with real-time financial data (BSE/NSE).",
    ],
    duration: "2 Months",
  },
  {
    company: "Heliosys Consultancy Services",
    location: "Remote",
    period: "May 2025 – August 2025",
    mode: "Remote",
    role: "Web Development Intern",
    projectTitle: "🧠 Smart Study Scheduler",
    description: "Contributed to the design and implementation of a smart study scheduler web app. Focused on building the analytics dashboard UI and improving user interaction flow using React.js.",
    tech: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    logo: heliosysLogo,
    learnings: [
      "Gained experience in responsive dashboard design using React & Tailwind.",
      "Collaborated remotely in an Agile team to build full-stack features.",
    ],
    duration: "3 Months",
  },
];

export default function Experience() {
  return (
    <div className="min-h-screen bg-black px-4 py-12 text-white flex flex-col items-center">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-pulse"
      >
        💼 Experience & Internships
      </motion.h1>

      <motion.a
        href="https://drive.google.com/your-resume-link"  // 🔗 Replace with your actual resume link
        target="_blank"
        whileHover={{ scale: 1.1 }}
        className="bg-blue-600 text-white px-5 py-2 rounded-full shadow-lg hover:bg-blue-500 transition mb-10"
      >
        📄 Download Resume
      </motion.a>

      <div className="relative border-l-4 border-blue-600 pl-6 max-w-5xl w-full space-y-12">

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`relative flex flex-col md:flex-row md:items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className="absolute -left-7 top-5 bg-blue-600 border-4 border-blue-300 w-5 h-5 rounded-full"></div>

            <div className="hidden md:block md:w-1/2"></div>

            <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl hover:shadow-lg hover:border-blue-500 transition w-full md:w-1/2">
              <div className="flex items-center gap-3 mb-2">
                <img src={exp.logo} alt={exp.company} className="w-10 h-10 object-contain rounded-full border border-gray-500" />
                <div>
                  <h2 className="text-xl font-semibold text-blue-300">{exp.company}</h2>
                  <p className="text-sm text-gray-400 flex items-center">
                    {exp.period} • {exp.mode}
                    <span className="ml-2 text-xs bg-gray-700 text-white px-2 py-1 rounded-full">{exp.duration}</span>
                  </p>
                </div>
              </div>

              <p className="text-sm italic text-gray-500">{exp.location}</p>
              <p className="mt-2 font-medium text-lg text-white">{exp.role}</p>
              <p className="mt-2 text-blue-400 font-semibold">{exp.projectTitle}</p>
              <p className="mt-2 text-gray-300">{exp.description}</p>

              <ul className="mt-3 list-disc list-inside text-sm text-gray-400 space-y-1">
                {exp.learnings.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tech.map((tag, i) => (
                  <span key={i} className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full hover:scale-105 transition">{tag}</span>
                ))}
              </div>

              {exp.certificate && (
                <a
                  href={exp.certificate}
                  target="_blank"
                  className="block mt-4 text-blue-400 text-sm hover:underline"
                >
                  📜 View Certificate
                </a>
              )}
            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
}
*/
/*
import React from 'react';
import { motion } from 'framer-motion';
import nhpcLogo from './assets/nhpc-logo.png';
import heliosysLogo from './assets/heliosys-logo.png';

const experiences = [
  {
    company: "NHPC Limited",
    location: "Faridabad, Haryana",
    period: "December 2024 – January 2025",
    mode: "On-Site",
    role: "Web Development Intern",
    projectTitle: "📈 NHPC Stock Dashboard",
    description: "Developed a real-time stock monitoring dashboard for NHPC using PHP, MySQL & JavaScript. Integrated live BSE/NSE data tracking and created dynamic frontend views.",
    tech: ["PHP", "MySQL", "JavaScript"],
    logo: nhpcLogo,
  },
  {
    company: "Heliosys Consultancy Services",
    location: "Remote",
    period: "May 2025 – August 2025",
    mode: "Remote",
    role: "Web Development Intern",
    projectTitle: "🧠 Smart Study Scheduler",
    description: "Contributed to the design and implementation of a smart study scheduler web app. Focused on building the analytics dashboard UI and improving user interaction flow using React.js.",
    tech: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    logo: heliosysLogo,
  },
];

export default function Experience() {
  return (
    <div className="min-h-screen bg-black px-4 py-12 text-white flex flex-col items-center">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold mb-14 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-pulse"
      >
        💼 Experience & Internships
      </motion.h1>

      <div className="relative border-l-4 border-blue-600 pl-6 max-w-5xl w-full space-y-12">

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`relative flex flex-col md:flex-row md:items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className="absolute -left-7 top-5 bg-blue-600 border-4 border-blue-300 w-5 h-5 rounded-full"></div>

            {/* Timeline Connector 
            <div className="hidden md:block md:w-1/2"></div>

            {/* Card *
            <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl hover:shadow-lg hover:border-blue-500 transition w-full md:w-1/2">
              {/* Logo *
              <div className="flex items-center gap-3 mb-2">
                <img src={exp.logo} alt={exp.company} className="w-10 h-10 object-contain rounded-full border border-gray-500" />
                <div>
                  <h2 className="text-xl font-semibold text-blue-300">{exp.company}</h2>
                  <p className="text-sm text-gray-400">{exp.period} • {exp.mode}</p>
                </div>
              </div>

              <p className="text-sm italic text-gray-500">{exp.location}</p>
              <p className="mt-2 font-medium text-lg text-white">{exp.role}</p>
              <p className="mt-2 text-blue-400 font-semibold">{exp.projectTitle}</p>
              <p className="mt-2 text-gray-300">{exp.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tech.map((tag, i) => (
                  <span key={i} className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full hover:scale-105 transition">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
}
  */
 import React from 'react';
import { motion } from 'framer-motion';
import nhpcLogo from './assets/nhpc-logo.png';
import heliosysLogo from './assets/heliosys-logo.png';
import nhpcCertificate from './assets/certificate.jpeg';  // ✅ Make sure this exists in assets folder

const experiences = [
  {
    company: "NHPC Limited",
    location: "Faridabad, Haryana",
    period: "December 2024 – January 2025",
    mode: "On-Site",
    role: "Web Development Intern",
    projectTitle: "📈 NHPC Stock Dashboard",
    description: "Developed a real-time stock monitoring dashboard for NHPC using PHP, MySQL & JavaScript. Integrated live BSE/NSE data tracking and created dynamic frontend views.",
    tech: ["PHP", "MySQL", "JavaScript"],
    logo: nhpcLogo,
    certificate: nhpcCertificate,
    learnings: [
      "Improved dynamic frontend development using PHP and JavaScript.",
      "Learned to fetch and display live stock market data (BSE/NSE)."
    ],
    duration: "2 Months",
  },
  {
    company: "Heliosys Consultancy Services",
    location: "Remote",
    period: "May 2025 – August 2025",
    mode: "Remote",
    role: "Web Development Intern",
    projectTitle: "🧠 Smart Study Scheduler",
    description: "Contributed to the design and implementation of a smart study scheduler web app. Focused on building the analytics dashboard UI and improving user interaction flow using React.js.",
    tech: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    logo: heliosysLogo,
    learnings: [
      "Enhanced UI/UX using React and Tailwind CSS.",
      "Gained experience in building and deploying full-stack web applications."
    ],
    duration: "3 Months",
  },
];

export default function Experience() {
  return (
    <div className="min-h-screen bg-black px-4 py-12 text-white flex flex-col items-center">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold mb-14 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-pulse"
      >
        💼 Experience & Internships
      </motion.h1>

      <div className="relative border-l-4 border-blue-600 pl-6 max-w-5xl w-full space-y-12">

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`relative flex flex-col md:flex-row md:items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className="absolute -left-7 top-5 bg-blue-600 border-4 border-blue-300 w-5 h-5 rounded-full"></div>

            <div className="hidden md:block md:w-1/2"></div>

            <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl hover:shadow-lg hover:border-blue-500 transition w-full md:w-1/2">
              <div className="flex items-center gap-3 mb-2">
                <img src={exp.logo} alt={exp.company} className="w-10 h-10 object-contain rounded-full border border-gray-500" />
                <div>
                  <h2 className="text-xl font-semibold text-blue-300">{exp.company}</h2>
                  <p className="text-sm text-gray-400 flex items-center">
                    {exp.period} • {exp.mode}
                    <span className="ml-2 text-xs bg-gray-800 text-white px-2 py-1 rounded-full">{exp.duration}</span>
                  </p>
                </div>
              </div>

              <p className="text-sm italic text-gray-500">{exp.location}</p>
              <p className="mt-2 font-medium text-lg text-white">{exp.role}</p>
              <p className="mt-2 text-blue-400 font-semibold">{exp.projectTitle}</p>
              <p className="mt-2 text-gray-300">{exp.description}</p>

              <ul className="mt-3 list-disc list-inside text-sm text-gray-400 space-y-1">
                {exp.learnings && exp.learnings.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tech.map((tag, i) => (
                  <span key={i} className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full hover:scale-105 transition">{tag}</span>
                ))}
              </div>

              {exp.certificate && (
                <a
                  href={exp.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-4 text-blue-400 text-sm hover:underline"
                >
                  📜 View Certificate
                </a>
              )}
            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
}

