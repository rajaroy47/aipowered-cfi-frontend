// src/components/common/LoadingSpinner.jsx

import React from "react";
import { motion } from "framer-motion";

const LoadingSpinner = ({
  size = "md",
  text = "Loading...",
  fullScreen = false,
  color = "blue",
}) => {
  const sizeMap = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-20 h-20",
  };

  const colorMap = {
    blue: "border-blue-500",
    emerald: "border-emerald-500",
    purple: "border-violet-500",
    red: "border-red-500",
    orange: "border-orange-500",
    white: "border-white",
  };

  const currentSize = sizeMap[size] || sizeMap.md;
  const currentColor = colorMap[color] || colorMap.blue;

  const Spinner = () => (
    <div
      className={`flex flex-col items-center justify-center ${
        fullScreen ? "min-h-screen" : ""
      }`}
      role="status"
      aria-label={text}
    >
      <div className="relative flex items-center justify-center">
        {/* Single rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "linear",
          }}
          className={`${currentSize} rounded-full border-2 ${currentColor} border-t-transparent`}
        />
      </div>

      {/* Optional text ..*/}
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="mt-4 text-sm font-medium text-slate-600"
        >
          {text}
        </motion.p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        <Spinner />
      </div>
    );
  }

  return <Spinner />;
};

export default LoadingSpinner;