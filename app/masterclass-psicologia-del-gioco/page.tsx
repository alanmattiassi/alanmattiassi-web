import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Brain,
  Sparkles,
  Target,
  Compass,
  Layers,
  Users,
  CheckCircle2,
  Clock,
  MapPin,
  Calendar,
  Utensils,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Award,
  X,
  Building2,
  ChevronDown,
  Lock,
  Ticket,
} from "lucide-react";
import MasterclassPriorityForm from "@/components/MasterclassPriorityForm";

export const metadata: Metadata = {
  title: "Masterclass in Psicologia del Gioco – Capire e Progettare Ambienti, Scelte e Apprendimento Profondo | Alan Mattiassi, PhD",
  description:
    "Dal funzionamento della mente che gioca alla progettazione di attività game-based per contesti formativi, aziendali ed educativi. Weekend intensivo 23–24 Gennaio 2027 in Friuli (max 18 iscritti) con Alan Mattiassi, PhD. Edizione confermata, ultimi 6 posti aperti al pubblico (750€).",
  openGraph: {
    title: "Masterclass in Psicologia del Gioco – Capire e Progettare Ambienti, Scelte e Apprendimento Profondo",
    description:
      "Dal funzionamento della mente che gioca alla progettazione di attività game-based per contesti formativi, aziendali ed educativi. Weekend intensivo 23–24 Gennaio 2027 con Alan Mattiassi, PhD. Edizione confermata, ultimi 6 posti aperti al pubblico (750€).",
    url: "https://alanmattiassi.com/masterclass-psicologia-del-gioco",
    siteName: "Alan Mattiassi, PhD",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "/images/profiloam.jpg",
        width: 1200,
        height: 630,
        alt: "Masterclass in Psicologia del Gioco – Alan Mattiassi, PhD",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Masterclass in Psicologia del Gioco – Capire e Progettare Ambienti, Scelte e Apprendimento Profondo",
    description:
      "Dal funzionamento della mente che gioca alla progettazione di attività game-based per contesti formativi, aziendali ed educativi. Edizione confermata (750€).",
    images: ["/images/profiloam.jpg"],
  },
};

export default function MasterclassPage() {
  return (
    <div className="py-12 sm:py-20 space-y-24 bg-[var(--bg-canvas)] transition-colors">
      {/* 1. Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>EDIZIONE CONFERMATA &bull; ULTIMI 6 POSTI APERTI AL PUBBLICO</span>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[var(--text-main)] tracking-tight leading-[1.08]">
            Masterclass in <br />
            Psicologia del Gioco
          </h1>
          <p className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 dark:from-sky-400 dark:via-teal-300 dark:to-emerald-400 max-w-4xl mx-auto leading-snug">
            Capire e Progettare Ambienti, Scelte e Apprendimento Profondo
          </p>
        </div>

        <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Dal funzionamento della mente che gioca alla progettazione di attività game-based per contesti formativi,
          aziendali ed educativi. Un fine settimana intensivo a numero chiuso per padroneggiare i meccanismi
          psicologici del gioco applicato al tuo contesto.
        </p>

        {/* Presale Status & Pricing Box */}
        <div className="inline-flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border-2 border-amber-500/40 max-w-2xl mx-auto text-center space-y-3.5 shadow-lg">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Edizione in partenza</span>
          </div>

          <div className="flex items-baseline justify-center space-x-3 pt-0.5">
            <span className="text-4xl sm:text-5xl font-black text-[var(--text-main)] tracking-tight">
              750€
            </span>
            <span className="text-xs uppercase font-bold text-[var(--text-muted)]">
              Esente IVA
            </span>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-amber-700 dark:text-amber-300">
            Ultimi 6 posti aperti al pubblico
          </p>

          {/* Highlight Fatturazione 2026 */}
          <div className="w-full max-w-xl mx-auto px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-400/50 text-xs sm:text-sm font-semibold text-amber-800 dark:text-amber-200 flex items-center justify-center gap-2 shadow-sm">
            <Building2 className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>
              <strong>Budget 2026 (Aziende &amp; P.IVA):</strong> fatturazione disponibile entro il 31 dicembre 2026
            </span>
          </div>

          <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-lg">
            La Masterclass è ufficialmente confermata e partirà il 23–24 Gennaio 2027 (max 18 iscritti totali). Stiamo definendo la sede definitiva tra le location più interessanti dell&apos;area Udine/Pordenone, comodamente raggiungibili anche in treno.
          </p>
        </div>

        {/* Feature Badges Strip */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 text-xs sm:text-sm text-[var(--text-muted)] font-medium">
          <span className="inline-flex items-center space-x-1.5 bg-[var(--bg-surface)] px-3 py-1.5 rounded-lg border border-[var(--border-color)]">
            <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Friuli (Udine/Pordenone)</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-[var(--bg-surface)] px-3 py-1.5 rounded-lg border border-amber-500/40 font-semibold text-[var(--text-main)]">
            <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>23–24 Gennaio 2027</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-[var(--bg-surface)] px-3 py-1.5 rounded-lg border border-[var(--border-color)]">
            <Clock className="w-4 h-4 text-sky-500 dark:text-sky-400" />
            <span>Sabato e domenica</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-[var(--bg-surface)] px-3 py-1.5 rounded-lg border border-[var(--border-color)]">
            <Users className="w-4 h-4 text-rose-500 dark:text-rose-400" />
            <span>Massimo 18 partecipanti</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/30 font-semibold text-amber-700 dark:text-amber-400">
            <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Edizione confermata</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-[var(--bg-surface)] px-3 py-1.5 rounded-lg border border-[var(--border-color)]">
            <Utensils className="w-4 h-4 text-teal-500 dark:text-teal-400" />
            <span>2 Pranzi inclusi</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 bg-[var(--bg-surface)] px-3 py-1.5 rounded-lg border border-[var(--border-color)]">
            <BookOpen className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            <span>Materiale didattico incluso</span>
          </span>
        </div>

        {/* Hero CTAs */}
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <a
            href="#iscrizione"
            className="inline-flex items-center space-x-2 px-6 py-4 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 shadow-xl shadow-amber-500/25 hover:scale-105 active:scale-95 transition-all"
          >
            <Ticket className="w-4 h-4 mr-1 text-white shrink-0" />
            <span>Iscriviti alla Masterclass (750€) →</span>
          </a>
          <a
            href="#programma"
            className="inline-flex items-center space-x-2 px-5 py-4 rounded-xl font-medium text-sm text-[var(--text-main)] bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--border-strong)] transition-all"
          >
            <Compass className="w-4 h-4 mr-1 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Esplora il Programma ↓</span>
          </a>
        </div>

        <p className="text-xs text-[var(--text-subtle)]">
          A cura di <strong>Alan Mattiassi, PhD</strong> — Psicologo del gioco &bull;{" "}
          <em>psicologo, ricercatore, formatore, divulgatore</em>. Curatore del volume{" "}
          <strong className="text-[var(--text-muted)]">&ldquo;Psicologia del Gioco&rdquo;</strong> (Hogrefe Editore).
        </p>
      </section>

      {/* 2. Authority & Context Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 text-left">
          <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-400/30 text-sky-400 flex items-center justify-center shrink-0">
            <BookOpen className="w-7 h-7" />
          </div>
          <div className="space-y-2.5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            <div className="font-bold text-[var(--text-main)] text-base flex items-center space-x-2">
              <span>La Prima Formazione Integrata con il Manuale &ldquo;Psicologia del Gioco&rdquo; (Hogrefe)</span>
            </div>
            <p>
              Questa Masterclass nasce in stretta sinergia con la pubblicazione della{" "}
              <Link
                href="/framework-psicologia-del-gioco"
                className="text-sky-600 dark:text-sky-400 font-semibold underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                teoria unificante della psicologia del gioco
              </Link>{" "}
              (pubblicata su <em>Canadian Journal of Experimental Psychology / APA</em>) e con l&apos;uscita del{" "}
              <Link
                href="/libro-psicologia-del-gioco"
                className="text-sky-600 dark:text-sky-400 font-semibold underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                volume di riferimento collettivo
              </Link>{" "}
              edito da <strong>Hogrefe</strong>. L&apos;obiettivo è{" "}
              <strong>trasferire la capacità di progettare architetture mentali ed esperienziali basate su evidenze scientifiche</strong>.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs font-semibold">
              <Link
                href="/libro-psicologia-del-gioco"
                className="inline-flex items-center space-x-1.5 text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Scheda del Libro &ldquo;Psicologia del Gioco&rdquo;</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[var(--text-subtle)]">&bull;</span>
              <Link
                href="/framework-psicologia-del-gioco"
                className="inline-flex items-center space-x-1.5 text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Il Paper sul Framework Teorico</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Questa formazione NON è il classico corso */}
        <div className="text-center space-y-5 max-w-2xl mx-auto pt-10 sm:pt-14 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-main)] text-center">
            Questa formazione <span className="text-rose-500 dark:text-rose-400 font-black">NON</span> è il classico corso:
          </h2>

          <ul className="inline-flex flex-col space-y-2.5 sm:space-y-3 text-sm sm:text-base leading-relaxed text-[var(--text-muted)] text-left">
            <li className="flex items-start space-x-3">
              <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span>
                <strong className="text-[var(--text-main)] font-bold">NON è solo nozionistica:</strong>{" "}
                ci saranno molti momenti applicativi
              </span>
            </li>

            <li className="flex items-start space-x-3">
              <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span>
                <strong className="text-[var(--text-main)] font-bold">NON si limita ad una banale gamification:</strong>{" "}
                andremo ben oltre
              </span>
            </li>

            <li className="flex items-start space-x-3">
              <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span>
                <strong className="text-[var(--text-main)] font-bold">NON è per chi vuole solo far divertire:</strong>{" "}
                questo sarà il primo preconcetto che scardineremo
              </span>
            </li>

            <li className="flex items-start space-x-3">
              <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span>
                <strong className="text-[var(--text-main)] font-bold">NON è superficiale:</strong>{" "}
                ci addentreremo in profondità nella psicologia dell&apos;esperienza gameful
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* 3. The Core Challenge: Beyond Superficial Gamification */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
            IL NODO METODOLOGICO
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)]">
            Oltre l&apos;illusione della &ldquo;Gamification a Punti e Badge&rdquo;
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
            In azienda, in aula o in consulenza, molti tentano di usare il gioco. Pochi riescono a produrre
            una reale trasformazione nei comportamenti o nei processi decisionali. Ecco dove si annidano i fallimenti più frequenti:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="text-lg font-bold text-[var(--text-main)]">L&apos;Inganno dei Punti</h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Aggiungere una classifica a un compito noioso non lo rende significativo. L&apos;ingaggio estrinseco
              svanisce in fretta. La vera motivazione poggia sulla soddisfazione di bisogni innati:
              autonomia, competenza e senso di padronanza.
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="text-lg font-bold text-[var(--text-main)]">Il Costo dell&apos;Intuito</h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Progettare giochi o workshop basandosi solo su cosa &ldquo;sembra divertente&rdquo; crea carichi cognitivi
              sbilanciati, fallimenti non protetti e messaggi parassiti che danneggiano il clima di gruppo o gli obiettivi formativi.
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-400 flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="text-lg font-bold text-[var(--text-main)]">L&apos;Assenza di Debriefing</h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              L&apos;apprendimento non si genera nell&apos;attività in sé, ma nella rielaborazione successiva. Senza
              un&apos;architettura epistemologica di debriefing e retorica procedurale, il gioco resta una parentesi ricreativa senza impatto.
            </p>
          </div>
        </div>
      </section>

      {/* 4. The 2-Day Architecture */}
      <section id="programma" className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">
            IL PROGRAMMA DEL WEEKEND
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)]">
            Due Giornate Intensive
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
            Un percorso intensivo strutturato per accompagnarti dalla comprensione profonda dei meccanismi mentali
            fino all&apos;applicazione pratica supervisionata sui tuoi progetti professionali.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Day 1: Saturday */}
          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-8 sm:p-10 space-y-6 flex flex-col justify-between border-t-4 border-t-sky-400">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider">
                  SABATO &bull; 09:30 - 18:30
                </span>
                <span className="text-xs text-[var(--text-subtle)]">Full Day Immersivo</span>
              </div>

              <h3 className="text-2xl font-bold text-[var(--text-main)]">
                Capire la Mente che Gioca
              </h3>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-muted)]">
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Oltre la gamification superficiale</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Evoluzione del gioco &amp; <em>Safe Failure</em></span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--text-main)]">Obiettivi lusori</strong> &amp;{" "}
                    <strong className="text-[var(--text-main)]">Atteggiamento lusorio</strong>
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    Il modello del <strong className="text-[var(--text-main)]"><em>Gameful State</em></strong> (4 dimensioni)
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Confine Sé / Ruolo &amp; setting protetto</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Neurobiologia del gioco, dopamina &amp; curiosità</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Cooperazione vs. competizione nel cervello</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--text-main)]">Agency vs. Controllo</strong> &amp; motivazione profonda
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Profili motivazionali validati (oltre gli stereotipi)</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Funzioni esecutive &amp; carico cognitivo</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Decision-making, bias &amp; pensiero strategico</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Ergonomia cognitiva: analogico, digitale e aula</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Decodifica ecologica di casi reali</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--text-main)]">Retorica procedurale</strong> &amp; messaggi parassiti
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Psicologia del debriefing &amp; trasferimento</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[var(--border-color)] text-xs text-[var(--text-subtle)] flex items-center space-x-2">
              <Utensils className="w-4 h-4 text-sky-400" />
              <span>Pranzo e coffee break continui inclusi.</span>
            </div>
          </div>

          {/* Day 2: Sunday */}
          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-8 sm:p-10 space-y-6 flex flex-col justify-between border-t-4 border-t-emerald-400">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  DOMENICA &bull; 09:00 - 16:30 / 17:00
                </span>
                <span className="text-xs text-emerald-400 font-semibold">Laboratorio Applicato</span>
              </div>

              <h3 className="text-2xl font-bold text-[var(--text-main)]">
                Progettare con il Metodo in 6 Fasi
              </h3>

              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                <em>Design Before Game</em>: un&apos;intera giornata applicativa sui progetti reali dei partecipanti con la supervisione 1-a-1 di Alan Mattiassi.
              </p>

              <ul className="space-y-3 text-xs sm:text-sm text-[var(--text-muted)]">
                <li className="flex items-start space-x-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    <strong className="text-[var(--text-main)]">Analisi del contesto:</strong> vincoli forti, barriere e limiti strutturali
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    <strong className="text-[var(--text-main)]">Obiettivo &amp; Baseline:</strong> indicatori osservabili di cambiamento
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    <strong className="text-[var(--text-main)]">Processo di cambiamento:</strong> evoluzione dei modelli mentali (<em>&ldquo;Quello che so non basta&rdquo;</em>)
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  <span>
                    <strong className="text-[var(--text-main)]">Feedback &amp; Core Game Loop:</strong> incentivi, coerenza e <em>nested loops</em>
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    5
                  </span>
                  <span>
                    <strong className="text-[var(--text-main)]">Il gioco intero:</strong> gli 8 pattern di feedback, <strong className="text-[var(--text-main)]">obiettivo lusorio</strong> e prospettiva alterata
                  </span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    6
                  </span>
                  <span>
                    <strong className="text-[var(--text-main)]">Debriefing &amp; Valutazione:</strong> modalità di conduzione ed evidenze di apprendimento
                  </span>
                </li>
              </ul>

              <div className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-emerald-500/25 text-xs sm:text-sm text-[var(--text-muted)]">
                <strong className="text-[var(--text-main)]">Co-Design, Playtesting incrociato &amp; Supervisione 1-a-1</strong> sui progetti reali portati dai partecipanti.
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-color)] text-xs text-[var(--text-subtle)] flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <Utensils className="w-4 h-4 text-emerald-400" />
                <span>Pranzo e coffee break inclusi.</span>
              </span>
              <span className="text-emerald-400 font-semibold">Chiusura ore 16:30</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Target Audience */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            A CHI SI RIVOLGE
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--text-main)]">
            Progettata per Professionisti che Lavorano con le Persone
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Formatori & HR Specialist",
              desc: "Per progettare workshop esperienziali d'impatto e padroneggiare debriefing capaci di incidere sui comportamenti organizzativi.",
            },
            {
              title: "Game Designer & Creator",
              desc: "Per capire a fondo come i giocatori prendono decisioni, bilanciare l'incertezza e superare l'intuito con modelli cognitivi convalidati.",
            },
            {
              title: "Consulenti & Coach",
              desc: "Per diagnosticare dinamiche di leadership, gestione del conflitto e stili decisionali manageriali senza filtri sociali.",
            },
            {
              title: "Psicologi & Clinici",
              desc: "Per comprendere le potenzialità del gioco come setting protetto e regolatore emotivo nel rigoroso rispetto dei confini deontologici.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-2.5 hover:border-[var(--border-strong)] transition-all"
            >
              <h4 className="font-bold text-[var(--text-main)] text-sm sm:text-base">{card.title}</h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Pricing & Transparent Model */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-8 sm:p-12 text-center space-y-8 shadow-xl">
          <div className="space-y-2 max-w-xl mx-auto">
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-wider uppercase border border-emerald-500/30">
              TARIFFE SOSTENIBILI
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)]">
              Investimento Trasparente
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Un modello sostenibile pensato per permettere anche a chi viaggia da fuori regione di contenere
              la spesa complessiva (corso, viaggio e soggiorno).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border-2 border-amber-500/40 relative flex flex-col justify-between">
              <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 font-bold text-xs uppercase shadow-sm">
                Ultimi 6 Posti Pubblici
              </div>
              <div>
                <div className="text-xs uppercase font-bold text-amber-700 dark:text-amber-400 mb-1">Iscrizione Singola</div>
                <div className="flex items-baseline space-x-2">
                  <div className="text-4xl font-extrabold text-[var(--text-main)]">750€</div>
                  <span className="text-xs font-semibold text-[var(--text-subtle)]">esente IVA</span>
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-3 leading-relaxed">
                  Edizione ufficialmente confermata (max 18 partecipanti totali). Include le due giornate intensive, laboratorio di co-design con supervisione 1-a-1, materiali operativi e catering completo (2 pranzi + coffee break continui).
                </p>
              </div>
              <p className="text-[11px] text-[var(--text-subtle)] mt-4 pt-3 border-t border-[var(--border-color)]">
                Prezzo finito omnicomprensivo, senza costi nascosti.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border-2 border-sky-500/40 relative flex flex-col justify-between">
              <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-sky-600 text-white font-bold text-xs uppercase shadow-sm">
                Budget Formazione 2026
              </div>
              <div>
                <div className="text-xs uppercase font-bold text-sky-600 dark:text-sky-400 mb-1">Aziende, Team &amp; P.IVA</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)] leading-tight pt-1">
                  Fattura entro il 31/12
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-3 leading-relaxed">
                  Possibilità di emettere <strong>fattura immediata su esercizio 2026</strong> (esente IVA) per partecipare a gennaio 2027. Disponibili inoltre <strong>pacchetti team dedicati</strong> per 2 o più colleghi e slot di Partnership aziendale.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
                <a
                  href="mailto:alan.mattiassi@gmail.com?subject=Iscrizione%20Aziendale%20%2F%20Budget%202026%20-%20Masterclass%20Psicologia%20del%20Gioco"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline underline-offset-4 transition-colors"
                >
                  <span>Richiedi fatturazione 2026 o pacchetto team &rarr;</span>
                </a>
              </div>
            </div>
          </div>

          {/* Nota Location & Conferma */}
          <div className="mt-6 max-w-3xl mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 sm:p-5 text-left text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-[var(--text-main)]">Edizione confermata &amp; scelta della sede:</strong>{" "}
              l&apos;aula di Gennaio 2027 è ufficialmente confermata, consentendoti di pianificare viaggio e soggiorno con piena serenità. Stiamo definendo la sede definitiva tra le location più curate dell&apos;area Udine/Pordenone (facilmente raggiungibili anche in treno) e comunicheremo l&apos;indirizzo esatto e le convenzioni alberghiere direttamente agli iscritti.
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive Form Section */}
      <section id="iscrizione" className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8 relative">
        <span id="priority-list" className="absolute -top-24 pointer-events-none" />
        <MasterclassPriorityForm />
      </section>
    </div>
  );
}
