import { MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-border/40 bg-card py-12">
            <div className="container mx-auto max-w-7xl px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="font-playfair text-xl font-bold mb-4 text-foreground">Massi Barber <span className="text-primary">Shop</span></h3>
                        <p className="text-muted-foreground text-sm max-w-xs mb-4">
                            Providing premium grooming services to Egham residents with over 15 years of mastery. Any style, any cut.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-foreground">Contact Us</h4>
                        <div className="space-y-3 text-sm text-muted-foreground">
                            <a href="https://maps.google.com/?q=74+High+Street,+Egham,+Surrey,+TW20+9HE" target="_blank" rel="noreferrer" className="flex items-start hover:text-primary transition-colors">
                                <MapPin className="h-5 w-5 mr-3 shrink-0 text-primary" />
                                <span>74 High Street<br />Egham, Surrey<br />TW20 9HE</span>
                            </a>
                            <a href="tel:01784557664" className="flex items-center hover:text-primary transition-colors">
                                <Phone className="h-5 w-5 mr-3 shrink-0 text-primary" />
                                <span>01784 557664</span>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-foreground">Opening Hours</h4>
                        <div className="space-y-3 text-sm text-muted-foreground">
                            <div className="flex items-center">
                                <Clock className="h-5 w-5 mr-3 shrink-0 text-primary" />
                                <div className="w-full">
                                    <div className="flex justify-between border-b border-border/40 pb-1 mb-1">
                                        <span>Mon - Fri</span>
                                        <span>9:00 AM - 6:30 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span>8:30 AM - 5:30 PM</span>
                                    </div>
                                    <div className="flex justify-between mt-1 pt-1 opacity-50">
                                        <span>Sunday</span>
                                        <span>Closed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-border/40 mt-8 pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Massi Barber Shop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
