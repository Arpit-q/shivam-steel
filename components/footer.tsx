import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

const services = [
  "Structural Steel Fabrication",
  "Sheet Metal Fabrication",
  "Industrial Welding",
  "Custom Metal Work",
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent">
                <span className="font-heading text-lg font-bold text-accent-foreground">SS</span>
              </div>
              <div>
                <span className="font-heading text-lg font-semibold">Shivam Steel</span>
                <span className="block text-xs text-primary-foreground/70">Fabrication</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
              Providing reliable steel fabrication, sheet metal work, and industrial welding services since 2018. 
              Serving factories, warehouses, and construction projects across Maharashtra.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider">Our Services</h3>
            <ul className="mt-4 space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-primary-foreground/80">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="tel:+919876543210"
                  className="flex items-center gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  +91 98765 43210
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:info@shivamsteel.com"
                  className="flex items-center gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  info@shivamsteel.com
                </Link>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-primary-foreground/80">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Plot No. 45, Vasai Industrial Area,<br />
                    Vasai East, Maharashtra 401208
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} Shivam Steel Fabrication. All rights reserved.
            </p>
            <Link
              href="/contact"
              className="text-sm text-accent hover:text-accent/80 transition-colors"
            >
              Request a Quote Today
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
