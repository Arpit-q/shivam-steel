import { Users, Award, Cog, Clock } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Skilled Fabricators",
    description: "Experienced team of certified welders and metal fabricators with years of industrial expertise.",
  },
  {
    icon: Award,
    title: "Reliable Workmanship",
    description: "Quality-focused fabrication with rigorous inspection processes to ensure structural integrity.",
  },
  {
    icon: Cog,
    title: "Custom Solutions",
    description: "Tailored fabrication solutions designed to meet your specific project requirements.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Committed to meeting project deadlines without compromising on quality standards.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-secondary py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Why Choose Shivam Steel?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We bring reliability, expertise, and dedication to every fabrication project.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="mt-6 font-heading text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
