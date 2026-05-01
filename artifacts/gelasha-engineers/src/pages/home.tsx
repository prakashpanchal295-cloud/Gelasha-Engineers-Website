import React, { useEffect, useState } from "react";
import logoImg from "@assets/ge1_1777624195427.png";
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
  Construction,
  CheckCircle2,
  Star,
  MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// --- Data ---

interface ProductSpec {
  label: string;
  key: string;
  options: string[];
}
interface Product {
  title: string;
  model: string;
  category: string;
  description: string;
  image: string;
  specs: ProductSpec[];
  inStock: boolean;
  rating: number;
}

const PRODUCTS: Product[] = [
  {
    title: "Fuel Injection Gear Pump",
    model: "KFIG [T]",
    category: "FUEL INJECTION GEAR PUMP  •  KRISTEC (KFIG)",
    description: "Gelasha Engineers is one of the leading Fuel Injection Gear Pump manufacturers in Ahmedabad, manufacturing high-quality KRISTEC Brand Pumps. Our pumps are widely used in boilers and oil burners in the industrial sector, known for reliable performance and compliance with international standards. We manufacture some of the best fuel pumps in India, designed for continuous duty and trouble-free operation.",
    image: "https://res.cloudinary.com/dtfirhttm/image/upload/v1772449861/KFIG_1_w3ood6.jpg",
    specs: [
      { label: "LPH", key: "lph", options: ["150", "300", "450", "600", "1000", "1500", "2000", "2500"] },
      { label: "DIRECTION", key: "direction", options: ["CLOCK-WISE [L]", "ANTI CLOCK-WISE [R]"] },
      { label: "ASSEMBLY", key: "assembly", options: ["MOTOR + UNIT SET", "ONLY MOTOR"] },
    ],
    inStock: true,
    rating: 4,
  },
  {
    title: "Rotary Gear Pump",
    model: "KRGP",
    category: "ROTARY GEAR PUMP  •  KRISTEC (KRGP)",
    description: "We offer superior quality KRISTEC Rotary Gear Pumps designed for the Indian industrial sector and manufactured as per international standards. These pumps provide consistent flow rates and are ideal for viscous fluid transfer in oil, chemical, and food processing industries.",
    image: "https://res.cloudinary.com/dtfirhttm/image/upload/v1772194245/MODE_KRGP_1_vgws3f.jpg",
    specs: [
      { label: "CAPACITY (LPH)", key: "capacity", options: ["25", "50", "100", "200", "300", "500", "1000", "2000"] },
      { label: "DIRECTION", key: "direction", options: ["CLOCK-WISE [L]", "ANTI CLOCK-WISE [R]"] },
      { label: "ASSEMBLY", key: "assembly", options: ["MOTOR + UNIT SET", "ONLY PUMP"] },
    ],
    inStock: true,
    rating: 4,
  },
  {
    title: "S.S Rotary Gear Pump",
    model: "KSSRG",
    category: "SS ROTARY GEAR PUMP  •  KRISTEC (KSSRG)",
    description: "The KRISTEC SS Rotary Gear Pump is manufactured from premium stainless steel for superior corrosion resistance. Ideal for food-grade, pharmaceutical, and chemical applications requiring hygienic construction and smooth, pulse-free flow. Ensures smooth operation, durability, and high efficiency.",
    image: "https://res.cloudinary.com/dtfirhttm/image/upload/v1772257037/S.S_ROTARY_GEAR_PUMP_05_hlpcfy.jpg",
    specs: [
      { label: "CAPACITY (LPM)", key: "capacity", options: ["50", "100", "200", "500", "1000"] },
      { label: "DIRECTION", key: "direction", options: ["CLOCK-WISE [L]", "ANTI CLOCK-WISE [R]"] },
      { label: "MATERIAL", key: "material", options: ["SS 304", "SS 316"] },
    ],
    inStock: true,
    rating: 5,
  },
  {
    title: "Oil Circulation & Mono Block Pump",
    model: "KSGHP",
    category: "OIL CIRCULATION PUMP  •  KRISTEC (KSGHP)",
    description: "Gelasha Engineers offers the KRISTEC Brand Gear Pump – Model KSGHP, specially designed for lubrication and oil transfer applications. The mono block design integrates motor and pump for compact installation and reduced maintenance. Widely used in machine tools, compressors, and industrial lubrication systems.",
    image: "https://res.cloudinary.com/dtfirhttm/image/upload/v1772194212/OIL_CIRCULATION_PUMP_1_rj1tue.jpg",
    specs: [
      { label: "MOTOR POWER", key: "power", options: ["1/4 HP", "1/2 HP", "1 HP", "2 HP", "3 HP", "5 HP"] },
      { label: "PHASE", key: "phase", options: ["Single Phase", "Three Phase"] },
      { label: "TANK CAPACITY", key: "tank", options: ["20 LTR", "40 LTR", "60 LTR", "100 LTR"] },
    ],
    inStock: true,
    rating: 4,
  },
  {
    title: "Hydraulic Cylinder Sealing & Forming",
    model: "HC SERIES",
    category: "HYDRAULIC CYLINDER  •  KRISTEC",
    description: "Gelasha Engineers is well known in Ahmedabad for high-quality Hydraulic Cylinders designed for precision, durability, and heavy-duty industrial performance. We also provide complete sealing and forming services for hydraulic cylinders, ensuring leak-free and reliable operation in demanding industrial environments.",
    image: "https://res.cloudinary.com/dtfirhttm/image/upload/v1772194147/HYDRAULIC_CYLINDER_SEALING_FORMONG_1_wkzdrc.jpg",
    specs: [
      { label: "BORE SIZE", key: "bore", options: ["50mm", "63mm", "80mm", "100mm", "125mm", "160mm"] },
      { label: "STROKE LENGTH", key: "stroke", options: ["100mm", "200mm", "300mm", "500mm", "Custom"] },
      { label: "TYPE", key: "type", options: ["Single Acting", "Double Acting"] },
    ],
    inStock: true,
    rating: 4,
  },
  {
    title: "Oil Burner Pump",
    model: "SUNTEC / RBL / DENFORS",
    category: "OIL BURNER PUMP  •  MULTI-BRAND",
    description: "Gelasha Engineers is a trusted supplier and service center for Burner Pumps & Boiler Pumps in Ahmedabad. We deal in all leading brands including SUNTEC, RBL, DENFORS, and TUSACO, providing satisfactory repair, overhaul, and replacement services with over 20 years of experience.",
    image: "https://res.cloudinary.com/dtfirhttm/image/upload/v1772194311/SUNTEC_PUMP_q5ozg4.jpg",
    specs: [
      { label: "BRAND", key: "brand", options: ["SUNTEC", "RBL", "DENFORS", "TUSACO"] },
      { label: "FLOW RATE", key: "flow", options: ["45 LPH", "70 LPH", "100 LPH", "145 LPH", "200 LPH"] },
      { label: "SERVICE", key: "service", options: ["New Supply", "Repair & Overhaul"] },
    ],
    inStock: true,
    rating: 5,
  },
  {
    title: "Oil & Gas Burner Spares",
    model: "OB SPARES",
    category: "OIL & GAS BURNER SPARE  •  MULTI-BRAND",
    description: "We supply and service complete Oil & Gas Burner assemblies with high-quality spare components. Our range covers nozzles, electrodes, photocells, pressure gauges, solenoid valves, and control panels for all major burner brands. Genuine and compatible parts available for immediate dispatch.",
    image: "https://res.cloudinary.com/dtfirhttm/image/upload/v1772194187/OIL_BURNER_SPARE_sijy99.jpg",
    specs: [
      { label: "BURNER TYPE", key: "type", options: ["OIL BURNER", "GAS BURNER", "DUAL FUEL"] },
      { label: "SPARE CATEGORY", key: "spare", options: ["Nozzle & Electrode", "Solenoid Valve", "Photocell", "Control Panel", "Pressure Gauge"] },
      { label: "AVAILABILITY", key: "avail", options: ["Ex-Stock", "Import Order"] },
    ],
    inStock: true,
    rating: 4,
  },
  {
    title: "Bitumen Pump",
    model: "KRGBP",
    category: "BITUMEN PUMP  •  KRISTEC (KRGBP)",
    description: "The KRISTEC KRGBP Jacketed Gear Pump is specially engineered for handling bitumen and other high-viscosity, high-temperature liquids. The jacketed casing allows steam or hot oil heating to maintain product fluidity. Ideal for road construction, asphalt plants, and refinery applications.",
    image: "https://res.cloudinary.com/dtfirhttm/image/upload/v1772194118/BITUMEN_PUMP_2_frizv5.jpg",
    specs: [
      { label: "CAPACITY", key: "capacity", options: ["500 LPH", "1000 LPH", "2000 LPH", "5000 LPH"] },
      { label: "TEMPERATURE", key: "temp", options: ["Up to 200°C", "Up to 250°C", "Up to 300°C"] },
      { label: "ASSEMBLY", key: "assembly", options: ["MOTOR + PUMP SET", "ONLY PUMP"] },
    ],
    inStock: true,
    rating: 5,
  },
];

const CAPABILITIES = [
  { icon: ShieldCheck, title: "MSME Certified", description: "Government recognized manufacturer adhering to strict industrial standards.", href: "https://drive.google.com/file/d/1VB6tI5ouz6wyPwPHDB-YpTUMsXNc__fO/view?usp=drive_link" },
  { icon: Wrench, title: "In-House Testing", description: "Every unit undergoes rigorous performance testing in our dedicated facility." },
  { icon: Settings, title: "Hi-Tech Machinery", description: "Hi-Tech Machinery with Advanced CNC, VMC & Computerized Automation Systems." },
  { icon: Clock, title: "On-Time Delivery", description: "Streamlined production processes ensuring reliable supply chains." },
  { icon: Users, title: "Expert Staff", description: "A team of seasoned engineers and quality control specialists." },
  { icon: Factory, title: "20+ Years Heritage", description: "Established in 2005, serving the industry with unwavering reliability." },
];

const INDUSTRIES = [
  { icon: Fuel, title: "Oil & DIESEL" },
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
            src={logoImg}
            alt="Gelasha Engineers Logo" 
            className=" md:h-14 rounded p-1"
          />
          <div>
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
            <a href="#contact">View In Map</a>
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
            TALENTED <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">ENGINEERED</span> <br/>
            FOR PUMP MANUFACTURING.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-zinc-300 mb-8 max-w-2xl leading-relaxed"
          >
            GELASHA ENGINEERS HAS A VERY STRONG TALENT AS A TECHNICAL TEAM, WITH RICH AND VARIED EXPERIENCE IN PUMP MANUFACTURING. WE ARE COUNTED AMONG THE BEST MANUFACTURERS AND SUPPLIERS OF A WIDE RANGE OF MOST INDUSTRIAL PUMPS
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
              <a href="#contact">Contact Company</a>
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
              src="https://res.cloudinary.com/dtfirhttm/image/upload/v1777636555/Untitled-1_saopai.jpg" 
              alt="Precision Engineering" 
              className="w-full h-100% object-cover grayscale-[20%] contrast-125"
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

const ProductModal = ({ product, onClose }: { product: Product; onClose: () => void }) => {
  const [selections, setSelections] = useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {};
    product.specs.forEach(s => { defaults[s.key] = s.options[0]; });
    return defaults;
  });

  const waText = encodeURIComponent(
    `I Would Like To Know More About Your ${product.title} (Model: ${product.model}). Selected: ${Object.entries(selections).map(([k, v]) => `${k.toUpperCase()}: ${v}`).join(", ")}`
  );
  const waLink = `https://api.whatsapp.com/send/?phone=919426368358&text=${waText}&type=phone_number&app_absent=0`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      data-testid="modal-overlay"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.3 }}
        className="bg-background border border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
        data-testid="modal-product-detail"
      >
        {/* Header image */}
        <div className="relative aspect-[16/7] bg-zinc-100 border-b border-border overflow-hidden">
          <img src={product.image} alt={product.title} className="w-full h-full object-contain mix-blend-multiply" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-background border border-border p-2 hover:bg-muted transition-colors"
            data-testid="button-close-modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Title & rating */}
          <div>
            <p className="text-xs font-mono text-primary tracking-widest mb-2">{product.category}</p>
            <h2 className="font-display font-bold text-3xl mb-2">{product.model}</h2>
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < product.rating ? "text-primary fill-primary" : "text-muted-foreground"}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating} (verified)</span>
            </div>
          </div>

          {/* Specs selectors */}
          {product.specs.map(spec => (
            <div key={spec.key}>
              <p className="text-sm font-bold font-mono mb-3">
                {spec.label}: <span className="text-primary">{selections[spec.key]}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {spec.options.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setSelections(prev => ({ ...prev, [spec.key]: opt }))}
                    className={`px-4 py-2 text-sm font-mono border transition-colors ${
                      selections[spec.key] === opt
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background border-border hover:border-primary text-foreground"
                    }`}
                    data-testid={`option-${spec.key}-${opt}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Selected summary */}
          <div className="bg-muted border border-border p-4">
            <div className="flex items-start gap-2 text-sm text-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <span>
                <strong>Selected:</strong>{" "}
                {Object.entries(selections).map(([k, v]) => `${k.toUpperCase()}: ${v}`).join("  •  ")}
              </span>
            </div>
          </div>

          {/* In stock */}
          {product.inStock && (
            <div className="flex items-center gap-2 text-sm text-green-600 font-semibold">
              <CheckCircle2 className="h-4 w-4" />
              In Stock — Ready to Ship
            </div>
          )}

          {/* Description */}
          <div>
            <h3 className="font-display font-bold text-lg mb-3">Product Description</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
          </div>

          {/* CTA */}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-primary text-primary-foreground py-4 font-bold tracking-widest text-sm hover:bg-primary/90 transition-colors"
            data-testid="button-enquire-whatsapp"
          >
            <MessageCircle className="h-5 w-5" />
            ENQUIRE ON WHATSAPP
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProductsSection = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="products" className="py-24 bg-background">
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>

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
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1 line-clamp-3">{product.description}</p>
                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-primary">VIEW DETAILS</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-none h-8 w-8 p-0"
                    onClick={() => setSelectedProduct(product)}
                    data-testid={`button-view-product-${idx}`}
                  >
                    <ChevronRight className="h-4 w-4" />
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
            <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">CONTACT For REPAIRING & PURCHASE.</h3>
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
                  <p className="text-muted-foreground text-sm">115/1 MAHADEV ESTATE, CTM - RAMOL ROAD, RAMOL AHMADABAD-382449, GUJARAT, INDIA</p>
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
                  <a href="mailto:gelashaengineers@yahoo.co.in" className="text-muted-foreground text-sm hover:text-primary transition-colors">gelashaengineers@yahoo.co.in</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border overflow-hidden flex flex-col">
            <div className="px-8 pt-8 pb-4">
              <h4 className="font-display font-bold text-2xl mb-1">Find Us</h4>
              <p className="text-sm text-muted-foreground font-mono">Ahmedabad, Gujarat, India</p>
            </div>
            <div className="flex-1 min-h-[420px]">
              <iframe
                title="Gelasha Engineers Location"
                src="https://maps.google.com/maps?q=22.990372,72.641027&hl=en&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "420px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="map-embed"
              />
            </div>
            <a
              href="https://maps.app.goo.gl/cPZDgXGBi8Z8ZKgN9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 font-bold tracking-widest text-sm hover:bg-primary/90 transition-colors"
              data-testid="link-open-maps"
            >
              <MapPin className="h-4 w-4" />
              OPEN IN GOOGLE MAPS
            </a>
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
              src={logoImg}
              alt="Gelasha Engineers Logo" 
              className="h-8 rounded p-1"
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
