import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  Star, 
  Utensils, 
  ShoppingBag, 
  Truck, 
  ChefHat, 
  Leaf, 
  DollarSign, 
  Users, 
  Instagram, 
  Facebook, 
  Twitter,
  ChevronRight,
  ArrowRight,
  Diamond
} from 'lucide-react';

// --- Components ---

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  fullWidth?: boolean;
}

const FadeIn: React.FC<FadeInProps> = ({ 
  children, 
  delay = 0, 
  direction = 'up', 
  className = '',
  fullWidth = false
}) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={`${className} ${fullWidth ? 'w-full' : ''}`}
    >
      {children}
    </motion.div>
  );
};

const SectionDivider = () => (
  <div className="flex justify-center items-center py-8 opacity-60">
    <div className="h-[1px] w-16 md:w-32 bg-gradient-to-r from-transparent via-luxury-gold to-transparent"></div>
    <div className="mx-4 text-luxury-gold">
      <Diamond size={10} className="rotate-45" fill="currentColor" />
    </div>
    <div className="h-[1px] w-16 md:w-32 bg-gradient-to-r from-transparent via-luxury-gold to-transparent"></div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Heritage', href: '#heritage' },
    { name: 'Dining', href: '#dining' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled ? 'bg-white shadow-sm py-4' : 'bg-gradient-to-b from-black/80 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className={`text-2xl md:text-3xl font-serif font-bold tracking-wider uppercase transition-colors duration-300 ${scrolled ? 'text-luxury-black' : 'text-white'}`}>
              Syrian<span className="text-luxury-gold">.</span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs font-sans font-medium uppercase tracking-[0.15em] transition-all duration-300 hover:text-luxury-gold ${scrolled ? 'text-luxury-charcoal' : 'text-white/90'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:09818634330" 
              className={`border px-8 py-3 transition-all duration-300 text-xs font-bold uppercase tracking-widest hover:bg-luxury-gold hover:border-luxury-gold hover:text-white ${
                scrolled 
                  ? 'border-luxury-black text-luxury-black' 
                  : 'border-white text-white'
              }`}
            >
              Reserve Table
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none transition-colors ${scrolled ? 'text-luxury-black' : 'text-white'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="px-6 py-8 space-y-6 flex flex-col items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-sans font-bold uppercase tracking-widest text-luxury-black hover:text-luxury-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:09818634330"
                className="mt-4 bg-luxury-gold text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-luxury-black transition-colors w-full text-center"
              >
                Book a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
            alt="Elegant Dining" 
            className="w-full h-full object-cover opacity-60"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/60"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="block text-luxury-gold font-sans font-medium uppercase tracking-[0.3em] text-xs md:text-sm mb-8">
            A Legacy of Taste Since 2011
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-10 leading-tight tracking-tight">
            The Art of <br/><span className="italic font-light text-white/90">Syrian Cuisine</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-12 font-sans font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            Experience an authentic culinary journey where tradition meets modern elegance in the heart of New Delhi.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#dining" 
              className="bg-white text-luxury-black px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-luxury-gold hover:text-white transition-all duration-300"
            >
              Explore Menu
            </motion.a>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
      </motion.div>
    </section>
  );
};

const Heritage = () => {
  return (
    <section id="heritage" className="py-32 bg-luxury-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10 overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
                alt="Middle Eastern Spices" 
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-12 -left-12 w-48 h-48 border border-luxury-gold/30 z-0 hidden lg:block"></div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-12 order-1 lg:order-2"
          >
            <span className="text-luxury-gold font-sans font-bold uppercase tracking-[0.2em] text-xs mb-6 block">Our Heritage</span>
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-black mb-8 leading-tight">
              From Damascus to <br/>New Delhi
            </h2>
            <div className="w-20 h-[1px] bg-luxury-black/20 mb-10"></div>
            <p className="text-gray-600 mb-8 leading-relaxed font-sans font-light text-lg">
              Established in 2011, our story is one of passion, resilience, and the timeless art of Syrian hospitality. For over a decade, we have been the custodians of authentic recipes passed down through generations in Damascus.
            </p>
            <p className="text-gray-600 mb-12 leading-relaxed font-sans font-light text-lg">
              We invite you to experience a dining atmosphere that is both sophisticated and welcoming—a place where every dish tells a story of tradition, crafted with the finest ingredients and spices imported directly from the Levant.
            </p>
            
            <a href="#contact" className="group inline-flex items-center text-luxury-black uppercase tracking-[0.2em] text-xs font-bold hover:text-luxury-gold transition-colors">
              Plan Your Visit <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface DishCardProps {
  image: string;
  title: string;
  description: string;
  price: string;
  category: string;
}

const DishCard: React.FC<DishCardProps> = ({ image, title, description, price, category }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white group cursor-pointer border border-gray-100 hover:border-luxury-gold/30 transition-all duration-500"
  >
    <div className="relative h-72 overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-luxury-black">
        {category}
      </div>
    </div>
    <div className="p-8 text-center">
      <h3 className="text-xl font-serif text-luxury-black mb-3 group-hover:text-luxury-gold transition-colors">{title}</h3>
      <div className="w-8 h-[1px] bg-luxury-gold/50 mx-auto mb-4"></div>
      <p className="text-gray-500 text-sm leading-relaxed mb-6 font-sans line-clamp-2 font-light">{description}</p>
      <span className="text-luxury-black font-medium font-sans tracking-widest text-sm">{price}</span>
    </div>
  </motion.div>
);

const Dining = () => {
  const dishes = [
    {
      title: "Chicken Shawarma",
      description: "Slow-roasted marinated chicken shaved thin, wrapped in fresh pita with garlic sauce and pickles.",
      price: "₹250",
      category: "Signature",
      image: "https://images.unsplash.com/photo-1636254425895-465495995449?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Mixed Grill Platter",
      description: "A royal assortment of shish tawook, lamb kebab, and kafta served with grilled vegetables and rice.",
      price: "₹400",
      category: "Mains",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Classic Falafel",
      description: "Crispy ground chickpea patties mixed with fresh herbs and spices, served with tahini sauce.",
      price: "₹200",
      category: "Mezza",
      image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Creamy Hummus",
      description: "Smooth blend of chickpeas, tahini, olive oil, and lemon juice, garnished with sumac and olive oil.",
      price: "₹220",
      category: "Mezza",
      image: "https://images.unsplash.com/photo-1577906096429-f73c2c312435?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <section id="dining" className="py-32 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn className="text-center mb-24">
          <span className="text-luxury-gold font-sans font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Culinary Excellence</span>
          <h2 className="text-4xl md:text-5xl font-serif text-luxury-black mb-6">Signature Selections</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-sans font-light">
            A curated selection of our most celebrated dishes, prepared with authentic techniques and premium ingredients.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dishes.map((dish, index) => (
            <FadeIn key={index} delay={index * 0.1} className="h-full">
              <DishCard 
                image={dish.image}
                title={dish.title}
                description={dish.description}
                price={dish.price}
                category={dish.category}
              />
            </FadeIn>
          ))}
        </div>
        
        <FadeIn delay={0.4} className="text-center mt-20">
          <a href="#" className="inline-block border border-luxury-black text-luxury-black px-12 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-luxury-black hover:text-white transition-all duration-300">
            View Complete Menu
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

const Experiences = () => {
  return (
    <section id="experiences" className="py-32 bg-luxury-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #C6A87C 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <FadeIn direction="right">
            <span className="text-luxury-gold font-sans font-bold uppercase tracking-[0.2em] text-xs mb-6 block">Our Services</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-10 leading-tight">
              Curated Dining <br/>Experiences
            </h2>
            
            <div className="space-y-12">
              <FadeIn delay={0.2} direction="up">
                <div className="group">
                  <div className="flex items-center mb-4">
                    <Utensils className="text-luxury-gold mr-4" size={24} strokeWidth={1} />
                    <h3 className="text-2xl font-serif text-white group-hover:text-luxury-gold transition-colors">Fine Dining</h3>
                  </div>
                  <p className="text-gray-400 font-sans font-light leading-relaxed pl-10 border-l border-white/10">
                    Immerse yourself in an ambiance of elegance. Our dining room offers a sophisticated setting perfect for intimate dinners and family gatherings.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.3} direction="up">
                <div className="group">
                  <div className="flex items-center mb-4">
                    <ShoppingBag className="text-luxury-gold mr-4" size={24} strokeWidth={1} />
                    <h3 className="text-2xl font-serif text-white group-hover:text-luxury-gold transition-colors">Private Catering</h3>
                  </div>
                  <p className="text-gray-400 font-sans font-light leading-relaxed pl-10 border-l border-white/10">
                    Bring the essence of Damascus to your special events. We offer bespoke catering services tailored to your specific requirements.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.4} direction="up">
                <div className="group">
                  <div className="flex items-center mb-4">
                    <Truck className="text-luxury-gold mr-4" size={24} strokeWidth={1} />
                    <h3 className="text-2xl font-serif text-white group-hover:text-luxury-gold transition-colors">Home Delivery</h3>
                  </div>
                  <p className="text-gray-400 font-sans font-light leading-relaxed pl-10 border-l border-white/10">
                    Enjoy our culinary excellence in the comfort of your home. We ensure that every delivery maintains the quality and freshness of our kitchen.
                  </p>
                </div>
              </FadeIn>
            </div>
          </FadeIn>
          
          <FadeIn direction="left" className="relative h-full min-h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
              alt="Restaurant Interior" 
              className="absolute inset-0 w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
            />
            <div className="absolute inset-0 border border-white/10 m-4 pointer-events-none"></div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-luxury-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <FadeIn direction="right">
            <span className="text-luxury-gold font-sans font-bold uppercase tracking-[0.2em] text-xs mb-6 block">Connect With Us</span>
            <h2 className="text-4xl font-serif text-luxury-black mb-12">Location & Reservations</h2>
            
            <div className="space-y-12">
              <div className="flex items-start group">
                <div className="mr-8 text-luxury-black mt-1 group-hover:text-luxury-gold transition-colors">
                  <MapPin size={24} strokeWidth={1} />
                </div>
                <div>
                  <h5 className="font-sans font-bold text-xs uppercase tracking-widest mb-3 text-luxury-black">Address</h5>
                  <p className="text-gray-500 font-sans font-light leading-relaxed">
                    235A, opposite Institutional Area, Haddu Mohalla,<br/>
                    Madanpur Khadar Village, New Delhi, 110076
                  </p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="mr-8 text-luxury-black mt-1 group-hover:text-luxury-gold transition-colors">
                  <Phone size={24} strokeWidth={1} />
                </div>
                <div>
                  <h5 className="font-sans font-bold text-xs uppercase tracking-widest mb-3 text-luxury-black">Reservations</h5>
                  <p className="text-gray-500 font-sans font-light mb-3">098186 34330</p>
                  <a href="tel:09818634330" className="text-luxury-gold font-bold text-xs uppercase tracking-widest hover:text-luxury-black transition-colors border-b border-luxury-gold hover:border-luxury-black pb-1 inline-block">
                    Call Now
                  </a>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="mr-8 text-luxury-black mt-1 group-hover:text-luxury-gold transition-colors">
                  <Clock size={24} strokeWidth={1} />
                </div>
                <div>
                  <h5 className="font-sans font-bold text-xs uppercase tracking-widest mb-3 text-luxury-black">Hours</h5>
                  <p className="text-gray-500 font-sans font-light">Mon - Sun: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn direction="left" className="h-[500px] bg-gray-100 grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out shadow-lg">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.666446864568!2d77.2896!3d28.5497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMyJzU4LjkiTiA3N8KwMTcnMjIuNiJF!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Restaurant Location"
            ></iframe>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-luxury-black text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Middle Eastern Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, #C6A87C 1px, transparent 0)`,
          backgroundSize: '24px 24px' 
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <FadeIn delay={0.1} className="col-span-1 md:col-span-1">
            <a href="#" className="text-2xl font-serif font-bold text-white tracking-wider uppercase block mb-8">
              Syrian<span className="text-luxury-gold">.</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 font-sans font-light">
              Authentic flavors from Damascus, serving New Delhi with love and tradition since 2011.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-luxury-gold transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-luxury-gold transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-luxury-gold transition-colors"><Twitter size={18} /></a>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest mb-8 text-luxury-gold">Discover</h4>
            <ul className="space-y-4 text-xs font-medium uppercase tracking-widest text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#heritage" className="hover:text-white transition-colors">Heritage</a></li>
              <li><a href="#dining" className="hover:text-white transition-colors">Dining</a></li>
              <li><a href="#experiences" className="hover:text-white transition-colors">Experiences</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest mb-8 text-luxury-gold">Services</h4>
            <ul className="space-y-4 text-xs font-medium uppercase tracking-widest text-gray-400">
              <li>Fine Dining</li>
              <li>Takeaway</li>
              <li>Delivery</li>
              <li>Catering</li>
              <li>Private Events</li>
            </ul>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest mb-8 text-luxury-gold">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6 font-sans font-light">Subscribe for exclusive offers and culinary updates.</p>
            <div className="flex border-b border-gray-700 pb-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-transparent border-none px-0 py-2 w-full text-sm focus:ring-0 outline-none text-white placeholder-gray-600 font-sans"
              />
              <button className="text-luxury-gold font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
                Join
              </button>
            </div>
          </FadeIn>
        </div>
        
        <FadeIn delay={0.5} className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-sans tracking-wide uppercase">
          <p>&copy; {new Date().getFullYear()} Syrian Restaurant. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Established 2011 • New Delhi</p>
        </FadeIn>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans antialiased text-luxury-black bg-luxury-white selection:bg-luxury-gold selection:text-white">
      <Navbar />
      <Hero />
      <Heritage />
      <SectionDivider />
      <Dining />
      <SectionDivider />
      <Experiences />
      <SectionDivider />
      <Contact />
      <Footer />
    </div>
  );
}
