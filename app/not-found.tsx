import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="container-site max-w-2xl">
        <p className="eyebrow mb-3">404</p>
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 text-lg text-graphite-600">The page you requested has moved or no longer exists.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-carbon">Home</Link>
          <Link href="/capabilities" className="btn-outline">What We Do</Link>
          <Link href="/public-sector" className="btn-outline">Public Sector</Link>
        </div>
      </div>
    </section>
  );
}
