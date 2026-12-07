import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center section-pad">
      <div className="text-center">
        <p className="text-blood-bright font-display text-sm tracking-widest uppercase mb-4">
          404
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold">
          Page not found
        </h1>
        <p className="text-muted mt-4 mb-8">
          This chapter doesn’t exist—let’s get you back on track.
        </p>
        <Link href="/" className="btn-primary">
          Back home
        </Link>
      </div>
    </section>
  );
}
