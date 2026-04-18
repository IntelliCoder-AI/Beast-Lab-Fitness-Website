"use client";

import { motion } from "framer-motion";
import { Dumbbell, Flame, TrendingUp, Users } from "lucide-react";

const programs = [
  {
    id: "strength",
    title: "Strength",
    description:
      "Build raw power with periodized strength programs backed by sports science. Progressive overload, compound lifts, peak performance.",
    icon: Dumbbell,
    duration: "12 Weeks",
    level: "Intermediate",
    gradient: "from-olive/30 to-transparent",
  },
  {
    id: "fat-loss",
    title: "Fat Loss",
    description:
      "Precision-engineered metabolic programs combining HIIT, strategic nutrition, and adaptive training for lasting transformation.",
    icon: Flame,
    duration: "8 Weeks",
    level: "All Levels",
    gradient: "from-bronze/20 to-transparent",
  },
  {
    id: "hypertrophy",
    title: "Hypertrophy",
    description:
      "Maximize muscle growth with evidence-based hypertrophy protocols. Volume-optimized splits, time under tension, progressive difficulty.",
    icon: TrendingUp,
    duration: "16 Weeks",
    level: "Advanced",
    gradient: "from-champagne/15 to-transparent",
  },
  {
    id: "coaching",
    title: "1:1 Coaching",
    description:
      "Personalized guidance from elite-level coaches. Custom programs, weekly check-ins, nutrition plans, and 24/7 support.",
    icon: Users,
    duration: "Ongoing",
    level: "All Levels",
    gradient: "from-sage/20 to-transparent",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ProgramsSection() {
  return (
    <section id="programs" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-champagne mb-3 block">
            Our Programs
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-ivory mb-4">
            Precision-Crafted <span className="gold-gradient-text">Training</span>
          </h2>
          <p className="text-foreground-muted max-w-xl mx-auto">
            Every program is engineered by elite coaches using the latest exercise
            science research. Choose your path to transformation.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.id}
                variants={cardVariants}
                className="group relative rounded-2xl overflow-hidden glass hover-glow cursor-pointer"
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${program.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative p-7">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-champagne/10 flex items-center justify-center mb-5 group-hover:bg-champagne/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-champagne" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl font-semibold text-ivory mb-2 group-hover:text-champagne transition-colors duration-300">
                    {program.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-foreground-muted leading-relaxed mb-5">
                    {program.description}
                  </p>

                  {/* Meta tags */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs px-3 py-1 rounded-full bg-champagne/10 text-champagne">
                      {program.duration}
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-olive/20 text-sage-light">
                      {program.level}
                    </span>
                  </div>

                  {/* Hover arrow */}
                  <div className="absolute top-6 right-6 w-8 h-8 rounded-full border border-card-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-champagne/40">
                    <svg
                      className="w-3.5 h-3.5 text-champagne -rotate-45"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
