"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FlaskConical, Eye, EyeOff, ArrowRight, Check } from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const passwordStrength = (() => {
    const p = form.password;
    if (p.length === 0) return { level: 0, label: "", color: "" };
    if (p.length < 6) return { level: 1, label: "Weak", color: "bg-red-400" };
    if (p.length < 8) return { level: 2, label: "Fair", color: "bg-amber-400" };
    if (p.length >= 8 && /[A-Z]/.test(p) && /[0-9]/.test(p))
      return { level: 4, label: "Strong", color: "bg-sage-light" };
    return { level: 3, label: "Good", color: "bg-champagne" };
  })();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));

    // Demo — store user and redirect
    localStorage.setItem(
      "beast-lab-user",
      JSON.stringify({
        name: form.name,
        email: form.email,
        plan: "Pro",
        joinedAt: new Date().toISOString(),
      })
    );
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-12">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-charcoal/40 to-background" />
      <div className="absolute top-10 left-20 w-[350px] h-[350px] bg-olive/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-20 w-[400px] h-[400px] bg-champagne/5 rounded-full blur-[180px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <FlaskConical className="w-8 h-8 text-champagne" />
            <span className="font-heading text-xl font-semibold tracking-wide text-ivory">
              BEAST <span className="text-champagne">LAB</span>
            </span>
          </Link>
          <h1 className="font-heading text-3xl font-bold text-ivory mb-2">
            Create Account
          </h1>
          <p className="text-foreground-muted text-sm">
            Begin your transformation journey today
          </p>
        </div>

        {/* Form */}
        <div className="glass rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-xs uppercase tracking-wider text-foreground-muted mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="w-full bg-charcoal-light/50 border border-card-border rounded-xl px-4 py-3 text-ivory placeholder:text-foreground-muted/40 focus:outline-none focus:border-champagne/50 focus:ring-1 focus:ring-champagne/20 transition-all duration-300 text-sm"
                autoComplete="name"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs uppercase tracking-wider text-foreground-muted mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full bg-charcoal-light/50 border border-card-border rounded-xl px-4 py-3 text-ivory placeholder:text-foreground-muted/40 focus:outline-none focus:border-champagne/50 focus:ring-1 focus:ring-champagne/20 transition-all duration-300 text-sm"
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs uppercase tracking-wider text-foreground-muted mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Min. 6 characters"
                  className="w-full bg-charcoal-light/50 border border-card-border rounded-xl px-4 py-3 pr-11 text-ivory placeholder:text-foreground-muted/40 focus:outline-none focus:border-champagne/50 focus:ring-1 focus:ring-champagne/20 transition-all duration-300 text-sm"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-champagne transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Password strength */}
              {form.password.length > 0 && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          level <= passwordStrength.level
                            ? passwordStrength.color
                            : "bg-charcoal-lighter"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-foreground-muted">
                    {passwordStrength.label}
                  </p>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-400 bg-red-400/10 rounded-lg px-3 py-2"
              >
                {error}
              </motion.p>
            )}

            {/* Terms */}
            <div className="flex items-start gap-3">
              <div className="w-4 h-4 mt-0.5 rounded border border-card-border flex items-center justify-center bg-charcoal-light/50">
                <Check className="w-3 h-3 text-champagne" />
              </div>
              <p className="text-xs text-foreground-muted leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-champagne hover:text-champagne-light">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-champagne hover:text-champagne-light">
                  Privacy Policy
                </a>
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-premium w-full !rounded-xl text-sm group disabled:opacity-60 disabled:pointer-events-none"
            >
              <span className="flex items-center justify-center gap-2">
                {loading ? (
                  <div className="w-4 h-4 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" />
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-card-border" />
            <span className="text-xs text-foreground-muted">or</span>
            <div className="flex-1 h-px bg-card-border" />
          </div>

          {/* Google */}
          <button className="w-full border border-card-border rounded-xl py-3 text-sm text-ivory hover:bg-charcoal-light/50 hover:border-champagne/30 transition-all duration-300 flex items-center justify-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#D6C7A1"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              />
              <path
                fill="#7C8C6E"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#B08D57"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#D6C7A1"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>
        </div>

        {/* Sign in link */}
        <p className="text-center mt-6 text-sm text-foreground-muted">
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="text-champagne hover:text-champagne-light transition-colors font-medium"
          >
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
