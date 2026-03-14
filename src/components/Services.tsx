const services = [
  {
    icon: "🫧",
    title: "Self-Service Coin Laundry",
    description:
      "Top-load and front-load washers in multiple sizes. Simple, reliable, and always clean. Cash and card accepted.",
    features: ["Multiple washer sizes", "Well-maintained machines", "Cash & card accepted"],
  },
  {
    icon: "👕",
    title: "Wash & Fold Service",
    description:
      "Drop off your laundry and we'll take care of the rest. Same-day service available — perfectly folded and ready to go.",
    features: ["Same-day available", "Neatly folded", "Drop off & pick up"],
  },
  {
    icon: "🏭",
    title: "Large Commercial Washers",
    description:
      "Need to wash comforters, blankets, or heavy loads? Our large-capacity commercial machines handle it all with ease.",
    features: ["Comforters & blankets", "Heavy-duty loads", "Large capacity"],
  },
  {
    icon: "✨",
    title: "Clean & Comfortable Space",
    description:
      "A well-lit, clean, and welcoming environment. The owner is usually on-site and happy to help with anything you need.",
    features: ["Well-maintained facility", "Owner on-site", "Friendly atmosphere"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            What We Offer
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Services & Amenities
          </h2>
          <p className="mt-4 text-text-muted text-lg">
            Everything you need for fresh, clean laundry — whether you do it
            yourself or let us handle it.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-soft-gray/50 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-primary/10"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <ul className="space-y-1.5">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-foreground/70"
                  >
                    <svg
                      className="w-4 h-4 text-primary flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-accent-light border border-accent/20 rounded-full px-6 py-3">
            <span className="text-xl">💳</span>
            <span className="text-sm font-medium text-foreground/80">
              We accept both <strong>cash</strong> and <strong>card</strong>{" "}
              payments
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
