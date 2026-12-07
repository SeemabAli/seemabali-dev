"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Gauge, CheckCircle2, ShieldCheck, Zap, Globe } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

const ACCENT = "#ccff00";
const ACCENT_RGB = "204,255,0";

interface LighthouseMetric {
  id: string;
  name: string;
  score: number;
  description: string;
  icon: React.ElementType;
  vitals: { label: string; value: string }[];
}

const LIGHTHOUSE_METRICS: LighthouseMetric[] = [
  {
    id: "performance",
    name: "Performance",
    score: 100,
    description: "Sub-second LCP and near-zero Total Blocking Time (TBT).",
    icon: Zap,
    vitals: [
      { label: "FCP", value: "0.4s" },
      { label: "LCP", value: "0.7s" },
      { label: "TBT", value: "0ms" },
      { label: "CLS", value: "0.00" },
    ],
  },
  {
    id: "accessibility",
    name: "Accessibility",
    score: 100,
    description: "Full ARIA compliance, keyboard navigation, & high-contrast WCAG AAA ratios.",
    icon: ShieldCheck,
    vitals: [
      { label: "Contrast", value: "100%" },
      { label: "ARIA Labels", value: "Pass" },
      { label: "Screen Readers", value: "Ready" },
      { label: "Tab Sequence", value: "Strict" },
    ],
  },
  {
    id: "best-practices",
    name: "Best Practices",
    score: 100,
    description: "Strict HTTPS enforcement, CSP headers, and modern asset compression.",
    icon: CheckCircle2,
    vitals: [
      { label: "HTTPS / TLS", value: "v1.3" },
      { label: "Image Format", value: "AVIF/WebP" },
      { label: "Console Errors", value: "0" },
      { label: "Modern APIs", value: "100%" },
    ],
  },
  {
    id: "seo",
    name: "SEO",
    score: 100,
    description: "Semantic HTML5, OpenGraph metadata, dynamic sitemaps, & JSON-LD schema.",
    icon: Globe,
    vitals: [
      { label: "Meta Tags", value: "Valid" },
      { label: "Crawlability", value: "100%" },
      { label: "OpenGraph", value: "Active" },
      { label: "Structured Data", value: "Valid" },
    ],
  },
];

interface ScoreCircleProps {
  score: number;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function ScoreCircle({ score, label, isActive, onClick }: ScoreCircleProps) {
  const radius = 38;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col items-center p-3 sm:p-4 rounded-2xl transition-all duration-300 focus:outline-none ${
        isActive
          ? "bg-white/[0.06] border border-[#ccff00]/40 shadow-[0_0_20px_rgba(204,255,0,0.15)]"
          : "bg-white/[0.02] border border-white/5 hover:border-white/20 hover:bg-white/[0.04]"
      }`}
    >
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        {/* Ambient Gauge Glow */}
        <div
          className="absolute inset-2 rounded-full blur-md opacity-30 group-hover:opacity-70 transition-opacity"
          style={{ backgroundColor: `${ACCENT}33` }}
        />

        <svg height={radius * 2 + 20} width={radius * 2 + 20} className="transform -rotate-90">
          {/* Background track circle */}
          <circle
            stroke="rgba(255, 255, 255, 0.08)"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius + 10}
            cy={radius + 10}
          />
          {/* Progress circle */}
          <motion.circle
            stroke={ACCENT}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={`${circumference} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius + 10}
            cy={radius + 10}
            style={{
              filter: `drop-shadow(0 0 6px ${ACCENT})`,
            }}
          />
        </svg>

        {/* Score Value inside the circle */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl sm:text-3xl font-black text-white tracking-tight tabular-nums group-hover:scale-105 transition-transform">
            {score}
          </span>
          <span className="text-[9px] font-mono uppercase tracking-widest text-[#ccff00] font-semibold">
            pts
          </span>
        </div>
      </div>

      <span className="mt-2 text-xs sm:text-sm font-bold text-gray-200 group-hover:text-white transition-colors tracking-tight text-center">
        {label}
      </span>
      <span className="text-[10px] font-mono text-emerald-400 font-medium">100 / 100</span>
    </button>
  );
}

export default function LighthouseBadge() {
  const [activeMetricId, setActiveMetricId] = useState<string>("performance");
  const activeMetric = LIGHTHOUSE_METRICS.find((m) => m.id === activeMetricId) || LIGHTHOUSE_METRICS[0];

  return (
    <div className="w-full max-w-5xl mx-auto my-8">
      <SpotlightCard
        spotlightRgb={ACCENT_RGB}
        className="rounded-3xl border border-white/10 bg-[#080808] p-6 sm:p-8 relative overflow-hidden"
      >
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl border flex items-center justify-center shadow-[0_0_15px_rgba(204,255,0,0.2)]"
              style={{ borderColor: `${ACCENT}4D`, backgroundColor: `${ACCENT}12`, color: ACCENT }}
            >
              <Gauge className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                  Chrome DevTools Lighthouse Audit
                </h3>
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold"
                  style={{ borderColor: `${ACCENT}4D`, color: ACCENT, backgroundColor: `${ACCENT}0D` }}
                >
                  100% Flawless
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Targeting Core Web Vitals & Next.js App Router optimization standards
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="text-xs font-mono text-gray-400">Environment: Production (Vercel Edge)</span>
          </div>
        </div>

        {/* 4 Score Circles Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-6">
          {LIGHTHOUSE_METRICS.map((metric) => (
            <ScoreCircle
              key={metric.id}
              score={metric.score}
              label={metric.name}
              isActive={activeMetricId === metric.id}
              onClick={() => setActiveMetricId(metric.id)}
            />
          ))}
        </div>

        {/* Dynamic Vitals Breakdown Panel */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
              <activeMetric.icon className="w-4 h-4" style={{ color: ACCENT }} />
              <span>{activeMetric.name} Telemetry</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xl">
              {activeMetric.description}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 shrink-0">
            {activeMetric.vitals.map((vital) => (
              <div
                key={vital.label}
                className="px-3 py-2 rounded-xl bg-black/60 border border-white/5 flex flex-col items-center text-center"
              >
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                  {vital.label}
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold text-white mt-0.5" style={{ color: ACCENT }}>
                  {vital.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
