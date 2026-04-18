"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: "1",
    name: "Marcus Reeves",
    avatar: "MR",
    role: "Entrepreneur",
    quote:
      "Beast Lab completely redefined my approach to fitness. The science-backed programs and elite coaching gave me results I never thought possible at 40. This isn't just a gym app — it's a performance laboratory.",
    rating: 5,
    transformation: { weightLost: 18, muscleGained: 7, duration: "16 weeks" },
  },
  {
    id: "2",
    name: "Sophia Chen",
    avatar: "SC",
    role: "Attorney",
    quote:
      "As someone with a demanding career, I needed something efficient yet transformative. Beast Lab delivered on both fronts. The personalized coaching alone is worth 10x the price.",
    rating: 5,
    transformation: { weightLost: 12, muscleGained: 4, duration: "12 weeks" },
  },
  {
    id: "3",
    name: "James Okonkwo",
    avatar: "JO",
    role: "Tech Executive",
    quote:
      "I've tried every premium fitness service out there. Beast Lab is the only one that feels truly luxury — from the interface to the programming to the results. Unmatched quality.",
    rating: 5,
    transformation: { muscleGained: 9, duration: "20 weeks" },
  },
  {
    id: "4",
    name: "Elena Vasquez",
    avatar: "EV",
    role: "Model & Athlete",
    quote:
      "The hypertrophy program sculpted my physique like nothing else. The attention to detail in every workout, every rep scheme — you can tell real scientists designed this.",
    rating: 5,
    transformation: { weightLost: 8, muscleGained: 5, duration: "14 weeks" },
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((prev) =>
        dir === 1
          ? (prev + 1) % testimonials.length
          : (prev - 1 + testimonials.length) % testimonials.length
      );
    },
    []
  );

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => paginate(1), 6000);
    return () => clearInterval(interval);
  }, [paginate]);

  const t = testimonials[current];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 200 : -200,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="section-padding relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-olive/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-champagne mb-3 block">
            Testimonials
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-ivory mb-4">
            Trusted by <span className="gold-gradient-text">Elite Performers</span>
          </h2>
          <p className="text-foreground-muted max-w-xl mx-auto">
            Hear from professionals who chose Beast Lab to elevate their
            fitness and transform their lives.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-2xl p-8 md:p-12"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-champagne/20 mb-6" />

              {/* Quote text */}
              <p className="text-lg md:text-xl text-ivory leading-relaxed mb-8 font-light">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-champagne text-champagne"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-champagne to-bronze flex items-center justify-center">
                    <span className="text-sm font-bold text-charcoal">
                      {t.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-heading text-lg font-semibold text-ivory">
                      {t.name}
                    </div>
                    <div className="text-sm text-foreground-muted">{t.role}</div>
                  </div>
                </div>

                {/* Transformation stats */}
                {t.transformation && (
                  <div className="flex gap-4 text-xs">
                    {t.transformation.weightLost && (
                      <div className="text-center px-3 py-1.5 rounded-lg bg-champagne/10">
                        <div className="text-champagne font-bold">
                          -{t.transformation.weightLost}kg
                        </div>
                        <div className="text-foreground-muted">Lost</div>
                      </div>
                    )}
                    {t.transformation.muscleGained && (
                      <div className="text-center px-3 py-1.5 rounded-lg bg-sage/15">
                        <div className="text-sage-light font-bold">
                          +{t.transformation.muscleGained}kg
                        </div>
                        <div className="text-foreground-muted">Muscle</div>
                      </div>
                    )}
                    <div className="text-center px-3 py-1.5 rounded-lg bg-olive/20">
                      <div className="text-ivory font-bold">
                        {t.transformation.duration}
                      </div>
                      <div className="text-foreground-muted">Duration</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => paginate(-1)}
              className="w-10 h-10 rounded-full border border-card-border flex items-center justify-center text-foreground-muted hover:text-champagne hover:border-champagne/40 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "bg-champagne w-6"
                      : "bg-charcoal-lighter hover:bg-foreground-muted"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="w-10 h-10 rounded-full border border-card-border flex items-center justify-center text-foreground-muted hover:text-champagne hover:border-champagne/40 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
