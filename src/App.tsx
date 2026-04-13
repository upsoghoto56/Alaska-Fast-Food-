/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  MessageCircle, 
  Menu as MenuIcon, 
  X, 
  ChevronRight, 
  Pizza, 
  Utensils, 
  Flame, 
  IceCream, 
  Coffee,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

// --- Constants & Data ---

const WHATSAPP_NUMBER = "+923000000000"; // Placeholder, user can update
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=I'd%20like%20to%20place%20an%20order`;

const MENU_CATEGORIES = [
  { id: 'pizza', name: 'Pizza', icon: <Pizza className="w-4 h-4" />, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800' },
  { id: 'burger', name: 'Burger', icon: <Utensils className="w-4 h-4" />, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800' },
  { id: 'shawarma', name: 'Shawarma', icon: <Flame className="w-4 h-4" />, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&q=80&w=800' },
  { id: 'fried-chicken', name: 'Broast', icon: <Flame className="w-4 h-4" />, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c8d08f58?auto=format&fit=crop&q=80&w=800' },
  { id: 'rolls', name: 'Rolls', icon: <Utensils className="w-4 h-4" />, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800' },
  { id: 'pasta', name: 'Pasta', icon: <Utensils className="w-4 h-4" />, image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800' },
  { id: 'fries', name: 'Fries', icon: <Utensils className="w-4 h-4" />, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800' },
  { id: 'drinks', name: 'Drinks', icon: <Coffee className="w-4 h-4" />, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800' },
];

const DEALS = [
  { id: 'deal-01', name: 'Deal 01', price: '2,150', items: 'Pizza + Wings + Drink', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800' },
  { id: 'deal-04', name: 'Deal 04', price: '1,730', items: 'Burger + Fries + Drink', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800' },
  { id: 'deal-07', name: 'Deal 07', price: '999', items: 'Pizza + Zinger + Wings', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800' },
  { id: 'deal-12', name: 'Deal 12', price: '4,499', items: 'Large Party Spread', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800' },
];

const REVIEWS = [
  { name: 'Tayyab Rehman', text: 'Food, service, atmosphere — everything is perfect. Staff is very humble.', rating: 5 },
  { name: 'Sandesh Talreja', text: 'The food is amazing!', rating: 5 },
  { name: 'Sham Sindhi', text: 'Such a nice place to eat with friends.', rating: 5 },
  { name: 'Sajid Qazi', text: 'Food 5/5, Service 5/5.', rating: 5 },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Deals', href: '#deals' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 min-h-[56px] flex items-center ${isScrolled ? 'bg-background/95 backdrop-blur-md border-b border-white/10 py-2' : 'bg-transparent py-4'}`}>
      <div className="w-full px-4 md:px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg shrink-0">
            <Flame className="text-white w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[16px] md:text-xl font-bold tracking-tighter text-white uppercase leading-none">
              Alaska <span className="hidden md:inline text-primary">Fast Food</span>
            </span>
            <span className="hidden md:block text-[10px] text-white/50 font-medium tracking-widest uppercase mt-1">
              Best Fast Food in Ghotki
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-white/80 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-6">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              Order Now
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background border-b border-white/10 p-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-white/80 py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button asChild className="bg-primary w-full py-6 text-lg font-bold">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  Order Now via WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden w-full">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/fastfood-hero/1920/1080?blur=2" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 py-1 px-4 text-sm uppercase tracking-widest font-bold">
            Premium Fast Food in Ghotki
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]">
            Ghotki Ka Sab Se Zyada <br />
            <span className="text-primary">Pasand Kiya Jane Wala</span> <br />
            Fast Food
          </h1>
          <p className="text-base md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-medium">
            Bold Flavour. Real Value. Always Fresh. Experience the luxury of taste with Alaska Fast Food Ghotki.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-full px-10 py-7 shadow-xl shadow-primary/20 transition-transform hover:scale-105 active:scale-95">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                Order Now via WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 font-bold text-lg rounded-full px-10 py-7 transition-transform hover:scale-105 active:scale-95">
              <a href="#menu">View Full Menu</a>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements for visual interest */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 hidden lg:block opacity-20"
      >
        <Pizza className="w-24 h-24 text-primary" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-10 hidden lg:block opacity-20"
      >
        <Utensils className="w-20 h-20 text-accent" />
      </motion.div>
    </section>
  );
};

const MenuSection = () => {
  return (
    <section id="menu" className="py-24 bg-secondary/30 w-full">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Menu</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-white/60 max-w-xl mx-auto">
            Explore our wide range of delicious fast food items, prepared with the freshest ingredients.
          </p>
        </div>

        <Tabs defaultValue="pizza" className="w-full">
          <div className="flex justify-center mb-12 overflow-x-auto pb-4 no-scrollbar">
            <TabsList className="bg-black/40 border border-white/10 p-1 h-auto flex-wrap justify-center">
              {MENU_CATEGORIES.map((cat) => (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-white px-6 py-3 rounded-md transition-all font-bold"
                >
                  <span className="flex items-center gap-2">
                    {cat.icon}
                    {cat.name}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {MENU_CATEGORIES.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Sample items for each category */}
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="bg-black/40 border-white/10 overflow-hidden group hover:border-primary/50 transition-all duration-300">
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={`${cat.image}?v=${i}`} 
                          alt={`${cat.name} ${i}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-primary text-white font-bold">Best Seller</Badge>
                        </div>
                      </div>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-xl text-white group-hover:text-primary transition-colors">
                            Premium {cat.name} {i}
                          </CardTitle>
                          <span className="text-primary font-bold text-lg">Rs. {450 + (i * 100)}</span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-white/60 text-sm">
                          Freshly prepared with our signature sauces and premium ingredients for the perfect taste.
                        </p>
                      </CardContent>
                      <CardFooter>
                        <Button asChild className="w-full bg-white/5 hover:bg-primary text-white border border-white/10 hover:border-primary transition-all">
                          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                            Order Now
                          </a>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

const DealsSection = () => {
  return (
    <section id="deals" className="py-24 bg-background relative overflow-hidden w-full">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="w-full max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Exclusive Deals</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-white/60 max-w-xl mx-auto">
            Grab our special value meals and save big on your favorite food combinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEALS.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-[#121212] border-white/10 overflow-hidden flex flex-col h-full hover:shadow-2xl hover:shadow-primary/10 transition-all group">
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={deal.image} 
                    alt={deal.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-accent text-black font-bold px-3 py-1">Hot Deal</Badge>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-primary font-bold text-sm tracking-widest uppercase">{deal.id}</span>
                    <div className="flex items-center gap-1 text-accent">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-xs font-bold">Popular</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-white mb-1">{deal.name}</CardTitle>
                  <p className="text-white/70 font-medium">{deal.items}</p>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-primary">Rs. {deal.price}</span>
                    <span className="text-white/30 line-through text-sm">Rs. {parseInt(deal.price.replace(',', '')) + 500}</span>
                  </div>
                </CardContent>
                <CardFooter className="pt-0 pb-6">
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-xl shadow-lg shadow-primary/20">
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                      <ShoppingBag className="mr-2 w-5 h-5" />
                      Order Deal Now
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-24 bg-secondary/20 w-full">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What Our Customers Say</h2>
            <div className="w-20 h-1.5 bg-primary mx-auto md:mx-0 rounded-full mb-6" />
            <p className="text-white/60 max-w-xl">
              We take pride in our service and quality. Here's what the people of Ghotki think about us.
            </p>
          </div>
          
          <div className="bg-black/40 border border-white/10 p-8 rounded-3xl text-center flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="h-6 mb-1" referrerPolicy="no-referrer" />
              <span className="text-white/60 text-sm font-medium">Rating</span>
            </div>
            <div className="text-5xl font-black text-white mb-2">3.8</div>
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} className={`w-5 h-5 ${i <= 3 ? 'fill-accent text-accent' : 'text-white/20'}`} />
              ))}
              <Star className="w-5 h-5 text-white/20" />
            </div>
            <div className="text-white/40 text-xs font-medium uppercase tracking-widest">Based on 19 Reviews</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-black/40 border-white/10 h-full flex flex-col">
                <CardHeader className="pb-2">
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <CardTitle className="text-lg text-white">{review.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-white/70 italic text-sm leading-relaxed">"{review.text}"</p>
                </CardContent>
                <CardFooter className="pt-0">
                  <div className="flex items-center gap-2 text-white/30">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                      {review.name.charAt(0)}
                    </div>
                    <span className="text-xs uppercase tracking-tighter">Verified Customer</span>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#050505] pt-20 pb-10 border-t border-white/5 w-full">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1.5 rounded-lg">
                <Flame className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white uppercase">
                Alaska <span className="text-primary">Fast Food</span>
              </span>
            </a>
            <p className="text-white/50 mb-8 leading-relaxed">
              "Bold Flavour. Real Value. Always Fresh." <br />
              The ultimate destination for fast food lovers in Ghotki.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-6 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="text-white/50 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="text-white/50 hover:text-primary transition-colors">Our Menu</a></li>
              <li><a href="#deals" className="text-white/50 hover:text-primary transition-colors">Special Deals</a></li>
              <li><a href="#reviews" className="text-white/50 hover:text-primary transition-colors">Customer Reviews</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-6 uppercase tracking-widest">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary w-5 h-5 mt-0.5 shrink-0" />
                <span className="text-white/50">Ghotki, Sindh, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary w-5 h-5 shrink-0" />
                <span className="text-white/50">+92 300 0000000</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="text-primary w-5 h-5 shrink-0" />
                <span className="text-white/50">Open Daily: 12:00 PM - 02:00 AM</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-6 uppercase tracking-widest">Newsletter</h3>
            <p className="text-white/50 mb-4 text-sm">Subscribe to get special offers and news.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-primary w-full"
              />
              <Button className="bg-primary hover:bg-primary/90 text-white px-4">Join</Button>
            </div>
          </div>
        </div>

        <Separator className="bg-white/5 mb-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Alaska Fast Food Ghotki. All rights reserved.
          </p>
          <div className="flex gap-6 text-white/30 text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-bold whitespace-nowrap">
        Order on WhatsApp
      </span>
    </motion.a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white relative">
      {/* Background Texture Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.04] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 86c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm66-3c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm-40-39c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zm50 38c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zM75 43c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zM6 46c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zM25 3c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zm47 2c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zM9 95c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zm45-78c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zm0 29c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z' fill='%23C0392B' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")` }} />
      
      {/* Warm Lighting Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(13,12,11,0.4)_100%)]" />

      {/* Floating Background Icons */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div animate={{ y: [0, -30, 0], rotate: [0, 15, 0] }} transition={{ duration: 12, repeat: Infinity }} className="absolute top-[15%] left-[10%] opacity-[0.07]"><Pizza size={140} className="text-primary" /></motion.div>
        <motion.div animate={{ y: [0, 40, 0], rotate: [0, -20, 0] }} transition={{ duration: 15, repeat: Infinity }} className="absolute top-[45%] right-[12%] opacity-[0.07]"><Utensils size={120} className="text-accent" /></motion.div>
        <motion.div animate={{ y: [0, -25, 0], rotate: [0, 10, 0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute bottom-[20%] left-[15%] opacity-[0.07]"><Flame size={130} className="text-primary" /></motion.div>
        <motion.div animate={{ y: [0, 35, 0], rotate: [0, -15, 0] }} transition={{ duration: 18, repeat: Infinity }} className="absolute bottom-[25%] right-[18%] opacity-[0.07]"><Coffee size={110} className="text-accent" /></motion.div>
      </div>

      <div className="relative z-10">
        <Navbar />
        
        <main>
          <Hero />
          <MenuSection />
          <DealsSection />
          <ReviewsSection />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  );
}
