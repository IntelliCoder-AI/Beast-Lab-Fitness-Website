"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp, Clock, GripVertical } from "lucide-react";

/* ── Interactive Before/After Slider ── */
function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) updatePosition(e.clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden cursor-col-resize select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
      role="slider"
      aria-label="Before and after comparison slider"
      aria-valuenow={Math.round(sliderPos)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {/* "After" side (full background) */}
      <div className="absolute inset-0 bg-gradient-to-br from-olive-dark via-charcoal to-charcoal-light">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-40 h-56 md:w-48 md:h-64 mx-auto rounded-2xl bg-gradient-to-b from-sage/30 via-champagne/10 to-olive/20 border border-champagne/20 flex items-end justify-center pb-4 mb-4 relative overflow-hidden">
              {/* Abstract athletic silhouette - After */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-40 md:w-24 md:h-48 relative">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 md:w-20 h-32 md:h-40 bg-gradient-to-t from-champagne/30 to-bronze/20 rounded-t-full" />
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 md:w-10 h-8 md:h-10 rounded-full bg-champagne/25" />
                  <div className="absolute top-14 md:top-16 left-0 w-6 md:w-7 h-16 md:h-20 bg-champagne/20 rounded-full -rotate-12" />
                  <div className="absolute top-14 md:top-16 right-0 w-6 md:w-7 h-16 md:h-20 bg-champagne/20 rounded-full rotate-12" />
                </div>
              </div>
              <span className="relative z-10 text-xs font-bold text-champagne uppercase tracking-wider">Transformed</span>
            </div>
            <p className="text-champagne font-heading text-lg font-semibold">AFTER</p>
            <p className="text-foreground-muted text-sm">12 Weeks</p>
          </div>
        </div>
      </div>

      {/* "Before" side (clipped) */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-charcoal-lighter via-charcoal to-charcoal-light"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-40 h-56 md:w-48 md:h-64 mx-auto rounded-2xl bg-gradient-to-b from-charcoal-lighter/50 via-charcoal-lighter/30 to-charcoal/20 border border-foreground-muted/10 flex items-end justify-center pb-4 mb-4 relative overflow-hidden">
              {/* Abstract figure - Before */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-40 md:w-24 md:h-48 relative">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 md:w-24 h-32 md:h-40 bg-gradient-to-t from-foreground-muted/15 to-foreground-muted/10 rounded-t-full" />
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 md:w-10 h-8 md:h-10 rounded-full bg-foreground-muted/15" />
                </div>
              </div>
              <span className="relative z-10 text-xs font-bold text-foreground-muted uppercase tracking-wider">Before</span>
            </div>
            <p className="text-foreground-muted font-heading text-lg font-semibold">BEFORE</p>
            <p className="text-foreground-muted/60 text-sm">Day 1</p>
          </div>
        </div>
      </div>

      {/* Slider handle */}
      <div
        className="absolute top-0 bottom-0 z-10"
        style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div className="w-px h-full bg-champagne/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-champagne flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing">
          <GripVertical className="w-4 h-4 text-charcoal" />
        </div>
      </div>
    </div>
  );
}

/* ── Stats Card ── */
function StatCard({
  icon: Icon,
  value,
  label,
  color,
}: {
  icon: React.ElementType;
  value: string;
  label: string;
  color: string;
}) {
  return (
    <div className="glass rounded-xl p-5 hover-glow transition-all duration-300">
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-3`}>
        <Icon className="w-5 h-5 text-champagne" />
      </div>
      <div className="font-heading text-2xl font-bold text-ivory">{value}</div>
      <div className="text-xs text-foreground-muted mt-1">{label}</div>
    </div>
  );
}

/* ── Section ── */
export default function TransformationSection() {
  return (
    <section id="transformations" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-champagne/5 rounded-full blur-[180px] pointer-events-none" />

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
            Real Results
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-ivory mb-4">
            Witness The <span className="gold-gradient-text">Transformation</span>
          </h2>
          <p className="text-foreground-muted max-w-xl mx-auto">
            Drag the slider to see the change. Real members, real science, real
            transformations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Slider */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <BeforeAfterSlider />
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h3 className="font-heading text-2xl text-ivory">
              Average Member Results
            </h3>
            <p className="text-foreground-muted text-sm leading-relaxed">
              Our members consistently achieve exceptional results through
              science-backed programming and dedicated coaching support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard
                icon={TrendingDown}
                value="-12 kg"
                label="Avg. Fat Loss"
                color="bg-bronze/15"
              />
              <StatCard
                icon={TrendingUp}
                value="+6 kg"
                label="Avg. Muscle Gain"
                color="bg-olive/25"
              />
              <StatCard
                icon={Clock}
                value="12 wks"
                label="Avg. Time Frame"
                color="bg-champagne/10"
              />
            </div>

            <div className="glass rounded-xl p-5 mt-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-sage-light animate-pulse" />
                <span className="text-xs uppercase tracking-wider text-sage-light">
                  Success Rate
                </span>
              </div>
              <div className="relative h-3 rounded-full bg-charcoal-lighter overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "94%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-champagne to-bronze"
                />
              </div>
              <p className="text-right text-sm text-champagne font-semibold mt-2">94%</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
