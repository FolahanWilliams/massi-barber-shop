import { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about Massi Barber Shop. Over 15 years of barbering excellence in Egham.",
};

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-card border-b border-border/40 py-20 px-4">
                <div className="container mx-auto max-w-4xl text-center space-y-6">
                    <h1 className="text-5xl font-playfair font-bold tracking-tight text-foreground">Our Story</h1>
                    <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
                        A dedication to the craft of barbering, bringing over 15 years of expertise to the heart of Egham.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-24 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">

                        {/* Image Grid */}
                        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
                            <div className="space-y-4 pt-12">
                                <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl">
                                    <Image
                                        src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2600&auto=format&fit=crop"
                                        alt="Barber tools"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="relative h-48 rounded-2xl overflow-hidden shadow-xl">
                                    <Image
                                        src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2600&auto=format&fit=crop"
                                        alt="Barber chair"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                            <div className="relative h-[26rem] rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1532710093739-9470acff878f?q=80&w=2600&auto=format&fit=crop"
                                    alt="Barber cutting hair"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="w-full lg:w-1/2 space-y-8">
                            <h2 className="text-4xl font-playfair font-bold text-foreground">Experience & Mastery</h2>

                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed font-light">
                                <p>
                                    Welcome to Massi Barber Shop. We believe that a haircut is more than just a routine chore—it is an experience, a moment of relaxation, and a transformation. With over 15 years of hands-on experience in the industry, our passion for barbering runs deep.
                                </p>
                                <p>
                                    Our journey began with a simple philosophy: combine traditional barbering techniques with modern trends to deliver unparalleled results. When you sit in our chair, you aren&apos;t just getting cut; you receive a personalized service tailored to your unique hair type, face shape, and lifestyle.
                                </p>
                                <p>
                                    From classic gentleman&apos;s cuts and hot towel shaves to contemporary skin fades and detailed beard sculpting, we pour absolute dedication into every service. Egham is our home, and serving this community is our privilege.
                                </p>
                            </div>

                            <div className="pt-8 border-t border-border/50">
                                <h3 className="text-2xl font-playfair font-bold text-foreground mb-6">Why Massi Barber Shop?</h3>
                                <ul className="space-y-4">
                                    {[
                                        "15+ years of dedicated experience cutting hair",
                                        "Every style mastered, from traditional to contemporary",
                                        "Trusted by Egham residents for over a decade"
                                    ].map((bullet, i) => (
                                        <li key={i} className="flex items-start">
                                            <CheckCircle2 className="h-6 w-6 text-primary mr-3 shrink-0" />
                                            <span className="text-foreground text-lg">{bullet}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-24 bg-card border-t border-border/40">
                <div className="container mx-auto px-4 max-w-5xl text-center space-y-12">
                    <div>
                        <h2 className="text-4xl font-playfair font-bold text-foreground mb-4">Find Us</h2>
                        <p className="text-lg text-muted-foreground">74 High Street, Egham, Surrey, TW20 9HE</p>
                    </div>

                    <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-border/50">
                        <iframe
                            src="https://maps.google.com/maps?q=74+High+Street,+Egham,+Surrey,+TW20+9HE&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
}
