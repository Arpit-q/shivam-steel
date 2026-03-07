import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Services | Shivam Steel Fabrication",
  description: "Comprehensive steel fabrication services including structural steel, sheet metal, industrial welding, and custom metal work.",
}

const services = [
  {
    id: "structural",
    title: "Structural Steel Fabrication",
    description: "We specialize in fabricating heavy-duty structural steel components for industrial and construction applications. Our team handles everything from design interpretation to final assembly.",
    image: "/images/service-structural.jpg",
    features: [
      "Steel frames for warehouses and factories",
      "Columns, beams, and trusses",
      "Mezzanine floor structures",
      "Industrial building frameworks",
      "Load-bearing steel supports",
    ],
  },
  {
    id: "sheet-metal",
    title: "Sheet Metal Fabrication",
    description: "Precision sheet metal fabrication for industrial components, enclosures, and custom parts. We use modern cutting and forming equipment for accurate results.",
    image: "/images/service-sheet-metal.jpg",
    features: [
      "CNC cutting and laser cutting",
      "Precision bending and forming",
      "Industrial enclosures and housings",
      "Ductwork and ventilation components",
      "Custom sheet metal parts",
    ],
  },
  {
    id: "welding",
    title: "Industrial Welding",
    description: "Professional welding services for structural joints, repairs, and custom assemblies. Our certified welders ensure strong, durable connections for all applications.",
    image: "/images/service-welding.jpg",
    features: [
      "MIG, TIG, and arc welding",
      "Structural welding and joints",
      "On-site welding services",
      "Repair and maintenance welding",
      "Custom assembly welding",
    ],
  },
  {
    id: "custom",
    title: "Custom Metal Work",
    description: "Bespoke metal fabrication solutions for specialized equipment, platforms, and industrial supports. We work closely with clients to deliver custom solutions.",
    image: "/images/service-custom.jpg",
    features: [
      "Custom platforms and walkways",
      "Machine bases and supports",
      "Safety railings and guards",
      "Storage racks and shelving",
      "Specialized industrial equipment",
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              Our Services
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Comprehensive steel fabrication solutions tailored to your industrial and construction needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20 lg:space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 shrink-0 text-accent mt-0.5" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Ready to Start Your Project?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Contact us today to discuss your fabrication requirements and get a free quote.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">
              Get Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
