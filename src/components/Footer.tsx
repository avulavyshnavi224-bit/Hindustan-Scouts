import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { NAV_LINKS, ORGANIZATION_DETAILS } from "@/constants";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Info Col */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-xl">H</span>
            </div>
            <span className="font-bold text-lg leading-tight text-white">
              Hindustan Scouts & Guides
            </span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            Developing youth through scouting, leadership training, discipline, 
            community service, camps, and life skills since 1928.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
              <Instagram className="w-5 h-5" />
            </Link>
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
              <Youtube className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Links Col */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-white text-accent">Quick Links</h4>
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href} 
                  className="text-slate-300 hover:text-accent transition-colors text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Col */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-white text-accent">Contact Us</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <span className="text-slate-300 text-sm">{ORGANIZATION_DETAILS.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-accent shrink-0" />
              <span className="text-slate-300 text-sm">{ORGANIZATION_DETAILS.phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-accent shrink-0" />
              <span className="text-slate-300 text-sm">{ORGANIZATION_DETAILS.email}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter / Activity */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-white text-accent">Our Motto</h4>
          <p className="italic text-slate-300 text-sm border-l-2 border-accent pl-4">
            "Duty to God, Duty to Nation, Duty to Self"
          </p>
          <div className="mt-8">
            <p className="text-sm font-bold text-white mb-2">Join our mission</p>
            <p className="text-xs text-slate-400">Become a volunteer or register your school today.</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
        <p>© 2024 Hindustan Scouts & Guides Association. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
