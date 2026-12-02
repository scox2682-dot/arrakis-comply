import { APP } from "@/config/app";

function GuidingStar() {
  return (
    <svg viewBox="0 0 24 24" className="h-10 w-10 text-desert-500" fill="currentColor" aria-hidden>
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 px-6 text-center">
      <GuidingStar />
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-desert-400">
        {APP.company}
      </p>
      <h1 className="mt-3 text-4xl font-bold sm:text-6xl">{APP.name}</h1>
      <p className="mt-4 max-w-xl text-lg text-sand-300">{APP.headline}</p>
      <p className="mt-2 italic text-desert-400">{APP.tagline}</p>
      <span className="mt-10 rounded-full border border-navy-600 px-4 py-1.5 text-sm text-sand-300">
        Coming soon. Phase 1 is live ✓
      </span>
      <p className="absolute bottom-6 text-xs text-sand-300/60">{APP.disclaimer}</p>
    </main>
  );
}
