import Link from "next/link";
import AppShell from "@/components/AppShell";

export const metadata = {
  title: "Reflex — Demo",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-sand-50 font-body text-ink">
      <header className="border-b border-brand-900/10 bg-sand-50/90 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 font-display text-sm text-sand-50">
              R
            </span>
            <span className="font-display text-lg tracking-tight text-brand-900">Reflex</span>
          </div>
          <Link href="/" className="text-sm text-brand-900/60 hover:text-brand-900">
            ← Back to overview
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-10">
        <p className="mb-6 text-sm text-brand-900/50">
          You&apos;re now using REFLEX. Everything here is saved locally on this device.
        </p>
        <div className="rounded-[28px] border border-brand-900/10 bg-white/60 p-4 sm:p-6">
          <AppShell />
        </div>
      </div>
    </main>
  );
}
