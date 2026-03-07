import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Users, Target, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | Shivam Steel Fabrication",
  description: "Learn about Shivam Steel Fabrication - your trusted partner for steel fabrication services in Vasai, Maharashtra since 2018.",
}

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "We maintain strict quality standards in every project, ensuring durable and reliable fabrication work.",
  },
  {
    icon: Users,
    title: "Skilled Team",
    description: "Our team of experienced welders and fabricators brings expertise to every project.",
  },
  {
    icon: Target,
    title: "Precision Work",
    description: "Accurate measurements and precise execution to meet your exact specifications.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Committed to delivering projects on schedule without compromising quality.",
  },
]

const milestones = [
  { year: "2018", event: "Founded Shivam Steel Fabrication in Vasai" },
  { year: "2019", event: "Expanded workshop with new welding equipment" },
  { year: "2020", event: "Completed 50+ industrial projects" },
  { year: "2022", event: "Added sheet metal fabrication capabilities" },
  { year: "2024", event: "Serving 30+ regular clients across Maharashtra" },
]

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              About Us
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Your trusted partner for steel fabrication services since 2018.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Building Strong Foundations Since 2018
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Shivam Steel Fabrication was founded in 2018 with a vision to provide reliable, 
                  high-quality steel fabrication services to industrial and construction clients in Maharashtra.
                </p>
                <p>
                  Starting with a small workshop in Vasai Industrial Area, we have grown to become a trusted 
                  fabrication partner for over 30 clients, including factories, warehouses, and construction firms.
                </p>
                <p>
                  Our team of 10-12 skilled welders and fabricators brings years of hands-on experience to every 
                  project. We take pride in our workmanship and are committed to delivering projects that meet 
                  the highest standards of quality and safety.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/images/team-workshop.jpg"
                alt="Shivam Steel Fabrication team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Our Values
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              The principles that guide our work and relationships with clients.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Our Journey
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Key milestones in our growth story.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                    {milestone.year.slice(2)}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="h-full w-0.5 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <span className="font-heading font-semibold text-foreground">{milestone.year}</span>
                  <p className="mt-1 text-muted-foreground">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Ready to Work Together?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Contact us to discuss your fabrication project. We look forward to being your trusted partner.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">
              Request Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
