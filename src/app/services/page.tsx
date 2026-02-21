import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scissors, Zap, Sparkles, Droplet, Phone } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services",
    description: "Professional grooming services at Massi Barber Shop in Egham. Any style, any cut.",
};

const services = [
    {
        title: "All Haircut Styles",
        description: "From timeless scissor cuts to modern textured styles, our experienced barbers cater to your specific preferences to deliver the perfect look for any occasion.",
        icon: Scissors,
    },
    {
        title: "Fades & Tapers",
        description: "Precision fading from skin to shadow. Our specialists use the latest techniques to ensure a seamless blend and sharp finish every time.",
        icon: Zap,
    },
    {
        title: "Beard Trim & Shape",
        description: "Keep your facial hair looking its best. We map your natural growth patterns to sculpt and shape your beard, finishing with premium oils and balms.",
        icon: Sparkles,
    },
    {
        title: "Colour Treatment",
        description: "Subtle blending for grey coverage, full-colour transformations, or targeted highlights. Professional colour services carried out with care.",
        icon: Droplet,
    },
];

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <section className="bg-card border-b border-border/40 py-20 px-4">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="text-5xl font-playfair font-bold tracking-tight text-foreground mb-6">Our Services</h1>
                    <p className="text-xl text-muted-foreground font-light mx-auto">
                        Premium grooming solutions built upon 15+ years of mastery. We handle all hair types, textures, and styles.
                    </p>
                </div>
            </section>

            <section className="py-24 px-4 container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <Card key={index} className="bg-card border-border/50 shadow-lg hover:border-primary/50 transition-colors flex flex-col">
                                <CardHeader>
                                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center mb-4">
                                        <Icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle className="text-2xl font-playfair text-foreground">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <CardDescription className="text-base text-muted-foreground leading-relaxed">
                                        {service.description}
                                    </CardDescription>
                                </CardContent>
                                <CardFooter className="pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div className="text-foreground tracking-wide font-medium">Price on request</div>
                                    <Button asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                                        <a href="tel:01784557664" className="flex items-center gap-2">
                                            <Phone className="h-4 w-4" />
                                            Contact us to book
                                        </a>
                                    </Button>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>

                <div className="mt-20 text-center space-y-8 bg-card border border-border p-12 rounded-3xl">
                    <h2 className="text-3xl font-playfair font-bold text-foreground">Not sure what you need?</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Drop by our shop in Egham for a free consultation. We&apos;re happy to discuss styles, examine your hair type, and recommend the best approach for your desired look.
                    </p>
                    <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 h-14 px-8 text-lg font-semibold">
                        <a href="tel:01784557664">Call to Enquire</a>
                    </Button>
                </div>
            </section>
        </div>
    );
}
