import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/95 backdrop-blur-md shadow-md py-3" : "bg-black py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start" data-testid="link-home-logo">
          <span className="font-display text-primary text-3xl leading-none">SEFCONE</span>
          <span className="font-sans text-white text-[0.6rem] font-bold tracking-widest leading-none">PROJECT LTD</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-primary ${
                location === link.href ? "text-primary" : "text-white"
              }`}
              data-testid={`link-nav-${link.label.toLowerCase().replace(' ', '-')}`}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold rounded-sm uppercase tracking-wider font-display text-lg px-6">
            <Link href="/contact" data-testid="button-nav-quote">Get Quote</Link>
          </Button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black border-t border-gray-800 shadow-xl flex flex-col p-4">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`p-4 font-semibold border-b border-gray-800 transition-colors ${
                location === link.href ? "text-primary" : "text-white"
              }`}
              data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(' ', '-')}`}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="mt-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-sm w-full font-display text-lg uppercase tracking-wider">
            <Link href="/contact" data-testid="button-mobile-nav-quote">Get Quote</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
