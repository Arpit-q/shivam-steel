import Link from "next/link"
import { Wrench, Layers, Flame, Settings } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const services = [
  {
    icon: Wrench,
    title: "Structural Steel Fabrication",
    description: "Heavy-duty steel frames, beams, and columns for warehouses, factories, and industrial buildings.",
    href: "/services#structural",
  },
  {
    icon: Layers,
    title: "Sheet Metal Fabrication",
    description: "Precision cutting, bending, and forming of sheet metal for industrial components and enclosures.",
    href: "/services#sheet-metal",
  },
  {
    icon: Flame,
    title: "Industrial Welding",
    description: "MIG, TIG, and arc welding services for structural joints, repairs, and custom assemblies.",
    href: "/services#welding",
  },
  {
    icon: Settings,
    title: "Custom Metal Work",
    description: "Bespoke metal fabrication for specialized industrial equipment, platforms, and supports.",
    href: "/services#custom",
  },
]

export function ServicesOverview() {
  return (
    <section className="bg-secondary py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Our Fabrication Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Comprehensive steel fabrication solutions tailored to your industrial and construction needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Link key={service.title} href={service.href}>
                <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="font-heading text-lg group-hover:text-accent transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* View All Link */}
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center font-medium text-accent hover:text-accent/80 transition-colors"
          >
            View all services
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
