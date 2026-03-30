import React from "react";
import { motion } from "motion/react";

const MeditationCircle = ({ phase, patterns, selectedOption, completedBreaths, breathCount }) => {
  return (
    <motion.div
      animate={
        phase === "inhale"
          ? { scale: 1.3 }
          : phase === "hold"
            ? { scale: 1.3 }
            : { scale: 0.8 }
      }
      transition={{
        duration: patterns[selectedOption][phase],
        ease: "easeInOut",
      }}
      className="h-56 w-56 my-5 rounded-full bg-gray-200 flex flex-col items-center justify-center text-gray-600 text-xl"
    >
      <p className="text-sm">
        {completedBreaths} / {breathCount} breaths
      </p>
      <span className="text-sm mt-1">
        {phase === "inhale" && "Inhale"}
        {phase === "hold" && "Hold"}
        {phase === "exhale" && "Exhale"}
      </span>
    </motion.div>
  );
};

export default MeditationCircle;
