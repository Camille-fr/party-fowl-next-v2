import fs from "fs";
import path from "path";

import { notFound } from "next/navigation";

import Container from "@/components/ui/Container";
import HomePage from "@/components/home/HomePage";
import { homeData } from "@/content/home.mock";

const LEGACY_REMOTE = "https://partyfowl-homepage.netlify.app/en/index.html";
const LOCAL_LEGACY_PATH = path.join(
  process.cwd(),
  "public",
  "legacy-reference",
  "static-build",
  "index.html",
);
const LEGACY_SLIDE02_REMOTE =
  "https://partyfowl-homepage.netlify.app/src/partials/home/home-02-social-media-reels-desktop.html";
const LOCAL_LEGACY_SLIDE02_PATH = path.join(
  process.cwd(),
  "public",
  "legacy-reference",
  "slide-02.html",
);

export default function ComparePage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  const hasLocalLegacy = fs.existsSync(LOCAL_LEGACY_PATH);
  const legacyHref = hasLocalLegacy
    ? "/legacy-reference/static-build/index.html"
    : LEGACY_REMOTE;
  const hasLocalSlide02 = fs.existsSync(LOCAL_LEGACY_SLIDE02_PATH);
  const legacySlide02Href = hasLocalSlide02
    ? "/legacy-reference/slide-02.html"
    : LEGACY_SLIDE02_REMOTE;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <Container className="py-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">Dev harness</p>
          <h1 className="text-3xl font-semibold text-white">Visual migration compare</h1>
          <p className="max-w-3xl text-sm text-zinc-400">
            Left column shows the responsive TSX homepage skeleton; right column renders the
            legacy reference (local static copy if present, Netlify otherwise). Drop the static
            build at{" "}
            <code className="rounded bg-zinc-900/70 px-1 py-0.5 text-[11px] font-mono">
              public/legacy-reference/static-build/index.html
            </code>{" "}
            to bypass the remote version.
          </p>
        </div>
      </Container>

      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="overflow-hidden rounded-[32px] border border-zinc-800 bg-white/5 shadow-2xl shadow-black/30">
            <div className="border-b border-zinc-800 px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
              New TSX homepage
            </div>
            <div className="bg-zinc-950 px-4 py-6 sm:px-6">
              <HomePage data={homeData} />
            </div>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-zinc-800 bg-zinc-900/40 shadow-2xl shadow-black/40">
            <div className="border-b border-zinc-800 px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
              Legacy reference
              <span className="ml-2 text-[10px] font-normal text-zinc-500">
                {hasLocalLegacy ? "Local copy" : "Netlify fallback"}
              </span>
            </div>
            <div className="flex flex-col gap-3 px-4 py-5 sm:px-6">
              <p className="text-xs text-zinc-400">
                {hasLocalLegacy
                  ? "Serving the local static build. Refresh this page to reload if you update the files."
                  : "Legacy static build not found locally. The iframe points to Netlify; framing may be blocked by X-Frame-Options."}
              </p>
              <div className="relative h-[60vh] overflow-hidden rounded-2xl border border-zinc-800 bg-black">
                <iframe
                  src={legacyHref}
                  title="Legacy Party Fowl reference"
                  className="h-full w-full border-0"
                  loading="lazy"
                  sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-zinc-500">
                If the iframe refuses to load, open{" "}
                <a
                  href={legacyHref}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-dotted decoration-zinc-500 text-zinc-300"
                >
                  the legacy page
                </a>{" "}
                directly.
              </p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-10">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">Legacy reference</p>
          <h2 className="text-2xl font-semibold text-white">Slide 2 preview</h2>
          <p className="text-sm text-zinc-400">
            {hasLocalSlide02
              ? "Serving the local slide-02 partial. Refresh to reload if you update the file."
              : "Referencing the legacy desktop slide 02 partial hosted on Netlify."}
          </p>
        </div>
        <div className="mt-4 overflow-hidden rounded-[28px] border border-zinc-800 bg-zinc-900/60 shadow-2xl shadow-black/50">
          <div className="border-b border-zinc-800 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Legacy slide 02 (desktop)
          </div>
          <div className="h-[55vh] min-h-[320px] overflow-hidden border-t border-zinc-800">
            <iframe
              src={legacySlide02Href}
              title="Legacy Party Fowl Slide 02"
              className="h-full w-full border-0"
              loading="lazy"
              sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            />
          </div>
        </div>
      </Container>
    </main>
  );
}
