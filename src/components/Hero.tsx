export default function Hero() {
  return (
    <section className="relative pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-light via-white to-accent-light" />
      
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary/20 rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-text-muted">
              Open Today · 6:30 AM – 10:30 PM
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight">
            Your Neighborhood{" "}
            <span className="text-primary">Laundromat</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
            Owner-operated and community-loved since day one. Clean machines,
            friendly faces, and the best wash &amp; fold in Zilker.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#services"
              className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 text-center"
            >
              View Our Services
            </a>
            <a
              href="https://maps.google.com/?q=1701+Bluebonnet+Ln+Austin+TX+78704"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white hover:bg-soft-gray text-foreground font-semibold px-8 py-3.5 rounded-full border border-soft-gray transition-all shadow-sm text-center"
            >
              📍 Get Directions
            </a>
          </div>

          {/* Trust signals */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-text-muted">
            <div className="flex items-center gap-2">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-medium">226 Google Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">317 Yelp Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">4.9 ★ on Laundryheap</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
