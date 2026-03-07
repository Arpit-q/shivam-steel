"use client"

import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "Warehouse Steel Frame",
    image: "/images/project-1.jpg",
  },
  {
    id: 2,
    title: "Industrial Platform",
    image: "/images/project-2.jpg",
  },
  {
    id: 3,
    title: "Machine Base Frame",
    image: "/images/project-3.jpg",
  },
  {
    id: 4,
    title: "Structural Beams",
    image: "/images/project-4.jpg",
  },
  {
    id: 5,
    title: "Sheet Metal Work",
    image: "/images/project-5.jpg",
  },
  {
    id: 6,
    title: "Custom Metal Components",
    image: "/images/project-6.jpg",
  },
]

export function ProjectsPreview() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Recent Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Browse our portfolio of completed steel fabrication and metal work projects.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <h3 className="font-heading font-semibold text-primary-foreground">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center font-medium text-accent hover:text-accent/80 transition-colors"
          >
            View all projects
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
