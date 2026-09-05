"use client";

import { useState } from "react";
import Image from "next/image";
import { PitchSlide } from "../types";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Shield,
  Presentation,
} from "lucide-react";

interface PitchDeckViewerProps {
  slides: PitchSlide[];
  startupName: string;
}

export function PitchDeckViewer({ slides, startupName }: PitchDeckViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!slides || slides.length === 0) {
    return (
      <div className="glass-panel rounded-3xl p-8 text-center text-muted-foreground">
        <Presentation className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
        <p className="text-sm font-semibold">
          No pitch deck slides uploaded yet.
        </p>
      </div>
    );
  }

  const currentSlide = slides[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  return (
    <div
      className={`relative w-full transition-transform transition-opacity duration-300 ${
        isFullscreen
          ? "fixed inset-0 z-50 bg-background p-4 md:p-8 flex flex-col justify-center items-center"
          : "space-y-3"
      }`}
    >
      {/* Outer Card Container */}
      <div className="relative aspect-video w-full rounded-3xl overflow-hidden glass-panel border border-border shadow-2xl bg-background group">
        {/* Slide Image */}
        {currentSlide.imageUrl ? (
          <Image
            src={currentSlide.imageUrl}
            alt={currentSlide.title || `Slide ${currentIndex + 1}`}
            fill
            className="object-contain p-2"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1e1e1e] to-[#121212]">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {currentSlide.title}
            </h3>
            <p className="text-muted-foreground text-sm max-w-md">
              {currentSlide.description}
            </p>
          </div>
        )}

        {/* Dynamic Watermark Banner */}
        <div className="absolute top-4 left-4 z-20 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-background backdrop-blur-md border border-border text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <Shield className="w-3 h-3 text-primary" />
            <span>Watermarked for {startupName} review</span>
          </div>
        </div>

        {/* Slide Title Banner (Bottom Left inside slide) */}
        <div className="absolute bottom-16 left-4 right-16 z-20 pointer-events-none">
          <div className="bg-background backdrop-blur-md border border-border rounded-2xl px-4 py-2 max-w-lg">
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
              Slide {currentIndex + 1} of {slides.length}
            </span>
            <h4 className="text-sm font-bold text-foreground truncate">
              {currentSlide.title}
            </h4>
          </div>
        </div>

        {/* Floating Controls Bar (Bottom Center) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-background  border border-white/15 px-4 py-2 rounded-full shadow-2xl">
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground active-squish transition-opacity"
            title="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-bold text-zinc-200 px-2 min-w-[60px] text-center">
            {currentIndex + 1} / {slides.length}
          </span>

          <button
            onClick={handleNext}
            className="p-1.5 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground active-squish transition-opacity"
            title="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="w-[1px] h-4 bg-white/20 mx-1" />

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground active-squish transition-opacity"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Slide Description Caption Below */}
      {currentSlide.description && !isFullscreen && (
        <p className="text-xs text-muted-foreground font-medium px-2 leading-relaxed">
          <span className="text-primary font-bold">Slide note:</span>{" "}
          {currentSlide.description}
        </p>
      )}
    </div>
  );
}
