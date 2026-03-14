export default function OurStory() {
  return (
    <section id="our-story" className="py-20 md:py-28 bg-gradient-to-b from-primary-light/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Text side */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground leading-tight">
              More Than a Laundromat —{" "}
              <span className="text-primary">A Community Hub</span>
            </h2>
            <div className="mt-6 space-y-4 text-text-muted leading-relaxed">
              <p>
                Michael A Laundromat isn&apos;t your typical laundromat. It&apos;s
                owner-operated, which means Michael himself is often right there
                in the store — greeting regulars by name, helping with machines,
                and making sure everything runs smoothly.
              </p>
              <p>
                Located in the heart of Austin&apos;s beloved Zilker neighborhood,
                this laundromat has been a trusted spot for locals for years.
                It&apos;s the kind of place where you feel welcome the moment you
                walk in.
              </p>
              <p>
                When COVID hit and people lost their jobs, Michael opened his
                doors and{" "}
                <strong className="text-foreground">
                  offered free laundry to anyone who needed it
                </strong>
                . No questions asked. That&apos;s just who he is — someone who
                genuinely cares about his community.
              </p>
            </div>
          </div>

          {/* Visual side */}
          <div className="space-y-6">
            {/* Community card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-soft-gray">
              <div className="flex items-start gap-4">
                <div className="bg-accent-light rounded-xl p-3 flex-shrink-0">
                  <span className="text-2xl">❤️</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">
                    COVID Community Support
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">
                    When times were tough, Michael offered free laundry services
                    to neighbors who were out of work. A true Zilker gem.
                  </p>
                </div>
              </div>
            </div>

            {/* Owner-operated card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-soft-gray">
              <div className="flex items-start gap-4">
                <div className="bg-primary-light rounded-xl p-3 flex-shrink-0">
                  <span className="text-2xl">🤝</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Owner-Operated</h3>
                  <p className="mt-1 text-sm text-text-muted">
                    Michael works in the store himself. He knows his customers,
                    maintains the machines, and takes pride in every detail.
                  </p>
                </div>
              </div>
            </div>

            {/* Neighborhood card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-soft-gray">
              <div className="flex items-start gap-4">
                <div className="bg-accent-light rounded-xl p-3 flex-shrink-0">
                  <span className="text-2xl">🏡</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">
                    Zilker Neighborhood Gem
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">
                    Loved by locals and recommended on Reddit, Yelp, and Google.
                    A staple of the Bluebonnet Lane community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
