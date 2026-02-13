import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Rocket, 
  ArrowRight, 
  CheckCircle, 
  Users, 
  Briefcase,
  Sparkles,
  ChevronRight,
  Code2,
  Shield,
  Database,
  Cpu,
  Globe,
  PenTool
} from 'lucide-react';

const CallToAction = () => {
  const navigate = useNavigate();

  const projectCategories = [
    { name: "DevOps Projects", icon: Rocket, color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-50", textColor: "text-blue-700" },
    { name: "Data Analyst Projects", icon: Database, color: "from-purple-500 to-pink-500", bgColor: "bg-purple-50", textColor: "text-purple-700" },
    { name: "AutoCAD Projects", icon: PenTool, color: "from-green-500 to-emerald-500", bgColor: "bg-green-50", textColor: "text-green-700" },
    { name: "AI Projects", icon: Cpu, color: "from-orange-500 to-red-500", bgColor: "bg-orange-50", textColor: "text-orange-700" },
    { name: "Cyber Security", icon: Shield, color: "from-red-500 to-rose-500", bgColor: "bg-red-50", textColor: "text-red-700" },
    { name: "Web Development", icon: Globe, color: "from-indigo-500 to-blue-500", bgColor: "bg-indigo-50", textColor: "text-indigo-700" }
  ];

  const companies = [
    "Microsoft", "Adobe", "Meta", "Amazon", 
    "Walmart", "Accenture", "PayPal", "Oracle",
    "Salesforce", "Google"
  ];

  const stats = [
    { label: "Live Projects", value: "50+", icon: Briefcase },
    { label: "Active Learners", value: "10k+", icon: Users },
    { label: "Success Rate", value: "94%", icon: Rocket }
  ];

  return (
    <section className="relative w-full bg-gradient-to-br from-slate-50 via-white to-blue-50 py-24 overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-gradient-to-br from-indigo-200/30 to-pink-200/30 rounded-full blur-3xl animate-pulse delay-1000" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #4f46e5 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Animated Lines */}
        <svg className="absolute top-0 left-0 w-full h-full opacity-10">
          <pattern id="pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M0 30 L60 30 M30 0 L30 60" stroke="#4f46e5" strokeWidth="0.5" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">Project-Based Learning Platform</span>
            </motion.div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                <span className="text-gray-900">Projects That Shape</span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Your Future
                </span>
              </h1>

              <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
                Industry-ready projects with exclusive opportunities. Master in-demand skills 
                through real-world challenges and build an impressive portfolio.
              </p>
            </div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-3 gap-6 py-6"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                  </div>
                );
              })}
            </motion.div>

            {/* Project Categories Grid */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Popular Project Categories
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {projectCategories.map((project, index) => {
                  const Icon = project.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, x: 4 }}
                      className={`flex items-center gap-2 p-2 rounded-lg ${project.bgColor} group cursor-default`}
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${project.color} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className={`text-sm font-medium ${project.textColor}`}>
                        {project.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open("https://docs.google.com/forms/d/e/1FAIpQLSdV28Z8FaTpOCm54BpChAh0tleDwQaoWWsSBNUI4uCNSbsQMA/viewform", "_blank")}
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-indigo-600/30 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get Started Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/course-list")}
                className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Explore Projects</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>

            {/* Trusted By Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="pt-8 border-t border-gray-200"
            >
              <p className="text-sm text-gray-500 mb-4 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Trusted by professionals from leading companies
              </p>
              <div className="flex flex-wrap gap-2">
                {companies.slice(0, 6).map((company, index) => (
                  <motion.span
                    key={company}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:border-blue-200 hover:text-blue-600 hover:shadow-sm transition-all cursor-default"
                  >
                    {company}
                  </motion.span>
                ))}
                <span className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 rounded-lg text-sm font-medium border border-blue-100">
                  +4 more
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Main Image Card */}
            <div className="relative">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-2xl opacity-20" />
              
              {/* Image Container */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Team working on projects"
                  className="w-full h-[500px] object-cover"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                {/* Floating Stats Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                        <Code2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Active Projects</p>
                        <p className="text-xs text-gray-500">Ready to join</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">24</p>
                      <p className="text-xs text-gray-500">this week</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Badge - Top */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg border border-white/20"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-gray-900">Industry Ready</span>
                  </div>
                </motion.div>

                {/* Floating Badge - Right */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg border border-white/20"
                >
                  <div className="flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-purple-500" />
                    <span className="text-sm font-medium text-gray-900">Real Projects</span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Success Stories Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="absolute -bottom-8 -left-8 bg-white rounded-xl shadow-xl p-4 border border-gray-200 min-w-[200px]"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1,2,3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 border-2 border-white" />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">10k+ Success</p>
                  <p className="text-xs text-gray-500">Stories & counting</p>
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
          <span className="text-xs text-gray-400">Start your journey</span>
          <div className="w-5 h-8 border-2 border-gray-300 rounded-full flex justify-center">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-2"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CallToAction;