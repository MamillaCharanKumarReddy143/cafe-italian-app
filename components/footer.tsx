"use client"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4 hover:text-primary transition-colors duration-300 cursor-pointer">
              Cafe Italian
            </h3>
            <p className="text-muted-foreground text-sm">
              Authentic Italian cuisine crafted with passion and tradition.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#menu"
                  className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Mon - Thu: 11am - 10pm</li>
              <li>Fri - Sat: 11am - 11pm</li>
              <li>Sunday: 12pm - 9pm</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Cafe Italian. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
