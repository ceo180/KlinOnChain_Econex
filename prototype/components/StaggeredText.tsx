"use client";
import { motion, Variants } from "framer-motion";

interface StaggeredTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function StaggeredText({ text, className = "", delay = 0 }: StaggeredTextProps) {
  const words = text.split(" ");

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { y: "100%", opacity: 0 },
    visible: { 
      y: "0%", 
      opacity: 1, 
      transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } 
    },
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
    >
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden" style={{ verticalAlign: "bottom" }}>
          <motion.span variants={wordVariants} className="inline-block">
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
