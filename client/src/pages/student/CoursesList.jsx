import React, { useContext, useEffect, useState } from "react";
import Footer from "../../components/student/Footer";
import { assets } from "../../assets/assets";
import CourseCard from "../../components/student/CourseCard";
import { AppContext } from "../../context/AppContext";
import { useParams } from "react-router-dom";
import SearchBar from "../../components/student/SearchBar";
import { motion } from "framer-motion";

const CoursesList = () => {
  const { input } = useParams();
  const { allCourses, navigate } = useContext(AppContext);

  const [filteredCourse, setFilteredCourse] = useState([]);
  const [selectedDomain, setSelectedDomain] = useState("All");

  // ✅ Extract unique domains
  const uniqueDomains = Array.from(
    new Set(allCourses?.map((course) => course.customDomain))
  );

  // ✅ Filter courses
  useEffect(() => {
    if (allCourses?.length > 0) {
      let tempCourses = [...allCourses];

      if (input) {
        tempCourses = tempCourses.filter((item) =>
          item.courseTitle.toLowerCase().includes(input.toLowerCase())
        );
      }

      if (selectedDomain !== "All") {
        tempCourses = tempCourses.filter(
          (item) => item.customDomain === selectedDomain
        );
      }

      setFilteredCourse(tempCourses);
    }
  }, [allCourses, input, selectedDomain]);

  // ✅ Group by domain
  const groupedByDomain = filteredCourse.reduce((acc, course) => {
    if (!acc[course.customDomain]) acc[course.customDomain] = [];
    acc[course.customDomain].push(course);
    return acc;
  }, {});

  // Refined card animation variants
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.98,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        mass: 1,
        duration: 0.6,
      },
    },
  };

  // Hover animation variant
  const hoverVariants = {
    rest: {
      scale: 1,
      y: 0,
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    },
    hover: {
      scale: 1.02,
      y: -4,
      boxShadow: "0 20px 30px rgba(37, 99, 235, 0.12)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      },
    },
  };

  // Container animation for staggered cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  // Domain header animation
  const domainHeaderVariants = {
    hidden: {
      opacity: 0,
      x: -20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.5,
      },
    },
  };

  return (
    <>
      {/* Background Wrapper - Updated with more professional colors */}
      <div className="relative min-h-screen pt-20 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
        {/* Background orbs - Updated colors */}
        <div className="absolute top-[-150px] left-[-80px] w-[300px] h-[300px] bg-indigo-200/30 blur-3xl rounded-full -z-10"></div>
        <div className="absolute bottom-[-150px] right-[-80px] w-[350px] h-[350px] bg-blue-200/30 blur-3xl rounded-full -z-10"></div>

        {/* Centered Content Container */}
        <div className="max-w-7xl mx-auto md:px-10 px-6">
          {/* Header - Updated gradient */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex md:flex-row flex-col gap-6 items-start justify-between"
          >
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-700 to-blue-600 bg-clip-text text-transparent">
                Project List
              </h1>
              <p className="text-gray-500 mt-2">
                <span
                  onClick={() => navigate("/")}
                  className="text-indigo-600 font-medium cursor-pointer hover:text-indigo-700 transition-colors"
                >
                  Home
                </span>{" "}
                <span className="text-gray-400">/</span>{" "}
                <span className="text-gray-600">Project List</span>
              </p>
            </div>
            <SearchBar data={input} />
          </motion.div>

          {/* Modern Domain Filter Section - Updated styling */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-center gap-4 mt-10 p-5 bg-white rounded-xl border border-slate-200/80 shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-50 rounded-lg">
                <svg
                  className="w-5 h-5 text-indigo-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
              </div>
              <label className="text-slate-700 font-medium text-sm sm:text-base">
                Filter by Domain
              </label>
            </div>

            <div className="relative flex-1 max-w-md">
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="w-full px-4 py-3 pl-11 rounded-lg border border-slate-200 bg-white shadow-sm 
                         focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none 
                         text-slate-700 font-medium text-sm sm:text-base
                         appearance-none cursor-pointer
                         transition-all duration-200 hover:border-indigo-300"
              >
                <option value="All" className="py-2">
                  All Domains
                </option>
                {uniqueDomains.map((domain, index) => (
                  <option key={index} value={domain} className="py-2">
                    {domain}
                  </option>
                ))}
              </select>

              {/* Custom dropdown arrow */}
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>

              {/* Filter icon inside select */}
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
            </div>

            {/* Active filter indicator - Updated styling */}
            {selectedDomain !== "All" && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full"
              >
                <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                Active: {selectedDomain}
              </motion.div>
            )}
          </motion.div>

          {/* Active Search Tag - Updated styling */}
          {input && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-3 px-4 py-2 mt-6 bg-white border border-slate-200 rounded-lg shadow-sm"
            >
              <span className="text-sm text-slate-600">
                Search: <span className="font-medium text-indigo-600">{input}</span>
              </span>
              <img
                src={assets.cross_icon}
                alt="clear"
                onClick={() => navigate("/course-list")}
                className="w-4 h-4 cursor-pointer hover:rotate-90 transition-transform duration-300 opacity-60 hover:opacity-100"
              />
            </motion.div>
          )}

          {/* Courses */}
          {Object.keys(groupedByDomain).length > 0 ? (
            Object.entries(groupedByDomain).map(([domain, courses]) => (
              <div key={domain} className="my-16">
                {/* Domain Heading with animation - Updated styling */}
                <motion.h2
                  variants={domainHeaderVariants}
                  initial="hidden"
                  animate="visible"
                  className="text-2xl font-semibold text-slate-800 mb-8 relative pb-3"
                >
                  <span className="relative z-10">{domain}</span>
                  <motion.span
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: "80px" }}
                    transition={{
                      delay: 0.3,
                      duration: 0.8,
                      ease: "easeOut",
                    }}
                  />
                </motion.h2>

                {/* Grid */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid gap-6 md:gap-8
                             grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
                             justify-items-start"
                >
                  {courses.map((course, index) => (
                    <motion.div
                      key={index}
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      whileHover="hover"
                      onClick={() => navigate(`/course/${course._id}`)}
                      className="w-full max-w-[340px] relative cursor-pointer"
                    >
                      {/* Hover overlay - Updated color */}
                      <motion.div
                        className="absolute -inset-2 bg-gradient-to-r from-indigo-500/5 via-blue-500/5 to-indigo-500/5 rounded-2xl opacity-0"
                        variants={{
                          hover: {
                            opacity: 1,
                            transition: { duration: 0.3 },
                          },
                        }}
                      />

                      {/* Main card container */}
                      <motion.div
                        variants={hoverVariants}
                        initial="rest"
                        whileHover="hover"
                        className="relative w-full rounded-xl overflow-hidden bg-white shadow-md"
                      >
                        <div className="relative">
                          <CourseCard course={course} />

                          {/* Subtle shine effect on hover */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0"
                            variants={{
                              hover: {
                                opacity: 1,
                                x: ["0%", "200%"],
                                transition: {
                                  x: {
                                    duration: 0.8,
                                    ease: "easeInOut",
                                  },
                                  opacity: {
                                    duration: 0.3,
                                  },
                                },
                              },
                            }}
                          />
                        </div>
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center py-20"
            >
              <div className="inline-block p-8 bg-white rounded-2xl shadow-lg border border-slate-100">
                <svg
                  className="w-16 h-16 text-slate-300 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-xl font-semibold text-slate-700 mb-2">
                  No Projects Found
                </h3>
                <p className="text-slate-500 max-w-md mx-auto">
                  Try adjusting your search or filter criteria to find what
                  you're looking for.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default CoursesList;