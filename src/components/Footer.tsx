import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BotMessageSquare, Linkedin, Twitter, Instagram } from "lucide-react";
import { navItems } from "@/lib/data";
import type { NavItem } from "@/lib/types";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
              <BotMessageSquare className="h-7 w-7 text-accent" />
              <span>Grow Media</span>
            </Link>
            <p className="text-muted-foreground">We blend creativity with strategy to elevate your social media presence.</p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-accent"><Linkedin className="h-6 w-6" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-accent"><Twitter className="h-6 w-6" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-accent"><Instagram className="h-6 w-6" /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.map((item: NavItem) => (
                <li key={item.title}>
                  <Link href={`/${item.href}`} className="text-muted-foreground hover:text-accent">{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-primary mb-4">Contact Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="mailto:hello@growmedia.com" className="hover:text-accent">hello@growmedia.com</a></li>
              <li><a href="tel:+1234567890" className="hover:text-accent">+1 (234) 567-890</a></li>
              <li>123 Growth Lane, Digital City</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-primary mb-4">Join Our Newsletter</h3>
            <p className="text-muted-foreground mb-4">Get the latest tips and insights on social media marketing.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Your email" className="bg-background" />
              <Button type="submit" className="bg-accent hover:bg-accent/90">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Grow Media. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
