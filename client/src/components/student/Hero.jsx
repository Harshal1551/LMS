import React from "react";
import { motion } from "framer-motion";
import { assets } from "../../assets/assets";
import SearchBar from "../../components/student/SearchBar";
import { Link } from "react-router-dom";
import { 
  Code2, 
  Award, 
  Rocket, 
  Users, 
  ChevronRight,
  Sparkles,
  Briefcase
} from 'lucide-react';

const Hero = () => {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-200/30 to-purple-200/30 dark:from-cyan-500/10 dark:to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-60 -left-20 w-60 h-60 bg-gradient-to-br from-blue-200/30 to-indigo-200/30 dark:from-blue-500/10 dark:to-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 dark:from-emerald-500/10 dark:to-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Simple Grid Overlay - Fixed version */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        ></div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-left"
          >
            {/* Badge */}
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-cyan-100 dark:border-cyan-900/50 shadow-sm mb-8"
            >
              <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                Project-Based Learning Platform
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight"
            >
              <span className="text-slate-900 dark:text-white">Shape </span>
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
                Future Developers
              </span>
              <br />
              <span className="text-slate-900 dark:text-white">Through Real Projects</span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              variants={fadeInUp}
              className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed"
            >
              Gain hands-on experience by working on live, industry-relevant projects. 
              From beginner to advanced — build your portfolio with real-world challenges.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap gap-4 mt-8"
            >
              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300 flex items-center gap-2"
                >
                  Start Learning Today
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              
              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  Browse Projects
                </motion.button>
              </Link>
            </motion.div>

            {/* Stats / Features */}
            <motion.div 
              variants={fadeInUp}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-slate-200 dark:border-slate-800"
            >
              <div className="text-left">
                <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-2">
                  <Briefcase className="w-5 h-5" />
                  <span className="text-sm font-medium">Live Projects</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">50+</div>
              </div>
              
              <div className="text-left">
                <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-2">
                  <Users className="w-5 h-5" />
                  <span className="text-sm font-medium">Active Learners</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">10k+</div>
              </div>
              
              <div className="text-left">
                <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-2">
                  <Award className="w-5 h-5" />
                  <span className="text-sm font-medium">Certificates</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">Unlimited</div>
              </div>
            </motion.div>

            {/* Search Bar */}
            <motion.div 
              variants={fadeInUp}
              className="mt-8 max-w-xl"
            >
              <div className="relative">
                <SearchBar />
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Main Image Card */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur-2xl opacity-20 dark:opacity-30"></div>
              <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
                
                {/* Image */}
                <img
                  src={assets.hero_img || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"}
                  alt="Team collaborating on projects"
                  className="w-full h-[400px] object-cover"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent"></div>
                
                {/* Floating Stats Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                        <Code2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          Active Projects
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Ready to join
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">24</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">this week</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Floating Badges */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute -top-4 -left-4 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-3 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">Industry Ready</span>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-3 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-cyan-500" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">Real Projects</span>
                </div>
              </motion.div>
            </div>

            {/* Success Stories Mini Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-white dark:bg-slate-800 rounded-xl shadow-xl p-4 border border-slate-200 dark:border-slate-700 min-w-[200px]"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1,2,3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 border-2 border-white dark:border-slate-800"></div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">10k+ Success</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Stories & counting</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-slate-400 dark:text-slate-500">Scroll to explore</span>
          <div className="w-5 h-8 border-2 border-slate-300 dark:border-slate-700 rounded-full flex justify-center">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-cyan-500 rounded-full mt-2"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;