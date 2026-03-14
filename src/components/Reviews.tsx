const reviews = [
  {
    text: "People were super helpful, the machines are well maintained and work fine.",
    author: "Google Reviewer",
    source: "Google",
    stars: 5,
  },
  {
    text: "The wash and fold service is always reliable. I drop off in the morning and pick up the same day. Can't beat it!",
    author: "Yelp Reviewer",
    source: "Yelp",
    stars: 5,
  },
  {
    text: "Best laundromat in Austin! The owner is always there and so friendly. Clean machines, fair prices, and a great vibe.",
    author: "Local Resident",
    source: "Google",
    stars: 5,
  },
  {
    text: "I've been coming here for years. Michael truly cares about his customers and the neighborhood. Highly recommend!",
    author: "Zilker Neighbor",
    source: "Yelp",
    stars: 5,
  },
  {
    text: "During COVID, they offered free laundry to people who lost their jobs. That tells you everything about this place.",
    author: "Community Member",
    source: "Reddit",
    stars: 5,
  },
  {
    text: "Clean, well-lit, and the large commercial washers are perfect for comforters. The staff is genuinely nice.",
    author: "Happy Customer",
    source: "Google",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex text-accent">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            What Our Neighbors Say
          </h2>
          <p className="mt-4 text-text-muted text-lg">
            Don&apos;t just take our word for it — hear from the community.
          </p>

          {/* Review stats */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 bg-soft-gray rounded-full px-4 py-2">
              <span className="font-bold text-foreground">4.9</span>
              <Stars count={5} />
              <span className="text-text-muted">Laundryheap (13,080 votes)</span>
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-soft-gray/50 rounded-2xl p-6 border border-transparent hover:border-primary/10 hover:shadow-md transition-all duration-300"
            >
              <Stars count={review.stars} />
              <p className="mt-4 text-foreground/80 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  — {review.author}
                </span>
                <span className="text-xs bg-white rounded-full px-3 py-1 text-text-muted border border-soft-gray">
                  {review.source}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Review links */}
        <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://www.google.com/search?q=Michael+A+Laundromat+Austin+TX+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary hover:text-primary-dark transition-colors"
          >
            See all 226 Google Reviews →
          </a>
          <span className="text-soft-gray">|</span>
          <a
            href="https://www.yelp.com/biz/michael-a-laundromat-austin"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary hover:text-primary-dark transition-colors"
          >
            See all 317 Yelp Reviews →
          </a>
        </div>
      </div>
    </section>
  );
}
