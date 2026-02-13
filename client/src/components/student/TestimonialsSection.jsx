import React, { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { assets, dummyTestimonial } from "../../assets/assets";
import { Link } from "react-router-dom";
import { 
  Star, 
  Quote, 
  ChevronRight, 
  Users, 
  Award,
  MessageCircle,
  Sparkles
} from 'lucide-react';

const SCROLL_DURATION = 60;
let scrollTimeout;

const TestimonialsSection = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const controls = useAnimation();
  const trackRef = useRef(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 });

  const filters = [
    { id: "all", label: "All Stories", icon: Users },
    { id: "beginners", label: "Beginners", icon: Sparkles },
    { id: "professionals", label: "Professionals", icon: Award },
  ];

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const truncateText = (text, max = 120) =>
    text.length > max ? text.slice(0, max) + "..." : text;

  const startScroll = () => {
    if (!trackRef.current) return;
    const width = trackRef.current.scrollWidth / 2;

    controls.start({
      x: -width,
      transition: {
        duration: SCROLL_DURATION,
        ease: "linear",
        repeat: Infinity,
      },
    });
  };

  const handleWheel = (e) => {
    if (!trackRef.current) return;
    e.preventDefault();
    controls.stop();
    trackRef.current.scrollLeft += e.deltaY * 1.2;

    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      startScroll();
    }, 600);
  };

  useEffect(() => {
    if (window.innerWidth >= 768) {
      startScroll();
    }
  }, []);

  // Filter testimonials based on active filter
  const filteredTestimonials = dummyTestimonial.filter(t => {
    if (activeFilter === "all") return true;
    return t.category === activeFilter;
  });

  return (
    <section className="relative w-full bg-gradient-to-b from-white via-indigo-50/30 to-white py-24 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-40 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-40 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #4f46e5 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: -20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={headerInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-100 mb-6"
          >
            <MessageCircle className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Success Stories</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            What Our
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> Learners Say</span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            Hear from our community as they share their journeys of transformation, 
            success, and how real projects changed their careers.
          </p>

          {/* Stats Summary */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-8 mt-8"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 border-2 border-white" />
                ))}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-gray-900">Happy Learners</div>
                <div className="text-xs text-gray-500">10,000+ success stories</div>
              </div>
            </div>
            
            <div className="h-8 w-px bg-gray-200" />
            
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-gray-900">4.9 Rating</div>
                <div className="text-xs text-gray-500">from 2.5k reviews</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-3 mb-12"
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-600/25"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                {filter.label}
              </button>
            );
          })}
        </motion.div>

        {/* Desktop Testimonials Carousel */}
        <div
          className="relative mt-8 overflow-hidden hidden md:block"
          onWheel={handleWheel}
        >
          {/* Gradient Edges */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white to-transparent z-10" />

          <motion.div
            ref={trackRef}
            className="flex gap-6 w-max py-4"
            animate={controls}
            initial={{ x: 0 }}
            onHoverStart={() => controls.stop()}
            onHoverEnd={startScroll}
          >
            {[...filteredTestimonials, ...filteredTestimonials].map(
              (testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex-shrink-0 w-96"
                >
                  <TestimonialCard
                    testimonial={testimonial}
                    index={index}
                    expandedIndex={expandedIndex}
                    toggleExpand={toggleExpand}
                    truncateText={truncateText}
                  />
                </motion.div>
              )
            )}
          </motion.div>
        </div>

        {/* Mobile Testimonials Grid */}
        <div className="grid md:hidden grid-cols-1 gap-6 mt-12">
          {filteredTestimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <TestimonialCard
                testimonial={testimonial}
                index={index}
                expandedIndex={expandedIndex}
                toggleExpand={toggleExpand}
                truncateText={truncateText}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-16"
        >
          <Link
            to="/AllTestimonials"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-purple-600/25 hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <span>Read All Success Stories</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const TestimonialCard = ({
  testimonial,
  index,
  expandedIndex,
  toggleExpand,
  truncateText,
}) => {
  const isExpanded = expandedIndex === index;
  const needsTruncate = testimonial.feedback.length > 120;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 h-full"
    >
      {/* Quote Icon Background */}
      <div className="absolute top-4 right-4 opacity-5">
        <Quote className="w-20 h-20 text-purple-600" />
      </div>

      {/* Gradient Border on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" style={{ padding: '2px' }}>
        <div className="absolute inset-0 bg-white rounded-2xl" />
      </div>

      <div className="relative p-6">
        {/* Header with Avatar */}
        <div className="flex items-start gap-4 mb-4">
          {/* Avatar */}
          <div className="relative">
            {testimonial.image ? (
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="h-14 w-14 rounded-2xl object-cover ring-2 ring-purple-100"
              />
            ) : (
              <div className="h-14 w-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-600 text-white font-bold text-xl">
                {testimonial.name?.charAt(0) || "U"}
              </div>
            )}
            {/* Verified Badge */}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
              <Award className="w-3 h-3 text-white" />
            </div>
          </div>

          {/* Name and Role */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 truncate">
              {testimonial.name || "Anonymous User"}
            </h3>
            <p className="text-sm text-purple-600 font-medium truncate">
              {testimonial.role || "Project Learner"}
            </p>
            {/* Achievement */}
            {testimonial.achievement && (
              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                <Award className="w-3 h-3" />
                {testimonial.achievement}
              </p>
            )}
          </div>
        </div>

        {/* Rating */}
        <div className="flex gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(testimonial.rating || 5)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Feedback */}
        <div className="relative">
          <Quote className="absolute -top-2 -left-1 w-6 h-6 text-purple-200" />
          <p className="text-gray-600 leading-relaxed text-sm pl-4 relative z-10">
            "
            {isExpanded
              ? testimonial.feedback
              : truncateText(testimonial.feedback)}
            "
          </p>
        </div>

        {/* Read More Toggle */}
        {needsTruncate && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(index);
            }}
            className="text-sm font-medium text-purple-600 hover:text-purple-800 mt-2 transition-colors"
          >
            {isExpanded ? "Show less" : "Read full story"}
          </button>
        )}

        {/* Project Info */}
        {testimonial.project && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Completed Project:{" "}
              <span className="font-medium text-gray-700">{testimonial.project}</span>
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default TestimonialsSection;