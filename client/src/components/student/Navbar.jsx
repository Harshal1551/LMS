import React, { useContext, useEffect, useState, createContext } from "react";
import { assets } from "../../assets/assets";
import { Link, useLocation } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  X, 
  LogOut, 
  Home, 
  Info, 
  Briefcase, 
  FolderOpen, 
  Mail, 
  LayoutDashboard,
  GraduationCap,
  Shield,
  ChevronDown,
  Sparkles,
  BookOpen,
  Code,
  Database,
  Globe,
  Lock,
  Cpu
} from "lucide-react";

// Context for AllProjects state
export const AllProjectsContext = createContext();

const Navbar = () => {
  const location = useLocation();
  const isCoursesListPage = location.pathname.includes("/course-list");

  const { navigate } = useContext(AppContext);
  const { openSignIn, signOut } = useClerk();
  const { user } = useUser();
  const { isAllProjectsOpen, setIsAllProjectsOpen } =
    useContext(AllProjectsContext);

  const [isFixed, setIsFixed] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProjectsDropdown, setShowProjectsDropdown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsFixed(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const userRole = user?.publicMetadata?.role || "student";

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === path;
    }
    // Handle exact matches and nested routes
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const navLinks = [
    { path: "/", label: "Home", icon: Home },
    { path: "/about", label: "About Us", icon: Info },
    { path: "/course-list", label: "Projects", icon: Briefcase },
    { path: "/contact", label: "Contact Us", icon: Mail },
  ];

  const projectCategories = [
    { name: "Web Development", icon: Globe, color: "from-blue-500 to-cyan-500" },
    { name: "Data Science", icon: Database, color: "from-purple-500 to-pink-500" },
    { name: "Cyber Security", icon: Lock, color: "from-red-500 to-orange-500" },
    { name: "AI/ML", icon: Cpu, color: "from-green-500 to-emerald-500" },
    { name: "DevOps", icon: Code, color: "from-indigo-500 to-purple-500" },
    { name: "Mobile Dev", icon: BookOpen, color: "from-amber-500 to-orange-500" },
  ];

  const handleEducatorAccess = () => {
    if (userRole === "educator" || userRole === "admin") {
      navigate("/educator");
    } else {
      toast.info("You need educator access to open this dashboard.");
    }
  };

  // Desktop nav item style - simple and clean
  const getNavItemClass = (path) => {
    const baseClass = "px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg";
    if (isActive(path)) {
      return `${baseClass} bg-indigo-50 text-indigo-700`;
    }
    return `${baseClass} text-gray-600 hover:text-gray-900 hover:bg-gray-100`;
  };

  // All Projects button style
  const getAllProjectsClass = () => {
    const baseClass = "px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg flex items-center gap-1.5";
    return `${baseClass} text-gray-600 hover:text-gray-900 hover:bg-gray-100`;
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200" 
            : "bg-white/80 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/")}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={assets.logo}
                alt="Aparaitech"
                className="w-8 h-8 lg:w-9 lg:h-9 rounded-lg object-cover"
              />
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 text-lg leading-tight">
                  Aparaitech
                </span>
                <span className="text-[10px] text-gray-500 hidden sm:block leading-tight">
                  Project-Based Learning
                </span>
              </div>
            </motion.div>

            {/* Desktop Navigation - Simple and clean */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={getNavItemClass(link.path)}
                >
                  {link.label}
                </Link>
              ))}

              {/* All Project Button with Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsAllProjectsOpen(true)}
                  onMouseEnter={() => setShowProjectsDropdown(true)}
                  onMouseLeave={() => setShowProjectsDropdown(false)}
                  className={getAllProjectsClass()}
                >
                  <FolderOpen className="w-4 h-4" />
                  <span>All Projects</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    showProjectsDropdown ? "rotate-180" : ""
                  }`} />
                </button>

                <AnimatePresence>
                  {showProjectsDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.15 }}
                      onMouseEnter={() => setShowProjectsDropdown(true)}
                      onMouseLeave={() => setShowProjectsDropdown(false)}
                      className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-100 py-1"
                    >
                      {projectCategories.map((category, index) => {
                        const Icon = category.icon;
                        return (
                          <button
                            key={index}
                            onClick={() => {
                              setIsAllProjectsOpen(true);
                              setShowProjectsDropdown(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors duration-150"
                          >
                            <div className={`w-6 h-6 rounded bg-gradient-to-br ${category.color} bg-opacity-10 flex items-center justify-center`}>
                              <Icon className="w-3.5 h-3.5 text-gray-700" />
                            </div>
                            <span className="text-sm text-gray-700">{category.name}</span>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {user && (
                <>
                  {userRole === "educator" || userRole === "admin" ? (
                    <button
                      onClick={handleEducatorAccess}
                      className="hidden lg:flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                    >
                      <Shield className="w-4 h-4" />
                      <span>Admin</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate("/student/dashboard")}
                      className="hidden lg:flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                    >
                      <GraduationCap className="w-4 h-4" />
                      <span>Dashboard</span>
                    </button>
                  )}
                </>
              )}

              {/* User Menu */}
              <div className="flex items-center">
                {user ? (
                  <UserButton afterSignOutUrl="/" />
                ) : (
                  <button
                    onClick={() => openSignIn()}
                    className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors duration-200 shadow-sm"
                  >
                    Sign In
                  </button>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
              >
                {menuOpen ? (
                  <X className="w-5 h-5 text-gray-600" />
                ) : (
                  <Menu className="w-5 h-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t border-gray-100"
            >
              <div className="max-w-7xl mx-auto px-4 py-3">
                {/* User Info for Mobile */}
                {user && (
                  <div className="flex items-center gap-3 p-3 mb-2 bg-gray-50 rounded-lg">
                    <img
                      src={user.imageUrl}
                      alt="Profile"
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium text-gray-900">
                        {user.fullName || user.firstName || "User"}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">{userRole}</p>
                    </div>
                  </div>
                )}

                {/* Mobile Navigation Links */}
                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                        isActive(link.path)
                          ? "bg-indigo-50 text-indigo-700"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <link.icon className="w-5 h-5" />
                      <span className="font-medium">{link.label}</span>
                    </Link>
                  ))}

                  {/* All Projects Mobile */}
                  <button
                    onClick={() => {
                      setIsAllProjectsOpen(true);
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors duration-200"
                  >
                    <FolderOpen className="w-5 h-5" />
                    <span className="font-medium">All Projects</span>
                  </button>

                  {/* Dashboard Links for Mobile */}
                  {user && (
                    <>
                      {userRole === "educator" || userRole === "admin" ? (
                        <button
                          onClick={() => {
                            handleEducatorAccess();
                            setMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors duration-200"
                        >
                          <Shield className="w-5 h-5" />
                          <span className="font-medium">Admin Dashboard</span>
                        </button>
                      ) : (
                        <Link
                          to="/student/dashboard"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors duration-200"
                        >
                          <GraduationCap className="w-5 h-5" />
                          <span className="font-medium">Student Dashboard</span>
                        </Link>
                      )}

                      {/* Sign Out for Mobile */}
                      <button
                        onClick={() => {
                          signOut();
                          setMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors duration-200 mt-2"
                      >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign Out</span>
                      </button>
                    </>
                  )}

                  {/* Sign In for Mobile (when not logged in) */}
                  {!user && (
                    <button
                      onClick={() => {
                        openSignIn();
                        setMenuOpen(false);
                      }}
                      className="w-full mt-2 px-4 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors duration-200"
                    >
                      Sign In
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
};

// Provider component to wrap app
export const AllProjectsProvider = ({ children }) => {
  const [isAllProjectsOpen, setIsAllProjectsOpen] = useState(false);

  return (
    <AllProjectsContext.Provider
      value={{ isAllProjectsOpen, setIsAllProjectsOpen }}
    >
      {children}
    </AllProjectsContext.Provider>
  );
};

export default Navbar;