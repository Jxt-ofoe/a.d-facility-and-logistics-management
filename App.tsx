
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Phone, 
  MessageCircle, 
  Star, 
  ChevronRight, 
  CheckCircle2, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook,
  ArrowRight
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, REVIEWS, GALLERY, getIcon } from './constants';

// --- Shared Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex flex-col">
              <span className="text-xl font-bold text-blue-900 leading-tight">A.D FACILITY</span>
              <span className="text-xs font-semibold tracking-widest text-emerald-600">& LOGISTICS</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                  location.pathname === link.path ? 'text-emerald-600 font-bold' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="emerald-gradient text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
            >
              <Phone size={16} />
              <span>Call Now</span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 border-b border-gray-50 last:border-0"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 flex flex-col space-y-3">
              <a 
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="emerald-gradient text-white text-center py-4 rounded-xl font-bold flex items-center justify-center space-x-2"
              >
                <Phone size={18} />
                <span>Call +233 24 712 8098</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white leading-tight">A.D FACILITY</h3>
              <p className="text-emerald-400 text-xs font-semibold tracking-widest">& LOGISTICS MANAGEMENT</p>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Professional residential and commercial cleaning services across Accra. Known for excellence, punctuality, and respect.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b border-slate-800 pb-2">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-emerald-400 transition-colors">Our Services</Link></li>
              <li><Link to="/reviews" className="hover:text-emerald-400 transition-colors">Testimonials</Link></li>
              <li><Link to="/gallery" className="hover:text-emerald-400 transition-colors">Work Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b border-slate-800 pb-2">Our Services</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>Residential Cleaning</li>
              <li>Commercial & Office</li>
              <li>Deep Cleaning</li>
              <li>Post-Construction</li>
              <li>Floor Scrubbing</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b border-slate-800 pb-2">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="text-emerald-400 shrink-0" size={18} />
                <span className="text-slate-400">{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-emerald-400 shrink-0" size={18} />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-slate-400 hover:text-white">{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="text-emerald-400 shrink-0" size={18} />
                <span className="text-slate-400">{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} A.D Facility and Logistics Management. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => (
  <a 
    href={`https://wa.me/${BUSINESS_INFO.phoneRaw}`}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={32} />
  </a>
);

// --- Page Components ---

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/accra-clean/1920/1080" 
            alt="Professional Cleaning Services" 
            className="w-full h-full object-cover brightness-[0.45]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 px-4 py-2 rounded-full mb-6">
              <Star className="text-yellow-400 fill-yellow-400" size={16} />
              <span className="text-sm font-bold">⭐ {BUSINESS_INFO.rating} Google Rating (10 Reviews)</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Professional Facility & Cleaning Services <span className="text-emerald-400">You Can Trust</span>
            </h1>
            <p className="text-lg md:text-xl mb-10 text-slate-200">
              Reliable, punctual, and high-quality residential & commercial cleaning solutions across Accra. We leave every space spotless and fresh.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="emerald-gradient text-white px-8 py-4 rounded-xl font-bold shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-3"
              >
                <Phone size={20} />
                <span>Call Now</span>
              </a>
              <Link 
                to="/contact"
                className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all text-center"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-around items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
           <div className="flex items-center space-x-2"><CheckCircle2 className="text-emerald-600" /> <span className="font-bold">Accra Licensed</span></div>
           <div className="flex items-center space-x-2"><CheckCircle2 className="text-emerald-600" /> <span className="font-bold">Eco-Friendly Tools</span></div>
           <div className="flex items-center space-x-2"><CheckCircle2 className="text-emerald-600" /> <span className="font-bold">Professional Staff</span></div>
           <div className="flex items-center space-x-2"><CheckCircle2 className="text-emerald-600" /> <span className="font-bold">Insured Service</span></div>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Quality Services We Offer</h2>
            <div className="w-20 h-1.5 bg-emerald-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((s) => (
              <div key={s.id} className="group bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:shadow-xl transition-all">
                <div className="w-14 h-14 emerald-gradient text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  {getIcon(s.icon, 'w-7 h-7')}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 mb-6 line-clamp-2">{s.description}</p>
                <Link to="/services" className="text-emerald-600 font-bold flex items-center text-sm group-hover:translate-x-1 transition-transform">
                  Learn More <ChevronRight size={16} />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center space-x-2 text-slate-500 hover:text-blue-900 font-medium border-b border-transparent hover:border-blue-900 pb-1 transition-all">
              <span>View all services</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Preview */}
      <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">What Our Clients Are Saying</h2>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Join our list of satisfied residential and commercial clients in Accra who trust us with their spaces.
              </p>
              <div className="flex items-center space-x-1 mb-8">
                {[...Array(5)].map((_, i) => <Star key={i} size={24} className="text-yellow-400 fill-yellow-400" />)}
                <span className="ml-2 font-bold text-2xl">4.8 / 5</span>
              </div>
            </div>
            <div className="md:w-1/2 space-y-6">
              {REVIEWS.slice(0, 2).map((r) => (
                <div key={r.id} className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl">
                  <p className="italic text-lg mb-6 text-blue-50">"{r.comment}"</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-400">{r.name}</span>
                    <span className="text-blue-300 text-sm">{r.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="bg-white">
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">About Us</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Providing quality cleaning solutions with a focus on reliability and professionalism.</p>
        </div>
      </div>
      
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/cleaner/600/800" 
                alt="Our Cleaning Professional" 
                className="rounded-3xl shadow-2xl z-10 relative"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 emerald-gradient rounded-3xl -z-10"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-100 rounded-3xl -z-10"></div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-8 leading-tight">Our Commitment to Excellence</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              A.D Facility and Logistics Management is committed to delivering professional, timely, and high-quality cleaning services. Our team is respectful, detail-oriented, and dedicated to leaving every space looking beautiful and smelling fresh.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Professional Staff', desc: 'Background-checked and highly trained professionals.' },
                { title: 'Property Respect', desc: 'We treat your space and items with the utmost care.' },
                { title: 'Clear Communication', desc: 'Responsive and transparent client updates.' },
                { title: 'On-Time Delivery', desc: 'We respect your schedule and work within agreed timelines.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="w-10 h-10 shrink-0 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h2 className="text-3xl font-bold text-blue-900 mb-16">Why Choose A.D Facility & Logistics?</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="bg-white p-10 rounded-3xl shadow-sm">
                <div className="text-emerald-600 mb-6 flex justify-center"><Star size={40} className="fill-emerald-100" /></div>
                <h3 className="text-xl font-bold mb-4">High Standards</h3>
                <p className="text-slate-600">We don't just clean; we sanitize and transform your environment using premium products.</p>
              </div>
              <div className="bg-white p-10 rounded-3xl shadow-sm">
                <div className="text-emerald-600 mb-6 flex justify-center"><Clock size={40} /></div>
                <h3 className="text-xl font-bold mb-4">Punctuality</h3>
                <p className="text-slate-600">We arrive on time and complete the job within the agreed window, respecting your productivity.</p>
              </div>
              <div className="bg-white p-10 rounded-3xl shadow-sm">
                <div className="text-emerald-600 mb-6 flex justify-center"><MessageCircle size={40} /></div>
                <h3 className="text-xl font-bold mb-4">Great Communication</h3>
                <p className="text-slate-600">From the first quote to final inspection, we maintain open lines with our clients.</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

const ServicesPage = () => {
  return (
    <div className="bg-white">
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">Our Services</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Comprehensive cleaning and facility management tailored to your needs.</p>
        </div>
      </div>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((s) => (
            <div key={s.id} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-8">
                {getIcon(s.icon, 'w-8 h-8')}
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">{s.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{s.description}</p>
              <div className="mt-8 pt-8 border-t border-slate-50">
                <Link to="/contact" className="text-blue-900 font-bold flex items-center hover:text-emerald-600">
                  Get a Quote <ChevronRight size={18} className="ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <section className="bg-emerald-600 py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Need a custom cleaning schedule?</h2>
          <p className="text-emerald-50 mb-8">Whether it's weekly, monthly, or a one-time deep clean, we adapt to your specific requirements.</p>
          <a 
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="inline-block bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold shadow-lg hover:bg-slate-100 transition-colors"
          >
            Talk to an Expert
          </a>
        </div>
      </section>
    </div>
  );
};

const ReviewsPage = () => {
  return (
    <div className="bg-white pb-24">
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">Client Reviews</h1>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Star className="text-yellow-400 fill-yellow-400" />
            <span className="text-2xl font-bold text-slate-800">4.8 Average Rating</span>
          </div>
          <p className="text-slate-500">Based on Google Reviews and Direct Feedback</p>
        </div>
      </div>

      <section className="pt-24 max-w-5xl mx-auto px-4">
        <div className="space-y-8">
          {REVIEWS.map((r) => (
            <div key={r.id} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-8 items-start">
              <div className="shrink-0 w-16 h-16 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center font-bold text-2xl">
                {r.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h3 className="text-xl font-bold text-blue-900">{r.name}</h3>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={`${i < Math.floor(r.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed mb-4 italic">"{r.comment}"</p>
                <p className="text-slate-400 text-sm font-medium">{r.date} • Verified Client</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center bg-blue-50 p-12 rounded-3xl border border-blue-100">
           <h3 className="text-2xl font-bold text-blue-900 mb-4">Already worked with us?</h3>
           <p className="text-slate-600 mb-8">We value your feedback. Let us know how we did on your last job!</p>
           <button className="bg-blue-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-800 transition-colors">
             Leave a Review
           </button>
        </div>
      </section>
    </div>
  );
};

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Residential', 'Commercial', 'Post-Construction', 'Carpet'];

  const filteredItems = selectedCategory === 'All' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === selectedCategory);

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">Our Work Gallery</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Visual proof of our commitment to quality and attention to detail.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
                selectedCategory === cat 
                ? 'emerald-gradient text-white shadow-lg' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-3xl bg-slate-100 aspect-[4/3]">
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <div>
                  <span className="bg-emerald-500 text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full mb-2 inline-block">
                    {item.category}
                  </span>
                  <h4 className="text-white font-bold text-xl">{item.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', service: '', location: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', phone: '', service: '', location: '', message: '' });
      alert('Thank you! Your quote request has been sent. We will contact you shortly.');
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">Contact Us</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Get a free, no-obligation quote today.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Let's Talk!</h2>
              <p className="text-slate-600 leading-relaxed">
                Whether it's for your home or business, our professional team is ready to help. Book a professional cleaning today and experience the difference.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-900 flex items-center justify-center shrink-0">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Address</h4>
                  <p className="text-slate-500">{BUSINESS_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Phone</h4>
                  <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-slate-500 hover:text-emerald-600 font-medium">{BUSINESS_INFO.phone}</a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  <Clock />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Business Hours</h4>
                  <p className="text-slate-500">{BUSINESS_INFO.hours}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-900 text-white p-8 rounded-3xl">
              <h4 className="font-bold mb-4">Service Area</h4>
              <p className="text-slate-400 text-sm mb-4">We proudly serve all residential and commercial areas in Accra, Ghana.</p>
              <div className="flex items-center space-x-2 text-emerald-400 font-bold">
                 <CheckCircle2 size={16} /> <span>Prompt Response</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-100 shadow-xl">
              <h3 className="text-2xl font-bold text-blue-900 mb-8">Request a Quote</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      required 
                      value={formState.phone}
                      onChange={(e) => setFormState({...formState, phone: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                      placeholder="+233..."
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Service Type</label>
                    <select 
                      required
                      value={formState.service}
                      onChange={(e) => setFormState({...formState, service: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    >
                      <option value="">Select Service</option>
                      {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Location</label>
                    <input 
                      type="text" 
                      required 
                      value={formState.location}
                      onChange={(e) => setFormState({...formState, location: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                      placeholder="Area in Accra"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">How can we help?</label>
                  <textarea 
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    placeholder="Specific requirements or questions..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={submitted}
                  className="w-full emerald-gradient text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50"
                >
                  {submitted ? 'Sending...' : 'Get My Quote'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
