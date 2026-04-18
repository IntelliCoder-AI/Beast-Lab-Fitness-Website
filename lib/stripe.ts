import Stripe from "stripe";

// Initialize Stripe with API key
// For demo mode, the app works without a real key
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_demo", {
  apiVersion: "2026-03-25.dahlia",
  typescript: true,
});

// Plan price IDs — map to your Stripe dashboard price IDs
export const PLAN_PRICES = {
  starter: {
    monthly: process.env.STRIPE_STARTER_MONTHLY || "price_starter_monthly",
    halfYearly: process.env.STRIPE_STARTER_HALF_YEARLY || "price_starter_half_yearly",
    annual: process.env.STRIPE_STARTER_ANNUAL || "price_starter_annual",
  },
  pro: {
    monthly: process.env.STRIPE_PRO_MONTHLY || "price_pro_monthly",
    halfYearly: process.env.STRIPE_PRO_HALF_YEARLY || "price_pro_half_yearly",
    annual: process.env.STRIPE_PRO_ANNUAL || "price_pro_annual",
  },
  elite: {
    monthly: process.env.STRIPE_ELITE_MONTHLY || "price_elite_monthly",
    halfYearly: process.env.STRIPE_ELITE_HALF_YEARLY || "price_elite_half_yearly",
    annual: process.env.STRIPE_ELITE_ANNUAL || "price_elite_annual",
  },
} as const;

export type PlanId = keyof typeof PLAN_PRICES;
