import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { services, testimonials, teamMembers } from "@/lib/data";
import type { Service, Testimonial, TeamMember } from "@/lib/types";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";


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
          <Link href="#contact">Book a Free Strategy Call</Link>
        </Button>
      </div>
    </section>
  );
}

function AboutSection() {
    return (
        <section id="about" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary">About Us</h2>
                     <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mt-4">
                        Get to know the story, values, and people that make Grow Media a trusted partner for brands worldwide.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">Our Mission</h3>
                        <p className="text-lg text-muted-foreground mb-4">
                            Our mission is to empower brands to connect with their audiences in meaningful ways. We believe in the power of social media to build communities, drive growth, and create lasting impact. We are more than just a marketing agency; we are your dedicated partners in the digital world.
                        </p>
                        <p className="text-lg text-muted-foreground">
                            We are committed to transparency, creativity, and data-driven results. Your success is our success.
                        </p>
                    </div>
                    <div className="relative h-80 rounded-lg overflow-hidden">
                        <Image src="https://placehold.co/800x600.png" alt="Our mission" layout="fill" objectFit="cover" data-ai-hint="team collaboration" />
                    </div>
                </div>
                 <div className="text-center mb-12">
                    <h3 className="text-2xl md:text-3xl font-bold text-primary">Meet Our Team</h3>
                    <p className="text-md md:text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                        The creative minds and strategic thinkers dedicated to growing your brand.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member: TeamMember) => (
                        <Card key={member.name} className="text-center">
                            <CardContent className="p-6">
                                <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-accent">
                                    <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="portrait professional" />
                                    <AvatarFallback>{member.name.substring(0,2)}</AvatarFallback>
                                </Avatar>
                                <h3 className="text-xl font-bold text-primary">{member.name}</h3>
                                <p className="text-accent font-medium mb-2">{member.role}</p>
                                <p className="text-muted-foreground text-sm">{member.bio}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}

function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Services</h2>
          <p className="text-md md:text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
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
    </section>
  );
}

function ClientsSection() {
  return (
    <section id="clients" className="py-16 md:py-24">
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

function ContactSection() {
    return (
    <section id="contact" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Let's Talk</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Have a project in mind or just want to say hello? We'd love to hear from you.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="bg-background p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-primary mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Email</h4>
                  <a href="mailto:hello@growmedia.com" className="text-muted-foreground hover:text-accent">hello@growmedia.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Phone</h4>
                  <a href="tel:+1234567890" className="text-muted-foreground hover:text-accent">+1 (234) 567-890</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Office</h4>
                  <p className="text-muted-foreground">123 Growth Lane, Digital City, 90210</p>
                </div>
              </div>
            </div>
            <div className="mt-8 h-64 rounded-lg overflow-hidden relative">
              <Image src="https://placehold.co/800x600.png" layout="fill" objectFit="cover" alt="Map to Grow Media office" data-ai-hint="city map" />
            </div>
          </div>
          <div className="bg-background p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
    )
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ClientsSection />
      <ContactSection />
    </>
  );
}
