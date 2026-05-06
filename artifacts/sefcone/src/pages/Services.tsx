import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Services() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const services = [
    {
      id: "sales",
      title: "Security Camera Sales",
      desc: "We supply a wide range of high-definition professional security cameras tailored for various environments. We don't sell generic hardware; we source from trusted global manufacturers.",
      img: "/images/services-sales.png",
      benefits: [
        "High-definition IP Cameras",
        "Discreet Dome Cameras for indoor use",
        "Weather-proof Bullet Cameras",
        "PTZ (Pan-Tilt-Zoom) dynamic cameras",
        "NVR and DVR recording units"
      ]
    },
    {
      id: "installation",
      title: "CCTV System Installation",
      desc: "Our core expertise. We provide professional, neat, and highly effective installation services for homes, retail shops, corporate offices, and massive warehouses.",
      img: "/images/services-install.png",
      reverse: true,
      benefits: [
        "Concealed wiring and neat finishing",
        "Strategic camera placement for zero blind spots",
        "Network configuration for remote mobile viewing",
        "Post-installation testing and client training",
        "1-year installation warranty"
      ]
    },
    {
      id: "solutions",
      title: "Complete Security Solutions",
      desc: "For clients who need more than just cameras. We provide end-to-end security architecture design, implementation, and ongoing maintenance.",
      img: "/images/services-solutions.png",
      benefits: [
        "Comprehensive site security audit",
        "Custom surveillance architecture design",
        "Integration with access control systems",
        "Routine maintenance and health checks",
        "System upgrades and expansions"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Our Services | Sefcone Project Ltd" 
        description="Professional CCTV installation, camera sales, and complete security solutions in Warri, Delta State."
      />

      {/* Hero */}
      <section className="bg-black py-20 border-b-4 border-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <h1 className="text-5xl md:text-7xl font-display uppercase text-white mb-6 tracking-wide">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-gray-400 font-medium max-w-2xl mx-auto">
              Comprehensive surveillance solutions delivered with precision and professionalism.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 space-y-24">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className={`flex flex-col ${service.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              <div className="lg:w-1/2">
                <div className="rounded-lg overflow-hidden shadow-2xl relative">
                  <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none"></div>
                  <img src={service.img} alt={service.title} className="w-full h-[400px] object-cover" />
                </div>
              </div>
              
              <div className="lg:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-primary font-display text-5xl opacity-30 leading-none">0{index + 1}</span>
                  <h2 className="text-3xl md:text-4xl font-display uppercase tracking-wide text-black">{service.title}</h2>
                </div>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {service.desc}
                </p>
                
                <div className="mb-8">
                  <h4 className="font-bold text-black mb-4 uppercase tracking-wider text-sm">Key Benefits & Offerings:</h4>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-700">
                        <Check className="text-primary mt-1 shrink-0" size={18} />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button asChild className="bg-black hover:bg-primary text-white h-14 px-8 font-bold rounded-sm uppercase tracking-wider font-display text-lg transition-colors">
                  <Link href="/contact" data-testid={`button-service-quote-${service.id}`}>Get a Quote for this</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wide text-white mb-6">Need a custom solution?</h2>
          <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto">
            Not sure exactly what you need? We offer free site assessments to recommend the perfect setup.
          </p>
          <Button asChild size="lg" className="bg-black hover:bg-gray-900 text-white h-14 px-10 text-lg font-bold rounded-sm uppercase tracking-widest font-display shadow-xl">
            <Link href="/contact" data-testid="button-services-consultation">Request Assessment</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
