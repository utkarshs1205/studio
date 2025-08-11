import { cn } from "@/lib/utils";
import { TrendingUp } from "lucide-react";

const services = [
    { name: 'Social Media Management' },
    { name: 'Content Creation' },
    { name: 'Ads Management' },
];

const ServiceItem = ({ name }: { name: string }) => (
    <div className="flex items-center gap-2 text-sm mx-4 flex-shrink-0">
        <TrendingUp size={16} className="text-green-400" />
        <span className="font-semibold text-background">{name}</span>
    </div>
);


export function StockTicker() {
  const extendedServices = [...services, ...services, ...services, ...services];

  return (
    <div className="relative w-full overflow-hidden bg-gray-900 py-2 border-b border-border">
        <div className="flex animate-scroll">
            {extendedServices.map((service, index) => (
                <ServiceItem key={index} {...service} />
            ))}
        </div>
    </div>
  );
}
