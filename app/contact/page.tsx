import type { Metadata } from "next"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { QuoteForm } from "@/components/contact/quote-form"

export const metadata: Metadata = {
  title: "Contact Us | Shivam Steel Fabrication",
  description: "Contact Shivam Steel Fabrication for a quote on your steel fabrication project. Call, WhatsApp, or visit our workshop in Vasai.",
}

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    description: "Mon-Sat, 9am - 6pm",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+91 98765 43210",
    href: "https://wa.me/919876543210",
    description: "Quick response guaranteed",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@shivamsteel.com",
    href: "mailto:info@shivamsteel.com",
    description: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    title: "Workshop Address",
    value: "Plot No. 45, Vasai Industrial Area",
    href: "https://maps.google.com/?q=Vasai+Industrial+Area+Maharashtra",
    description: "Vasai East, Maharashtra 401208",
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Get in touch for a quick quote on your steel fabrication project.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Get In Touch
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Have a project in mind? Contact us through any of the channels below. 
                We are here to help you with all your steel fabrication needs.
              </p>

              <div className="mt-10 space-y-6">
                {contactInfo.map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-start gap-4 rounded-lg bg-card p-4 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-foreground">{item.title}</h3>
                        <p className="mt-1 text-foreground">{item.value}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </a>
                  )
                })}
              </div>

              {/* Map */}
              <div className="mt-10 aspect-video overflow-hidden rounded-lg bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60237.77068959849!2d72.79033287431642!3d19.40112299999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7a8d8f0000001%3A0x7f6efb5e3a5c4f54!2sVasai%20East%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Shivam Steel Fabrication Location"
                />
              </div>
            </div>

            {/* Quote Form */}
            <div>
              <div className="rounded-lg bg-card p-6 shadow-sm sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  Request a Quote
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Fill out the form below and we will get back to you shortly.
                </p>
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
