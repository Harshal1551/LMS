import React from "react";
import { motion } from "framer-motion";
import { assets } from "../../assets/assets";
import { Building2, Sparkles } from 'lucide-react';

const logos = [
  { icon: assets.microsoft_logo, name: "Microsoft" },
  { icon: assets.walmart_logo, name: "Walmart" },
  { icon: assets.accenture_logo, name: "Accenture" },
  { icon: assets.adobe_logo, name: "Adobe" },
  { icon: assets.paypal_logo, name: "PayPal" },
  { icon: assets.amazon_logo, name: "Amazon" },
  { icon: assets.meta_logo, name: "Meta" },
  { icon: assets.salesforce_logo, name: "Salesforce" },
  { icon: assets.oracle_logo, name: "Oracle" },
  { icon: assets.qualcomm_logo, name: "Qualcomm" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

const Companies = () => {
  return (
    <section className="relative w-full bg-gradient-to-b from-white to-gray-50/50 py-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, gray 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 mb-6"
          >
            <Building2 className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Trusted Partners</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Trusted by professionals from
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> leading organizations</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our graduates are hired by top companies worldwide. Join them and accelerate your career.
          </p>
        </motion.div>

        {/* Desktop Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-8"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -8,
                transition: { type: "spring", stiffness: 400, damping: 10 }
              }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300">
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-indigo-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Logo */}
                <div className="relative flex items-center justify-center h-16">
                  <img
                    src={logo.icon}
                    alt={`${logo.name} logo`}
                    className="max-w-full max-h-12 w-auto object-contain opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                  />
                </div>

                {/* Company Name Tooltip */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-medium text-gray-600 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100 whitespace-nowrap">
                    {logo.name}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile Slider */}
        <div className="md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative"
          >
            {/* Gradient Fade Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent z-10" />
            
            {/* Scrolling Logos */}
            <div className="overflow-hidden">
              <motion.div
                className="flex gap-6"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 30,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                {[...logos, ...logos, ...logos].map((logo, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 bg-white rounded-xl px-6 py-4 shadow-sm border border-gray-100"
                  >
                    <img
                      src={logo.icon}
                      alt={logo.name}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { label: "Partner Companies", value: "50+", icon: Building2 },
            { label: "Successful Placements", value: "5,000+", icon: Sparkles },
            { label: "Hiring Partners", value: "100+", icon: Building2 },
            { label: "Avg. Salary Hike", value: "65%", icon: Sparkles },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex justify-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-2 mt-12 text-sm text-gray-500"
        >
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 border-2 border-white"
              />
            ))}
          </div>
          <span>Trusted by <strong className="text-gray-900">10,000+</strong> learners worldwide</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Companies;