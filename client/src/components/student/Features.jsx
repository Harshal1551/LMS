import React, { useRef, useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import { motion, useAnimation, useInView } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { 
  Award, 
  Users, 
  MessageSquare, 
  BookOpen, 
  Briefcase,
  HelpCircle,
  Mail,
  Headphones,
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';

// --- 1. DATA: Enhanced with better icons and descriptions ---
const features = [
  {
    title: "Global Certificates",
    desc: "Earn industry-recognized certificates that showcase your project expertise to employers.",
    icon: Award,
    pdf: "/sample.pdf",
    external: true,
    id: "btn-certificate",
    gradient: "from-amber-500 to-orange-500"
  },
  {
    title: "Connect With Us",
    desc: "Follow our journey and never miss important updates about new projects and opportunities.",
    icon: Users,
    link: "/connect",
    cta: "Follow Now",
    id: "btn-connect",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "Microsoft Teams",
    desc: "Collaborate with the community, discuss projects, and work together in real-time.",
    icon: MessageSquare,
    link: "https://teams.live.com/l/community/FEAn5w7MQEcTVIEBQI",
    external: true,
    cta: "Join Team",
    id: "btn-teams",
    gradient: "from-purple-500 to-indigo-500"
  },
  {
    title: "Learn on the Go",
    desc: "Access project materials and resources anytime, anywhere with our mobile-friendly platform.",
    icon: BookOpen,
    link: "https://whatsapp.com/channel/0029VbAqzsdCXC3IWPf3uG1O",
    external: true,
    cta: "Join Channel",
    id: "btn-mobile",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    title: "Quick Registration",
    desc: "Complete your registration in minutes and get instant access to live projects.",
    icon: Sparkles,
    link: "https://forms.gle/Qmoio93xjaZsSGHy7",
    external: true,
    cta: "Register Now",
    id: "btn-register",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    title: "Apply for Jobs",
    desc: "Explore open positions at partner companies and apply for roles that match your skills.",
    icon: Briefcase,
    actions: [
      { label: "Software Developer", type: "external", target: "https://forms.gle/duaAAf3ToFTqCFNL7" },
      { label: "Business Development Associate", type: "external", target: "https://forms.gle/VhKk9GjBqD5jZ3uPA" },
      { label: "Data Analyst", type: "external", target: "https://forms.gle/example3" }
    ],
    cta: "Apply Now",
    id: "btn-jobs",
    gradient: "from-violet-500 to-purple-500"
  },
  {
    title: "Enquiry Form",
    desc: "Have questions? Submit an enquiry and our team will get back to you within 24 hours.",
    icon: Mail,
    link: "https://forms.gle/6uAMoSrHvsa82fx9A",
    external: true,
    cta: "Contact Us",
    id: "btn-enquiry",
    gradient: "from-sky-500 to-blue-500"
  },
  {
    title: "Support Query",
    desc: "Need help with a project? Get instant support from our technical team.",
    icon: Headphones,
    link: "https://forms.gle/KMPcsShqiW1MCSLdA",
    external: true,
    cta: "Get Help",
    id: "btn-support",
    gradient: "from-red-500 to-rose-500"
  },
];

const cardVariants = {
  offscreen: { 
    opacity: 0, 
    y: 30 
  },
  onscreen: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  }),
};

const Features = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const gridRef = useRef(null);
  const headingControls = useAnimation();
  const gridControls = useAnimation();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(null);

  const headingInView = useInView(headingRef, { amount: 0.3, once: true });
  const gridInView = useInView(gridRef, { amount: 0.1, once: true });

  useEffect(() => {
    if (headingInView) {
      headingControls.start({ opacity: 1, y: 0 });
    }
  }, [headingInView, headingControls]);

  useEffect(() => {
    if (gridInView) {
      gridControls.start("onscreen");
    }
  }, [gridInView, gridControls]);

  const openModal = (feature) => {
    setActiveFeature(feature);
    setIsModalOpen(true);
  };

  const handleCardClick = (f) => {
    if (f.pdf) {
      window.open(f.pdf, "_blank");
    } else if (f.actions) {
      openModal(f);
    } else if (f.external && f.link) {
      window.open(f.link, "_blank");
    } else if (f.link) {
      navigate(f.link);
    }
  };

  const renderCard = (f, idx) => {
    const IconComponent = f.icon;
    
    return (
      <motion.div
        key={f.id || idx}
        id={f.id}
        custom={idx}
        variants={cardVariants}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: 0.2 }}
        onClick={() => handleCardClick(f)}
        className="group relative bg-white rounded-2xl p-6 cursor-pointer hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-transparent overflow-hidden"
      >
        {/* Gradient Background on Hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} bg-opacity-10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
            <IconComponent className="w-6 h-6 text-gray-700 group-hover:text-white transition-colors duration-300" />
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-white transition-colors duration-300">
            {f.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed mb-4 group-hover:text-white/90 transition-colors duration-300">
            {f.desc}
          </p>

          {/* CTA */}
          <div className="flex items-center text-sm font-semibold text-gray-700 group-hover:text-white transition-colors duration-300">
            {f.cta || "Explore More"}
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </motion.div>
    );
  };

  return (
    <section ref={sectionRef} className="relative w-full bg-gradient-to-b from-gray-50 to-white py-20 lg:py-28 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div 
          ref={headingRef}
          initial={{ opacity: 0, y: -20 }}
          animate={headingControls}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Complete Ecosystem</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Everything you need to
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> grow faster</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect, learn, and accelerate your career with our comprehensive ecosystem designed for project-based learning.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="offscreen"
          animate={gridControls}
        >
          {features.map((feature, index) => renderCard(feature, index))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 text-sm">
            Join 10,000+ learners already growing with our ecosystem
          </p>
        </motion.div>
      </div>

      {/* Modal */}
      {isModalOpen && activeFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Header Gradient */}
            <div className={`h-2 bg-gradient-to-r ${activeFeature.gradient}`} />

            <div className="p-8">
              {/* Icon and Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${activeFeature.gradient} bg-opacity-10 flex items-center justify-center`}>
                  {React.createElement(activeFeature.icon, { className: "w-7 h-7 text-gray-700" })}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{activeFeature.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">Select an option to continue</p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                {activeFeature.actions?.map((action, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => {
                      if (action.type === "internal") {
                        navigate(action.target);
                      } else {
                        window.open(action.target, "_blank");
                      }
                      setIsModalOpen(false);
                      setActiveFeature(null);
                    }}
                    className="w-full group relative p-4 rounded-xl bg-gray-50 hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 text-left overflow-hidden"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-medium text-gray-700 group-hover:text-white transition-colors">
                        {action.label}
                      </span>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Close Button */}
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setActiveFeature(null);
                }}
                className="mt-6 w-full py-3 text-sm text-gray-500 hover:text-gray-700 transition-colors border-t border-gray-100"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Features;