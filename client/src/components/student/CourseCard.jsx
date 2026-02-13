import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { motion } from "framer-motion";
import { 
  Star, 
  Users, 
  Clock, 
  Award, 
  TrendingUp,
  BookOpen,
  ChevronRight,
  Shield,
  Database,
  Brain,
  Code,
  Zap,
  Sparkles
} from 'lucide-react';

const CourseCard = ({ course }) => {
  const { calculateRating } = useContext(AppContext);
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  if (!course) return null;

  const educatorName = course.educator?.name || "Aparaitech Admin";
  const courseThumbnail = course.courseThumbnail || assets.defaultThumbnail;
  const courseTitle = course.courseTitle || "Untitled Project";
  const rating = calculateRating ? calculateRating(course) : 4.5;
  const ratingCount = course.courseRatings?.length || 124;
  const level = course.level || "Intermediate";
  const duration = course.duration || "8 weeks";
  const enrolled = course.enrolledStudents || 234;
  const category = course.category || "Web Development";

  const stripHtml = (html) =>
    html
      ? html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim()
      : "";

  const description = stripHtml(course.courseDescription) || 
    "Build real-world projects and gain practical experience with industry-standard tools and practices.";

  const handleClick = () => {
    navigate(`/course/${course._id}`);
    window.scrollTo(0, 0);
  };

  // Get icon based on category
  const getCategoryIcon = () => {
    const categoryLower = category.toLowerCase();
    if (categoryLower.includes('cyber') || categoryLower.includes('security')) {
      return { icon: Shield, color: "from-red-500 to-rose-500", bgColor: "bg-red-50" };
    } else if (categoryLower.includes('data')) {
      return { icon: Database, color: "from-purple-500 to-pink-500", bgColor: "bg-purple-50" };
    } else if (categoryLower.includes('ai') || categoryLower.includes('ml') || categoryLower.includes('intelligence')) {
      return { icon: Brain, color: "from-orange-500 to-red-500", bgColor: "bg-orange-50" };
    } else if (categoryLower.includes('web')) {
      return { icon: Code, color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-50" };
    } else if (categoryLower.includes('devops')) {
      return { icon: Zap, color: "from-green-500 to-emerald-500", bgColor: "bg-green-50" };
    } else {
      return { icon: BookOpen, color: "from-indigo-500 to-purple-500", bgColor: "bg-indigo-50" };
    }
  };

  const CategoryIcon = getCategoryIcon().icon;
  const categoryColor = getCategoryIcon().color;
  const categoryBgColor = getCategoryIcon().bgColor;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handleClick}
      className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl border border-gray-100 hover:border-transparent"
    >
      {/* Gradient Border on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" style={{ padding: '2px' }}>
        <div className="absolute inset-0 bg-white rounded-2xl" />
      </div>

      <div className="relative">
        {/* Image Container */}
        <div className="relative h-48 overflow-hidden">
          <motion.img
            src={courseThumbnail}
            alt={courseTitle}
            className="w-full h-full object-cover"
            animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        
          {/* Trending Badge */}
          {course.isTrending && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute bottom-3 left-3 flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-medium"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Trending</span>
            </motion.div>
          )}

          {/* Discount Badge */}
          {course.discount > 0 && (
            <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-500 to-rose-500 text-white text-xs font-medium">
              {course.discount}% OFF
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {courseTitle}
          </h3>

          {/* Educator */}
          <p className="text-sm text-gray-500 mb-3 flex items-center gap-1">
            <Award className="w-4 h-4 text-orange-500" />
            <span>by <span className="font-medium text-gray-700">{educatorName}</span></span>
          </p>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
            {description}
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="text-center p-2 rounded-lg bg-gray-50">
              <Clock className="w-4 h-4 mx-auto text-gray-500 mb-1" />
              <span className="text-xs font-medium text-gray-700">{duration}</span>
            </div>
            <div className="text-center p-2 rounded-lg bg-gray-50">
              <Users className="w-4 h-4 mx-auto text-gray-500 mb-1" />
              <span className="text-xs font-medium text-gray-700">{enrolled}</span>
            </div>
            <div className="text-center p-2 rounded-lg bg-gray-50">
              <div className="flex items-center justify-center gap-0.5 mb-1">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-bold text-gray-700">{rating.toFixed(1)}</span>
              </div>
              <span className="text-xs text-gray-500">({ratingCount})</span>
            </div>
          </div>

          {/* Progress Bar (if available) */}
          {course.progress && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-500">Progress</span>
                <span className="font-medium text-blue-600">{course.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
              className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-purple-600/30 transition-all duration-300 text-sm"
            >
              Register Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
              className="flex-1 py-2.5 border border-gray-200 text-gray-700 font-medium rounded-xl hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-600 transition-all duration-300 text-sm flex items-center justify-center gap-1"
            >
              View Details
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Skills Tags */}
          {course.skills && course.skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
              {course.skills.slice(0, 3).map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-600"
                >
                  {skill}
                </span>
              ))}
              {course.skills.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-600">
                  +{course.skills.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Hover Effect - Shine */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={isHovered ? { 
            opacity: [0, 0.1, 0],
            x: ["-100%", "100%"]
          } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)"
          }}
        />
      </div>
    </motion.div>
  );
};

export default CourseCard;