import Image from "next/image";
import { caseStudies } from "@/lib/data";
import type { CaseStudy } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Case Studies',
    description: 'Discover how Grow Media has helped businesses like yours achieve remarkable results.',
};

export default function CaseStudiesPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight mb-4">
            Proven Results
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            See how our tailored strategies have driven real growth and success for our clients.
          </p>
        </div>
        <div className="space-y-16">
          {caseStudies.map((study: CaseStudy, index: number) => (
            <Card key={study.client} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <div className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 !== 0 ? 'md:grid-flow-col-dense' : ''}`}>
                  <div className={`relative h-80 md:h-full ${index % 2 !== 0 ? 'md:col-start-2' : ''}`}>
                    <Image src={study.imageUrl} alt={study.client} layout="fill" objectFit="cover" data-ai-hint="business analytics" />
                  </div>
                  <div className={`p-8 md:p-12 ${index % 2 !== 0 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                    <Badge variant="secondary" className="mb-4">{study.client}</Badge>
                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-3">The Challenge</h3>
                      <p className="text-muted-foreground mb-6">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-3">Our Strategy</h3>
                      <p className="text-muted-foreground mb-6">{study.strategy}</p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-3">The Results</h3>
                      <div className="flex items-start gap-2 text-accent">
                        <CheckCircle className="h-5 w-5 mt-1 shrink-0" />
                        <p className="text-muted-foreground font-semibold">{study.results}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
