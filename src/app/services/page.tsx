import { services } from "@/lib/data";
import type { Service } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Our Services',
    description: 'Explore the full range of social media marketing services offered by Grow Media.',
};

export default function ServicesPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight mb-4">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A complete suite of social media solutions designed to help your brand thrive in the digital landscape.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service: Service) => (
            <Card key={service.title} className="flex flex-col text-center items-center p-8 border-2 hover:border-accent hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <div className="p-5 bg-accent/10 rounded-full mb-5">
                <service.icon className="w-10 h-10 text-accent" />
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-2xl font-bold text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-4 flex-grow">
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
