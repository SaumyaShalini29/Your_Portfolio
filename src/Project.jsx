/*import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: '📚 BookStore Website',
    description: `The Bookstore Website is a user-friendly platform offering free books without login, 
making reading instantly accessible. After logging in, users can explore and access paid books across various genres. 
It features secure login data storage with MongoDB, a responsive contact page, dark mode for comfortable browsing, 
and full mobile screen compatibility for reading on the go.`,
  },
  {
    title: '📈 NHPC Share Price Watcher',
    description: `This stock market website was built using HTML, CSS, JavaScript, PHP, and MySQL to provide real-time 
insights into NSE and BSE stock data, specifically for NHPC. The platform features a clean UI, supports interactive 
charts, and ensures mobile responsiveness. Users can track stock trends and historical performance while data is 
securely stored and managed in a MySQL database.`,
  },

  {
  title: '🧠 Fake Message Detector using Machine Learning',
  description: `A machine learning-based system that detects fake or misleading messages in real-time. It analyzes text patterns, keywords, and linguistic features to classify messages as "real" or "fake." The model is trained on labeled datasets and improves its accuracy over time. This solution can be integrated into messaging platforms or email systems to flag suspicious content.`,
},
{
  title: '📚 Study Scheduler Using AI (StudyMate)',
  description: `An AI-powered web app that personalizes study plans and boosts productivity. Users can register, add subjects, and track progress through dynamic dashboards. Features include AI-generated daily/weekly plans, MCQ quizzes, Pomodoro timers with sound alerts, performance graphs, motivational quotes, to-do lists, and study streak tracking. The interface includes interactive charts and a calendar view for a comprehensive learning experience.`,
},
{
  title: '🧠 Gold_Price_Prediction',
  description: `This project predicts gold prices using historical economic indicators with two advanced regression models. It uses **Random Forest**, which handles general patterns well and reduces overfitting, and **Gradient Boosting**, which builds models sequentially for improved accuracy by correcting previous errors. Together, they offer reliable and precise predictions.
`,
}


];

const radius = 300;
const rotationDuration = 20;

const Project = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://www.technocrazed.com/wp-content/uploads/2015/12/black-wallpaper-to-set-as-background-10.jpg')",
        perspective: '1000px',
      }}
    >

      <h2 className="absolute top-8 text-white text-4xl font-bold z-20">💡 My Creations</h2>


      <div className="absolute w-1 h-[400px] bg-blue-500 z-20 mt-15" />


      <motion.div
        className="relative w-screen h-screen z-10"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: 360 }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: rotationDuration,
        }}
      >
        {projects.map((project, index) => {
          const angle = (index / projects.length) * 2 * Math.PI;
          const angleDeg = (index / projects.length) * 360;
          const x = radius * Math.cos(angle);
          const z = radius * Math.sin(angle);

          // Flip inner content when angle is between 90° and 270°
          const shouldFlip = angleDeg > 90 && angleDeg < 270;

          return (
            <motion.div
              key={index}
              className="absolute w-80"
              style={{
                top: '50%',
                left: '50%',
                transformStyle: 'preserve-3d',
                transform: `
                  translate(-50%, -50%)
                  translateX(${x}px)
                  translateZ(${z}px)
                  rotateY(${-angleDeg}deg)
                `,
              }}
            >
              <div
                className="w-80 border-2 border-blue-400 bg-white p-4 rounded-2xl shadow-2xl"
                style={{
                  transform: shouldFlip ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  backfaceVisibility: 'visible',
                }}
              >
                <h3 className="font-bold text-lg mb-2 text-black">{project.title}</h3>
                <p className="text-sm text-gray-700 whitespace-pre-line">{project.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default Project; 
*/
/*
import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "📚 BookStore Website",
    description: `The Bookstore Website is a user-friendly platform offering free books without login...`,
  },
  {
    title: "📈 NHPC Share Price Watcher",
    description: `This stock market website was built using HTML, CSS, JavaScript...`,
  },
  {
    title: "🧠 Fake Message Detector using ML",
    description: `A system that detects misleading messages using ML techniques...`,
  },
  {
    title: "📚 AI Study Scheduler (StudyMate)",
    description: `An AI-powered platform for personalized study plans...`,
  },
  {
    title: "🧠 Gold Price Prediction",
    description: `Predicts gold prices using Random Forest and Gradient Boosting...`,
  },
];

export default function ProjectShowcase() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 py-20 px-6 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">💡 My Creations</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.2,
              duration: 0.5,
              type: "spring",
            }}
            className="p-6 bg-white bg-opacity-5 rounded-2xl shadow-xl border border-blue-600 hover:shadow-2xl transform hover:-translate-y-1 transition"
          >
            <h3 className="text-xl font-semibold text-blue-400 mb-2">{project.title}</h3>
            <p className="text-gray-300 text-sm whitespace-pre-line">{project.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
*/
/*
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "📚 BookStore Website",
    description: `A user-friendly book platform with free and paid access, secure MongoDB login, mobile compatibility, and dark mode.`,
  },
  {
    title: "📈 NHPC Share Price Watcher",
    description: `Real-time stock tracking platform using PHP & MySQL with interactive charts and clean UI.`,
  },
  {
    title: "🧠 Fake Message Detector using ML",
    description: `Detects fake messages in real-time using ML by analyzing text patterns and keywords.`,
  },
  {
    title: "📚 AI Study Scheduler (StudyMate)",
    description: `AI-powered study assistant with personalized planning, MCQs, streak tracking, and Pomodoro timers.`,
  },
  {
    title: "💰 Gold Price Prediction",
    description: `Predicts gold prices using Random Forest & Gradient Boosting with economic indicators.`,
  },
];

const ProjectShowcase = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 py-20 px-4 text-white">
      <h2 className="text-4xl font-bold text-center mb-16 text-blue-400 drop-shadow-lg">
        💡 My Creative Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.2,
              duration: 0.6,
              type: "spring",
              stiffness: 60,
            }}
            onClick={() => setActiveProject(project)}
            className="relative group bg-white/10 backdrop-blur-md border border-blue-500 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
          >
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-blue-300 mb-2 drop-shadow">{project.title}</h3>
              <p className="text-sm text-gray-300 truncate">{project.description}</p>
            </div>
          </motion.div>
        ))}
      </div>


      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-900 p-8 rounded-2xl max-w-md w-full text-black dark:text-white relative"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="absolute top-3 right-4 text-2xl text-red-500"
                onClick={() => setActiveProject(null)}
              >
                ×
              </button>
              <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">
                {activeProject.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {activeProject.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectShowcase;
*/
/*
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "📚 BookStore Website",
    description: `A user-friendly book platform with free/paid access, secure login, dark mode, and mobile-first design.`,
    tags: ["Fullstack", "MongoDB", "Auth"],
    link: "https://github.com/your/bookstore",
  },
  {
    title: "📈 NHPC Share Price Watcher",
    description: `Real-time stock dashboard for NHPC using PHP, MySQL & JavaScript. Supports BSE/NSE tracking.`,
    tags: ["Frontend", "PHP", "MySQL"],
    link: "https://github.com/your/stock-watcher",
  },
  {
    title: "🧠 Fake Message Detector using ML",
    description: `Detects fake messages in real-time using NLP + ML by analyzing text features & pattern recognition.`,
    tags: ["Machine Learning", "NLP", "AI"],
    link: "https://github.com/your/fake-detector",
  },
  {
    title: "📚 Study Scheduler AI (StudyMate)",
    description: `AI-powered platform for custom daily/weekly planning, Pomodoro timers, MCQs, and performance analytics.`,
    tags: ["AI", "Productivity", "Fullstack"],
    link: "https://github.com/your/studymate",
  },
  {
    title: "💰 Gold Price Predictor",
    description: `Predicts gold prices with Random Forest & Gradient Boosting using historical economic indicators.`,
    tags: ["ML", "Regression", "Data Science"],
    link: "https://github.com/your/gold-predictor",
  },
];

const ProjectShowcase = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [glassy, setGlassy] = useState(true);

  return (
    <div
      className={`min-h-screen px-6 py-16 transition-colors duration-500 ${
        glassy
          ? "bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]"
          : "bg-[#0f172a]"
      } text-white font-sans`}
    >
      <div className="flex justify-between items-center max-w-6xl mx-auto mb-12">
        <h2 className="text-4xl font-bold text-blue-400 drop-shadow-xl tracking-wide">
          💡 My Creative Projects
        </h2>
        <button
          onClick={() => setGlassy(!glassy)}
          className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded text-sm"
        >
          Toggle Theme
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6, type: "spring" }}
            onClick={() => setActiveProject(project)}
            className="relative group cursor-pointer p-6 rounded-2xl border border-blue-600 bg-white/10 backdrop-blur-md shadow-2xl overflow-hidden hover:scale-[1.02] transition-transform"
          >
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 blur-md opacity-0 group-hover:opacity-100 transition duration-500 z-0"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2 text-blue-300">{project.title}</h3>
              <p className="text-sm text-gray-300 mb-3 truncate">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-blue-800 text-xs px-2 py-0.5 rounded-full text-white"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                className="text-sm text-blue-400 hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                🔗 View Project
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 100, scale: 0.8 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 100, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="bg-[#111827] text-white rounded-xl p-8 max-w-md w-full relative shadow-2xl border border-blue-500"
            >
              <button
                className="absolute top-3 right-4 text-2xl text-red-400 hover:text-red-600"
                onClick={() => setActiveProject(null)}
              >
                ×
              </button>
              <h3 className="text-2xl font-semibold mb-4 text-blue-400">{activeProject.title}</h3>
              <p className="text-gray-300 mb-4">{activeProject.description}</p>
              <div className="flex gap-2 flex-wrap mb-3">
                {activeProject.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-blue-800 text-xs px-2 py-0.5 rounded-full text-white"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <a
                href={activeProject.link}
                target="_blank"
                className="inline-block mt-2 text-blue-300 underline text-sm"
              >
                🔗 Visit Project
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectShowcase;
*/
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
  title: "📚 Automatic Attendance Management System",
  description: `Automates student attendance using Python and OpenCV-based face recognition. Maintains secure attendance logs in SQLite/CSV and provides an interactive Tkinter GUI for real-time management.`,
  tags: ["Python", "OpenCV", "Tkinter", "Face Recognition"],
  link: "https://github.com/SaumyaShalini29/Automatic-Attendence-Management-System",
},

{
  title: "📰 Voice Newspaper for Visually Impaired",
  description: `Helps visually impaired individuals access authentic news in text and audio formats. Scrapes news articles from selected websites, removes unwanted content like ads, and converts cleaned text into speech using Google Text-to-Speech (gTTS).`,
  tags: ["Python", "Web Scraping", "gTTS", "Accessibility"],
  link: "https://github.com/SaumyaShalini29/Voice_Newspaper_News",
},
{
  title: "📊 Netflix Data Analysis",
  description: `Analyzes Netflix shows and movies dataset using MySQL to extract business insights on content performance, viewer preferences, and rating trends. Explores tables like titles and credits to uncover top-rated genres, content type comparisons, and quality distributions.`,
  tags: ["MySQL", "SQL", "Data Analysis", "XAMPP"],
  link: "https://github.com/SaumyaShalini29/Netflix_SQL",
},

{
  title: "📱 Mobile Sales Dashboard",
  description: `Developed an interactive Power BI dashboard visualizing mobile sales performance with Month-To-Date (MTD) and Year-over-Year (YoY) comparisons. Implements KPIs, trend charts, and variance analyses for insights into revenue trends, regional performance, and target achievements.`,
  tags: ["Power BI", "DAX", "Data Visualization", "Business Analytics"],
  link: "https://github.com/SaumyaShalini29/Mobile_Sales_Dashboard",
},

  {
    title: "📚 BookStore Website",
    description: `A user-friendly book platform with free/paid access, secure login, dark mode, and mobile-first design.`,
    tags: ["Fullstack", "MongoDB", "Auth"],
    link: "https://github.com/SaumyaShalini29/BookStoreSite",
  },
  {
    title: "📈 NHPC Share Price Watcher",
    description: `Real-time stock dashboard for NHPC using PHP, MySQL & JavaScript. Supports BSE/NSE tracking.`,
    tags: ["Frontend", "PHP", "MySQL"],
    link: "https://github.com/SaumyaShalini29/Stock_price",
  },
  {
    title: "🧠 Fake Message Detector using ML",
    description: `Detects fake messages in real-time using NLP + ML by analyzing text features & pattern recognition.`,
    tags: ["Machine Learning", "NLP", "AI"],
    link: "https://github.com/SaumyaShalini29/FakeNewsPrediction",
  },
  {
    title: "📚 Study Scheduler AI (StudyMate)",
    description: `AI-powered platform for custom daily/weekly planning, Pomodoro timers, MCQs, and performance analytics.`,
    tags: ["AI", "Productivity", "Fullstack"],
    link: "https://github.com/SaumyaShalini29/smart-study-frontend",
  },
  {
    title: "💰 Gold Price Predictor",
    description: `Predicts gold prices with Random Forest & Gradient Boosting using historical economic indicators.`,
    tags: ["ML", "Regression", "Data Science"],
    link: "https://github.com/SaumyaShalini29/Gold_Price_Prediction",
  },
  {
  title: "🌧️ Rainfall Prediction Model",
  description: `Predicts rainfall using Random Forest and XGBoost based on historical weather features like humidity, pressure, and temperature.`,
  tags: ["ML", "Classification", "Weather Forecasting"],
  link: "https://github.com/your/rainfall-prediction", 
},
{
  title: "🩺 AI Powered Medical Assistance",
  description: `Offers intelligent medical support by analyzing symptoms and providing likely conditions using rule-based AI and symptom-checking logic.`,
  tags: ["AI", "Healthcare", "Rule-Based System"],
  link: "https://github.com/SaumyaShalini29/AI_Study_Scheduler", 
},
];

const ProjectShowcase = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="min-h-screen px-6 py-16 bg-black text-white font-sans">
      <div className="flex justify-between items-center max-w-6xl mx-auto mb-12">
        <h2 className="text-4xl font-bold text-blue-400 drop-shadow-xl tracking-wide">
          💡 My Creative Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6, type: "spring" }}
            onClick={() => setActiveProject(project)}
            className="relative group cursor-pointer p-6 rounded-2xl border border-blue-600 bg-white/10 backdrop-blur-md shadow-2xl overflow-hidden hover:scale-[1.02] transition-transform"
          >
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 blur-md opacity-0 group-hover:opacity-100 transition duration-500 z-0"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2 text-blue-300">{project.title}</h3>
              <p className="text-sm text-gray-300 mb-3 truncate">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-blue-800 text-xs px-2 py-0.5 rounded-full text-white"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                className="text-sm text-blue-400 hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                🔗 View Project
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 100, scale: 0.8 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 100, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="bg-[#111827] text-white rounded-xl p-8 max-w-md w-full relative shadow-2xl border border-blue-500"
            >
              <button
                className="absolute top-3 right-4 text-2xl text-red-400 hover:text-red-600"
                onClick={() => setActiveProject(null)}
              >
                ×
              </button>
              <h3 className="text-2xl font-semibold mb-4 text-blue-400">{activeProject.title}</h3>
              <p className="text-gray-300 mb-4">{activeProject.description}</p>
              <div className="flex gap-2 flex-wrap mb-3">
                {activeProject.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-blue-800 text-xs px-2 py-0.5 rounded-full text-white"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <a
                href={activeProject.link}
                target="_blank"
                className="inline-block mt-2 text-blue-300 underline text-sm"
              >
                🔗 Visit Project
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectShowcase;
