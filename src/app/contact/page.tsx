import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Clock } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description: "Contact Massi Barber Shop in Egham. Open Mon-Sat. No appointment needed.",
};

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <section className="bg-card border-b border-border/40 py-20 px-4">
                <div className="container mx-auto max-w-4xl text-center space-y-6">
                    <h1 className="text-5xl font-playfair font-bold tracking-tight text-foreground">Contact Us</h1>
                    <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
                        Drop by for a masterful cut or give us a call to check wait times. We look forward to seeing you.
                    </p>
                </div>
            </section>

            <section className="py-24 px-4 container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <Card className="bg-card border-border/50 shadow-lg flex flex-col items-center text-center">
                        <CardHeader className="pt-10">
                            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                                <Phone className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-playfair mb-2">Phone</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <a href="tel:01784557664" className="text-lg text-foreground hover:text-primary transition-colors font-medium">
                                01784 557664
                            </a>
                            <CardDescription className="mt-2 text-base text-muted-foreground">Call us to consult or check wait times.</CardDescription>
                        </CardContent>
                    </Card>

                    <Card className="bg-card border-border/50 shadow-lg flex flex-col items-center text-center">
                        <CardHeader className="pt-10">
                            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                                <MapPin className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-playfair mb-2">Location</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <address className="not-italic text-lg text-foreground space-y-1">
                                <p>74 High Street</p>
                                <p>Egham, Surrey</p>
                                <p>TW20 9HE</p>
                            </address>
                            <CardDescription className="mt-2 text-base text-muted-foreground">Conveniently located in town.</CardDescription>
                        </CardContent>
                    </Card>

                    <Card className="bg-card border-border/50 shadow-lg flex flex-col items-center text-center">
                        <CardHeader className="pt-10">
                            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                                <Clock className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle className="text-2xl font-playfair mb-2">Hours</CardTitle>
                        </CardHeader>
                        <CardContent className="w-full">
                            <ul className="w-full max-w-[250px] mx-auto text-left text-foreground space-y-3">
                                <li className="flex justify-between border-b border-border/50 pb-2">
                                    <span className="text-muted-foreground">Mon - Fri</span>
                                    <span className="font-medium">9:00 AM - 6:30 PM</span>
                                </li>
                                <li className="flex justify-between border-b border-border/50 pb-2">
                                    <span className="text-muted-foreground">Saturday</span>
                                    <span className="font-medium">8:30 AM - 5:30 PM</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="text-muted-foreground">Sunday</span>
                                    <span className="opacity-50 font-medium">Closed</span>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>

                <div className="w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-border">
                    <iframe
                        src="https://maps.google.com/maps?q=74+High+Street,+Egham,+Surrey,+TW20+9HE&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="grayscale contrast-125 hover:grayscale-0 transition-all duration-700 w-full h-full"
                    ></iframe>
                </div>
            </section>
        </div>
    );
}
