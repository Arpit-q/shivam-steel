"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-workshop.jpg"
          alt="Steel fabrication workshop"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl xl:text-6xl text-balance">
              Reliable Steel Fabrication for Industrial and Construction Projects
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
              Custom steel fabrication, welding, and sheet metal solutions for factories and infrastructure projects. 
              Serving industrial clients across Maharashtra since 2018.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button 
                asChild 
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/contact">
                  Get Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link href="tel:+919876543210">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-primary-foreground/20 pt-8">
              <div>
                <p className="font-heading text-2xl font-bold text-accent sm:text-3xl">30+</p>
                <p className="mt-1 text-sm text-primary-foreground/70">Clients Served</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-accent sm:text-3xl">7+</p>
                <p className="mt-1 text-sm text-primary-foreground/70">Years Experience</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-accent sm:text-3xl">100+</p>
                <p className="mt-1 text-sm text-primary-foreground/70">Projects Done</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hidden lg:block animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-2xl">
              <Image
                src="/images/hero-workshop.jpg"
                alt="Steel fabrication work in progress"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
