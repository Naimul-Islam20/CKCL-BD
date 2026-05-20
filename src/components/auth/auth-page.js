"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiLock,
  FiUser,
  FiPhone,
  FiCalendar,
  FiArrowRight,
} from "react-icons/fi";
import AnimatedButton from "@/components/ui/annimation_button";
import { useDemoCustomer } from "@/context/DemoCustomerContext";

const INPUT_CLASS =
  "w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-sm font-semibold outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary";
const LABEL_CLASS =
  "mb-1 block text-[10px] font-bold uppercase tracking-widest text-gray-500";

function AuthTabs({ activeTab, onTabChange }) {
  const tabs = [
    { id: "login", label: "Sign In" },
    { id: "signup", label: "Sign Up" },
  ];

  return (
    <div className="grid w-full grid-cols-2 border-b border-gray-200">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`w-full min-h-[52px] px-4 py-4 text-sm font-bold uppercase tracking-widest transition-colors duration-200 sm:min-h-[56px] sm:text-base ${
              isActive
                ? "bg-primary text-white"
                : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function LoginForm({ fromMembership, searchParams, router, onSwitchToSignup }) {
  const { applyPendingAfterAuth, completeProfileAfterAuth } = useDemoCustomer();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const fullName = formData.email
      ? formData.email.split("@")[0].replace(/[._-]/g, " ")
      : "Kingpin Member";
    completeProfileAfterAuth({
      fullName: fullName
        .split(" ")
        .map((p) => (p ? p[0].toUpperCase() + p.slice(1) : ""))
        .join(" ")
        .trim(),
      email: formData.email,
      phone: "",
      city: "",
    });
    const tier = searchParams.get("tier");
    if (tier) {
      router.push(`/membership/payment?plan=${tier}`);
      return;
    }
    if (fromMembership) {
      const linked = applyPendingAfterAuth();
      router.push(
        linked ? "/dashboard/membership?card=activated" : "/dashboard/membership"
      );
      return;
    }
    router.push("/dashboard?fromRegistration=1");
  };

  return (
    <form className="w-full space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <label htmlFor="email" className={LABEL_CLASS}>
            Email Address
          </label>
          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={INPUT_CLASS}
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className={LABEL_CLASS}>
            Password
          </label>
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className={INPUT_CLASS}
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            className="h-4 w-4 rounded-lg border-gray-300 text-primary focus:ring-primary"
          />
          <label
            htmlFor="remember-me"
            className="ml-2 block text-[10px] font-bold uppercase tracking-widest text-gray-600"
          >
            Remember me
          </label>
        </div>
        <Link
          href="/forgot-password"
          title="Forgot your password?"
          className="text-[10px] font-bold uppercase tracking-widest text-primary transition-colors hover:text-primary-hover"
        >
          Forgot password?
        </Link>
      </div>

      <AnimatedButton
        type="submit"
        className="w-full !rounded-lg !py-4 text-sm"
      >
        Sign In <FiArrowRight className="ml-2" />
      </AnimatedButton>

      <p className="text-center text-[10px] font-bold uppercase tracking-widest text-gray-500">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToSignup}
          className="text-primary transition-colors hover:text-primary-hover"
        >
          Sign Up
        </button>
      </p>
    </form>
  );
}

function SignupForm({ fromMembership, searchParams, router, onSwitchToLogin }) {
  const { pendingApplication, applyPendingAfterAuth, completeProfileAfterAuth } =
    useDemoCustomer();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (!fromMembership || !pendingApplication) return;
    const parts = (pendingApplication.fullName || "").trim().split(" ");
    setFormData((prev) => ({
      ...prev,
      firstName: parts[0] || prev.firstName,
      lastName: parts.slice(1).join(" ") || prev.lastName,
      phone: pendingApplication.phone || prev.phone,
      dob: pendingApplication.dob || prev.dob,
    }));
  }, [fromMembership, pendingApplication]);

  const handleSubmit = (e) => {
    e.preventDefault();
    completeProfileAfterAuth({
      fullName: `${formData.firstName} ${formData.lastName}`.trim(),
      email: formData.email,
      phone: formData.phone,
      city: "",
    });
    const tier = searchParams.get("tier");
    if (tier) {
      router.push(`/membership/payment?plan=${tier}`);
      return;
    }
    if (fromMembership) {
      const linked = applyPendingAfterAuth();
      router.push(
        linked ? "/dashboard/membership?card=activated" : "/dashboard/membership"
      );
      return;
    }
    router.push("/dashboard?fromRegistration=1");
  };

  return (
    <form className="w-full space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>First Name</label>
          <div className="relative">
            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              required
              className={INPUT_CLASS}
              placeholder="John"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLASS}>Last Name</label>
          <div className="relative">
            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              required
              className={INPUT_CLASS}
              placeholder="Doe"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />
          </div>
        </div>

        <div className="relative md:col-span-2">
          <label className={LABEL_CLASS}>Email Address</label>
          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              required
              className={INPUT_CLASS}
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLASS}>Phone Number</label>
          <div className="relative">
            <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="tel"
              required
              className={INPUT_CLASS}
              placeholder="+8801XXXXXXXXX"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLASS}>Date of Birth</label>
          <div className="relative">
            <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="date"
              required
              className={INPUT_CLASS}
              value={formData.dob}
              onChange={(e) =>
                setFormData({ ...formData, dob: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLASS}>Password</label>
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              required
              className={INPUT_CLASS}
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLASS}>Confirm Password</label>
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              required
              className={INPUT_CLASS}
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      <div className="flex items-start">
        <input
          id="terms"
          name="terms"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded-lg border-gray-300 text-primary focus:ring-primary"
        />
        <label
          htmlFor="terms"
          className="ml-2 block text-[10px] font-bold uppercase leading-relaxed tracking-widest text-gray-600"
        >
          I agree to the{" "}
          <Link href="#" className="text-primary hover:underline">
            Terms & Conditions
          </Link>{" "}
          ebong Kingpin-er promo updates pete op-in korchi.
        </label>
      </div>

      <AnimatedButton
        type="submit"
        className="w-full !rounded-lg !py-4 text-sm"
      >
        Create Account <FiArrowRight className="ml-2" />
      </AnimatedButton>

      <p className="text-center text-[10px] font-bold uppercase tracking-widest text-gray-500">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-primary transition-colors hover:text-primary-hover"
        >
          Sign In
        </button>
      </p>
    </form>
  );
}

function AuthPageContent({ defaultTab = "login" }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const fromMembership = searchParams.get("fromMembership") === "1";
  const tabParam = searchParams.get("tab");

  const [activeTab, setActiveTab] = useState(() => {
    if (tabParam === "signup" || tabParam === "login") return tabParam;
    if (pathname === "/signup" || defaultTab === "signup") return "signup";
    return "login";
  });

  useEffect(() => {
    if (tabParam === "signup" || tabParam === "login") {
      setActiveTab(tabParam);
      return;
    }
    if (pathname === "/signup") setActiveTab("signup");
    else if (pathname === "/login") setActiveTab("login");
  }, [tabParam, pathname]);

  const isLogin = activeTab === "login";

  return (
    <main className="flex min-h-screen items-start justify-center bg-gray-50 px-4 py-10 font-sans sm:px-6 sm:py-12 lg:px-8">
      <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-gray-100 bg-white shadow">
        <AuthTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="flex flex-col items-stretch p-8 md:p-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex w-full flex-col items-stretch"
            >
              {!isLogin && (
                <div className="mb-6 text-center">
                  <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-secondary">
                    The Kingpin Club
                  </h2>
                  <h1 className="mb-2 text-3xl font-bold uppercase tracking-tighter text-primary sm:text-4xl">
                    Create Account
                  </h1>
                  {fromMembership && (
                    <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
                      Membership details pre-filled. Complete account to submit
                      membership.
                    </p>
                  )}
                </div>
              )}

              {isLogin && fromMembership && (
                <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-center text-xs font-semibold text-amber-700">
                  Login to continue your membership request.
                </p>
              )}

              {isLogin ? (
                <LoginForm
                  fromMembership={fromMembership}
                  searchParams={searchParams}
                  router={router}
                  onSwitchToSignup={() => setActiveTab("signup")}
                />
              ) : (
                <SignupForm
                  fromMembership={fromMembership}
                  searchParams={searchParams}
                  router={router}
                  onSwitchToLogin={() => setActiveTab("login")}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

export default function AuthPage({ defaultTab = "login" }) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center rounded-lg bg-gray-50 font-sans text-sm text-gray-500">
          Loading…
        </main>
      }
    >
      <AuthPageContent defaultTab={defaultTab} />
    </Suspense>
  );
}
