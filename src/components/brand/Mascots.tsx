"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type SageMood =
  | "idle"
  | "thinking"
  | "correct"
  | "incorrect"
  | "celebrating";

export function Sage({
  className,
  mood = "idle",
}: {
  className?: string;
  mood?: SageMood;
}) {
  const reduceMotion = useReducedMotion();
  const shouldAnimate = !reduceMotion;

  const bodyMotion = {
    idle: {
      y: [0, -3, 0],
      rotate: [0, 0.5, 0],
    },
    thinking: {
      rotate: [0, -3, 0],
    },
    correct: {
      y: [0, -5, 0],
      rotate: [0, -3, 3, 0],
    },
    incorrect: {
      rotate: [0, -3, 3, 0],
    },
    celebrating: {
      y: [0, -10, 0, -6, 0],
      rotate: [0, -7, 7, -5, 0],
    },
  };

  const wingMotion = {
    idle: { rotate: 0 },
    thinking: { rotate: -5 },
    correct: { rotate: [0, -16, 0] },
    incorrect: { rotate: [0, -7, 0] },
    celebrating: { rotate: [0, -24, 12, -18, 0] },
  };

  const transition = {
    idle: { duration: 3.2, repeat: Infinity, ease: "easeInOut" as const },
    thinking: { duration: 1.8, repeat: Infinity, repeatType: "reverse" as const },
    correct: { duration: 0.65, ease: "easeOut" as const },
    incorrect: { duration: 0.7, ease: "easeInOut" as const },
    celebrating: { duration: 1.1, ease: "easeInOut" as const },
  };

  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={cn("h-24 w-24", className)}
      role="img"
      aria-label="Sage, the Basira owl"
      initial={false}
      animate={shouldAnimate ? bodyMotion[mood] : {}}
      transition={transition[mood]}
      style={{ transformOrigin: "center center" }}
    >
      {/* Body */}
      <ellipse cx="100" cy="118" rx="62" ry="58" fill="#2E1A5E" />

      {/* Left wing */}
      <motion.ellipse
        cx="45"
        cy="128"
        rx="16"
        ry="30"
        fill="#2E1A5E"
        animate={shouldAnimate ? { rotate: wingMotion[mood].rotate } : {}}
        transition={transition[mood]}
        style={{ transformOrigin: "45px 128px" }}
      />

      {/* Right wing */}
      <motion.ellipse
        cx="155"
        cy="128"
        rx="16"
        ry="30"
        fill="#2E1A5E"
        animate={
          shouldAnimate
            ? {
                rotate:
                  typeof wingMotion[mood].rotate === "number"
                    ? -wingMotion[mood].rotate
                    : wingMotion[mood].rotate.map((value) => -value),
              }
            : {}
        }
        transition={transition[mood]}
        style={{ transformOrigin: "155px 128px" }}
      />

      {/* Face plate */}
      <ellipse cx="100" cy="108" rx="46" ry="40" fill="#684FA0" />

      {/* Eyes */}
      <motion.g
        animate={
          shouldAnimate && mood === "idle"
            ? { scaleY: [1, 1, 0.08, 1, 1] }
            : shouldAnimate && mood === "thinking"
              ? { scaleY: [1, 0.85, 1] }
              : { scaleY: 1 }
        }
        transition={
          mood === "idle"
            ? { duration: 4.5, repeat: Infinity, times: [0, 0.72, 0.76, 0.8, 1] }
            : { duration: 1.2, repeat: mood === "thinking" ? Infinity : 0 }
        }
        style={{ transformOrigin: "100px 102px" }}
      >
        <circle cx="80" cy="102" r="16" fill="#FFFEFC" />
        <circle cx="120" cy="102" r="16" fill="#FFFEFC" />
      </motion.g>

      {/* Pupils */}
      <motion.g
        animate={
          shouldAnimate && mood === "thinking"
            ? { x: [0, 5, 5, 0], y: [0, -2, 0, 0] }
            : mood === "correct" || mood === "celebrating"
              ? { y: -2 }
              : { x: 0, y: 0 }
        }
        transition={{ duration: 1.4, repeat: mood === "thinking" ? Infinity : 0 }}
      >
        <circle cx="80" cy="102" r="6" fill="#1B1030" />
        <circle cx="120" cy="102" r="6" fill="#1B1030" />
      </motion.g>

      {/* Beak */}
      <motion.path
        d="M100 112 L108 122 L92 122 Z"
        fill="#E8A93F"
        animate={
          shouldAnimate && mood === "celebrating"
            ? { scale: [1, 1.2, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.5, repeat: mood === "celebrating" ? 2 : 0 }}
        style={{ transformOrigin: "100px 117px" }}
      />

      {/* Graduation cap */}
      <motion.g
        animate={
          shouldAnimate && mood === "celebrating"
            ? { rotate: [0, -8, 8, 0], y: [0, -3, 0] }
            : mood === "thinking"
              ? { rotate: -3 }
              : { rotate: 0, y: 0 }
        }
        transition={{ duration: 0.8, repeat: mood === "celebrating" ? 1 : 0 }}
        style={{ transformOrigin: "100px 60px" }}
      >
        <rect
          x="72"
          y="58"
          width="56"
          height="8"
          rx="2"
          fill="#1B1030"
        />
        <path
          d="M100 46 L138 60 L100 74 L62 60 Z"
          fill="#1B1030"
        />
        <circle cx="138" cy="60" r="3" fill="#E8A93F" />
      </motion.g>

      {/* Feet */}
      <rect
        x="82"
        y="172"
        width="8"
        height="12"
        rx="2"
        fill="#684FA0"
      />
      <rect
        x="110"
        y="172"
        width="8"
        height="12"
        rx="2"
        fill="#684FA0"
      />
    </motion.svg>
  );
}
