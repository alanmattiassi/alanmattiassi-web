"use client";

import React, { useState, useRef, useEffect } from "react";
import { useTheme, ThemeMode, ThemeOption } from "./ThemeProvider";
import { useLanguage } from "./LanguageProvider";
import { Moon, Sparkles, Sun, Palette, Check, ChevronDown } from "lucide-react";

interface ThemeSwitcherProps {
  variant?: "topbar" | "nav" | "mobile";
  className?: string;
}

export default function ThemeSwitcher({
  variant = "nav",
  className = "",
}: ThemeSwitcherProps) {
  const { theme, setTheme, options } = useTheme();
  const { isEn } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside or Escape key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const getThemeIcon = (id: ThemeMode, className = "w-3.5 h-3.5") => {
    switch (id) {
      case "dark-neon":
        return <Moon className={`${className} text-sky-400`} />;
      case "dark-elegant":
        return <Sparkles className={`${className} text-amber-300`} />;
      case "light-clean":
        return <Sun className={`${className} text-amber-400`} />;
      case "light-vibrant":
        return <Palette className={`${className} text-purple-500`} />;
    }
  };

  const currentOption =
    options.find((opt) => opt.id === theme) || options[0];

  const getOptName = (opt: ThemeOption) => (isEn ? opt.nameEn : opt.name);
  const getOptTagline = (opt: ThemeOption) => (isEn ? opt.taglineEn : opt.tagline);
  const currentDisplayName = getOptName(currentOption);

  // Mobile drawer variant: 2x2 grid of live theme preview buttons
  if (variant === "mobile") {
    return (
      <div className={`space-y-2 ${className}`}>
        <div className="flex items-center justify-between text-xs text-[var(--text-subtle)] font-medium px-1">
          <span>{isEn ? "Visual Style & Theme:" : "Stile & Tema Grafico:"}</span>
          <span className="text-[11px] text-[var(--text-muted)] font-semibold">
            {currentDisplayName}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {options.map((opt) => {
            const isActive = theme === opt.id;
            const optName = getOptName(opt);
            return (
              <button
                key={opt.id}
                onClick={() => setTheme(opt.id)}
                type="button"
                data-preview-theme={opt.id}
                data-active={isActive ? "true" : "false"}
                className="theme-preview-card flex items-center space-x-2.5 p-2.5 rounded-xl border text-left text-xs transition-all"
              >
                <div className="theme-preview-icon flex-shrink-0 p-1 rounded-lg border">
                  {getThemeIcon(opt.id, "w-4 h-4")}
                </div>
                <div className="flex-grow min-w-0">
                  <div className="theme-preview-title truncate font-semibold">
                    {optName}
                  </div>
                </div>
                {isActive && (
                  <Check className="theme-preview-check w-3.5 h-3.5 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Sticky navbar compact pill / dropdown
  if (variant === "nav") {
    return (
      <div className={`relative ${className}`} ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          title={isEn ? `Theme: ${currentDisplayName}` : `Tema: ${currentDisplayName}`}
          aria-label={isEn ? `Theme: ${currentDisplayName}` : `Tema: ${currentDisplayName}`}
          className={`flex items-center justify-center rounded-lg border text-xs font-medium transition-all shadow-sm ${
            isOpen
              ? "px-2.5 py-1.5 space-x-1.5 border-[var(--accent-primary)] bg-[var(--bg-card)] text-[var(--text-main)] ring-1 ring-[var(--accent-primary)]"
              : "p-2 border-[var(--border-color)] bg-[var(--bg-card-subtle)] hover:bg-[var(--bg-card)] text-[var(--text-nav-link)]"
          }`}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          {getThemeIcon(theme, "w-4 h-4")}
          {isOpen && (
            <>
              <span className="inline text-[11px] font-medium">{currentDisplayName}</span>
              <ChevronDown className="w-3 h-3 text-[var(--text-subtle)] transition-transform rotate-180" />
            </>
          )}
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl">
            <div className="px-2.5 py-1.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-subtle)] border-b border-[var(--border-color)]">
              {isEn ? "Select Theme" : "Scegli lo stile"}
            </div>
            <div className="space-y-1.5">
              {options.map((opt) => {
                const isActive = theme === opt.id;
                const optName = getOptName(opt);
                return (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setTheme(opt.id);
                      setIsOpen(false);
                    }}
                    type="button"
                    data-preview-theme={opt.id}
                    data-active={isActive ? "true" : "false"}
                    className="theme-preview-card w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-left border transition-all"
                  >
                    <div className="theme-preview-icon p-1.5 rounded-lg border flex-shrink-0">
                      {getThemeIcon(opt.id, "w-4 h-4")}
                    </div>
                    <span className="theme-preview-title flex-grow text-xs font-bold capitalize tracking-wide">
                      {optName}
                    </span>
                    {isActive && (
                      <Check className="theme-preview-check w-3.5 h-3.5 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Topbar variant (clean inline pill)
  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className={`flex items-center justify-center rounded-md border text-xs transition-colors ${
          isOpen
            ? "px-2 py-0.5 space-x-1.5 border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)] ring-1 ring-[var(--accent-primary)]"
            : "p-1.5 border-[var(--border-color)] bg-[var(--bg-card-subtle)] hover:bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        title={isEn ? "Change website theme" : "Cambia tema del sito"}
        aria-label={isEn ? `Theme: ${currentDisplayName}` : `Tema: ${currentDisplayName}`}
      >
        {getThemeIcon(theme, "w-3.5 h-3.5")}
        {isOpen && (
          <>
            <span className="text-[11px] font-medium">{currentDisplayName}</span>
            <ChevronDown className="w-2.5 h-2.5 text-[var(--text-subtle)] transition-transform rotate-180" />
          </>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl p-2 z-[70] animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl">
          <div className="px-2.5 py-1.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-subtle)] border-b border-[var(--border-color)]">
            {isEn ? "Select Theme" : "Scegli il tema"}
          </div>
          <div className="space-y-1.5">
            {options.map((opt) => {
              const isActive = theme === opt.id;
              const optName = getOptName(opt);
              return (
                <button
                  key={opt.id}
                  onClick={() => {
                    setTheme(opt.id);
                    setIsOpen(false);
                  }}
                  type="button"
                  data-preview-theme={opt.id}
                  data-active={isActive ? "true" : "false"}
                  className="theme-preview-card w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-left border transition-all"
                >
                  <div className="theme-preview-icon p-1.5 rounded-lg border flex-shrink-0">
                    {getThemeIcon(opt.id, "w-3.5 h-3.5")}
                  </div>
                  <span className="theme-preview-title flex-grow text-xs font-bold capitalize tracking-wide">
                    {optName}
                  </span>
                  {isActive && (
                    <Check className="theme-preview-check w-3.5 h-3.5 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
