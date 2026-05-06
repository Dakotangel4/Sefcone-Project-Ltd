import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, Award, Star, Shield, Users } from "lucide-react";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Sefcone Project Ltd | CCTV Installation in Warri, Delta State" 
        description="Professional CCTV and security camera installation for homes, shops, and offices in Warri and Delta State. Your Security Is Our Priority."
      />

      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img 
            src="/images/hero-bg.png" 
            alt="Professional CCTV installation in Warri, Nigeria" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <div className="inline-block border border-primary/30 bg-primary/10 backdrop-blur-sm px-4 py-1.5 rounded text-primary font-bold tracking-wider text-sm mb-6 uppercase">
              Sefcone Project Ltd
            </div>
            <h1 className="text-5xl md:text-7xl font-display text-white mb-6 leading-[1.1] uppercase tracking-wide">
              Your Security Is <br/><span className="text-primary">Our Priority</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-medium leading-relaxed">
              Professional CCTV & Surveillance Solutions across Warri & Delta State. We protect your homes, businesses, and peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg h-14 px-8 font-bold rounded-sm uppercase tracking-wider font-display">
                <Link href="/contact" data-testid="button-hero-consultation">Book a Free Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black text-lg h-14 px-8 font-bold rounded-sm uppercase tracking-wider font-display bg-transparent">
                <Link href="/services" data-testid="button-hero-services">View Our Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-[#0A0A0A] py-8 border-t-4 border-primary">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center">
            <div className="flex items-center gap-3 text-white font-bold">
              <ShieldCheck className="text-primary" size={28} />
              <span>Licensed Professionals</span>
            </div>
            <div className="flex items-center gap-3 text-white font-bold">
              <Clock className="text-primary" size={28} />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-3 text-white font-bold">
              <Award className="text-primary" size={28} />
              <span>10+ Years Experience</span>
            </div>
            <div className="flex items-center gap-3 text-white font-bold">
              <Users className="text-primary" size={28} />
              <span>Trusted Experts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wide text-black mb-4">Our <span className="text-primary">Services</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive security solutions tailored for the unique needs of homes and businesses in Delta State.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Security Camera Sales",
                desc: "Top-tier IP, dome, and bullet cameras from trusted brands.",
                img: "/images/services-sales.png"
              },
              {
                title: "CCTV System Installation",
                desc: "Professional, neat, and reliable installation for any property.",
                img: "/images/services-install.png"
              },
              {
                title: "Complete Security Solutions",
                desc: "End-to-end design, supply, and maintenance of security networks.",
                img: "/images/services-solutions.png"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }
                }}
                className="bg-white rounded-md overflow-hidden shadow-lg border border-gray-100 group"
              >
                <div className="h-56 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.desc}</p>
                  <Link href="/services" className="text-primary font-bold uppercase tracking-wider text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="lg:w-1/2 relative"
            >
              <div className="absolute -inset-4 border-2 border-primary/20 rounded-lg transform -translate-x-2 -translate-y-2"></div>
              <img 
                src="/images/about-control-room.png" 
                alt="Sefcone Control Room" 
                className="w-full rounded-lg shadow-xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-lg shadow-xl z-20 hidden md:block">
                <div className="text-4xl font-display font-bold">10+</div>
                <div className="text-sm font-bold tracking-wider uppercase">Years Securing<br/>Warri</div>
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="lg:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wide text-black mb-6">About <span className="text-primary">Sefcone</span></h2>
              <p className="text-gray-600 mb-6 text-lg">
                We are the go-to name for CCTV and camera installation across the Delta region. Built on trust, driven by technology.
              </p>
              <p className="text-gray-600 mb-8">
                At Sefcone Project Ltd, we don't just install cameras; we build a fortress around your peace of mind. Our team of Nigerian security professionals understands the local landscape and delivers robust, tamper-proof surveillance solutions.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 font-medium text-gray-800">
                  <Shield className="text-primary" size={20} /> Premium Equipment
                </li>
                <li className="flex items-center gap-3 font-medium text-gray-800">
                  <Shield className="text-primary" size={20} /> Expert Installation
                </li>
                <li className="flex items-center gap-3 font-medium text-gray-800">
                  <Shield className="text-primary" size={20} /> Swift Maintenance
                </li>
              </ul>
              
              <Button asChild className="bg-black hover:bg-gray-800 text-white font-bold rounded-sm h-12 px-8 uppercase tracking-wider font-display text-lg">
                <Link href="/about" data-testid="button-home-about">Read Our Story</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wide mb-4">Trusted by <span className="text-primary">Locals</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Don't just take our word for it. Hear from business owners and residents we've secured.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Emeka Okafor",
                role: "Retail Store Owner, Effurun",
                text: "Sefcone completely overhauled my shop's security. The camera clarity is amazing, and I can monitor my store right from my phone. Highly professional."
              },
              {
                name: "Blessing Adeyemi",
                role: "Homeowner, Warri",
                text: "The installation was neat—no messy wires anywhere. The technicians were respectful and finished exactly when they promised. Worth every naira."
              },
              {
                name: "Chief Tunde Bakare",
                role: "Corporate Office Director",
                text: "We needed a comprehensive solution for a 3-story office building. Sefcone delivered flawlessly from planning to execution. A solid team."
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }
                }}
                className="bg-[#111] p-8 border-l-4 border-primary rounded-r-md"
              >
                <div className="flex text-primary mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <span className="text-sm text-gray-500">{testimonial.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-wide text-white mb-6">Ready to Secure Your Property?</h2>
            <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto">
              Get a professional assessment and a customized quote for your home or business today.
            </p>
            <Button asChild size="lg" className="bg-black hover:bg-gray-900 text-white h-16 px-10 text-xl font-bold rounded-sm uppercase tracking-widest font-display shadow-2xl">
              <Link href="/contact" data-testid="button-home-cta-final">Get a Free Quote Now</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
