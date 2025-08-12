import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import { navItems } from "@/lib/data";
import type { NavItem } from "@/lib/types";

export function Footer() {
  return (
    <footer className="bg-background text-secondary-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center">
               <span className="font-bold text-lg">Grow Media</span>
            </Link>
            <p className="text-muted-foreground">We blend creativity with strategy to elevate your social media presence.</p>
            <div className="flex space-x-4">
              <Link href="https://www.instagram.com/grow.media.co" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Instagram className="h-6 w-6" /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.map((item: NavItem) => (
                <li key={item.title}>
                  <Link href={`/${item.href}`} className="text-muted-foreground hover:text-primary">{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="mailto:nitinkumarjf5249@gmail.com" className="hover:text-primary">nitinkumarjf5249@gmail.com</a></li>
              <li><a href="tel:+918957215669" className="hover:text-primary">+91 89572 15669</a></li>
              <li><a href="https://wa.me/+918957215669" className="hover:text-primary" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Grow Media. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
