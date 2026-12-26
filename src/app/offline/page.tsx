import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-mist px-6 py-16 text-center">
      <div className="max-w-md">
        <div className="mx-auto flex justify-center">
          <LogoMark className="h-16 w-16" />
        </div>

        <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-violet">
          BASIRA / OFFLINE
        </p>

        <h1 className="mt-4 font-display text-3xl font-bold text-indigo">
          You&apos;re temporarily offline.
        </h1>

        <p className="mt-4 leading-7 text-ink/65">
          Basira needs an internet connection to load your learning progress.
          Reconnect and try again.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl bg-indigo px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Try again
        </Link>
      </div>
    </main>
  );
}
