"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import Link from "next/link";
import type { BillingCycle } from "@/types";

const billingOptions: { key: BillingCycle; label: string; discount?: string }[] = [
  { key: "monthly", label: "Monthly" },
  { key: "halfYearly", label: "Half-Yearly", discount: "Save 20%" },
  { key: "annual", label: "Annual", discount: "Save 40%" },
];

const plans = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for beginning your fitness journey",
    prices: { monthly: 29, halfYearly: 139, annual: 209 },
    features: [
      "Access to all basic programs",
      "Workout tracking",
      "Progress analytics",
      "Community access",
      "Mobile-optimized experience",
    ],
    cta: "Start Free Trial",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For serious athletes who demand results",
    prices: { monthly: 59, halfYearly: 279, annual: 419 },
    features: [
      "All Starter features",
      "Advanced training programs",
      "Nutrition planning",
      "Video exercise library",
      "Weekly progress reports",
      "Priority support",
    ],
    popular: true,
    cta: "Start Free Trial",
  },
  {
    id: "elite",
    name: "Elite",
    description: "The ultimate premium experience",
    prices: { monthly: 129, halfYearly: 619, annual: 929 },
    features: [
      "All Pro features",
      "1:1 personal coaching",
      "Custom meal plans",
      "Monthly body composition analysis",
      "24/7 coach access",
      "Exclusive masterclasses",
      "VIP community",
    ],
    cta: "Contact Us",
  },
];

export default function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");

  return (
    <section id="pricing" className="section-padding relative">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-champagne/4 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-champagne mb-3 block">
            Pricing
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-ivory mb-4">
            Invest in Your <span className="gold-gradient-text">Transformation</span>
          </h2>
          <p className="text-foreground-muted max-w-xl mx-auto">
            Choose the plan that matches your ambition. All plans include a
            7-day free trial.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center mb-12"
        >
          <div className="glass rounded-full p-1 flex items-center gap-1">
            {billingOptions.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setBilling(opt.key)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  billing === opt.key
                    ? "bg-champagne text-charcoal"
                    : "text-foreground-muted hover:text-ivory"
                }`}
              >
                {opt.label}
                {opt.discount && billing === opt.key && (
                  <span className="absolute -top-2 -right-2 text-[10px] bg-sage text-ivory px-1.5 py-0.5 rounded-full">
                    {opt.discount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: idx * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative rounded-2xl overflow-hidden transition-all duration-500 ${
                plan.popular
                  ? "glass border-champagne/30 scale-[1.02] shadow-[0_0_40px_rgba(214,199,161,0.08)]"
                  : "glass hover-glow"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-champagne to-bronze py-1.5 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-charcoal" />
                    <span className="text-xs font-bold uppercase tracking-wider text-charcoal">
                      Most Popular
                    </span>
                  </div>
                </div>
              )}

              <div className={`p-8 ${plan.popular ? "pt-14" : ""}`}>
                {/* Plan name */}
                <h3 className="font-heading text-xl font-semibold text-ivory mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-foreground-muted mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-heading font-bold text-ivory">
                      ${plan.prices[billing]}
                    </span>
                    <span className="text-foreground-muted text-sm mb-1">
                      /{billing === "monthly" ? "mo" : billing === "halfYearly" ? "6mo" : "yr"}
                    </span>
                  </div>
                  {billing !== "monthly" && (
                    <p className="text-xs text-sage-light mt-1">
                      ${(plan.prices[billing] / (billing === "halfYearly" ? 6 : 12)).toFixed(0)}/mo billed {billing === "halfYearly" ? "semi-annually" : "annually"}
                    </p>
                  )}
                </div>

                {/* CTA */}
                <Link
                  href="/auth/signup"
                  className={`block text-center w-full py-3 rounded-xl font-medium text-sm transition-all duration-300 mb-8 ${
                    plan.popular
                      ? "btn-premium !rounded-xl"
                      : "border border-card-border text-ivory hover:border-champagne/40 hover:bg-champagne/5"
                  }`}
                >
                  <span>{plan.cta}</span>
                </Link>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground-muted">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
