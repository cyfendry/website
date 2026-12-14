import Link from "next/link";

export default function NotFound() {
  return (
    <section className="on-dark bg-signature py-24 lg:py-36">
      <div className="container-site max-w-3xl">
        <p className="eyebrow mb-5">404</p>
        <h1 className="type-display text-white">This page took the <em className="hl">initiative</em></h1>
        <p className="mt-6 text-lg text-graphite-300">It has moved or no longer exists. These will get you back on track.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-lum">Home</Link>
          <Link href="/services" className="btn-outline-light">Services</Link>
          <Link href="/who-we-serve" className="btn-outline-light">Who We Serve</Link>
        </div>
      </div>
    </section>
  );
}
