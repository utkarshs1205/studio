import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Contact Us',
    description: 'Get in touch with the Grow Media team. We\'re here to help you grow your brand.',
};

export default function ContactPage() {
  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight mb-4">
            Let's Talk
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Have a project in mind or just want to say hello? We'd love to hear from you.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="bg-secondary p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-primary mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary">Email</h3>
                  <a href="mailto:hello@growmedia.com" className="text-muted-foreground hover:text-accent">hello@growmedia.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary">Phone</h3>
                  <a href="tel:+1234567890" className="text-muted-foreground hover:text-accent">+1 (234) 567-890</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary">Office</h3>
                  <p className="text-muted-foreground">123 Growth Lane, Digital City, 90210</p>
                </div>
              </div>
            </div>
            <div className="mt-8 h-64 rounded-lg overflow-hidden relative">
              <Image src="https://placehold.co/800x600.png" layout="fill" objectFit="cover" alt="Map to Grow Media office" data-ai-hint="city map" />
            </div>
          </div>
          <div className="bg-secondary p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
