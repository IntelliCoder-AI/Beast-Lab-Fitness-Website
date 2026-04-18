// ===== Beast Lab Type Definitions =====

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  role: string;
  quote: string;
  rating: number;
  transformation?: {
    weightLost?: number;
    muscleGained?: number;
    duration: string;
  };
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  prices: {
    monthly: number;
    halfYearly: number;
    annual: number;
  };
  features: string[];
  popular?: boolean;
  cta: string;
}

export type BillingCycle = "monthly" | "halfYearly" | "annual";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan?: string;
  joinedAt: string;
}

export interface WorkoutProgress {
  date: string;
  workouts: number;
  calories: number;
  duration: number; // in minutes
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning";
  read: boolean;
  createdAt: string;
}
