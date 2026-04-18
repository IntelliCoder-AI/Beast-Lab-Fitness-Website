"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Flame,
  TrendingUp,
  Users,
  Crown,
  Calendar,
  Target,
  Zap,
  ChevronRight,
  Bell,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

/* ── Demo data ── */
const progressData = [
  { week: "Wk 1", workouts: 3, calories: 1800, weight: 85 },
  { week: "Wk 2", workouts: 4, calories: 2100, weight: 84.5 },
  { week: "Wk 3", workouts: 4, calories: 2300, weight: 83.8 },
  { week: "Wk 4", workouts: 5, calories: 2500, weight: 83.2 },
  { week: "Wk 5", workouts: 4, calories: 2200, weight: 82.5 },
  { week: "Wk 6", workouts: 5, calories: 2600, weight: 82.0 },
  { week: "Wk 7", workouts: 5, calories: 2700, weight: 81.3 },
  { week: "Wk 8", workouts: 6, calories: 2900, weight: 80.8 },
];

const workoutPrograms = [
  {
    id: "1",
    title: "Strength Foundations",
    icon: Dumbbell,
    progress: 65,
    nextSession: "Upper Body Power",
    color: "from-olive/30 to-olive/10",
  },
  {
    id: "2",
    title: "HIIT Fat Burner",
    icon: Flame,
    progress: 40,
    nextSession: "Metabolic Circuit",
    color: "from-bronze/25 to-bronze/10",
  },
  {
    id: "3",
    title: "Hypertrophy Max",
    icon: TrendingUp,
    progress: 20,
    nextSession: "Chest & Triceps",
    color: "from-champagne/20 to-champagne/5",
  },
  {
    id: "4",
    title: "1:1 Coaching",
    icon: Users,
    progress: 85,
    nextSession: "Check-in Call",
    color: "from-sage/25 to-sage/10",
  },
];

const notifications = [
  {
    id: "1",
    title: "Workout Streak!",
    message: "You've completed 7 consecutive days. Keep it up!",
    type: "success" as const,
    time: "2 hours ago",
  },
  {
    id: "2",
    title: "New Program Available",
    message: "Mobility Mastery has been added to your library.",
    type: "info" as const,
    time: "Yesterday",
  },
  {
    id: "3",
    title: "Subscription Renewal",
    message: "Your Pro plan renews in 5 days.",
    type: "warning" as const,
    time: "2 days ago",
  },
];

const notifIcons = {
  success: CheckCircle,
  info: Info,
  warning: AlertCircle,
};

const notifColors = {
  success: "text-sage-light bg-sage/15",
  info: "text-champagne bg-champagne/10",
  warning: "text-bronze-light bg-bronze/15",
};

/* ── Stat card component ── */
function StatCard({
  icon: Icon,
  label,
  value,
  change,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  change: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass rounded-xl p-5 hover-glow transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg bg-champagne/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-champagne" />
        </div>
        <span className="text-xs text-sage-light font-medium">{change}</span>
      </div>
      <div className="text-2xl font-heading font-bold text-ivory">{value}</div>
      <div className="text-xs text-foreground-muted mt-1">{label}</div>
    </motion.div>
  );
}

/* ── Custom chart tooltip ── */
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
  label?: string;
}) {
  if (!active || !payload) return null;
  return (
    <div className="glass-strong rounded-lg px-4 py-3 text-xs">
      <p className="text-champagne font-semibold mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-foreground-muted">
          {p.name}: <span className="text-ivory font-medium">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

/* ── Dashboard Page ── */
export default function DashboardPage() {
  const [user, setUser] = useState({
    name: "Athlete",
    email: "",
    plan: "Pro",
    joinedAt: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("beast-lab-user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-heading text-3xl font-bold text-ivory">
          Welcome back, <span className="gold-gradient-text">{user.name}</span>
        </h2>
        <p className="text-foreground-muted mt-1">
          Here&apos;s your training overview for this week.
        </p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Target} label="Workouts This Week" value="5" change="+2" delay={0.1} />
        <StatCard icon={Flame} label="Calories Burned" value="2,847" change="+15%" delay={0.15} />
        <StatCard icon={Calendar} label="Day Streak" value="12" change="Best: 18" delay={0.2} />
        <StatCard icon={Zap} label="Active Minutes" value="340" change="+22%" delay={0.25} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass rounded-xl p-6"
        >
          <h3 className="font-heading text-lg font-semibold text-ivory mb-4">
            Weight Progress
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D6C7A1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#D6C7A1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
                <XAxis dataKey="week" tick={{ fill: "#A8A89E", fontSize: 11 }} axisLine={false} />
                <YAxis
                  domain={[79, 86]}
                  tick={{ fill: "#A8A89E", fontSize: 11 }}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="weight"
                  stroke="#D6C7A1"
                  strokeWidth={2}
                  fill="url(#weightGradient)"
                  name="Weight (kg)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Workouts per week */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="glass rounded-xl p-6"
        >
          <h3 className="font-heading text-lg font-semibold text-ivory mb-4">
            Weekly Workouts
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
                <XAxis dataKey="week" tick={{ fill: "#A8A89E", fontSize: 11 }} axisLine={false} />
                <YAxis tick={{ fill: "#A8A89E", fontSize: 11 }} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="workouts"
                  fill="#7C8C6E"
                  radius={[4, 4, 0, 0]}
                  name="Workouts"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Programs & Notifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Programs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="lg:col-span-2 glass rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-heading text-lg font-semibold text-ivory">
              Active Programs
            </h3>
            <button className="text-xs text-champagne hover:text-champagne-light transition-colors flex items-center gap-1">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {workoutPrograms.map((program, i) => {
              const Icon = program.icon;
              return (
                <motion.div
                  key={program.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.45 + i * 0.08 }}
                  className={`rounded-xl bg-gradient-to-br ${program.color} p-5 border border-card-border hover-glow cursor-pointer transition-all duration-300 group`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-charcoal/40 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-champagne" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-foreground-muted group-hover:text-champagne transition-colors" />
                  </div>
                  <h4 className="font-heading text-base font-semibold text-ivory mb-1">
                    {program.title}
                  </h4>
                  <p className="text-xs text-foreground-muted mb-3">
                    Next: {program.nextSession}
                  </p>
                  {/* Progress bar */}
                  <div className="relative h-1.5 rounded-full bg-charcoal overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-champagne to-bronze transition-all duration-1000"
                      style={{ width: `${program.progress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-foreground-muted mt-1.5">
                    {program.progress}% complete
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Subscription + Notifications */}
        <div className="space-y-6">
          {/* Subscription Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="glass rounded-xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <Crown className="w-5 h-5 text-champagne" />
              <span className="text-xs uppercase tracking-wider text-champagne font-semibold">
                {user.plan} Plan
              </span>
            </div>
            <h4 className="font-heading text-xl font-bold text-ivory mb-1">
              $59<span className="text-sm text-foreground-muted font-normal">/mo</span>
            </h4>
            <p className="text-xs text-foreground-muted mb-4">
              Renews on May 18, 2026
            </p>
            <button className="w-full border border-champagne/30 text-champagne text-xs py-2 rounded-lg hover:bg-champagne/10 transition-all duration-300">
              Manage Subscription
            </button>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="glass rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-champagne" />
                <span className="text-sm font-semibold text-ivory">
                  Notifications
                </span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-champagne/15 text-champagne">
                {notifications.length}
              </span>
            </div>

            <div className="space-y-3">
              {notifications.map((notif) => {
                const NIcon = notifIcons[notif.type];
                return (
                  <div
                    key={notif.id}
                    className="flex gap-3 p-2.5 rounded-lg hover:bg-charcoal-light/30 transition-colors cursor-pointer"
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${notifColors[notif.type]}`}
                    >
                      <NIcon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-ivory truncate">
                        {notif.title}
                      </p>
                      <p className="text-[11px] text-foreground-muted truncate">
                        {notif.message}
                      </p>
                      <p className="text-[10px] text-foreground-muted/60 mt-0.5">
                        {notif.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
