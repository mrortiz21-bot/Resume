"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CTAButton } from "./CTAButton";

function EkgWave() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 800 120"
      className="absolute bottom-0 left-1/2 w-full max-w-4xl -translate-x-1/2 opacity-[0.12]"
      aria-hidden="true"
    >
      <motion.path
        d="M0 60 H180 L200 60 L220 20 L240 100 L260 60 L800 60"
        fill="none"
        stroke="url(#ekg-gradient)"
        strokeWidth="1.5"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
      />
      <defs>
        <linearGradient id="ekg-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0" />
          <stop offset="50%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(45,212,191,0.12),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        aria-hidden="true"
      />
      {!shouldReduceMotion && (
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-teal-400/10 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
      )}
      <EkgWave />
      <div className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-teal-400/80">
            Why Cursor Needs Matt Ortiz
          </p>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
            Why Cursor Needs a Healthcare Operator
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            Not another seller. Not another engineer. A translator between
            healthcare reality and AI adoption.
          </p>
          <div className="mt-10">
            <CTAButton />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
