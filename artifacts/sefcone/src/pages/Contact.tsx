import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSubmitContact } from "@workspace/api-client-react";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters")
});

export default function Contact() {
  const { toast } = useToast();
  const submitContact = useSubmitContact();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: ""
    }
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    submitContact.mutate({ data: values }, {
      onSuccess: () => {
        toast({
          title: "Message Sent Successfully",
          description: "Thank you for contacting Sefcone. We will get back to you shortly.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to send message. Please try again or use WhatsApp.",
        });
      }
    });
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Contact Us | Sefcone Project Ltd" 
        description="Get in touch with Sefcone for a free security consultation or CCTV installation quote in Warri."
      />

      {/* Hero */}
      <section className="bg-black py-16 border-b-4 border-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display uppercase text-white mb-4 tracking-wide">
            Contact <span className="text-primary">Us</span>
          </h1>
          <p className="text-gray-400 font-medium">Ready to secure your property? Reach out today.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              <h2 className="text-3xl font-display uppercase tracking-wide mb-8">Get In Touch</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black rounded flex items-center justify-center shrink-0">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-sm tracking-wider mb-1">Phone</h4>
                    <p className="text-gray-600">+234 703 131 4689</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black rounded flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-sm tracking-wider mb-1">Office Location</h4>
                    <p className="text-gray-600">Warri, Delta State, Nigeria</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black rounded flex items-center justify-center shrink-0">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-sm tracking-wider mb-1">Email</h4>
                    <p className="text-gray-600">info@sefcone.com</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black rounded flex items-center justify-center shrink-0">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-sm tracking-wider mb-1">Business Hours</h4>
                    <p className="text-gray-600">Mon - Sat: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#25D366]/10 border border-[#25D366]/30 p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-black">
                  <MessageCircle className="text-[#25D366]" /> Fast Response via WhatsApp
                </h3>
                <p className="text-gray-600 mb-4 text-sm">Need immediate assistance? Chat directly with our team.</p>
                <a 
                  href="https://wa.me/2347031314689" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full bg-[#25D366] hover:bg-[#20bd5a] text-white h-12 rounded font-bold uppercase tracking-wider text-sm transition-colors"
                  data-testid="button-contact-whatsapp"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="bg-white p-8 rounded-lg shadow-xl border border-gray-100"
            >
              <h2 className="text-2xl font-display uppercase tracking-wide mb-6 text-black">Send a Message</h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-wider text-gray-500">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="h-12 bg-gray-50 border-gray-200 focus-visible:ring-primary" {...field} data-testid="input-contact-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold tracking-wider text-gray-500">Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" className="h-12 bg-gray-50 border-gray-200 focus-visible:ring-primary" {...field} data-testid="input-contact-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold tracking-wider text-gray-500">Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="0800 000 0000" className="h-12 bg-gray-50 border-gray-200 focus-visible:ring-primary" {...field} data-testid="input-contact-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-wider text-gray-500">Service Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 bg-gray-50 border-gray-200 focus:ring-primary" data-testid="select-contact-service">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="installation">CCTV Installation</SelectItem>
                            <SelectItem value="sales">Camera Sales</SelectItem>
                            <SelectItem value="maintenance">Maintenance</SelectItem>
                            <SelectItem value="consultation">General Consultation</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-wider text-gray-500">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your security needs..." 
                            className="min-h-[120px] bg-gray-50 border-gray-200 focus-visible:ring-primary resize-none" 
                            {...field} 
                            data-testid="input-contact-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full h-14 bg-black hover:bg-primary text-white font-display text-xl uppercase tracking-wider transition-colors"
                    disabled={submitContact.isPending}
                    data-testid="button-submit-contact"
                  >
                    {submitContact.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Map (Iframe placeholder for general Warri area) */}
      <section className="h-[400px] w-full bg-gray-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127110.15812975971!2d5.67069174163908!3d5.525895747683935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1041ad7700df23bb%3A0xc3cf4bb9b3e1cd08!2sWarri%2C%20Delta!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Sefcone Warri Map"
        ></iframe>
      </section>
    </div>
  );
}
