"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { portfolioData, Project } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";
import SpotlightCard from "@/components/SpotlightCard";

const ACCENT = "#ccff00";
const ACCENT_RGB = "204,255,0";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);

  const projects = portfolioData.projects;

  const rafRef = useRef<number | null>(null);

  const updateScrollState = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      if (!carouselRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollPrev(scrollLeft > 15);
      setCanScrollNext(scrollLeft < scrollWidth - clientWidth - 15);

      const cards = carouselRef.current.querySelectorAll<HTMLElement>("[data-project-card]");
      if (cards.length > 0) {
        let closestIndex = 0;
        let minDistance = Infinity;
        const containerLeft = carouselRef.current.getBoundingClientRect().left;

        cards.forEach((card, idx) => {
          const rect = card.getBoundingClientRect();
          const distance = Math.abs(rect.left - containerLeft);
          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = idx;
          }
        });
        setActiveIndex(closestIndex);
      }
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("resize", updateScrollState);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateScrollState]);

  const scrollToIndex = (index: number) => {
    if (!carouselRef.current) return;
    const cards = carouselRef.current.querySelectorAll<HTMLElement>("[data-project-card]");
    const targetCard = cards[index];
    if (targetCard) {
      const container = carouselRef.current;
      const targetLeft = targetCard.offsetLeft - container.offsetLeft - 16;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    if (!carouselRef.current) return;
    const cards = carouselRef.current.querySelectorAll<HTMLElement>("[data-project-card]");
    const cardWidth = cards[0]?.offsetWidth ?? 360;
    carouselRef.current.scrollBy({ left: -(cardWidth + 24), behavior: "smooth" });
  };

  const handleNext = () => {
    if (!carouselRef.current) return;
    const cards = carouselRef.current.querySelectorAll<HTMLElement>("[data-project-card]");
    const cardWidth = cards[0]?.offsetWidth ?? 360;
    carouselRef.current.scrollBy({ left: cardWidth + 24, behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-24 relative bg-transparent overflow-hidden">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[380px] sm:w-[600px] h-[380px] sm:h-[600px] rounded-full blur-[100px] sm:blur-[150px] opacity-40 pointer-events-none transform-gpu"
        style={{ background: `radial-gradient(circle, ${ACCENT}14 0%, transparent 70%)` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header & Controls (Centered) */}
        <div className="flex flex-col items-center text-center mb-12 space-y-3">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono uppercase tracking-wider"
            style={{ borderColor: `${ACCENT}4D`, color: ACCENT }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>03 // Featured Work</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Engineered Projects & <span style={{ color: ACCENT }}>Full-Stack Solutions</span>
          </h2>

          <p className="text-gray-400 max-w-2xl text-sm sm:text-base leading-relaxed">
            Real-world production systems highlighting automated code intelligence, academic
            resource allocation algorithms, and full-stack enterprise portals.
          </p>

          {/* Navigation Controls (Prev / Next & Counter) Centered */}
          <div className="flex items-center justify-center gap-3 pt-3">
            <div className="px-3.5 py-2 rounded-xl bg-[#0a0a0a] border border-white/10 text-xs font-mono text-gray-400 flex items-center gap-1.5 shadow-inner">
              <Layers className="w-3.5 h-3.5" style={{ color: ACCENT }} />
              <span className="text-white font-bold">{String(activeIndex + 1).padStart(2, "0")}</span>
              <span>/</span>
              <span>{String(projects.length).padStart(2, "0")}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canScrollPrev}
                aria-label="Previous project"
                className="p-2.5 sm:p-3 rounded-2xl bg-[#0a0a0a] border border-white/10 text-white transition-all duration-200 hover:bg-[#ccff00]/10 hover:border-[#ccff00]/50 hover:text-[#ccff00] disabled:opacity-25 disabled:hover:bg-[#0a0a0a] disabled:hover:border-white/10 disabled:hover:text-white disabled:cursor-not-allowed active:scale-95"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canScrollNext}
                aria-label="Next project"
                className="p-2.5 sm:p-3 rounded-2xl bg-[#0a0a0a] border border-white/10 text-white transition-all duration-200 hover:bg-[#ccff00]/10 hover:border-[#ccff00]/50 hover:text-[#ccff00] disabled:opacity-25 disabled:hover:bg-[#0a0a0a] disabled:hover:border-white/10 disabled:hover:text-white disabled:cursor-not-allowed active:scale-95"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Project Cards Slider */}
        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
          {/* Subtle edge fade overlays */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 bg-gradient-to-r from-black to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12 bg-gradient-to-l from-black to-transparent z-20" />

          <div
            ref={carouselRef}
            onScroll={updateScrollState}
            className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory py-4 px-4 sm:px-6 lg:px-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden overscroll-x-contain touch-pan-y"
          >
            {projects.map((project, idx) => (
              <div
                key={project.id}
                data-project-card
                className="snap-center sm:snap-start relative rounded-3xl w-[84vw] max-w-[360px] sm:w-[340px] lg:w-[360px] shrink-0 flex flex-col"
              >
                {/* Rotating gradient ring for featured projects */}
                {project.featured && (
                  <div className="absolute -inset-[1.5px] rounded-3xl overflow-hidden pointer-events-none">
                    <motion.div
                      className="absolute -inset-[50%]"
                      style={{
                        background: `conic-gradient(from 0deg, transparent 0%, ${ACCENT} 12%, transparent 26%)`,
                      }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                )}

                <SpotlightCard
                  spotlightRgb={ACCENT_RGB}
                  className="relative rounded-3xl border border-white/10 bg-[#080808] overflow-hidden h-full flex flex-col justify-between"
                >
                  {/* Minimal Card Body */}
                  <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      {/* Index & Category */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider" style={{ color: ACCENT }}>
                          {project.category}
                        </span>
                        <span className="text-[11px] font-mono text-gray-500">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-white tracking-tight leading-snug">
                        {project.title}
                      </h3>

                      {/* Concise Description */}
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Minimal Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] font-mono text-gray-500">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-6 py-4 mt-auto flex items-center justify-between gap-2 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold flex items-center gap-1 transition-colors hover:opacity-80 py-1"
                      style={{ color: ACCENT }}
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        className="p-2 rounded-xl bg-white/5 hover:bg-white hover:text-black text-gray-300 border border-white/10 transition-colors"
                        title="GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-black transition-transform hover:scale-[1.03]"
                          style={{ backgroundColor: ACCENT }}
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots & Navigation Indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {projects.map((project, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to project ${idx + 1}: ${project.title}`}
                className={`transition-all duration-300 rounded-full ${isActive
                    ? "w-8 h-2.5 shadow-[0_0_12px_#ccff00]"
                    : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                  }`}
                style={{
                  backgroundColor: isActive ? ACCENT : undefined,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Project Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}