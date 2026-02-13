import React, { useContext, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import StudentSidebar from "../../components/student/StudentSidebar";
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  Users,
  FileText,
  CheckCircle,
  AlertCircle,
  Calendar,
  Eye,
  FolderKanban,
  ClipboardList,
  PlayCircle,
  ChevronRight,
  BookMarked,
  Target,
  FolderOpen,
  ExternalLink,
  Sparkles,
  BarChart3,
  Rocket,
  GitBranch,
  Code2,
  Trophy,
  Zap,
  Layers,
  Activity,
  Bell,
  Star,
  Timer,
  GraduationCap
} from "lucide-react";
import { AppContext } from "../../context/AppContext";
import { motion } from "framer-motion";

// Placeholder pages for other sections
const MyProjectsPage = () => {
  const { navigate } = useContext(AppContext);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Projects</h1>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center py-12">
          <FolderOpen className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            View Your Projects
          </h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            All your assigned projects are available in the My Projects section.
          </p>
          <button
            onClick={() => navigate("/student/projects")}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-8 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 inline-flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25"
          >
            <BookOpen size={20} />
            Go to My Projects
          </button>
        </div>
      </div>
    </div>
  );
};

const TestsPage = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-800 mb-6">Tests & Assessments</h1>
    <div className="bg-white rounded-xl shadow-lg p-6">
      <p className="text-gray-600">Your tests and assessments will appear here.</p>
    </div>
  </div>
);

const CertificatesPage = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-800 mb-6">Certificates</h1>
    <div className="bg-white rounded-xl shadow-lg p-6">
      <p className="text-gray-600">Your earned certificates will appear here.</p>
    </div>
  </div>
);

const ProgressPage = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-gray-800 mb-6">Progress Tracker</h1>
    <div className="bg-white rounded-xl shadow-lg p-6">
      <p className="text-gray-600">Your detailed progress analytics will appear here.</p>
    </div>
  </div>
);

// Main Dashboard Home Component
const DashboardHome = () => {
  const {
    userData,
    enrolledCourses,
    fetchUserEnrolledCourses,
    navigate,
    calculateCourseDuration,
    calculateNoOfLectures,
    studentOverallProgress,
    fetchMyTeamProgress,
  } = useContext(AppContext);

  const [progressArray, setProgressData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    activeProjects: 0,
    completedTasks: 0,
    studyHours: 0,
    certificates: 0,
    pendingTasks: 0,
    streak: 0,
  });

  // Refresh student's own progress when dashboard loads
  useEffect(() => {
    fetchMyTeamProgress();
  }, []);

  // Calculate Study Hours
  const calculateStudyHours = () => {
    return 24; // Mock data - replace with actual calculation
  };

  // Update dashboard statistics
  const updateStats = (progressArray, courses) => {
    if (!courses || courses.length === 0) {
      setStats({
        activeProjects: 0,
        completedTasks: 0,
        studyHours: 0,
        certificates: 0,
        pendingTasks: 0,
        streak: 0,
      });
      return;
    }

    // Remove duplicate courses based on _id
    const uniqueCourses = [];
    const courseIds = new Set();
    
    courses.forEach(course => {
      if (!courseIds.has(course._id)) {
        courseIds.add(course._id);
        uniqueCourses.push(course);
      }
    });

    const activeProjects = progressArray.filter(
      (p) => p.progressPercent > 0 && p.progressPercent < 100
    ).length;

    const completedTasks = progressArray.reduce(
      (sum, p) => sum + p.lectureCompleted,
      0
    );

    const pendingTasks = progressArray.reduce(
      (sum, p) => sum + (p.totalLectures - p.lectureCompleted),
      0
    );

    const studyHours = calculateStudyHours();

    const certificates = progressArray.filter((p) => p.progressPercent === 100)
      .length;

    setStats({
      activeProjects: uniqueCourses.length,
      completedTasks,
      studyHours,
      certificates,
      pendingTasks,
      streak: 7, // Mock streak data
    });
  };

  // Fetch course progress
  const getCourseProgress = async () => {
    try {
      const uniqueCourses = [];
      const courseIds = new Set();
      
      enrolledCourses.forEach(course => {
        if (!courseIds.has(course._id)) {
          courseIds.add(course._id);
          uniqueCourses.push(course);
        }
      });

      const tempProgressArray = uniqueCourses.map((course) => {
        const totalLectures = calculateNoOfLectures(course);
        return {
          courseId: course._id,
          totalLectures,
          lectureCompleted: 0,
          progressPercent: 0,
        };
      });

      setProgressData(tempProgressArray);
      updateStats(tempProgressArray, uniqueCourses);
    } catch (error) {
      console.error("Error fetching course progress:", error);
    }
  };

  // Fetch recent activities
  const fetchRecentActivities = async () => {
    const uniqueCourses = [];
    const courseIds = new Set();
    
    enrolledCourses.forEach(course => {
      if (!courseIds.has(course._id)) {
        courseIds.add(course._id);
        uniqueCourses.push(course);
      }
    });

    const mockActivities = [
      {
        id: 1,
        activity: "Started new project",
        time: "2 hours ago",
        type: "enrollment",
        courseName: uniqueCourses[0]?.courseTitle || "Web Development",
      },
      {
        id: 2,
        activity: "Completed module",
        time: "Yesterday",
        type: "lecture",
        projectName: "E-Commerce Website",
      },
      {
        id: 3,
        activity: "Submitted project",
        time: "2 days ago",
        type: "submission",
        projectName: "Portfolio Design",
      },
      {
        id: 4,
        activity: "Earned certificate",
        time: "3 days ago",
        type: "certificate",
        certificateName: "React Fundamentals",
      },
    ];
    setRecentActivities(mockActivities);
  };

  // Mock upcoming deadlines
  const upcomingDeadlines = [
    {
      id: 1,
      task: "Project Submission",
      date: "Tomorrow, 11:59 PM",
      priority: "high",
      courseId: enrolledCourses[0]?._id,
    },
    {
      id: 2,
      task: "Code Review",
      date: "Mar 15, 2026",
      priority: "medium",
      courseId: enrolledCourses[0]?._id,
    },
    {
      id: 3,
      task: "Peer Feedback",
      date: "Mar 18, 2026",
      priority: "low",
      courseId: enrolledCourses[0]?._id,
    },
  ];

  useEffect(() => {
    if (userData) {
      fetchUserEnrolledCourses();
    }
  }, [userData]);

  useEffect(() => {
    if (enrolledCourses.length >= 0) {
      getCourseProgress();
      fetchRecentActivities();
      setLoading(false);
    }
  }, [enrolledCourses]);

  // Remove duplicate courses for display - MOVED THIS UP BEFORE statsCards
  const uniqueEnrolledCourses = [];
  const courseIds = new Set();
  
  enrolledCourses.forEach(course => {
    if (!courseIds.has(course._id)) {
      courseIds.add(course._id);
      uniqueEnrolledCourses.push(course);
    }
  });

  // Stats Cards - Now uniqueEnrolledCourses is defined
  const statsCards = [
    {
      title: "Active Projects",
      value: uniqueEnrolledCourses.length,
      icon: <Rocket size={24} />,
      color: "from-indigo-500 to-blue-500",
      bg: "bg-indigo-50",
      text: "text-indigo-600",
      change: `${stats.activeProjects} in progress`,
    },
    {
      title: "Pending Tasks",
      value: stats.pendingTasks,
      icon: <Timer size={24} />,
      color: "from-amber-500 to-orange-500",
      bg: "bg-amber-50",
      text: "text-amber-600",
      change: stats.pendingTasks > 0 ? "Need attention" : "All done!",
    },
    {
      title: "Completed",
      value: stats.completedTasks,
      icon: <Trophy size={24} />,
      color: "from-green-500 to-emerald-500",
      bg: "bg-green-50",
      text: "text-green-600",
      change: `${Math.round((stats.completedTasks / (stats.completedTasks + stats.pendingTasks || 1)) * 100)}% success rate`,
    },
    {
      title: "Certificates",
      value: stats.certificates,
      icon: <Award size={24} />,
      color: "from-purple-500 to-pink-500",
      bg: "bg-purple-50",
      text: "text-purple-600",
      change: stats.certificates > 0 ? "Great work!" : "Keep going",
    },
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case "enrollment":
        return <BookMarked size={16} />;
      case "lecture":
        return <PlayCircle size={16} />;
      case "submission":
        return <FileText size={16} />;
      case "certificate":
        return <Award size={16} />;
      default:
        return <CheckCircle size={16} />;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case "enrollment":
        return "bg-green-100 text-green-600 border-green-200";
      case "lecture":
        return "bg-blue-100 text-blue-600 border-blue-200";
      case "submission":
        return "bg-purple-100 text-purple-600 border-purple-200";
      case "certificate":
        return "bg-amber-100 text-amber-600 border-amber-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-indigo-100 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6 text-white shadow-xl"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <GraduationCap size={16} />
              <span>Student Dashboard</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              Welcome back, {userData?.name || "Student"}!
              <Sparkles className="inline text-yellow-300" size={24} />
            </h1>
            <p className="text-white/90 max-w-xl">
              {uniqueEnrolledCourses.length > 0 ? (
                <>
                  You're working on <span className="font-bold">{uniqueEnrolledCourses.length}</span> projects.
                  Your overall progress is <span className="font-bold">{studentOverallProgress || 0}%</span>.
                </>
              ) : (
                "Ready to start your first project? Let's build something amazing!"
              )}
            </p>
            
            {/* Quick Info */}
            <div className="flex flex-wrap gap-4 pt-2 text-sm">
              <span className="flex items-center gap-1 text-white/80">
                <Calendar size={14} />
                {new Date().toLocaleDateString("en-US", { 
                  weekday: "long", 
                  month: "short", 
                  day: "numeric" 
                })}
              </span>
              <span className="flex items-center gap-1 text-white/80">
                <Zap size={14} />
                {stats.streak} day streak
              </span>
              <span className="flex items-center gap-1 text-white/80">
                <Users size={14} />
                {stats.activeProjects} active
              </span>
            </div>
          </div>

          {/* Progress Ring */}
          <div className="relative">
            <div className="w-24 h-24">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                  className="text-white/20"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                  r="42"
                  cx="50"
                  cy="50"
                />
                <circle
                  className="text-white"
                  strokeWidth="8"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="42"
                  cx="50"
                  cy="50"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - (studentOverallProgress || 0) / 100)}`}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold">{studentOverallProgress || 0}%</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                <div className={`${stat.text}`}>{stat.icon}</div>
              </div>
              <span className="text-xs text-gray-400">{stat.change}</span>
            </div>
            <p className="text-sm text-gray-500">{stat.title}</p>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Projects */}
        <div className="lg:col-span-2 space-y-6">
          {/* My Projects */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <FolderKanban size={20} className="text-indigo-600" />
                My Projects
              </h2>
              <button
                onClick={() => navigate("/student/projects")}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
              >
                View All <ChevronRight size={16} />
              </button>
            </div>

            {uniqueEnrolledCourses.length === 0 ? (
              <div className="text-center py-12">
                <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-700 mb-2">No projects yet</h3>
                <p className="text-sm text-gray-500 mb-4">Get started by enrolling in your first project</p>
                <button
                  onClick={() => navigate("/course-list")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md"
                >
                  Browse Projects <Rocket size={16} />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {uniqueEnrolledCourses.slice(0, 3).map((course, index) => (
                  <motion.div
                    key={course._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative bg-gray-50 rounded-xl p-4 hover:bg-indigo-50 transition-all duration-300 cursor-pointer border border-gray-100 hover:border-indigo-200"
                    onClick={() => navigate("/player/" + course._id)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 group-hover:text-indigo-700 transition-colors">
                          {course.courseTitle}
                        </h3>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {calculateCourseDuration(course)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Layers size={12} />
                            {calculateNoOfLectures(course)} lectures
                          </span>
                        </div>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        (studentOverallProgress || 0) === 100
                          ? "bg-green-100 text-green-700"
                          : (studentOverallProgress || 0) > 0
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-gray-200 text-gray-600"
                      }`}>
                        {(studentOverallProgress || 0) === 100 ? "Completed" : 
                         (studentOverallProgress || 0) > 0 ? `${studentOverallProgress}%` : "Start"}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Progress</span>
                        <span className="font-medium text-gray-700">{studentOverallProgress || 0}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${studentOverallProgress || 0}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate("/player/" + course._id);
                        }}
                        className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
                      >
                        <PlayCircle size={14} /> Continue
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/course/${course._id}`);
                        }}
                        className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
                      >
                        <ExternalLink size={12} /> Details
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-5">
              <Activity size={20} className="text-indigo-600" />
              Recent Activity
            </h2>

            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-3 group hover:bg-gray-50 p-2 rounded-lg transition-colors"
                >
                  <div className={`p-2 rounded-lg ${getActivityColor(activity.type)}`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">
                      {activity.activity}
                      {activity.courseName && (
                        <span className="text-gray-500"> in {activity.courseName}</span>
                      )}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-5">
              <Calendar size={20} className="text-indigo-600" />
              Upcoming
            </h2>

            <div className="space-y-3">
              {upcomingDeadlines.map((deadline) => (
                <motion.div
                  key={deadline.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02, x: 2 }}
                  className="p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-indigo-200 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-medium text-gray-800 text-sm">{deadline.task}</h4>
  
                  </div>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar size={10} />
                    {deadline.date}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
              <BarChart3 size={20} className="text-indigo-600" />
              Learning Stats
            </h2>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Projects Completed</span>
                <span className="font-semibold text-gray-800">{stats.certificates}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Total Tasks</span>
                <span className="font-semibold text-gray-800">{stats.completedTasks + stats.pendingTasks}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Study Hours</span>
                <span className="font-semibold text-gray-800">{stats.studyHours}h</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">Current Streak</span>
                <span className="font-semibold text-indigo-600">{stats.streak} days</span>
              </div>
            </div>

            {/* Achievement Badge */}
            {stats.streak >= 7 && (
              <div className="mt-4 p-3 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg border border-amber-200">
                <div className="flex items-center gap-2">
                  <Trophy size={16} className="text-amber-600" />
                  <span className="text-xs font-medium text-amber-800">7 Day Streak! 🔥</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main StudentDashboard Component
const StudentDashboard = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <StudentSidebar />
      <div className="flex-1 min-w-0">
        <main className="p-4 md:p-6 lg:p-8 pt-20 lg:pt-8">
          <div className="max-w-7xl mx-auto">
            <Routes location={location} key={location.pathname}>
              <Route index element={<DashboardHome />} />
              <Route path="projects" element={<MyProjectsPage />} />
              <Route path="tests" element={<TestsPage />} />
              <Route path="certificates" element={<CertificatesPage />} />
              <Route path="progress" element={<ProgressPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;