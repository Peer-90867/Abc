/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Search, 
  Menu, 
  X, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Activity,
  HeartPulse,
  Pill,
  LocateFixed,
  ChevronLeft,
  ChevronRight,
  Stethoscope
} from 'lucide-react';

// --- Types ---
interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  tag?: string;
}

// --- Constants ---
const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Rayan Ahmed",
    rating: 5,
    comment: "Best pharmacy in Sumbal. Always have the medications I need and the staff is very helpful.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rayan"
  },
  {
    id: 2,
    name: "Zahoor Peer",
    rating: 5,
    comment: "Fast delivery to Inderkote. Highly recommended for emergency medicines.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zahoor"
  },
  {
    id: 3,
    name: "Saima Jan",
    rating: 4,
    comment: "Modern facility and genuine drugs. The only place I trust for my parents' prescriptions.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Saima"
  }
];

const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "Essential Multivitamins", 
    category: "Wellness", 
    price: "₹450", 
    image: "https://images.unsplash.com/photo-1550572017-ed20015949d8?q=80&w=800&h=1000&auto=format&fit=crop",
    tag: "Best Seller" 
  },
  { 
    id: 2, 
    name: "Rapid Pain Relief", 
    category: "Medication", 
    price: "₹120", 
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&h=1000&auto=format&fit=crop" 
  },
  { 
    id: 3, 
    name: "First Aid Kit Pro", 
    category: "Equipment", 
    price: "₹1,200", 
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446f95?q=80&w=800&h=1000&auto=format&fit=crop",
    tag: "Essential" 
  },
  { 
    id: 4, 
    name: "Blood Pressure Monitor", 
    category: "Diagnostics", 
    price: "₹2,500", 
    image: "https://images.unsplash.com/photo-1615461066841-6116ecaaba7f?q=80&w=800&h=1000&auto=format&fit=crop" 
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0A1A17]/80 backdrop-blur-lg border-b border-white/10 py-3 shadow-2xl' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-12 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-medical-mid rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(64,145,108,0.5)]">
            <span className="text-xs font-bold">S+</span>
          </div>
          <div>
            <span className="text-xl font-serif font-bold tracking-tighter text-white block leading-none uppercase">Syed Medicate</span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Products', 'Reviews', 'Location', 'About'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-xs uppercase tracking-[0.2em] font-medium text-white/70 hover:text-medical-primary transition-colors"
            >
              {item}
            </a>
          ))}
          <motion.div
            className="h-10 px-6 border border-white/20 rounded-full flex items-center text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
             Emergency: +91 9419 000 000
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0A1A17] border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {['Products', 'Reviews', 'Location', 'About'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm uppercase tracking-widest text-white/70"
                >
                  {item}
                </a>
              ))}
              <button className="bg-medical-primary text-[#0A1A17] w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Call Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <section className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden bg-[#0A1A17]">
      {/* Background Decor */}
      <div className="absolute top-[-100px] right-[-50px] w-96 h-96 bg-[#2D6A4F] rounded-full blur-[120px] opacity-30 -z-10" />
      <div className="absolute bottom-[-50px] left-[-50px] w-80 h-80 bg-[#1B4332] rounded-full blur-[100px] opacity-40 -z-10" />
      
      <div className="container mx-auto px-12 grid md:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-12 lg:col-span-6"
        >
          <div className="section-label">Est. 2024 • Inderkote, Sumbal</div>
          
          <h1 className="text-8xl md:text-[9rem] font-serif font-black leading-[0.85] text-white mb-10">
            PURE <br />
            <span className="italic text-medical-accent ml-12">CARE.</span>
          </h1>
          
          <p className="text-lg text-white/50 mb-12 max-w-md leading-relaxed">
            Delivering essential healthcare to the heart of Kashmir. Located in the historic town of Sumbal, Inderkote, we bridge the gap between global medicine and local accessibility.
          </p>

          <div className="flex flex-wrap gap-6">
            <div className="flex-1 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
              <p className="text-[10px] uppercase text-white/40 mb-2 font-mono">Location Hub</p>
              <p className="text-sm font-medium">Sumbal, Inderkote<br/>Sonawari, Kashmir 193501</p>
            </div>
            <motion.div 
               whileHover={{ y: -5 }}
               className="flex-1 p-6 bg-medical-mid rounded-2xl shadow-3d flex flex-col justify-between cursor-pointer"
            >
              <p className="text-[10px] uppercase text-white/60 font-mono">Order Status</p>
              <p className="text-2xl font-bold">24/7 Service</p>
            </motion.div>
          </div>
        </motion.div>

        <div className="md:col-span-12 lg:col-span-6 flex justify-center relative perspective-container">
           <motion.div 
            style={{ y: y2 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="perspective-element relative w-64 h-[400px]"
           >
              {/* Simulated 3D Capsule */}
              <div className="absolute inset-0 capsule-3d rounded-full rotate-12 flex flex-col items-center justify-center overflow-hidden">
                 <div className="w-full h-1/2 bg-white/10 border-b border-white/20 rounded-t-full"></div>
                 <div className="flex-1"></div>
                 <div className="absolute text-[10px] font-bold text-white/30 rotate-[-90deg] uppercase tracking-widest font-mono">AUTHENTIC SYED MEDICATE</div>
              </div>
              
              {/* Floating Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-12 w-24 h-24 bg-[#B7E4C7] rounded-full shadow-2xl opacity-60 blur-[1px]" 
              />
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -left-16 w-16 h-16 bg-white rounded-full shadow-2xl opacity-20 blur-[1px]" 
              />
           </motion.div>
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  return (
    <section id="products" className="py-32 bg-[#0A1A17]">
      <div className="container mx-auto px-12 mb-20">
        <div className="section-label">Medical Catalog</div>
        <h2 className="text-6xl font-serif font-black text-white italic">Curated Essentials.</h2>
      </div>

      <div className="container mx-auto px-12 grid md:grid-cols-4 gap-8">
        {PRODUCTS.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ y: -10 }}
            className="glass-card rounded-[40px] p-6 group cursor-pointer"
          >
            <div className="relative aspect-[3/4] rounded-[24px] overflow-hidden mb-8">
              <img 
                src={product.image} 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                alt={product.name}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="">
              <p className="text-[10px] uppercase font-mono tracking-widest text-medical-primary mb-2">{product.category}</p>
              <h3 className="text-xl font-serif font-bold text-white mb-4 leading-tight">{product.name}</h3>
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-lg font-mono text-white/50">{product.price}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold group-hover:text-medical-primary transition-colors">Details +</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Features = () => {
  const steps = [
    { icon: <Clock />, title: "24/7 Emergency", desc: "Support available for critical prescriptions anytime." },
    { icon: <Truck />, title: "Local Delivery", desc: "Fast and reliable delivery within Sumbal & Inderkote." },
    { icon: <Activity />, title: "Health Monitoring", desc: "Professional BP and Glucose monitoring onsite." },
    { icon: <Stethoscope />, title: "Doctor Referral", desc: "Connect with the best healthcare professionals nearby." },
  ];

  return (
    <section className="py-32 bg-[#0A1A17] overflow-hidden">
      <div className="container mx-auto px-12 grid lg:grid-cols-2 gap-24 items-center">
        <div>
          <div className="section-label">Inderkote Standard</div>
          <p className="text-6xl font-serif font-black text-white leading-tight mb-12">
            Caring for Sumbal <br /> 
            <span className="italic text-white/30">Since day one.</span>
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-4"
              >
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-medical-primary border border-white/10">
                  {step.icon}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl text-white mb-2">{step.title}</h4>
                  <p className="text-sm text-white/40 leading-relaxed font-sans">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-medical-primary rounded-[60px] blur-[120px] opacity-10 group-hover:opacity-20 transition-opacity" />
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative rounded-[60px] overflow-hidden border border-white/10 shadow-3d"
          >
            <img 
              src="https://images.unsplash.com/photo-1631549916768-458f809cdd4d?q=80&w=1200&auto=format&fit=crop" 
              className="w-full h-full object-cover min-h-[600px] grayscale contrast-125 hover:grayscale-0 transition-all duration-1000" 
              alt="Pharmacy Care"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="reviews" className="py-32 bg-[#0A1A17] overflow-hidden">
      <div className="container mx-auto px-12 flex flex-col lg:flex-row gap-20 items-center">
        <div className="lg:w-1/3">
          <div className="section-label">Local Voice</div>
          <p className="text-6xl font-serif font-black text-white italic mb-10">Trusted stories.</p>
          <div className="flex gap-4">
            <button 
              onClick={() => setActive(prev => (prev - 1 + REVIEWS.length) % REVIEWS.length)}
              className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <ChevronLeft />
            </button>
            <button 
              onClick={() => setActive(prev => (prev + 1) % REVIEWS.length)}
              className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="lg:w-2/3 w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="glass-card p-16 rounded-[60px] relative overflow-hidden"
            >
              <div className="absolute top-12 left-12 text-medical-primary opacity-20 transform scale-[5]">
                "
              </div>
              
              <div className="flex text-yellow-500 mb-10 gap-1">
                {Array.from({ length: REVIEWS[active].rating }).map((_, i) => (
                  <Star key={i} className="fill-current w-5 h-5" />
                ))}
              </div>
              
              <p className="text-3xl font-serif italic text-white/90 leading-relaxed mb-16 relative z-10">
                {REVIEWS[active].comment}
              </p>
              
              <div className="flex items-center gap-6 border-t border-white/10 pt-10">
                <img 
                  src={REVIEWS[active].avatar} 
                  className="w-16 h-16 rounded-full bg-white/10 p-1" 
                  alt="Reviewer" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif font-bold text-2xl text-white uppercase tracking-tighter">{REVIEWS[active].name}</h4>
                  <p className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest">Verified Resident • Sonawari Region</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="location" className="py-32 bg-[#0A1A17]">
      <div className="container mx-auto px-12">
        <div className="glass-card rounded-[60px] overflow-hidden flex flex-col lg:flex-row border-white/10">
          <div className="lg:w-1/2 p-16 lg:p-24 bg-white/5 backdrop-blur-3xl">
            <div className="section-label">Visit Us</div>
            <p className="text-6xl font-serif font-black text-white leading-tight mb-16 italic">
              Heart of Sumbal.
            </p>
            
            <div className="space-y-12">
              <div className="flex gap-8">
                <div className="w-12 h-12 bg-medical-mid rounded-2xl flex items-center justify-center text-white shrink-0">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-2xl text-white mb-2">Our Address</h4>
                  <p className="text-white/40 text-lg leading-relaxed">Main Road Sumbal, Near Degree College, Inderkote Kompleks, Kashmir 193501</p>
                </div>
              </div>
              
              <div className="flex gap-8">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-medical-primary shrink-0">
                  <Clock />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-2xl text-white mb-2">Availability</h4>
                  <p className="text-white/40 text-lg">Mon - Sat: 9:00 AM - 10:00 PM</p>
                  <p className="text-medical-accent font-mono text-xs uppercase tracking-widest mt-2 font-bold animate-pulse">Emergency Service 24/7</p>
                </div>
              </div>
              
              <div className="pt-10">
                <button className="bg-white text-[#0A1A17] w-full py-6 rounded-[24px] font-bold text-xs uppercase tracking-[0.2em] hover:scale-[1.02] transition-transform">
                  Navigate To Inderkote
                </button>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 min-h-[500px] relative grayscale brightness-50 contrast-125">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop" 
              className="w-full h-full object-cover" 
              alt="Map View"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-medical-deep/40 mix-blend-overlay" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black/40 pt-32 pb-16 border-t border-white/10">
      <div className="container mx-auto px-12">
        <div className="grid lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5">
             <div className="flex items-center gap-3 mb-10">
              <div className="w-8 h-8 bg-medical-mid rounded-lg flex items-center justify-center">
                <HeartPulse className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-serif font-black tracking-tighter text-white uppercase">Syed Medicate</span>
            </div>
            <p className="text-white/40 text-lg leading-relaxed mb-12 max-w-sm">
              Extending the lineage of care to the Sonawari district. Authentic medications, expert eyes, and local trust.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-medical-primary hover:border-medical-primary transition-all cursor-pointer">
                  <Activity size={20} />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            {[
              { title: "Network", items: ["About Us", "Store Hub", "Team", "Safety"] },
              { title: "Solutions", items: ["Emergency", "Home Delivery", "Wellness", "Referrals"] },
              { title: "Standard", items: ["Privacy", "Terms", "Returns", "Licenses"] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-serif font-bold text-white mb-8 uppercase text-xs tracking-widest">{col.title}</h4>
                <ul className="space-y-4">
                  {col.items.map(item => (
                    <li key={item}><a href="#" className="text-white/30 hover:text-white transition-colors text-sm uppercase tracking-wide">{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <p className="text-white/20 text-[10px] font-mono tracking-widest uppercase italic">© 2024 Syed Medicate • Sumbal Excellence • Inderkote Hub</p>
          <div className="flex gap-10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-white/40 text-[10px] font-mono uppercase tracking-[0.2em] font-bold">Pharmacy Open</span>
            </div>
            <span className="text-white/20 text-[10px] font-mono uppercase tracking-[0.2em]">Designed for Kashmir</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A1A17] selection:bg-medical-primary selection:text-black font-sans">
      <Navbar />
      <Hero />
      <Products />
      <Features />
      <Reviews />
      <Location />
      <Footer />
      
      {/* Floating Emergency Button */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-12 right-12 z-[60] group"
      >
        <motion.button
          className="bg-white text-[#0A1A17] px-8 py-5 rounded-[24px] shadow-3d flex items-center gap-4 font-bold text-xs uppercase tracking-widest"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white">
             <Phone className="w-4 h-4" />
          </div>
          <span>SOS Emergency</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
