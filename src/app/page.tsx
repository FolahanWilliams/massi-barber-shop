import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";
import { Star, Clock, CalendarCheck, Scissors, Phone } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Home",
  description: "Massi Barber Shop in Egham. Any Style. Any Cut. 15+ Years of Mastery. Professional grooming, fades, beard trims, and color treatments.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Massi Barber Shop",
  telephone: "01784 557664",
  address: {
    "@type": "PostalAddress",
    streetAddress: "74 High Street",
    addressLocality: "Egham",
    postalCode: "TW20 9HE",
    addressCountry: "GB",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:30",
      closes: "17:30"
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative px-4 py-24 md:py-32 overflow-hidden flex flex-col justify-center items-center text-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-background/90 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=2600&auto=format&fit=crop"
            alt="Barber Shop Interior"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold tracking-tight text-foreground">
            Any Style. Any Cut.<br />
            <span className="text-primary italic">15+ Years of Mastery.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Providing premium grooming services and traditional techniques for the modern gentleman in Egham.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" asChild className="text-lg px-8 h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <a href="tel:01784557664">Call to Book</a>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 h-14 border-primary text-primary hover:bg-primary/10">
              <Link href="/services">View Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="py-20 bg-card border-y border-border/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="h-16 w-16 bg-background rounded-full flex items-center justify-center text-primary mb-2 shadow-lg shadow-black/50 border border-primary/20">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-foreground">15+ Years Experience</h3>
              <p className="text-muted-foreground">Expert craftsmanship forged over a decade and a half of dedicated service.</p>
            </div>

            <div className="flex flex-col items-center space-y-4">
              <div className="h-16 w-16 bg-background rounded-full flex items-center justify-center text-primary mb-2 shadow-lg shadow-black/50 border border-primary/20">
                <Scissors className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-foreground">Any Style Welcome</h3>
              <p className="text-muted-foreground">From timeless classics to modern fades, we handle all hair types with precision.</p>
            </div>

            <div className="flex flex-col items-center space-y-4">
              <div className="h-16 w-16 bg-background rounded-full flex items-center justify-center text-primary mb-2 shadow-lg shadow-black/50 border border-primary/20">
                <CalendarCheck className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-foreground">Walk-ins Welcome</h3>
              <p className="text-muted-foreground">Convenient service that fits your schedule. Drop by or call ahead to ensure your spot.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section with Image */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2 relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1582293041079-7914c2f6d2f3?q=80&w=2600&auto=format&fit=crop"
                alt="Barber cutting hair"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end p-8">
                <h3 className="text-3xl font-playfair font-bold text-foreground">The Perfect Cut</h3>
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <h2 className="text-4xl font-playfair font-bold text-foreground">Elevating Your Look</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Massi Barber Shop, we believe every client deserves undivided attention and a haircut that perfectly suits their style and personality.
                Our passion for the craft ensures you leave feeling more confident than when you walked in.
              </p>
              <div className="pt-4 flex items-center text-primary font-medium hover:text-white transition-colors">
                <Link href="/about" className="text-lg underline underline-offset-8">Discover our story &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card border-y border-border/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">Trusted by Egham</h2>
            <p className="text-muted-foreground text-lg">Don&apos;t just take our word for it.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background border border-border p-8 rounded-2xl shadow-lg relative">
              <div className="mb-6 flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground text-lg italic mb-6 leading-relaxed">
                &quot;Fantastic... great haircut, price and customer service&quot;
              </p>
              <div className="font-bold flex items-center space-x-3 text-foreground">
                <div className="bg-primary/20 text-primary h-10 w-10 flex items-center justify-center rounded-full font-bold">Y</div>
                <span>Yell User</span>
              </div>
            </div>

            <div className="bg-background border border-border p-8 rounded-2xl shadow-lg relative lg:-translate-y-4 shadow-primary/5">
              <div className="mb-6 flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground text-lg italic mb-6 leading-relaxed">
                &quot;Brilliant... The barber has a passion for cutting hair, is polite, and always accommodates customer requests. You come out feeling better.&quot;
              </p>
              <div className="font-bold flex items-center space-x-3 text-foreground">
                <div className="bg-primary/20 text-primary h-10 w-10 flex items-center justify-center rounded-full font-bold">Y</div>
                <span>Yell User</span>
              </div>
            </div>

            <div className="bg-background border border-border p-8 rounded-2xl shadow-lg relative">
              <div className="mb-6 flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground text-lg italic mb-6 leading-relaxed">
                &quot;Trendy, stylish, friendly, and competitive. Highly recommend.&quot;
              </p>
              <div className="font-bold flex items-center space-x-3 text-foreground">
                <div className="bg-primary/20 text-primary h-10 w-10 flex items-center justify-center rounded-full font-bold">Y</div>
                <span>Yell User</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hours / Call CTA section */}
      <section className="py-24 bg-background px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground">Ready for a fresh cut?</h2>
          <div className="flex flex-col md:flex-row justify-center gap-12 text-left bg-card p-8 md:p-12 rounded-3xl border border-border shadow-xl">
            <div className="flex-1 space-y-4">
              <h3 className="text-2xl font-bold font-playfair flex items-center gap-3"><Clock className="text-primary h-6 w-6" /> Opening Hours</h3>
              <ul className="space-y-2 text-muted-foreground divide-y divide-border/50">
                <li className="flex justify-between pb-2 pt-2"><span>Mon - Fri</span> <span className="text-foreground font-medium">9:00 AM - 6:30 PM</span></li>
                <li className="flex justify-between pb-2 pt-2"><span>Saturday</span> <span className="text-foreground font-medium">8:30 AM - 5:30 PM</span></li>
                <li className="flex justify-between pt-2"><span>Sunday</span> <span className="opacity-50">Closed</span></li>
              </ul>
            </div>
            <div className="flex-1 flex flex-col justify-center items-start space-y-6">
              <h3 className="text-2xl font-bold font-playfair">Visit Us Today</h3>
              <p className="text-muted-foreground">Stop by our shop at 74 High Street, Egham. No appointment strictly necessary, but calling ahead ensures you won&apos;t wait long.</p>
              <Button size="lg" className="w-full text-lg h-14 bg-primary text-primary-foreground font-bold hover:bg-primary/90">
                <a href="tel:01784557664" className="w-full flex items-center justify-center gap-2">
                  <Phone size={20} />
                  01784 557664
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
