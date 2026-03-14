export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🧺</span>
              <div>
                <span className="text-lg font-bold text-white">Michael A</span>
                <span className="text-sm block -mt-1 text-white/60 font-medium">
                  Laundromat
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Your trusted neighborhood laundromat in the heart of Zilker,
              Austin, TX. Owner-operated with love since day one.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "#services", label: "Services" },
                { href: "#our-story", label: "Our Story" },
                { href: "#reviews", label: "Reviews" },
                { href: "#hours-location", label: "Hours & Location" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <a
                  href="tel:5122066330"
                  className="hover:text-accent transition-colors"
                >
                  📞 (512) 206-6330
                </a>
              </li>
              <li>📍 1701 Bluebonnet Ln</li>
              <li>Austin, TX 78704</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-white mb-4">Hours</h4>
            <p className="text-sm text-white/60">
              Open 7 Days a Week
              <br />
              <span className="text-accent font-medium">
                6:30 AM – 10:30 PM
              </span>
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.google.com/search?q=Michael+A+Laundromat+Austin+TX"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-accent transition-colors text-sm"
              >
                Google
              </a>
              <a
                href="https://www.yelp.com/biz/michael-a-laundromat-austin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-accent transition-colors text-sm"
              >
                Yelp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 text-center">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Michael A Laundromat. All rights
            reserved. Made with ❤️ in Austin, TX.
          </p>
        </div>
      </div>
    </footer>
  );
}
