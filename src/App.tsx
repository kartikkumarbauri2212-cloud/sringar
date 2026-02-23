/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Star, 
  ChevronRight, 
  Play, 
  ShieldCheck, 
  Gem, 
  Heart, 
  ArrowRight,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#' },
    { name: 'Our Story', href: '#' },
    { name: 'Reviews', href: '#' },
  ];

  return (
    <header className={`glass-header ${isScrolled ? 'scrolled py-3' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-2xl font-serif font-bold tracking-widest text-gold">
          SRINGAR
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button className="btn-primary text-sm">Shop Now</button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-charcoal"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-[70] p-10 flex flex-col shadow-2xl"
            >
              <button 
                className="self-end mb-10 text-charcoal"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={28} />
              </button>
              <nav className="flex flex-col space-y-8">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-2xl font-serif hover:text-gold transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <button className="btn-primary w-full mt-4">Shop Now</button>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-10 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl leading-[1.1] mb-6">
                Redefining Elegance for the <span className="italic">Modern Woman.</span>
              </h1>
              <p className="text-lg md:text-xl text-charcoal/70 mb-10 max-w-xl">
                Discover handcrafted adornments that celebrate your inner radiance. 
                Timeless pieces designed for the woman who leads with grace.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-12">
                <button className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
                  Explore Collection <ArrowRight size={18} />
                </button>
                <button className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2">
                  <Play size={16} fill="currentColor" /> Watch Film
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center justify-center md:justify-start gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      alt="User"
                      className="w-10 h-10 rounded-full border-2 border-ivory"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1 text-gold">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                    <span className="font-bold ml-1 text-charcoal">4.9/5</span>
                  </div>
                  <p className="text-charcoal/60">from 2000+ happy customers</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <div className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://picsum.photos/seed/jewelry-hero/800/1000"
                alt="Elegant Jewelry"
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureGrid = () => {
  const features = [
    {
      icon: <Gem className="text-gold" size={32} />,
      title: "Ethically Sourced",
      description: "Every diamond and gemstone is ethically sourced and conflict-free, ensuring beauty with a conscience.",
    },
    {
      icon: <ShieldCheck className="text-gold" size={32} />,
      title: "Lifetime Warranty",
      description: "We stand by our craftsmanship. Enjoy a lifetime warranty on all our signature collections.",
    },
    {
      icon: <Heart className="text-gold" size={32} />,
      title: "Handcrafted with Love",
      description: "Each piece is meticulously handcrafted by master artisans with decades of experience.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Crafted for Perfection</h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto">
            Our commitment to quality ensures that every piece of Sringar jewelry is a masterpiece of design and durability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="smart-card"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-2xl mb-4">{feature.title}</h3>
              <p className="text-charcoal/70 mb-6 leading-relaxed">
                {feature.description}
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all">
                Learn More <ChevronRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LogoBar = () => {
  const logos = ["Vogue", "Elle", "Harper's Bazaar", "Cosmopolitan", "Marie Claire"];
  
  return (
    <section className="py-12 border-y border-black/5 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs uppercase tracking-widest text-charcoal/40 mb-8 font-semibold">
          As Featured In
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
          {logos.map((logo) => (
            <span key={logo} className="text-xl md:text-2xl font-serif font-bold italic text-charcoal">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sophia Loren",
      role: "Fashion Blogger",
      content: "The attention to detail in Sringar's pieces is simply unmatched. I wear my necklace every day and get endless compliments.",
      avatar: "https://picsum.photos/seed/avatar1/100/100",
    },
    {
      name: "Elena Gilbert",
      role: "Creative Director",
      content: "Finding jewelry that feels both modern and timeless is rare. Sringar has mastered this balance perfectly.",
      avatar: "https://picsum.photos/seed/avatar2/100/100",
    },
    {
      name: "Isabella Rossi",
      role: "Interior Designer",
      content: "The packaging, the quality, the service—everything about Sringar screams luxury. Highly recommended!",
      avatar: "https://picsum.photos/seed/avatar3/100/100",
    },
    {
      name: "Amelia Wright",
      role: "Entrepreneur",
      content: "I bought a pair of earrings for my wedding, and they were the highlight of my look. Truly stunning craftsmanship.",
      avatar: "https://picsum.photos/seed/avatar4/100/100",
    },
  ];

  return (
    <section className="py-24 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl mb-4">What Our Clients Say</h2>
            <p className="text-charcoal/60 max-w-xl">
              Join thousands of women who have found their signature style with Sringar.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
              <ChevronRight size={20} className="rotate-180" />
            </div>
            <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
              <ChevronRight size={20} />
            </div>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 -mx-6 px-6">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              className="min-w-[320px] md:min-w-[400px] bg-white p-8 rounded-2xl shadow-sm border border-black/5"
            >
              <div className="flex items-center gap-1 text-gold mb-6">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-lg text-charcoal/80 mb-8 italic leading-relaxed">
                "{review.content}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-charcoal">{review.name}</h4>
                  <p className="text-xs text-charcoal/50 uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-gold rounded-3xl p-10 md:p-20 text-center text-white relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl mb-6">Join the Sringar Club</h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Be the first to know about new collections, exclusive events, and receive 15% off your first order.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-[8px] bg-white text-charcoal focus:outline-none focus:ring-2 focus:ring-white/50"
                required
              />
              <button className="bg-charcoal text-white px-8 py-4 rounded-[8px] font-bold hover:bg-black transition-all hover:scale-105 active:scale-95">
                Subscribe
              </button>
            </form>
            <p className="mt-6 text-xs text-white/60">
              By subscribing, you agree to our Privacy Policy and Terms of Service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ivory pt-20 pb-10 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="/" className="text-2xl font-serif font-bold tracking-widest text-gold mb-6 block">
              SRINGAR
            </a>
            <p className="text-charcoal/60 mb-6">
              Redefining elegance for the modern woman through handcrafted, ethically sourced jewelry.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-charcoal hover:bg-gold hover:text-white hover:border-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-charcoal hover:bg-gold hover:text-white hover:border-gold transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-charcoal hover:bg-gold hover:text-white hover:border-gold transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest">Shop</h4>
            <ul className="space-y-4 text-sm text-charcoal/70">
              <li><a href="#" className="hover:text-gold transition-colors">All Collections</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Gift Cards</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-4 text-sm text-charcoal/70">
              <li><a href="#" className="hover:text-gold transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Journal</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest">Support</h4>
            <ul className="space-y-4 text-sm text-charcoal/70">
              <li><a href="#" className="hover:text-gold transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-charcoal/40">
            © {new Date().getFullYear()} Sringar Jewelry. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-charcoal/40">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <LogoBar />
        <FeatureGrid />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
