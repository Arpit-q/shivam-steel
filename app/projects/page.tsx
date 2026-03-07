import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Projects | Shivam Steel Fabrication",
  description: "Browse our portfolio of completed steel fabrication projects including warehouse frames, industrial platforms, and custom metal work.",
}

const projects = [
  {
    id: 1,
    title: "Warehouse Steel Frame",
    category: "Structural Steel",
    description: "Complete steel framework for a 10,000 sq ft industrial warehouse in Vasai.",
    image: "/images/project-1.jpg",
  },
  {
    id: 2,
    title: "Industrial Platform",
    category: "Custom Metal Work",
    description: "Multi-level industrial platform with safety railings for a manufacturing facility.",
    image: "/images/project-2.jpg",
  },
  {
    id: 3,
    title: "Machine Base Frame",
    category: "Custom Metal Work",
    description: "Heavy-duty machine base frame designed for precision equipment mounting.",
    image: "/images/project-3.jpg",
  },
  {
    id: 4,
    title: "Structural Beams",
    category: "Structural Steel",
    description: "I-beams and H-beams fabrication for a commercial building project.",
    image: "/images/project-4.jpg",
  },
  {
    id: 5,
    title: "Sheet Metal Enclosures",
    category: "Sheet Metal",
    description: "Custom sheet metal enclosures for industrial electrical systems.",
    image: "/images/project-5.jpg",
  },
  {
    id: 6,
    title: "Custom Metal Brackets",
    category: "Custom Metal Work",
    description: "Precision-fabricated metal brackets for industrial machinery support.",
    image: "/images/project-6.jpg",
  },
]

export default function ProjectsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              Our Projects
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Browse our portfolio of completed steel fabrication and metal work projects.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-lg bg-card shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="p-5">
                  <span className="text-xs font-medium uppercase tracking-wider text-accent">
                    {project.category}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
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
            Need Similar Fabrication Work?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Contact us to discuss your project requirements. We are ready to deliver quality fabrication work.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">
              Contact for Similar Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
