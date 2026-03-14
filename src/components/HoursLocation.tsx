export default function HoursLocation() {
  return (
    <section
      id="hours-location"
      className="py-20 md:py-28 bg-gradient-to-b from-primary-light/20 to-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Visit Us
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Hours & Location
          </h2>
          <p className="mt-4 text-text-muted text-lg">
            Conveniently located in the Zilker neighborhood. Open 7 days a week.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Hours card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-soft-gray">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="text-2xl">🕐</span> Business Hours
            </h3>
            <div className="space-y-3">
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((day) => (
                <div
                  key={day}
                  className="flex items-center justify-between py-2 border-b border-soft-gray last:border-0"
                >
                  <span className="font-medium text-foreground">{day}</span>
                  <span className="text-text-muted">6:30 AM – 10:30 PM</span>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-accent-light rounded-xl p-4 flex items-center gap-3">
              <span className="text-xl">☀️</span>
              <p className="text-sm text-foreground/80">
                <strong>Open every day</strong> — including holidays. We&apos;re
                here when you need us!
              </p>
            </div>
          </div>

          {/* Location card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-soft-gray">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="text-2xl">📍</span> Find Us
            </h3>

            {/* Map embed */}
            <div className="rounded-xl overflow-hidden mb-6 border border-soft-gray">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3447.0!2d-97.77!3d30.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE1JzAwLjAiTiA5N8KwNDYnMTIuMCJX!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Michael A Laundromat Location"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-lg mt-0.5">🏠</span>
                <div>
                  <p className="font-medium text-foreground">Address</p>
                  <p className="text-text-muted">
                    1701 Bluebonnet Ln, Austin, TX 78704
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg mt-0.5">📞</span>
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <a
                    href="tel:5122066330"
                    className="text-primary hover:text-primary-dark transition-colors"
                  >
                    (512) 206-6330
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg mt-0.5">🅿️</span>
                <div>
                  <p className="font-medium text-foreground">Parking</p>
                  <p className="text-text-muted">Free parking available</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=1701+Bluebonnet+Ln+Austin+TX+78704"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block text-center bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-full transition-all shadow-md"
            >
              Get Directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
