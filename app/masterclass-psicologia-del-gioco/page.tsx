import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Brain,
  Compass,
  Users,
  CheckCircle2,
  Clock,
  MapPin,
  Calendar,
  Utensils,
  BookOpen,
  ArrowRight,
  HelpCircle,
  X,
  Building2,
  PlayCircle,
  Sparkles,
  Layers,
  Eye,
  MessageSquare,
} from "lucide-react";
import MasterclassPriorityForm from "@/components/MasterclassPriorityForm";
import MasterclassVideoShowcase from "@/components/MasterclassVideoShowcase";

export const metadata: Metadata = {
  title:
    "Masterclass in Psicologia del Gioco – Capire e Progettare Ambienti, Scelte e Apprendimento Profondo | Alan Mattiassi, PhD",
  description:
    "Perché il cervello accetta sfide difficili in un gioco ma resiste in aula o in azienda? Due giornate in presenza (23–24 Gennaio 2027, Friuli) per capire la psicologia del gioco e progettare esperienze su basi scientifiche con Alan Mattiassi, PhD.",
  openGraph: {
    title:
      "Masterclass in Psicologia del Gioco – Capire e Progettare Ambienti, Scelte e Apprendimento Profondo",
    description:
      "Dal funzionamento della mente che gioca al laboratorio di co-design sui tuoi progetti reali. Weekend 23–24 Gennaio 2027 in Friuli con Alan Mattiassi, PhD.",
    url: "https://alanmattiassi.com/masterclass-psicologia-del-gioco",
    siteName: "Alan Mattiassi, PhD",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "/videos/masterclass/intervista_csv_masterclass.jpg",
        width: 720,
        height: 1280,
        alt: "Masterclass in Psicologia del Gioco – Alan Mattiassi, PhD",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Masterclass in Psicologia del Gioco – Capire e Progettare Ambienti, Scelte e Apprendimento Profondo",
    description:
      "Capire la mente che gioca e progettare esperienze che generano scelte reali e apprendimento profondo. 23–24 Gennaio 2027 in Friuli.",
    images: ["/videos/masterclass/intervista_csv_masterclass.jpg"],
  },
};

export default function MasterclassPage() {
  return (
    <div className="py-12 sm:py-20 space-y-24 sm:space-y-28 bg-[var(--bg-canvas)] transition-colors">
      {/* 1. Editorial Hero Section — Curiosity First, Zero Sales Pressure */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-7">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
          <span>23–24 Gennaio 2027 &bull; Friuli &bull; Due giornate in presenza</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-black text-[var(--text-main)] tracking-tight leading-[1.06]">
            Masterclass in <br />
            Psicologia del Gioco
          </h1>
          <p className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 dark:from-sky-400 dark:via-teal-300 dark:to-emerald-400 max-w-3xl mx-auto leading-snug">
            Capire e Progettare Ambienti, Scelte e Apprendimento Profondo
          </p>
        </div>

        <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Perché una persona accetta volentieri regole arbitrarie, ostacoli difficili e fallimenti ripetuti
          dentro un gioco, mentre alza le difese non appena lo stesso tema entra in aula o in azienda?
          <span className="block mt-3 text-[var(--text-main)] font-medium">
            Due giornate per entrare nei meccanismi della mente che gioca — e trasformare questa comprensione
            in un metodo rigoroso di progettazione.
          </span>
        </p>

        {/* Curiosity-driven CTAs */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#voci-dal-campo"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 hover:from-sky-500 hover:to-emerald-500 shadow-lg shadow-sky-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <PlayCircle className="w-4 h-4 shrink-0" />
            <span>Guarda l&apos;intervista dal campo</span>
          </a>
          <a
            href="#programma"
            className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[var(--text-main)] bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--border-strong)] transition-all"
          >
            <Compass className="w-4 h-4 text-sky-500 shrink-0" />
            <span>Esplora temi e metodo ↓</span>
          </a>
        </div>

        <div className="pt-1 flex flex-col items-center space-y-2 text-xs text-[var(--text-subtle)]">
          <p>
            A cura di <strong className="text-[var(--text-muted)]">Alan Mattiassi, PhD</strong> — Psicologo del gioco,
            ricercatore, formatore e curatore del volume{" "}
            <Link
              href="/libro-psicologia-del-gioco"
              className="text-[var(--text-muted)] underline underline-offset-2 hover:text-sky-500 transition-colors"
            >
              &ldquo;Psicologia del Gioco&rdquo; (Hogrefe)
            </Link>
            .
          </p>
          <a
            href="#dettagli-pratici"
            className="text-sky-600 dark:text-sky-400 hover:underline underline-offset-4 font-medium"
          >
            Vai direttamente a dettagli pratici, quota e iscrizione &rarr;
          </a>
        </div>
      </section>

      {/* 2. Intellectual Hook: 3 Questions Gamification Can't Answer */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            PERCHÉ IL GIOCO FUNZIONA DAVVERO
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-main)] tracking-tight">
            Tre domande a cui la &ldquo;gamification&rdquo; non sa rispondere
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
            Molti provano a portare il gioco nella formazione, nel lavoro o nella didattica.
            Quasi tutti si fermano in superficie — punti, quiz, classifiche — senza chiedersi cosa
            accade davvero nella testa di chi decide di giocare.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 sm:p-7 space-y-3.5 hover:border-sky-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-500 flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-main)] leading-snug">
              Perché aggiungere punti e classifiche spesso spegne la motivazione?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Quando un compito noioso viene ricoperto di badge, il cervello legge il controllo — non la
              libertà. La differenza tra un&apos;attività subita e un vero{" "}
              <strong className="text-[var(--text-main)]">atteggiamento lusorio</strong> sta nell&apos;agency:
              scegliere di affrontare un ostacolo perché ha senso per sé.
            </p>
          </article>

          <article className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 sm:p-7 space-y-3.5 hover:border-teal-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 text-teal-500 flex items-center justify-center">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-main)] leading-snug">
              Perché un errore nel gioco insegna più di un&apos;ora di spiegazione?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Fuori dal gioco sbagliare minaccia la nostra identità. Dentro un setting ben progettato
              (<em>safe failure</em> e confine Sé/Ruolo), l&apos;errore perde il costo emotivo e diventa
              informazione pura: le persone esplorano, testano strategie e rivedono i propri modelli mentali.
            </p>
          </article>

          <article className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 sm:p-7 space-y-3.5 hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-500 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-main)] leading-snug">
              Cosa sta insegnando il tuo gioco — anche contro le tue intenzioni?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Ogni regola premia un comportamento e ne scoraggia un altro (<em>retorica procedurale</em>).
              Senza leggere questi messaggi nascosti e senza un debriefing strutturato, un gioco può
              trasmettere l&apos;esatto opposto di ciò che volevi insegnare.
            </p>
          </article>
        </div>
      </section>

      {/* 3. Real Voices from the Field: Interactive CSV Interview Video Clips */}
      <section id="voci-dal-campo" className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8 scroll-mt-24">
        <div className="space-y-3 max-w-3xl">
          <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            VOCI DAL CAMPO &ndash; IL METODO DI PROGETTAZIONE (DOMENICA)
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-main)] tracking-tight">
            Cosa succede quando smetti di improvvisare la progettazione di un gioco
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
            Prima di raccontarti il programma, ascolta chi ha attraversato questo stesso metodo su un
            progetto reale. In questa intervista il team del <strong>CSV</strong> racconta il percorso di
            formazione e co-design: partivano da un bisogno concreto e da livelli di esperienza nel gioco
            completamente diversi — da zero a esperti.
          </p>
        </div>

        <MasterclassVideoShowcase />
      </section>

      {/* 4. The 2-Day Architecture — Reframed Around Discovery & Practice */}
      <section id="programma" className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12 scroll-mt-24">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            L&apos;ARCHITETTURA DEL WEEKEND
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)] tracking-tight">
            Due giornate intere: dalla mente che gioca al tuo prototipo
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
            Il sabato costruiamo gli occhiali scientifici per leggere ciò che accade mentre si gioca.
            La domenica li indossiamo per progettare, smontare e mettere alla prova i progetti reali dei partecipanti.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Day 1: Saturday */}
          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-7 sm:p-9 space-y-6 flex flex-col justify-between border-t-4 border-t-sky-500">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider">
                  Sabato 23 Gennaio &bull; 09:30 – 18:30
                </span>
                <span className="text-xs text-[var(--text-subtle)] font-medium">Full Day</span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[var(--text-main)]">
                  Capire la Mente che Gioca
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                  Non una carrellata di slide, ma un percorso esperienziale per vedere in azione i
                  meccanismi psicologici, neurocognitivi e decisionali del gioco.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    1. Perché giochiamo e perché l&apos;errore funziona
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    Evoluzione del gioco e <em>safe failure</em>,{" "}
                    <strong className="text-[var(--text-main)]">obiettivi lusori</strong> e{" "}
                    <strong className="text-[var(--text-main)]">atteggiamento lusorio</strong>, le 4 dimensioni
                    del <em>Gameful State</em> e il confine protetto tra Sé e Ruolo.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    2. Cervello, motivazione e scelte
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    Neurobiologia del gioco, dopamina e curiosità; cooperazione vs. competizione;{" "}
                    <strong className="text-[var(--text-main)]">agency vs. controllo</strong>; profili
                    motivazionali validati (oltre gli stereotipi).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    3. Funzioni esecutive e decodifica ai raggi X
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    Carico cognitivo, decision-making, bias ed ergonomia cognitiva tra analogico, digitale e aula.
                    Decodifica ecologica di casi reali,{" "}
                    <strong className="text-[var(--text-main)]">retorica procedurale</strong> e messaggi parassiti.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    4. Dal gioco al cambiamento reale
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    Psicologia ed epistemologia del debriefing: come trasformare ciò che è emerso
                    al tavolo in consapevolezza trasferibile nel lavoro quotidiano.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-color)] text-xs text-[var(--text-subtle)] flex items-center space-x-2">
              <Utensils className="w-4 h-4 text-sky-500" />
              <span>Pranzo e coffee break continui inclusi.</span>
            </div>
          </div>

          {/* Day 2: Sunday */}
          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-7 sm:p-9 space-y-6 flex flex-col justify-between border-t-4 border-t-emerald-500">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  Domenica 24 Gennaio &bull; 09:00 – 16:30 / 17:00
                </span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                  Laboratorio
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[var(--text-main)]">
                  Progettare con il Metodo in 6 Fasi
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                  <em>Design Before Game</em>: esattamente la metodologia raccontata nei video qui sopra,
                  applicata dal vivo ai progetti portati dai partecipanti con supervisione 1-a-1.
                </p>
              </div>

              <ol className="space-y-3 text-xs sm:text-sm text-[var(--text-muted)]">
                {[
                  {
                    n: "1",
                    title: "Analisi del contesto:",
                    desc: "vincoli forti, barriere reali e limiti strutturali prima di pensare alle meccaniche.",
                  },
                  {
                    n: "2",
                    title: "Obiettivo & Baseline:",
                    desc: "definire indicatori osservabili di cambiamento, non intenzioni vaghe.",
                  },
                  {
                    n: "3",
                    title: "Processo di cambiamento:",
                    desc: "come evolvono i modelli mentali («quello che so non basta»).",
                  },
                  {
                    n: "4",
                    title: "Feedback & Core Game Loop:",
                    desc: "incentivi coerenti, cicli decisionali e nested loops.",
                  },
                  {
                    n: "5",
                    title: "Il gioco intero:",
                    desc: "gli 8 pattern di feedback, obiettivo lusorio e prospettiva alterata.",
                  },
                  {
                    n: "6",
                    title: "Debriefing & Valutazione:",
                    desc: "conduzione, lettura delle mosse e verifica dell'apprendimento.",
                  },
                ].map((step) => (
                  <li key={step.n} className="flex items-start space-x-3">
                    <span className="w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {step.n}
                    </span>
                    <span className="leading-relaxed">
                      <strong className="text-[var(--text-main)]">{step.title}</strong> {step.desc}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/25 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[var(--text-main)]">Co-Design, Playtesting incrociato e Supervisione 1-a-1:</strong>{" "}
                  puoi portare un workshop, un&apos;attività formativa, un prototipo o un&apos;idea ancora
                  embrionale e lavorarci direttamente con il supporto di Alan Mattiassi.
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-color)] text-xs text-[var(--text-subtle)] flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <Utensils className="w-4 h-4 text-emerald-500" />
                <span>Pranzo e coffee break inclusi.</span>
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                Chiusura ore 16:30 / 17:00
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Scientific Roots & Clear Expectations (What this is NOT) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: What this is NOT (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 sm:p-8 space-y-5 flex flex-col justify-center">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
              Cosa <span className="text-rose-500 dark:text-rose-400 font-black">NON</span> è questo corso
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              <li className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>
                  <strong className="text-[var(--text-main)]">Non è solo teoria:</strong> si analizzano casi
                  reali, si gioca in modo critico e si progetta sul campo.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>
                  <strong className="text-[var(--text-main)]">Non è gamification cosmetica:</strong> niente
                  ricette preconfezionate a punti e classifiche.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>
                  <strong className="text-[var(--text-main)]">Non è per chi vuole «solo far divertire»:</strong>{" "}
                  è il primo preconcetto che smonteremo insieme.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>
                  <strong className="text-[var(--text-main)]">Non richiede di essere «esperti di giochi»:</strong>{" "}
                  come raccontano i partecipanti del CSV, il metodo funziona sia per chi parte da zero sia per
                  chi gioca da sempre.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: Scientific Foundation (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <BookOpen className="w-4 h-4" />
                <span>Le basi scientifiche del percorso</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)] leading-snug">
                La prima formazione integrata con il volume &ldquo;Psicologia del Gioco&rdquo; (Hogrefe)
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Questa Masterclass nasce in diretta continuità con la pubblicazione della{" "}
                <Link
                  href="/framework-psicologia-del-gioco"
                  className="text-sky-600 dark:text-sky-400 font-semibold underline underline-offset-2 hover:opacity-80 transition-opacity"
                >
                  teoria unificante della psicologia del gioco
                </Link>{" "}
                (<em>Canadian Journal of Experimental Psychology / APA</em>) e con il{" "}
                <Link
                  href="/libro-psicologia-del-gioco"
                  className="text-sky-600 dark:text-sky-400 font-semibold underline underline-offset-2 hover:opacity-80 transition-opacity"
                >
                  volume collettivo di riferimento
                </Link>{" "}
                edito da <strong>Hogrefe</strong>. Ogni strumento che useremo in aula poggia su evidenze
                empiriche e ricerca sul campo — tradotte in pratica operativa.
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center gap-4 text-xs font-semibold">
              <Link
                href="/libro-psicologia-del-gioco"
                className="inline-flex items-center space-x-1.5 text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Scopri il volume &ldquo;Psicologia del Gioco&rdquo;</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[var(--text-subtle)]">&bull;</span>
              <Link
                href="/framework-psicologia-del-gioco"
                className="inline-flex items-center space-x-1.5 text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Leggi il framework teorico</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Target Audience — Framed Through Real Questions */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            CHI TROVERAI IN AULA
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
            Quattro sguardi professionali attorno allo stesso tavolo
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Formatori & HR",
              question: "«Come trasformo un'attività d'aula in un cambiamento osservabile?»",
              desc: "Per progettare workshop esperienziali solidi e debriefing che incidono davvero sui comportamenti organizzativi.",
            },
            {
              title: "Game Designer & Creator",
              question: "«Perché i giocatori non fanno mai quello che avevo previsto?»",
              desc: "Per leggere i processi decisionali reali, bilanciare carico cognitivo e incertezza e superare il solo intuito.",
            },
            {
              title: "Consulenti & Coach",
              question: "«Come faccio emergere dinamiche di leadership senza filtri sociali?»",
              desc: "Per usare il setting ludico come specchio fedele di conflitti, delega e stili decisionali nei team.",
            },
            {
              title: "Psicologi & Educatori",
              question: "«Come uso il gioco come spazio protetto con rigore metodologico?»",
              desc: "Per integrare le potenzialità cognitive ed emotive del gioco nel pieno rispetto dei confini professionali.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-3 hover:border-[var(--border-strong)] transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <h4 className="font-bold text-[var(--text-main)] text-sm sm:text-base">{card.title}</h4>
                <p className="text-xs italic text-sky-600 dark:text-sky-400 leading-snug">
                  {card.question}
                </p>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Practical Details & Transparent Fee — Calm, Informative, No Hype */}
      <section id="dettagli-pratici" className="max-w-4xl mx-auto px-4 sm:px-8 scroll-mt-24">
        <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-7 sm:p-11 space-y-8 shadow-lg">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              DETTAGLI PRATICI &amp; PARTECIPAZIONE
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
              Quando, dove e come partecipare
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              L&apos;edizione di gennaio 2027 è ufficialmente confermata. Il gruppo è volutamente piccolo
              (massimo 18 persone) per garantire lavoro pratico e supervisione individuale sui progetti.
            </p>
          </div>

          {/* Clean logistical grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex items-start gap-3">
              <Calendar className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[var(--text-main)]">23–24 Gennaio 2027</div>
                <div className="text-xs text-[var(--text-muted)]">Sabato e Domenica (full-day)</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex items-start gap-3">
              <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[var(--text-main)]">Friuli (Udine / Pordenone)</div>
                <div className="text-xs text-[var(--text-muted)]">Sede raggiungibile anche in treno</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex items-start gap-3">
              <Users className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[var(--text-main)]">Max 18 partecipanti</div>
                <div className="text-xs text-[var(--text-muted)]">Ultimi 6 posti aperti al pubblico</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex items-start gap-3">
              <Utensils className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[var(--text-main)]">2 pranzi e coffee break</div>
                <div className="text-xs text-[var(--text-muted)]">Inclusi nella quota</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex items-start gap-3">
              <BookOpen className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[var(--text-main)]">Materiali e supervisione</div>
                <div className="text-xs text-[var(--text-muted)]">Dispense + co-design 1-a-1</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[var(--text-main)]">Edizione confermata</div>
                <div className="text-xs text-[var(--text-muted)]">Puoi organizzare il viaggio con certezza</div>
              </div>
            </div>
          </div>

          {/* Transparent Fee + B2B Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex flex-col justify-between space-y-3">
              <div>
                <div className="text-xs uppercase font-bold tracking-wider text-[var(--text-subtle)]">
                  Quota di partecipazione
                </div>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-3xl sm:text-4xl font-black text-[var(--text-main)]">750€</span>
                  <span className="text-xs font-semibold text-[var(--text-subtle)]">esente IVA</span>
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-2.5 leading-relaxed">
                  Quota pensata per rimanere sostenibile anche per chi viaggia da fuori regione.
                  Comprende entrambe le giornate, il laboratorio di co-design con supervisione 1-a-1,
                  materiali operativi e 2 pranzi + coffee break.
                </p>
              </div>
              <p className="text-[11px] text-[var(--text-subtle)] pt-3 border-t border-[var(--border-color)]">
                Prezzo finito omnicomprensivo, senza costi aggiuntivi.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex flex-col justify-between space-y-3">
              <div>
                <div className="inline-flex items-center space-x-1.5 text-xs uppercase font-bold tracking-wider text-sky-600 dark:text-sky-400">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Aziende, Team &amp; P.IVA</span>
                </div>
                <div className="text-lg sm:text-xl font-bold text-[var(--text-main)] mt-1.5">
                  Fatturazione su budget 2026 &amp; pacchetti team
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-2 leading-relaxed">
                  Per aziende e professionisti con P.IVA è possibile richiedere l&apos;emissione della
                  fattura entro il <strong>31 dicembre 2026</strong> (esente IVA) per partecipare a
                  gennaio 2027, oppure concordare quote dedicate per 2 o più colleghi.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-color)]">
                <a
                  href="mailto:alan.mattiassi@gmail.com?subject=Informazioni%20Masterclass%20Psicologia%20del%20Gioco"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline underline-offset-4"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Scrivimi per domande o iscrizioni aziendali &rarr;</span>
                </a>
              </div>
            </div>
          </div>

          <p className="text-xs text-[var(--text-muted)] leading-relaxed text-center max-w-2xl mx-auto">
            Stiamo definendo la sede definitiva tra le location più curate dell&apos;area Udine/Pordenone
            (comodamente raggiungibili in treno) e comunicheremo indirizzo esatto e convenzioni alberghiere
            direttamente agli iscritti.
          </p>
        </div>
      </section>

      {/* 8. Registration & Waitlist Form */}
      <section id="iscrizione" className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8 relative scroll-mt-24">
        <span id="priority-list" className="absolute -top-24 pointer-events-none" />
        <MasterclassPriorityForm />
      </section>
    </div>
  );
}
