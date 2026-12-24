// import React from 'react'

import { motion } from "framer-motion";
import { FaFacebookSquare, FaTelegram } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FiYoutube } from "react-icons/fi";
// import mixlr from "../../assets/images/logo/mixlr.png";
import { NavLink } from "react-router-dom";
import Typewriter from 'typewriter-effect';

const Hero = () => {
  const socialLinks = [
    { href: "https://instagram.com/graceaccesschurch", icon: <FaSquareInstagram />, delay: 2.2, label: "Instagram" },
    { href: "https://facebook.com/graceaccesschurch", icon: <FaFacebookSquare />, delay: 2.5, label: "Facebook" },
    { href: "https://t.me/graceaccesschurch", icon: <FaTelegram />, delay: 2.8, label: "Telegram" },
    { href: "https://youtube.com/@graceaccesschurch?si=iZoTlTdGib-JW_9g", icon: <FiYoutube />, delay: 3.1, label: "YouTube" },
  ];

  return (
    <motion.div
      className="w-full h-screen flex justify-center items-center bg-mobile-bg md:bg-hero-bg bg-center bg-cover relative font-pop overflow-hidden"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {/* Lighter overlay so the background image shows through more */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10 md:bg-black/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.25)_100%)]" />

      {/* Subtle animated glow accents */}
      <motion.div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#23a1db]/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#23a1db]/10 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="w-[90%] max-w-6xl z-30 flex flex-col items-center md:items-start gap-6 mt-[100px]">

        {/* Welcome badge with glassmorphism */}
        <motion.h5
          className="text-[15px] md:text-[16px] lg:text-[18px] tracking-[7px] md:tracking-[9px] font-bold text-[#23a1db] bg-white/10 backdrop-blur-md border border-[#23a1db]/30 w-[250px] lg:w-[300px] py-2 px-4 rounded-full flex justify-center items-center shadow-[0_0_30px_rgba(35,161,219,0.15)]"
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          WELCOME TO
        </motion.h5>

        {/* Main title — CHURCH now visible on all screen sizes */}
        <div className="text-white text-[40px] md:text-[60px] lg:text-[72px] font-bold flex flex-col gap-2 md:gap-4 lg:gap-6 leading-[48px] md:leading-[68px] lg:leading-[80px] text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <motion.h5
              className="bg-gradient-to-br from-white to-white/80 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              GRACE
            </motion.h5>

            <motion.h5
              className="bg-gradient-to-br from-[#23a1db] to-[#1a7fa8] bg-clip-text text-transparent"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              ACCESS
            </motion.h5>
          </div>

          <motion.h5
            className="bg-gradient-to-br from-white to-white/80 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            CHURCH
          </motion.h5>
        </div>

        {/* Typewriter tagline with decorative accent */}
        <motion.h6
          className="text-white/90 font-bold text-[16px] md:text-[20px] tracking-wide flex items-center gap-2"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
        >
          <span className="h-[2px] w-6 md:w-10 bg-[#23a1db] rounded-full hidden md:block" />
          <Typewriter
            options={{ loop: true }}
            onInit={(typewriter) => {
              typewriter
                .typeString("...helped by GOD")
                .pauseFor(1500)
                .deleteAll()
                .start();
            }}
          />
        </motion.h6>

        {/* CTA Button */}
        <NavLink to="/aboutus">
          <motion.button
            className="group relative w-[160px] md:w-[200px] py-3.5 bg-[#23a1db] text-white rounded-lg text-[15px] md:text-[18px] font-semibold shadow-[0_8px_30px_rgba(35,161,219,0.35)] hover:shadow-[0_8px_40px_rgba(35,161,219,0.55)] hover:bg-[#1e8fc4] transition-all duration-300 overflow-hidden"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.9 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10">About Us</span>
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          </motion.button>
        </NavLink>

        {/* Social icons */}
        <div className="flex gap-3 md:gap-4 items-center">
          {socialLinks.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="text-white/90 text-[20px] md:text-[26px] w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#23a1db]/60 hover:text-[#23a1db] hover:bg-[#23a1db]/10 transition-all duration-300"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: social.delay }}
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

      </div>
    </motion.div>
  );
};

export default Hero;