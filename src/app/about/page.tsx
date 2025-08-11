import Image from "next/image";
import { teamMembers } from "@/lib/data";
import type { TeamMember } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export const metadata: Metadata = {
    title: 'About Us',
    description: 'Learn about the story, mission, and talented team behind Grow Media.',
};

function MissionSection() {
    return (
        <section className="py-16 md:py-24 bg-secondary">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Mission</h2>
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
            </div>
        </section>
    )
}

function TeamSection() {
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary">Meet Our Team</h2>
                    <p className="text-md md:text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                        The creative minds and strategic thinkers dedicated to growing your brand.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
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

export default function AboutPage() {
  return (
    <div>
        <div className="py-20 md:py-32 bg-background">
            <div className="container mx-auto text-center px-4">
                <h1 className="text-4xl md:text-6xl font-extrabold text-primary tracking-tight mb-4">
                    We're the architects of online growth.
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                    Get to know the story, values, and people that make Grow Media a trusted partner for brands worldwide.
                </p>
            </div>
        </div>
        <MissionSection />
        <TeamSection />
    </div>
  );
}
