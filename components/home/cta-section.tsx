import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-muted py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl text-balance">
          Need Steel Fabrication for Your Project?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Contact us today for a quick quote. Our team is ready to discuss your fabrication requirements.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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
            className="border-foreground/20"
          >
            <Link href="tel:+919876543210">
              <Phone className="mr-2 h-4 w-4" />
              +91 98765 43210
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
