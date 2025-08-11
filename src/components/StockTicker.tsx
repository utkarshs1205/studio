import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown } from "lucide-react";

const stockData = [
    { name: 'NIFTY BANK', price: '55,510.75', change: '+0.91%', positive: true },
    { name: 'BAJFINANCE', price: '8,777.80', change: '+0.92%', positive: true },
    { name: 'BHARTIARTL', price: '1,857.40', change: '-0.06%', positive: false },
    { name: 'HDFCBANK', price: '1,995.60', change: '+1.10%', positive: true },
    { name: 'HINDUNILVR', price: '2,518.40', change: '+0.79%', positive: true },
    { name: 'INDIGO', price: '5,878.50', change: '+1.89%', positive: true },
    { name: 'ITC', price: '452.40', change: '+1.25%', positive: true },
    { name: 'RELIANCE', price: '2,950.10', change: '-0.25%', positive: false },
    { name: 'TCS', price: '4,010.20', change: '+0.50%', positive: true },
    { name: 'INFY', price: '1,650.75', change: '+0.15%', positive: true },
];

const StockItem = ({ name, price, change, positive }: { name: string, price: string, change: string, positive: boolean }) => (
    <div className="flex items-center gap-4 text-sm mx-4 flex-shrink-0">
        <span className="font-semibold text-background">{name}</span>
        <span className="text-gray-200">{price}</span>
        <div className={cn("flex items-center gap-1", positive ? "text-green-500" : "text-red-500")}>
            {positive ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
            <span>{change}</span>
        </div>
    </div>
);


export function StockTicker() {
  const extendedStockData = [...stockData, ...stockData];

  return (
    <div className="relative w-full overflow-hidden bg-gray-900 py-2 border-b border-border">
        <div className="flex animate-scroll">
            {extendedStockData.map((stock, index) => (
                <StockItem key={index} {...stock} />
            ))}
        </div>
    </div>
  );
}
