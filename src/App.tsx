/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Users, 
  GraduationCap, 
  Heart, 
  Globe, 
  BarChart3, 
  MessageSquare,
  ExternalLink,
  Mail,
  Instagram,
  Facebook,
  ArrowRight,
  Menu,
  X,
  ArrowUp,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Impact', href: '#impact' },
    { name: 'Photos', href: '#photos' },
    { name: 'Stories', href: '#stories' },
    { name: 'Supporters', href: '#supporters' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="wix-container flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-aahk-navy rounded-lg flex items-center justify-center group-hover:bg-aahk-teal transition-colors">
             <span className="text-white font-bold text-sm">AAHK</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-aahk-navy tracking-tight leading-none">Access Abroad</span>
            <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Hong Kong</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold text-slate-600 hover:text-aahk-teal transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-aahk-teal transition-all group-hover:w-full" />
            </a>
          ))}
          <a href="#support-us" className="bg-aahk-navy text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-aahk-teal transition-all transform hover:scale-105 active:scale-95 shadow-md shadow-aahk-navy/20">
            Support Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-aahk-navy"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-bold text-slate-800 hover:text-aahk-teal"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#support-us" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-aahk-navy text-white px-6 py-4 rounded-xl font-bold text-center"
              >
                Support Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 h-1 bg-aahk-teal z-[60] origin-left" 
      style={{ scaleX }} 
    />
  );
};

const Hero = () => {
  const images = [
    "https://picsum.photos/seed/aahk1/1200/600",
    "https://picsum.photos/seed/aahk2/1200/600",
    "https://picsum.photos/seed/aahk3/1200/600",
    "https://picsum.photos/seed/aahk4/1200/600",
  ];
  
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Parallax Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#1a365d 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="wix-container grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-aahk-teal" />
            <span className="text-aahk-teal font-bold text-sm uppercase tracking-[0.2em]">10th Year Anniversary</span>
          </div>
          <h1 className="text-6xl lg:text-8xl font-black text-aahk-navy leading-[0.9] mb-8 tracking-tighter">
            A DECADE <br />
            <span className="text-aahk-teal italic">OF IMPACT</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed font-medium">
            Empowering underprivileged students in Hong Kong to pursue world-class education and unlock their global potential.
          </p>
          <div className="flex flex-wrap gap-5">
            <a href="#impact" className="px-10 py-5 bg-aahk-navy text-white font-bold rounded-full hover:bg-aahk-teal transition-all shadow-xl shadow-aahk-navy/20 flex items-center gap-3 group">
              View Our Impact <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#support-us" className="px-10 py-5 border-2 border-slate-200 text-aahk-navy font-bold rounded-full hover:border-aahk-teal hover:text-aahk-teal transition-all">
              Join the Mission
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-aahk-teal/10 rounded-[2.5rem] blur-2xl group-hover:bg-aahk-teal/20 transition-all duration-500" />
          <div className="relative h-[450px] lg:h-[600px] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={images[index]}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-aahk-navy/60 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 right-10">
              <div className="flex gap-3">
                {images.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-12 bg-white' : 'w-3 bg-white/40 hover:bg-white/60'}`} 
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Wix-style floating badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-50 hidden md:block"
          >
            <div className="text-3xl font-black text-aahk-teal">10</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Years of<br/>Excellence</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Wix-style bottom divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-12 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 120L0 120 309.19 0 1200 120z" fill="currentColor"></path>
        </svg>
      </div>
    </section>
  );
};

const ImpactNumbers = () => {
  const stats = [
    { label: "Mentors Matched (2025)", value: "89" },
    { label: "Mentees (2025)", value: "51" },
    { label: "Mentees helped since 2017", value: "487" },
    { label: "Oxbridge offers since 2018", value: "80" },
    { label: "Scholarship offers since 2018", value: "70" },
    { label: "Students informed (2021-now)", value: "3400+" },
    { label: "Summer activity participants", value: "630+" },
  ];

  return (
    <section id="impact" className="wix-section-padding bg-white">
      <div className="wix-container">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-black text-aahk-navy mb-6 tracking-tight">AAHK in Numbers</h2>
              <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                Though our most significant impact is the individual, life-changing potential for every mentee, we also have <span className="font-bold text-aahk-navy">quantitative numbers</span> to back this up:
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="text-5xl font-black text-aahk-navy mb-2">{stat.value}</div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-wider leading-tight">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-10 rounded-[2rem] border border-slate-100 shadow-inner"
          >
            <div className="flex justify-between items-center mb-10">
              <h3 className="font-bold text-aahk-navy uppercase tracking-widest text-sm">Growth Over 8 Cycles</h3>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-aahk-teal" />
                <div className="w-3 h-3 rounded-full bg-aahk-navy/20" />
              </div>
            </div>
            
            {/* Placeholder for the chart seen in the reference image */}
            <div className="aspect-[4/3] bg-white rounded-2xl border border-slate-100 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 p-8 flex items-end gap-3">
                {[40, 60, 55, 80, 75, 100, 90, 85].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="flex-1 bg-aahk-teal/20 rounded-t-lg relative group/bar"
                  >
                    <div className="absolute inset-0 bg-aahk-teal opacity-0 group-hover/bar:opacity-100 transition-opacity rounded-t-lg" />
                  </motion.div>
                ))}
              </div>
              <BarChart3 className="text-slate-200" size={64} />
              <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="bg-white px-4 py-2 rounded-full text-xs font-bold text-aahk-navy shadow-lg">Interactive Chart Coming Soon</span>
              </div>
            </div>

            <p className="mt-8 text-sm text-slate-500 leading-relaxed italic">
              We have a proven track record over <span className="font-bold text-aahk-navy">8 application cycles</span>, with significant growth in applications, mentees, mentors, and Oxbridge acceptances.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const PhotoGallery = () => {
  const photos = [
    { url: "https://picsum.photos/seed/p1/1200/800", caption: "Mentorship Workshop 2023", category: "Community" },
    { url: "https://picsum.photos/seed/p2/1200/800", caption: "Annual Dinner Celebration", category: "Events" },
    { url: "https://picsum.photos/seed/p3/1200/800", caption: "Oxbridge Interview Prep", category: "Education" },
    { url: "https://picsum.photos/seed/p4/1200/800", caption: "Community Outreach Talk", category: "Outreach" },
  ];

  const [current, setCurrent] = useState(0);

  return (
    <section id="photos" className="wix-section-padding bg-slate-50">
      <div className="wix-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="text-aahk-teal font-bold text-xs uppercase tracking-[0.3em] mb-3">Visual Journey</div>
            <h2 className="text-5xl font-black text-aahk-navy tracking-tight">Our Decade in Photos</h2>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setCurrent((prev) => (prev - 1 + photos.length) % photos.length)}
              className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center hover:bg-white hover:border-aahk-teal hover:text-aahk-teal transition-all active:scale-90"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setCurrent((prev) => (prev + 1) % photos.length)}
              className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center hover:bg-white hover:border-aahk-teal hover:text-aahk-teal transition-all active:scale-90"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-200 group">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6, ease: "circOut" }}
              className="absolute inset-0"
            >
              <img 
                src={photos[current].url} 
                className="w-full h-full object-cover" 
                alt={photos[current].caption}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aahk-navy/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="px-3 py-1 bg-aahk-teal text-white text-[10px] font-bold rounded-full uppercase tracking-widest mb-3 inline-block">
                    {photos[current].category}
                  </span>
                  <p className="text-white text-3xl font-black tracking-tight">{photos[current].caption}</p>
                </motion.div>
                <div className="text-white/50 font-black text-6xl hidden lg:block">
                  0{current + 1}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Stories = () => {
  const stories = [
    { name: "Sarah L.", uni: "Oxford", text: "Coming from a local school, the dream of Oxford felt impossible. AAHK didn't just help with my application; they gave me a community that believed in me." },
    { name: "James W.", uni: "Cambridge", text: "The interview prep was intense but exactly what I needed. My mentor, who had gone through the same path, was my biggest support system." },
    { name: "Chloe T.", uni: "Imperial", text: "AAHK opened doors I didn't even know existed. The scholarship support meant I could focus on my studies without the financial burden." },
  ];

  return (
    <section id="stories" className="wix-section-padding bg-white relative overflow-hidden">
      {/* Wix-style background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -skew-x-12 translate-x-1/2 z-0" />

      <div className="wix-container relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-aahk-navy mb-6 tracking-tight">Our Decade in Stories</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">Real impact through the voices of those whose lives were changed.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {stories.map((story, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-50 flex flex-col h-full group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="mb-8 text-aahk-teal opacity-20 group-hover:opacity-100 transition-opacity">
                <MessageSquare size={40} fill="currentColor" />
              </div>
              <p className="text-slate-600 text-lg leading-relaxed mb-10 italic flex-grow">
                "{story.text}"
              </p>
              <div className="flex items-center gap-4 pt-8 border-t border-slate-100">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-black text-aahk-navy">
                  {story.name[0]}
                </div>
                <div>
                  <div className="font-black text-aahk-navy">{story.name}</div>
                  <div className="text-xs font-bold text-aahk-teal uppercase tracking-widest">{story.uni}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Supporters = () => {
  const sponsors = [
    { name: "Jardine Foundation", tier: "Gold" },
    { name: "Cathay Pacific", tier: "Gold" },
    { name: "Christ's College", tier: "Gold" },
    { name: "Linklaters", tier: "Gold" },
    { name: "Temple Chambers", tier: "Gold" },
    { name: "Des Voeux", tier: "Gold" },
  ];

  return (
    <section id="supporters" className="wix-section-padding bg-slate-50">
      <div className="wix-container">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-aahk-navy mb-6 tracking-tight">Our Current Sponsors</h2>
          <p className="text-slate-500 max-w-3xl mx-auto text-lg leading-relaxed">
            Over the 9 years of our existence, we have built a <span className="font-bold text-aahk-navy">strong network of collaborators, sponsors, and partners</span>. Our gold sponsors include:
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {sponsors.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-aahk-navy opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-[10px] font-black text-aahk-teal uppercase tracking-[0.3em] mb-4">
                {s.tier} Sponsor
              </div>
              <div className="text-sm font-black text-aahk-navy uppercase tracking-widest">
                {s.name}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-10">And many more partners...</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {["Teach for HK", "Ednovators", "AIESEC", "Caritas", "Dream Impact"].map((p) => (
              <span key={p} className="font-black text-slate-600 tracking-tighter text-xl">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SupportUs = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  return (
    <section id="support-us" className="wix-section-padding bg-aahk-navy text-white relative overflow-hidden">
      {/* Wix-style parallax background elements */}
      <motion.div 
        style={{ y: useSpring(scrollYProgress, { stiffness: 50, damping: 20 }) }}
        className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-white rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-aahk-teal rounded-full blur-[150px]" />
      </motion.div>

      <div className="wix-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-black mb-8 tracking-tight">How you can support us!</h2>
            <p className="text-xl text-slate-300 mb-16 leading-relaxed font-medium">
              Your contribution helps us provide mentorship, resources, and opportunities to students who need them most. Join us in building a more equitable future.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {[
              { title: "Donate", desc: "Directly fund scholarships and mentorship programs.", icon: Heart, btn: "Make a Donation" },
              { title: "Volunteer", desc: "Become a mentor or help with our outreach events.", icon: Users, btn: "Become a Mentor" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-md p-12 rounded-[2.5rem] border border-white/10 text-left group"
              >
                <div className="w-16 h-16 bg-aahk-teal rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform">
                  <item.icon size={32} />
                </div>
                <h3 className="text-3xl font-black mb-4 tracking-tight">{item.title}</h3>
                <p className="text-slate-400 text-lg mb-10 leading-relaxed">{item.desc}</p>
                <button className="w-full py-5 bg-white text-aahk-navy font-black rounded-full hover:bg-aahk-teal hover:text-white transition-all shadow-xl shadow-black/20">
                  {item.btn}
                </button>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="flex gap-10">
              {[Instagram, Facebook, Mail].map((Icon, i) => (
                <a key={i} href="#" className="text-white/40 hover:text-aahk-teal transition-all hover:scale-125">
                  <Icon size={32} />
                </a>
              ))}
            </div>
            <div className="h-px w-24 bg-white/10" />
            <p className="text-white/40 font-bold uppercase tracking-[0.3em] text-xs">Follow our journey</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 500);
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-10 right-10 z-50 w-14 h-14 bg-aahk-teal text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-aahk-navy transition-colors active:scale-90"
        >
          <ArrowUp size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Footer = () => (
  <footer className="bg-white py-20 border-t border-slate-100">
    <div className="wix-container">
      <div className="flex flex-col md:flex-row justify-between items-start gap-16">
        <div className="max-w-xs">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-aahk-navy rounded flex items-center justify-center">
               <span className="text-white font-bold text-[10px]">AAHK</span>
            </div>
            <span className="font-black text-aahk-navy tracking-tight text-xl">Access Abroad</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Empowering talented students from disadvantaged backgrounds in Hong Kong to reach their full potential through overseas education.
          </p>
          <div className="flex items-center gap-2 text-aahk-teal font-bold text-sm">
            <CheckCircle2 size={16} />
            <span>Registered Charity in HK</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-20">
          <div>
            <h4 className="font-black text-aahk-navy uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-sm font-bold text-slate-500">
              <li><a href="#impact" className="hover:text-aahk-teal transition-colors">Impact</a></li>
              <li><a href="#photos" className="hover:text-aahk-teal transition-colors">Photos</a></li>
              <li><a href="#stories" className="hover:text-aahk-teal transition-colors">Stories</a></li>
              <li><a href="#supporters" className="hover:text-aahk-teal transition-colors">Supporters</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-aahk-navy uppercase tracking-widest text-xs mb-8">Connect</h4>
            <ul className="flex flex-col gap-4 text-sm font-bold text-slate-500">
              <li><a href="#" className="hover:text-aahk-teal transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-aahk-teal transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-aahk-teal transition-colors">LinkedIn</a></li>
              <li><a href="mailto:partnerships@accessabroadhk.org" className="hover:text-aahk-teal transition-colors">Email Us</a></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="mt-20 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          © {new Date().getFullYear()} Access Abroad Hong Kong
        </div>
        <div className="flex gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <a href="https://www.accessabroadhk.org/" target="_blank" className="hover:text-aahk-teal transition-colors flex items-center gap-1.5">
            Official Site <ExternalLink size={10} />
          </a>
          <a href="#" className="hover:text-aahk-teal transition-colors">Privacy</a>
          <a href="#" className="hover:text-aahk-teal transition-colors">Terms</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-aahk-teal selection:text-white overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ImpactNumbers />
        <PhotoGallery />
        <Stories />
        <Supporters />
        <SupportUs />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
