import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-warm-50 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h3 className="text-2xl font-display font-bold mb-8 text-accent">About Us</h3>
            <p className="text-warm-50/60 leading-relaxed mb-8">
              I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur.
              We are the champions! We are the most amazing theme of all time, yeah.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-display font-bold mb-8 text-accent">Why we are special?</h3>
            <ul className="space-y-4 text-warm-50/60">
              {["Our magical recipe.", "We care about environment.", "Trusted by hundreds.", "Social media loves us!", "Easy to create list."].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <span className="text-accent">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-display font-bold mb-8 text-accent">Opening Hours</h3>
            <ul className="space-y-4 text-warm-50/60">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Monday - Friday</span>
                <span>10AM - 9PM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Thursday - Friday</span>
                <span>10AM - 10PM</span>
              </li>
              <li className="flex justify-between">
                <span>Weekends</span>
                <span>10AM - 11PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-display font-bold mb-8 text-accent">Contact Details</h3>
            <ul className="space-y-6 text-warm-50/60">
              <li className="flex items-start space-x-4">
                <MapPin className="text-accent shrink-0" size={20} />
                <span>Manchester Road 123-78B, Silictown 7854MD, Great Country</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="text-accent shrink-0" size={20} />
                <span>+46 123 456 789</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="text-accent shrink-0" size={20} />
                <span>hello@sitename.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 text-center text-warm-50/30 text-sm">
          <p>© 2026 Family Bakery. All rights reserved. Designed with passion.</p>
        </div>
      </div>
    </footer>
  );
}
