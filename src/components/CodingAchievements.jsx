/*import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaMedal, FaTrophy, FaStar } from 'react-icons/fa';

const getBadge = (total) => {
  if (total >= 200) return { label: "Legendary Coder", icon: <FaTrophy className="text-yellow-400" /> };
  if (total >= 100) return { label: "Code Warrior", icon: <FaStar className="text-blue-400" /> };
  if (total >= 50) return { label: "Rising Coder", icon: <FaMedal className="text-green-400" /> };
  return { label: "New Coder", icon: <FaMedal className="text-gray-400" /> };
};

export default function CodingAchievements() {
  const [leetcodeData, setLeetcodeData] = useState(null);

  useEffect(() => {
    fetch('https://leetcode-stats-api.herokuapp.com/SaumyaShalini')
      .then(res => res.json())
      .then(data => {
        setLeetcodeData({
          totalSolved: data.totalSolved || 0,
          easy: data.easySolved || 0,
          medium: data.mediumSolved || 0,
          hard: data.hardSolved || 0,
          recentProblems: [
            { title: "View My LeetCode Profile", platform: "LeetCode", difficulty: "", link: "https://leetcode.com/u/SaumyaShalini/" }
          ]
        });
      })
      .catch(() => setLeetcodeData(null));
  }, []);

  if (!leetcodeData) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-blue-300 animate-pulse">Loading Coding Achievements...</p>
      </div>
    );
  }

  const badge = getBadge(leetcodeData.totalSolved);

  return (
    <div className="min-h-screen bg-black text-white py-16 px-6 font-sans">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-blue-400 text-center mb-10"
      >
        🚀 Coding Achievements
      </motion.h2>

      <div className="max-w-5xl mx-auto bg-gray-900 border border-blue-600 rounded-2xl p-8 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-semibold text-white mb-2">Total Solved: <span className="text-blue-400">{leetcodeData.totalSolved}</span></h3>
            <div className="flex gap-4 mt-2">
              <span className="bg-blue-700 px-3 py-1 rounded-full text-sm">Easy: {leetcodeData.easy}</span>
              <span className="bg-purple-700 px-3 py-1 rounded-full text-sm">Medium: {leetcodeData.medium}</span>
              <span className="bg-pink-700 px-3 py-1 rounded-full text-sm">Hard: {leetcodeData.hard}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6 sm:mt-0">
            {badge.icon}
            <span className="text-lg font-medium">{badge.label}</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {leetcodeData.recentProblems.map((prob, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-black border border-gray-700 p-5 rounded-xl hover:border-blue-500 transition"
            >
              <h4 className="text-lg font-semibold text-blue-300 mb-1">{prob.title}</h4>
              <p className="text-sm text-gray-400 mb-2">{prob.platform} {prob.difficulty && `• ${prob.difficulty}`}</p>
              <a href={prob.link} target="_blank" rel="noreferrer" className="text-blue-400 text-sm hover:underline">
                🔗 View
              </a>
            </motion.div>
          ))}

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black border border-gray-700 p-5 rounded-xl hover:border-green-500 transition"
          >
            <h4 className="text-lg font-semibold text-green-300 mb-1">GeeksforGeeks Profile</h4>
            <p className="text-sm text-gray-400 mb-2">Platform: GeeksforGeeks</p>
            <a href="https://www.geeksforgeeks.org/user/btech1566xj/" target="_blank" rel="noreferrer" className="text-green-400 text-sm hover:underline">
              🔗 View GFG
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
*/
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaMedal, FaTrophy, FaStar } from 'react-icons/fa';
import CountUp from 'react-countup';

const getBadge = (total) => {
  if (total >= 200) return { label: "Legendary Coder", icon: <FaTrophy className="text-yellow-400" /> };
  if (total >= 100) return { label: "Code Warrior", icon: <FaStar className="text-blue-400" /> };
  if (total >= 50) return { label: "Rising Coder", icon: <FaMedal className="text-green-400" /> };
  return { label: "New Coder", icon: <FaMedal className="text-gray-400" /> };
};

export default function CodingAchievements() {
  const [leetcodeData, setLeetcodeData] = useState({ totalSolved: 0, easy: 0, medium: 0, hard: 0, recentProblems: [] });
  const [gfgData, setGfgData] = useState({ problemSolved: 0, codingScore: 0, rank: 'N/A' });

  useEffect(() => {
    fetch('https://leetcode-stats-api.herokuapp.com/SaumyaShalini')
      .then(res => res.json())
      .then(data => {
        setLeetcodeData({
          totalSolved: data.totalSolved || 0,
          easy: data.easySolved || 0,
          medium: data.mediumSolved || 0,
          hard: data.hardSolved || 0,
          recentProblems: [
            { title: "View My LeetCode Profile", platform: "LeetCode", difficulty: "", link: "https://leetcode.com/u/SaumyaShalini/" }
          ]
        });
      })
      .catch(() => setLeetcodeData({ totalSolved: 0, easy: 0, medium: 0, hard: 0, recentProblems: [] }));

    fetch('https://gfg-data-api.vercel.app/api/user/btech1566xj')
      .then(res => res.json())
      .then(data => {
        setGfgData({
          problemSolved: data.solvedProblems || 0,
          codingScore: data.codingScore || 0,
          rank: data.rank || 'N/A'
        });
      })
      .catch(() => setGfgData({ problemSolved: 0, codingScore: 0, rank: 'N/A' }));
  }, []);

  const badge = getBadge(leetcodeData.totalSolved);

  return (
    <div className="min-h-screen bg-black text-white py-16 px-6 font-sans">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-blue-400 text-center mb-10"
      >
        🚀 Coding Achievements
      </motion.h2>

      <div className="max-w-5xl mx-auto bg-gray-900 border border-blue-600 rounded-2xl p-8 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-semibold text-white mb-2">
              Total Solved: <span className="text-blue-400">
                <CountUp end={leetcodeData.totalSolved} duration={2} />
              </span>
            </h3>
            <div className="flex gap-4 mt-2">
              <span className="bg-blue-700 px-3 py-1 rounded-full text-sm">Easy: <CountUp end={leetcodeData.easy} duration={1.5} /></span>
              <span className="bg-purple-700 px-3 py-1 rounded-full text-sm">Medium: <CountUp end={leetcodeData.medium} duration={1.5} /></span>
              <span className="bg-pink-700 px-3 py-1 rounded-full text-sm">Hard: <CountUp end={leetcodeData.hard} duration={1.5} /></span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6 sm:mt-0">
            {badge.icon}
            <span className="text-lg font-medium">{badge.label}</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {leetcodeData.recentProblems.map((prob, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-black border border-gray-700 p-5 rounded-xl hover:border-blue-500 transition"
            >
              <h4 className="text-lg font-semibold text-blue-300 mb-1">{prob.title}</h4>
              <p className="text-sm text-gray-400 mb-2">{prob.platform}</p>
              <a href={prob.link} target="_blank" rel="noreferrer" className="text-blue-400 text-sm hover:underline">
                🔗 View
              </a>
            </motion.div>
          ))}

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black border border-gray-700 p-5 rounded-xl hover:border-green-500 transition"
          >
            <h4 className="text-lg font-semibold text-green-300 mb-1">GeeksforGeeks Profile</h4>
            <p className="text-sm text-gray-400 mb-2">
              Solved: {gfgData?.problemSolved ?? 'Loading...'} • Score: {gfgData?.codingScore ?? 'Loading...'} • Rank: {gfgData?.rank ?? 'Loading...'}
            </p>
            <a href="https://www.geeksforgeeks.org/user/btech1566xj/" target="_blank" rel="noreferrer" className="text-green-400 text-sm hover:underline">
              🔗 View GFG
            </a>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black border border-gray-700 p-5 rounded-xl hover:border-yellow-500 transition"
          >
            <h4 className="text-lg font-semibold text-yellow-300 mb-1">Striver's 250+ DSA Problems (2025)</h4>
            <p className="text-sm text-gray-400 mb-2">Solved 250+ curated problems from Striver's DSA List in 2025.</p>
            <a href="https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/" target="_blank" rel="noreferrer" className="text-yellow-300 text-sm hover:underline">
              🔗 View Sheet
            </a>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}
