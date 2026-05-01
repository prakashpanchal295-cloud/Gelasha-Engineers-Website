import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { 
  ChevronRight, 
  Settings, 
  ShieldCheck, 
  Clock, 
  Wrench, 
  Users, 
  Factory, 
  MapPin, 
  Phone, 
  Mail, 
  Menu, 
  X,
  Droplet,
  Fuel,
  Flame,
  Construction
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// --- Data ---

const PRODUCTS = [
  {
    title: "Fuel Injection Gear Pump",
    description: "High-precision gear pumps designed for critical fuel injection systems. Ensures consistent flow and pressure under demanding conditions.",
    image: "/product-gear-pump.png",
  },
  {
    title: "Rotary Gear Pump",
    description: "Rugged cast iron and steel construction. Ideal for transferring viscous liquids with high volumetric efficiency.",
    image: "/product-gear-pump.png",
  },
  {
    title: "SS Rotary Gear Pump",
    description: "Stainless steel construction for superior corrosion resistance. Perfect for chemical and food processing applications.",
    image: "/product-gear-pump.png",
  },
  {
    title: "Oil Circulation & Mono Block Pump",
    description: "Compact mono block design for efficient oil circulation in heavy machinery and lubrication systems.",
    image: "/product-oil-pump.png",
  },
  {
    title: "Hydraulic Cylinder Sealing & Forming",
    description: "Precision-machined hydraulic components ensuring leak-free performance in high-pressure environments.",
    image: "/product-hydraulic.png",
  },
  {
    title: "Oil Burner Pump",
    description: "Reliable oil delivery for industrial heating systems. Built to withstand continuous operation.",
    image: "/product-oil-pump.png",
  },
  {
    title: "Oil & Gas Burner Spares",
    description: "Comprehensive range of precision-manufactured spare parts for industrial burner systems.",
    image: "/product-oil-pump.png",
  },
  {
    title: "Bitumen Pump",
    description: "Heavy-duty pumps specifically engineered to handle high-temperature, highly viscous bitumen.",
    image: "/texture-metal.png",
  }
];

const CAPABILITIES = [
  { icon: ShieldCheck, title: "MSME Certified", description: "Government recognized manufacturer adhering to strict industrial standards." },
  { icon: Wrench, title: "In-House Testing", description: "Every unit undergoes rigorous performance testing in our dedicated facility." },
  { icon: Settings, title: "Precision Manufacturing", description: "Built with standard instruments to exacting tolerances." },
  { icon: Clock, title: "On-Time Delivery", description: "Streamlined production processes ensuring reliable supply chains." },
  { icon: Users, title: "Expert Staff", description: "A team of seasoned engineers and quality control specialists." },
  { icon: Factory, title: "20+ Years Heritage", description: "Established in 2005, serving the industry with unwavering reliability." },
];

const INDUSTRIES = [
  { icon: Fuel, title: "Oil & Gas" },
  { icon: Flame, title: "Heating Systems" },
  { icon: Droplet, title: "Hydraulics" },
  { icon: Construction, title: "Construction" },
  { icon: Factory, title: "Manufacturing" }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Capabilities", href: "#capabilities" },
    { name: "Products", href: "#products" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 z-50">
          <img 
            src="https://gelashaengineers.com/Admin/website/thump_1628926878.png" 
            alt="Gelasha Engineers Logo" 
            className="h-10 md:h-12 bg-white rounded p-1"
          />
          <div>
            <h1 className={`font-display font-bold text-lg md:text-xl leading-tight tracking-wider ${isScrolled ? 'text-foreground' : 'text-white'}`}>GELASHA</h1>
            <p className={`text-[10px] tracking-widest font-semibold uppercase ${isScrolled ? 'text-primary' : 'text-primary'}`}>Engineers</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-primary ${
                isScrolled ? "text-foreground" : "text-white/90"
              }`}
            >
              {link.name}
            </a>
          ))}
          <Button asChild variant={isScrolled ? "default" : "secondary"} className="rounded-none font-bold uppercase tracking-wider">
            <a href="#contact">Request Quote</a>
          </Button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? "text-foreground" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-foreground" : "text-white"} />
          )}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full h-screen bg-background flex flex-col items-center justify-center gap-8 z-40"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold tracking-widest uppercase text-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <Button asChild size="lg" className="rounded-none mt-4">
                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</a>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-zinc-950">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-bg.png" 
          alt="Industrial manufacturing floor" 
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="text-primary border-primary mb-6 rounded-none px-3 py-1 font-mono tracking-widest bg-primary/10">
              ESTABLISHED 2005 • AHMEDABAD
            </Badge>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] mb-6"
          >
            PRECISION <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-600">ENGINEERED</span> <br/>
            FOR INDUSTRY.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-zinc-300 mb-8 max-w-2xl leading-relaxed"
          >
            Manufacturer and supplier of mission-critical pump equipment under the KRISTEC brand. Solid, reliable, and structurally confident solutions for serious industrial applications.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" className="rounded-none font-bold tracking-wider h-14 px-8" asChild>
              <a href="#products">Explore Products <ChevronRight className="ml-2 h-5 w-5" /></a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-none font-bold tracking-wider h-14 px-8 border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800" asChild>
              <a href="#contact">Contact Engineering</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const HeritageSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-mono tracking-widest text-sm font-semibold mb-3">OUR HERITAGE</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">20 YEARS OF <br/>MANUFACTURING EXCELLENCE.</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Founded in 2005 in Ahmedabad, Gujarat, Gelasha Engineers has grown into a premier precision industrial manufacturer. We don't just assemble; we engineer. Our workshop produces heavy-duty pump equipment that powers critical infrastructure across the country.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We operate under the trusted <strong className="text-foreground">KRISTEC</strong> brand, serving as a manufacturer, retailer, wholesaler, distributor, and exporter. When procurement engineers need structural confidence and exact tolerances, they turn to Gelasha.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-2 border-primary pl-4">
                <p className="text-4xl font-display font-bold text-foreground">20+</p>
                <p className="text-sm font-mono text-muted-foreground mt-1">YEARS EXP.</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-4xl font-display font-bold text-foreground">ISO</p>
                <p className="text-sm font-mono text-muted-foreground mt-1">MSME CERTIFIED</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px] border border-border p-2 bg-card"
          >
            <div className="absolute inset-0 bg-[url('/texture-metal.png')] bg-cover bg-center opacity-20 mix-blend-multiply"></div>
            <img 
              src="/product-gear-pump.png" 
              alt="Precision Engineering" 
              className="w-full h-full object-cover grayscale-[20%] contrast-125"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur border border-border p-6 shadow-xl">
              <p className="font-display font-bold text-lg mb-2">The KRISTEC Guarantee</p>
              <p className="text-sm text-muted-foreground">Every pump is tested in our in-house facility before dispatch, ensuring absolute reliability on the factory floor.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CapabilitiesSection = () => {
  return (
    <section id="capabilities" className="py-24 bg-zinc-50 dark:bg-zinc-900/50 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-mono tracking-widest text-sm font-semibold mb-3">CAPABILITIES</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">BUILT TO EXACTING STANDARDS.</h3>
          <p className="text-muted-foreground">Our operations are designed to deliver uncompromising quality, from raw material selection to final performance testing.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="h-full rounded-none border-border bg-card hover:border-primary transition-colors group">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                    <cap.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <CardTitle className="font-display tracking-wide">{cap.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{cap.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductsSection = () => {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-mono tracking-widest text-sm font-semibold mb-3">OUR PORTFOLIO</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground">INDUSTRIAL PUMP SOLUTIONS.</h3>
          </div>
          <Button variant="outline" className="rounded-none font-bold tracking-wider shrink-0" asChild>
            <a href="#contact">Download Full Catalog</a>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative bg-card border border-border hover:border-primary transition-all overflow-hidden flex flex-col h-full"
            >
              <div className="aspect-[4/3] bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative border-b border-border">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <Badge className="rounded-none bg-background text-foreground border-border font-mono text-[10px] tracking-widest">KRISTEC</Badge>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="font-display font-bold text-lg mb-2 line-clamp-2">{product.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{product.description}</p>
                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-primary">HEAVY DUTY</span>
                  <Button variant="ghost" size="sm" className="rounded-none h-8 w-8 p-0" asChild>
                     <a href="#contact"><ChevronRight className="h-4 w-4" /></a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IndustriesSection = () => {
  return (
    <section className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/texture-metal.png')] bg-cover opacity-10"></div>
      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <h2 className="text-primary font-mono tracking-widest text-sm font-semibold mb-3">APPLICATIONS</h2>
        <h3 className="text-3xl md:text-5xl font-display font-bold mb-12">POWERING CRITICAL SECTORS.</h3>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {INDUSTRIES.map((ind, idx) => (
            <motion.div
              key={ind.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-6 py-4"
            >
              <ind.icon className="h-5 w-5 text-primary" />
              <span className="font-display tracking-wider font-semibold text-zinc-200">{ind.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-primary font-mono tracking-widest text-sm font-semibold mb-3">GET IN TOUCH</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">CONTACT ENGINEERING & SALES.</h3>
            <p className="text-muted-foreground mb-10 max-w-md">
              Ready to discuss your industrial requirements? Our technical team is available to provide detailed specifications, quotes, and custom solutions.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-card border border-border flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-bold mb-1">Corporate Office & Workshop</h4>
                  <p className="text-muted-foreground text-sm">Ahmedabad, Gujarat, India</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-card border border-border flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-bold mb-1">Direct Phone</h4>
                  <a href="tel:+919426368358" className="text-muted-foreground text-sm hover:text-primary transition-colors">+91-9426368358</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-card border border-border flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-bold mb-1">Email Inquiries</h4>
                  <a href="mailto:info@gelashaengineers.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">info@gelashaengineers.com</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border p-8 md:p-10">
            <h4 className="font-display font-bold text-2xl mb-6">Request a Quote</h4>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold font-mono text-muted-foreground">NAME</label>
                  <input type="text" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold font-mono text-muted-foreground">COMPANY</label>
                  <input type="text" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary" placeholder="Acme Industries" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold font-mono text-muted-foreground">EMAIL</label>
                  <input type="email" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold font-mono text-muted-foreground">PHONE</label>
                  <input type="tel" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary" placeholder="+91 00000 00000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold font-mono text-muted-foreground">REQUIREMENT DETAILS</label>
                <textarea className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary min-h-[120px]" placeholder="Specify pump model, quantity, or application..."></textarea>
              </div>
              <Button type="submit" size="lg" className="w-full rounded-none font-bold tracking-widest mt-4">
                SUBMIT INQUIRY
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-12 border-t border-zinc-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
             <img 
              src="https://gelashaengineers.com/Admin/website/thump_1628926878.png" 
              alt="Gelasha Engineers Logo" 
              className="h-8 bg-white rounded p-1"
            />
            <div>
              <p className="font-display font-bold text-white tracking-widest">GELASHA ENGINEERS</p>
              <p className="text-xs font-mono text-zinc-500">EST. 2005</p>
            </div>
          </div>
          
          <div className="text-sm text-center md:text-right font-mono">
            <p>&copy; {new Date().getFullYear()} Gelasha Engineers. All rights reserved.</p>
            <p className="text-zinc-600 mt-1">Manufacturer • Retailer • Exporter</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HeritageSection />
        <CapabilitiesSection />
        <ProductsSection />
        <IndustriesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
