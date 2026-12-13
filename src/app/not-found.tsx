import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] items-center justify-center px-6 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="display mt-4 text-[clamp(2.6rem,6vw,4.4rem)] leading-tight">
          Nothing here, <em className="serif-accent">yet.</em>
        </h1>
        <p className="mt-4 text-ink-soft">The link may be broken, or the page may have moved.</p>
        <Link href="/" className="btn btn-primary mt-8">
          ← Back home
        </Link>
      </div>
    </main>
  );
}
