"use client";

import React, { useState, useRef } from "react";
import { Play, Quote } from "lucide-react";

interface FieldQuote {
  text: string;
  speaker: string;
}

const QUOTES: FieldQuote[] = [
  {
    text: "«Uno pensa sempre che un gioco sia una cosa molto semplice da fare — “dai, mettiamo quattro carte in croce o facciamo il gioco dell’oca”, che alla fine non è un gioco — ma dietro c’è tanto: meccanismi precisi che partono proprio dagli obiettivi. Non ci avevo mai pensato in questi termini.»",
    speaker: "Walter · Team CSV",
  },
  {
    text: "«La parte che mi ha sorpreso in positivo è stata capire il metodo da seguire per progettare il gioco: ci sono dei passaggi precisi da seguire, ed è importante seguirli tutti.»",
    speaker: "Francesca · Team CSV",
  },
  {
    text: "«Diventa un metodo di lavoro che può essere testato e sperimentato, portando risultati che con altri strumenti ritenuti più seri non si ottengono: di fatto, anche il gioco è uno strumento di lavoro serio.»",
    speaker: "Francesca · Team CSV",
  },
];

export default function MasterclassVideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    setIsPlaying(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = 1;
        videoRef.current.play().catch(() => {
          // Controls are visible as fallback
        });
      }
    }, 60);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Full Vertical 9:16 Video Player (5 cols) */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[340px] rounded-3xl overflow-hidden bg-slate-950 border-2 border-[var(--border-color)] shadow-2xl aspect-[9/16] group">
          {!isPlaying ? (
            <button
              type="button"
              onClick={handlePlay}
              aria-label="Riproduci l'intervista completa al team CSV"
              className="relative w-full h-full block cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/videos/masterclass/intervista_csv_masterclass.jpg"
                alt="Intervista al team CSV sul metodo di progettazione"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent flex flex-col items-center justify-center">
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-slate-950 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-slate-950 ml-1" />
                </span>
                <span
                  style={{ color: "#ffffff" }}
                  className="mt-3 px-4 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-sm text-xs font-semibold tracking-wide border border-white/20"
                >
                  Guarda l&apos;intervista (5:26)
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span
                  style={{ color: "#ffffff" }}
                  className="inline-block px-2.5 py-0.5 rounded-full bg-sky-600 text-[10px] font-bold uppercase tracking-wider mb-1.5"
                >
                  Intervista integrale · Team CSV
                </span>
                <span
                  style={{ color: "#ffffff" }}
                  className="block text-sm font-bold leading-snug drop-shadow"
                >
                  Walter, Francesca e Francesca raccontano il percorso di progettazione
                </span>
              </div>
            </button>
          ) : (
            <video
              ref={videoRef}
              controls
              playsInline
              preload="metadata"
              poster="/videos/masterclass/intervista_csv_masterclass.jpg"
              className="w-full h-full object-cover"
            >
              <source src="/videos/masterclass/intervista_csv_masterclass.mp4" type="video/mp4" />
              Il tuo browser non supporta la riproduzione video HTML5.
            </video>
          )}
        </div>
      </div>

      {/* Right: Clean Editorial Quotes Only — matched height to video (7 cols) */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-4">
        {QUOTES.map((q, idx) => (
          <figure
            key={idx}
            className="flex-1 flex flex-col justify-center rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 space-y-3 shadow-sm"
          >
            <blockquote className="rounded-xl py-4 pr-5 pl-3.5 sm:py-5 sm:pr-6 sm:pl-4 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed flex items-start gap-3">
              <Quote className="w-4 h-4 text-sky-500/70 shrink-0 mt-0.5" />
              <span>{q.text}</span>
            </blockquote>
            <figcaption className="pl-2 text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              {q.speaker}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
