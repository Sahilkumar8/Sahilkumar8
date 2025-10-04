import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const PageIntro = ({ text, logo, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete(); // call when intro is done
    }, 2000); // show for 2 seconds
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-full bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 flex flex-col justify-center items-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Logo */}
      <motion.img
        src={logo}
        alt="EventEye Logo"
        className="w-24 h-24 mb-6"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />

      {/* Animated Text */}
      <motion.h2
        className="text-white text-2xl md:text-4xl font-bold text-center"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        {text}
      </motion.h2>
    </motion.div>
  );
};

export default PageIntro;
