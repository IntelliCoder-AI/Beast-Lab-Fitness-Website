"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal/50 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-champagne/6 rounded-full blur-[200px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative line */}
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-champagne to-transparent mx-auto mb-8" />

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-ivory leading-tight mb-6">
            Your Transformation
            <br />
            <span className="gold-gradient-text">Starts Today</span>
          </h2>

          <p className="text-foreground-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Join thousands of high-performers who&apos;ve chosen science over
            shortcuts. Your body is a laboratory — let&apos;s engineer something
            extraordinary.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/signup"
              className="btn-premium rounded-full text-base group"
            >
              <span className="flex items-center gap-2">
                Begin Your Journey
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
            <a
              href="#pricing"
              className="btn-outline-gold rounded-full text-base"
            >
              View Plans
            </a>
          </div>

          <p className="text-xs text-foreground-muted mt-6">
            7-day free trial • No credit card required • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
