import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { services, testimonials, caseStudies } from "@/lib/data";
import type { Service, Testimonial, CaseStudy } from "@/lib/types";

function HeroSection() {
  return (
    <section className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-primary tracking-tight mb-6">
          We Grow Brands Online.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Welcome to Grow Media, where we blend creativity with strategy to elevate your social media presence. Let's build something amazing together.
        </p>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/contact">Book a Free Strategy Call</Link>
        </Button>
      </div>
    </section>
  );
}

function ServicesHighlight() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Services</h2>
          <p className="text-md md:text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            We offer a complete suite of social media services to put your brand on the map.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 3).map((service: Service) => (
            <Card key={service.title} className="flex flex-col text-center items-center p-6 border-2 hover:border-accent transition-all duration-300 transform hover:-translate-y-2">
               <div className="p-4 bg-accent/10 rounded-full mb-4">
                 <service.icon className="w-8 h-8 text-accent" />
               </div>
               <CardHeader className="p-0">
                 <CardTitle className="text-xl font-semibold text-primary">{service.title}</CardTitle>
               </CardHeader>
               <CardContent className="p-0 mt-4 flex-grow">
                 <p className="text-muted-foreground">{service.description}</p>
               </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild variant="outline">
                <Link href="/services">View All Services</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">What Our Clients Say</h2>
          <p className="text-md md:text-lg text-muted-foreground mt-2">
            Real stories from partners we've helped to grow.
          </p>
        </div>
        <Carousel opts={{ align: "start", loop: true, }} className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial: Testimonial, index: number) => (
              <CarouselItem key={index}>
                <div className="p-2">
                  <Card className="bg-background p-8 text-center">
                    <CardContent className="p-0">
                      <p className="text-lg italic text-foreground mb-6">"{testimonial.quote}"</p>
                      <div className="flex items-center justify-center">
                         <Avatar>
                           <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="portrait" />
                           <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                         </Avatar>
                         <div className="ml-4 text-left">
                           <p className="font-semibold text-primary">{testimonial.name}</p>
                           <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                         </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}

function CaseStudiesHighlight() {
  return (
    <section id="case-studies" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Success Stories</h2>
          <p className="text-md md:text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            We deliver results. See how we've helped our clients overcome challenges and achieve their goals.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.slice(0, 3).map((study: CaseStudy) => (
            <Card key={study.client} className="overflow-hidden group">
              <CardContent className="p-0">
                <div className="relative h-56">
                  <Image src={study.imageUrl} alt={study.client} layout="fill" objectFit="cover" className="transition-transform duration-300 group-hover:scale-105" data-ai-hint="business analytics" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-2">{study.client}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{study.challenge}</p>
                  <Button asChild variant="link" className="p-0 h-auto text-accent">
                    <Link href="/case-studies">Read Case Study &rarr;</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
         <div className="text-center mt-12">
            <Button asChild>
                <Link href="/case-studies">Explore More Case Studies</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesHighlight />
      <TestimonialsSection />
      <CaseStudiesHighlight />
    </>
  );
}
