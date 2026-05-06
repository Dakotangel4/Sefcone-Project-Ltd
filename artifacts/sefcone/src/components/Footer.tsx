import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-16 pb-8 border-t border-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col items-start mb-4">
              <span className="font-display text-primary text-4xl leading-none">SEFCONE</span>
              <span className="font-sans text-white text-[0.7rem] font-bold tracking-widest leading-none">PROJECT LTD</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Your Security Is Our Priority. Professional CCTV & Surveillance Solutions across Warri & Delta State.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors" data-testid="link-social-facebook">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors" data-testid="link-social-instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors" data-testid="link-social-twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors" data-testid="link-social-linkedin">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          
          <div className="col-span-1">
            <h4 className="font-display text-xl mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-primary transition-colors text-sm font-medium" data-testid="link-footer-home">Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-primary transition-colors text-sm font-medium" data-testid="link-footer-about">About Us</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors text-sm font-medium" data-testid="link-footer-services">Services</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-primary transition-colors text-sm font-medium" data-testid="link-footer-contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h4 className="font-display text-xl mb-6 tracking-wide">Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors text-sm font-medium" data-testid="link-footer-service-sales">Security Camera Sales</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors text-sm font-medium" data-testid="link-footer-service-install">CCTV System Installation</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors text-sm font-medium" data-testid="link-footer-service-solutions">Complete Security Solutions</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors text-sm font-medium" data-testid="link-footer-service-maintenance">Maintenance & Support</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h4 className="font-display text-xl mb-6 tracking-wide">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="text-primary shrink-0 mt-0.5" size={18} />
                <span>Warri, Delta State, Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="text-primary shrink-0" size={18} />
                <span>+234 703 131 4689</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="text-primary shrink-0" size={18} />
                <span>info@sefcone.com</span>
              </li>
            </ul>
            <div className="mt-6">
              <a 
                href="https://wa.me/2347031314689" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded font-bold text-sm transition-colors"
                data-testid="link-footer-whatsapp"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
          
        </div>
        
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; 2025 Sefcone Project Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
