import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { motion } from "framer-motion";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaCheckCircle,
  FaRegEnvelope
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  Sparkles,
  ChevronRight,
  Globe,
  Users,
  Briefcase
} from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [currentEmail, setCurrentEmail] = useState("info@aparaitechsoftware.org");
  
  const emails = [
    "info@aparaitechsoftware.org",
    "support@aparaitechsoftware.org",
    "career@aparaitechsoftware.org",
    "contact@aparaitechsoftware.org"
  ];

  const addresses = [
    {
      name: "Bengaluru HQ",
      address: "360, Neeladri Rd, Karuna Nagar, Electronic City Phase I, Electronic City, Bengaluru, Karnataka 560100",
      coordinates: "12.8443,77.6609"
    },
    {
      name: "Baramati Office",
      address: "Mukti Complex, Near Prashaskiya Bhawan, Baramati",
      coordinates: "18.1510,74.5775"
    }
  ];

  const handleEmailClick = () => {
    const currentIndex = emails.indexOf(currentEmail);
    const nextIndex = (currentIndex + 1) % emails.length;
    setCurrentEmail(emails[nextIndex]);
  };

  const openLocationInMap = (address, locationName) => {
    const encodedAddress = encodeURIComponent(address);
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        window.open(`maps://maps.google.com/maps?q=${encodedAddress}`, '_blank');
      } else if (/Android/i.test(navigator.userAgent)) {
        window.open(`geo:0,0?q=${encodedAddress}`, '_blank');
      } else {
        window.open(googleMapsUrl, '_blank');
      }
    } else {
      window.open(googleMapsUrl, '_blank');
    }
  };

  const handleScroll = (targetId) => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLinkClick = (link, e) => {
    e.preventDefault();
    if (link.id === "hero") {
      if (window.location.pathname === "/") {
        handleScroll("hero");
      } else {
        navigate("/");
        setTimeout(() => handleScroll("hero"), 300);
      }
    } else if (link.id === "contact-section") {
      handleScroll("contact-section");
    } else if (link.route) {
      navigate(link.route);
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email) {
      setStatus("error");
      setMessage("Please enter a valid email.");
      return;
    }

    setStatus("loading");
    setMessage("Processing...");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"}/api/subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      if (!response.ok) {
        let errorMessage = "Request failed";
        try {
          const data = await response.json();
          if (data?.message) errorMessage = data.message;
        } catch {
          // ignore json parse errors
        }
        throw new Error(errorMessage);
      }

      setStatus("success");
      setMessage("Subscription successful! Check your inbox.");
      setEmail("");
    } catch (error) {
      console.error(error);
      setStatus("error");
      setMessage(error?.message || "Failed to subscribe. Please try again.");
    }
  };

  const footerLinks = [
    { name: "Home", id: "hero" },
    { name: "About Us", route: "/about" },
    { name: "Projects", route: "/course-list" },
    { name: "Contact", route: "/contact" },
    { name: "Admin Dashboard", route: "/admin" },
    { name: "Student Dashboard", route: "/student" }
  ];

  const socialLinks = [
    { Icon: FaLinkedinIn, link: "https://www.linkedin.com/company/aparaitech", color: "hover:text-blue-500", label: "LinkedIn" },
    { Icon: FaYoutube, link: "https://www.youtube.com/@Aparaitech", color: "hover:text-red-500", label: "YouTube" },
    { Icon: FaInstagram, link: "https://www.instagram.com/aparaitech_global/", color: "hover:text-pink-500", label: "Instagram" },
    { Icon: FaFacebookF, link: "https://www.facebook.com/profile.php?id=61586032508393", color: "hover:text-blue-600", label: "Facebook" },
    { Icon: FaXTwitter, link: "https://x.com/Aparaitech", color: "hover:text-gray-300", label: "X (Twitter)" }
  ];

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
    <footer className="relative w-full bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white overflow-hidden">
      {/* Premium Background Decorations */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-gradient-to-br from-indigo-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #60a5fa 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Top Gradient Border */}
      <div className="relative h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Section - 4 columns */}
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="lg:col-span-4 space-y-6"
          >
            {/* Logo */}
            <motion.div variants={fadeInUp} className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <img
                  src={assets.logof}
                  alt="Aparaitech"
                  className="relative w-16 h-16 rounded-2xl object-cover border border-white/10"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Aparaitech
                </h2>
                <p className="text-sm text-gray-400">Shape Your Future</p>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p variants={fadeInUp} className="text-gray-400 text-sm leading-relaxed">
              Empowering the next generation of developers through hands-on, 
              industry-relevant projects. Join our community and build your future.
            </motion.p>

            {/* Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-4 pt-4">
              {[
                { icon: Users, value: "10k+", label: "Learners" },
                { icon: Briefcase, value: "50+", label: "Projects" },
                { icon: Globe, value: "100+", label: "Partners" }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-blue-400" />
                      </div>
                    </div>
                    <div className="text-lg font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                );
              })}
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={fadeInUp} className="space-y-3 pt-4">
              <div 
                className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors cursor-pointer group"
                onClick={() => window.location.href = `tel:+916364326342`}
              >
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm">+91 63643 26342</span>
              </div>

              <div 
                className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors cursor-pointer group"
                onClick={() => {
                  window.location.href = `mailto:${currentEmail}`;
                  handleEmailClick();
                }}
              >
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">{currentEmail}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Quick Links - 3 columns */}
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="lg:col-span-3"
          >
            <motion.h3 variants={fadeInUp} className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
              Quick Links
            </motion.h3>

            <motion.ul variants={staggerContainer} className="space-y-3">
              {footerLinks.map((link, index) => (
                <motion.li key={index} variants={fadeInUp}>
                  <button
                    onClick={(e) => handleLinkClick(link, e)}
                    className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    <span>{link.name}</span>
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Addresses & Newsletter - 5 columns */}
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="lg:col-span-5 space-y-8"
          >
            {/* Addresses */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                Our Locations
              </h3>
              <div className="space-y-4">
                {addresses.map((addr, index) => (
                  <div 
                    key={index}
                    onClick={() => openLocationInMap(addr.address, addr.name)}
                    className="group flex gap-3 text-gray-400 hover:text-blue-400 transition-colors cursor-pointer p-3 rounded-xl hover:bg-white/5"
                  >
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-white mb-1">{addr.name}</p>
                      <p className="text-sm">{addr.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                Stay Updated
              </h3>
              
              <p className="text-gray-400 text-sm mb-4">
                Get the latest project updates and opportunities directly in your inbox.
              </p>

              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pl-12 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                  <FaRegEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full group relative px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-purple-600/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="flex items-center justify-center gap-2">
                    {status === "loading" ? (
                      <>Processing...</>
                    ) : (
                      <>
                        Subscribe
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                </button>

                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center gap-2 text-sm p-3 rounded-xl ${
                      status === "success" 
                        ? "bg-green-500/20 text-green-300 border border-green-500/30" 
                        : status === "error"
                        ? "bg-red-500/20 text-red-300 border border-red-500/30"
                        : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    }`}
                  >
                    {status === "success" ? (
                      <FaCheckCircle className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <Sparkles className="w-4 h-4 flex-shrink-0" />
                    )}
                    {message}
                  </motion.div>
                )}
              </form>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          {/* Copyright */}
          <p className="text-sm text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} Aparaitech. All rights reserved. 
            <span className="block md:inline md:ml-2">Built with ❤️ for learners worldwide.</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ Icon, link, color, label }, idx) => (
              <a
                key={idx}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 ${color} hover:bg-white/10 hover:scale-110 transition-all duration-300 border border-white/5`}
              >
                <Icon className="text-lg" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;