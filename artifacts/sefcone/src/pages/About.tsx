import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, Shield, Target, Users } from "lucide-react";

export default function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="About Us | Sefcone Project Ltd" 
        description="Learn about Sefcone Project Ltd, Warri's leading security and CCTV installation experts."
      />

      {/* Hero */}
      <section className="relative py-24 bg-black border-b-4 border-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1a0000] to-black opacity-90 z-0"></div>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-display uppercase text-white mb-4 tracking-wide">
              About <span className="text-primary">Sefcone</span>
            </h1>
            <p className="text-xl text-gray-300 font-medium">
              The trusted standard for professional security solutions in Delta State.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="md:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-display uppercase mb-6 text-black tracking-wide">Our Story</h2>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                Founded with a mission to make professional security accessible to every Nigerian home and business, Sefcone Project Ltd has grown to become the defining name for CCTV and surveillance in Warri and the wider Delta region.
              </p>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                We observed a gap in the market: too many properties had poorly installed, low-quality cameras that failed when needed most. We set out to change that by combining premium equipment with rigorous installation standards.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, we secure hundreds of retail shops, corporate offices, and residential estates, providing peace of mind to our community.
              </p>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="md:w-1/2"
            >
              <div className="rounded-lg overflow-hidden shadow-2xl relative">
                <img src="/images/about-control-room.png" alt="Sefcone technicians at work" className="w-full h-auto object-cover" />
                <div className="absolute inset-0 border-4 border-black/10 rounded-lg pointer-events-none"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-white p-10 rounded-lg shadow-md border-t-4 border-primary"
            >
              <Target className="text-primary w-12 h-12 mb-6" />
              <h3 className="text-2xl font-display uppercase tracking-wide mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg">
                To deliver uncompromising security solutions through state-of-the-art surveillance technology and expert installation, ensuring the safety of lives and properties across Nigeria.
              </p>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ ...fadeInUp, visible: { ...fadeInUp.visible, transition: { delay: 0.2 } } }}
              className="bg-black p-10 rounded-lg shadow-md border-t-4 border-primary text-white"
            >
              <Shield className="text-primary w-12 h-12 mb-6" />
              <h3 className="text-2xl font-display uppercase tracking-wide mb-4 text-white">Our Vision</h3>
              <p className="text-gray-300 text-lg">
                To be the most trusted and reliable security infrastructure provider in West Africa, setting the benchmark for technical excellence and customer service.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "500+", label: "Projects Completed" },
              { num: "10+", label: "Years in Business" },
              { num: "100%", label: "Client Satisfaction" },
              { num: "24/7", label: "Active Support" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: i * 0.1 } }
                }}
              >
                <div className="text-5xl md:text-6xl font-display text-primary mb-2 tracking-wider">{stat.num}</div>
                <div className="text-sm uppercase tracking-widest font-bold text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wide mb-6">Let's Secure Your Future</h2>
          <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
            Partner with the experts who know Delta State. We are ready to design a security system that meets your exact needs.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 text-lg font-bold rounded-sm uppercase tracking-wider font-display">
            <Link href="/contact" data-testid="button-about-contact">Contact Our Team</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
