import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';

const NeuBloomWebsite = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeNav, setActiveNav] = useState('home');
  const [currentPage, setCurrentPage] = useState('home');

  // Sample gallery data - replace with actual images
  const galleryItems = [
    { id: 1, title: 'Spring Renewal', year: 2025, image: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4c0 100%)' },
    { id: 2, title: 'Void and Form', year: 2025, image: 'linear-gradient(135deg, #e8dcc8 0%, #d9cbb5 100%)' },
    { id: 3, title: 'Seasonal Essence', year: 2024, image: 'linear-gradient(135deg, #f0e4d1 0%, #e3d2ba 100%)' },
    { id: 4, title: 'Minimalist Dream', year: 2024, image: 'linear-gradient(135deg, #dcc9b0 0%, #cdb69a 100%)' },
    { id: 5, title: 'White Silence', year: 2025, image: 'linear-gradient(135deg, #f5ede2 0%, #e8dbd0 100%)' },
    { id: 6, title: 'Branch & Bloom', year: 2024, image: 'linear-gradient(135deg, #e9d7c3 0%, #dcc5b1 100%)' },
    { id: 7, title: 'Contemplation', year: 2025, image: 'linear-gradient(135deg, #f2e6d5 0%, #e5d4c4 100%)' },
    { id: 8, title: 'Harmony', year: 2024, image: 'linear-gradient(135deg, #e0cbb5 0%, #d1baa4 100%)' },
    { id: 9, title: 'Sacred Space', year: 2025, image: 'linear-gradient(135deg, #f4e8dd 0%, #e7d6cc 100%)' },
  ];

  const services = [
    { name: 'The Essence', price: '€150-250', description: '3-5 stems, Minimalist, 45-min consult' },
    { name: 'The Statement', price: '€300-600', description: 'Signature size, Complex design, 45-min consult' },
    { name: 'The Masterpiece', price: '€800+', description: 'Bespoke, rare, Custom sourced' },
  ];

  // Navigation Component
  const Navigation = () => (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-40 border-b border-gray-200/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">
          <h1 className="text-2xl tracking-widest font-light" style={{ fontFamily: 'Garamond, serif' }}>
            NEU BLOOM
          </h1>
          <div className="hidden md:flex space-x-8 text-sm tracking-wide">
            {['home', 'works', 'about', 'atelier', 'services', 'book', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => { setCurrentPage(item); setActiveNav(item); }}
                className={`uppercase transition-opacity duration-300 ${
                  activeNav === item ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
                }`}
                style={{ fontFamily: 'Garamond, serif' }}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <button className="text-gray-700 text-xl">☰</button>
          </div>
        </div>
      </div>
    </nav>
  );

  // HOME PAGE
  const HomePage = () => (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="h-screen w-full flex items-center justify-center bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4c0 50%, #f5e6d3 100%)',
        }}></div>
        <div className="relative text-center px-4 max-w-2xl">
          <h2 className="text-6xl md:text-7xl mb-6 text-gray-900 font-light tracking-tight" style={{ fontFamily: 'Garamond, serif' }}>
            NEU BLOOM
          </h2>
          <p className="text-lg md:text-xl text-gray-700 mb-4 font-light" style={{ fontFamily: 'Garamond, serif' }}>
            Luxury Floral Atelier
          </p>
          <button
            onClick={() => { setCurrentPage('works'); setActiveNav('works'); }}
            className="mt-12 px-8 py-3 border border-gray-800 text-gray-800 text-sm tracking-widest hover:bg-gray-800 hover:text-white transition-all duration-500"
            style={{ fontFamily: 'Garamond, serif' }}
          >
            VIEW WORKS
          </button>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg leading-relaxed text-gray-700 mb-6" style={{ fontFamily: 'Garamond, serif' }}>
            We create rare, hand-composed arrangements<br />
            inspired by Japanese minimalism.
          </p>
          <p className="text-base leading-relaxed text-gray-600 space-y-4" style={{ fontFamily: 'Garamond, serif' }}>
            <span className="block">Each stem intentional.</span>
            <span className="block">Negative space honored.</span>
            <span className="block">Seasonality respected.</span>
            <br />
            <span className="block text-sm text-gray-500">By appointment only. Limited production.</span>
            <span className="block text-sm text-gray-500">For those who understand luxury.</span>
          </p>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {galleryItems.slice(0, 3).map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer overflow-hidden aspect-square bg-gradient-to-br from-gray-100 to-gray-200"
              >
                <div
                  className="w-full h-full transition-all duration-500 group-hover:scale-105"
                  style={{ background: item.image }}
                >
                  <div className="w-full h-full flex items-end p-6 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div>
                      <p className="text-white text-sm" style={{ fontFamily: 'Garamond, serif' }}>{item.year}</p>
                      <p className="text-white text-base font-light" style={{ fontFamily: 'Garamond, serif' }}>{item.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <button
              onClick={() => { setCurrentPage('works'); setActiveNav('works'); }}
              className="inline-flex items-center gap-2 text-sm tracking-widest text-gray-800 hover:text-gray-600 transition-colors"
              style={{ fontFamily: 'Garamond, serif' }}
            >
              EXPLORE ALL WORKS <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  // WORKS PAGE
  const WorksPage = () => (
    <div className="pt-20">
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl mb-12 text-gray-900 font-light" style={{ fontFamily: 'Garamond, serif' }}>
            Our Work
          </h2>
          
          {/* Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 aspect-square"
              >
                <div
                  className="w-full h-full transition-all duration-500 group-hover:scale-105"
                  style={{ background: item.image }}
                >
                  <div className="w-full h-full flex flex-col justify-between p-6 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-xs" style={{ fontFamily: 'Garamond, serif' }}>{item.year}</p>
                    <p className="text-white text-lg font-light" style={{ fontFamily: 'Garamond, serif' }}>{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  // ABOUT PAGE
  const AboutPage = () => (
    <div className="pt-20">
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl mb-8 text-gray-900 font-light" style={{ fontFamily: 'Garamond, serif' }}>
              About NEU BLOOM
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Garamond, serif' }}>
              We create rare, hand-composed arrangements inspired by Japanese ikebana and minimalism. Founded in 2020, NEU BLOOM exists to prove that luxury is about subtraction, not addition. Every arrangement is composed with intention. Every moment with us is sacred.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed" style={{ fontFamily: 'Garamond, serif' }}>
              We work seasonally. We limit our appointments. We say no to mass production. Not for everyone. For those who understand that true luxury is simplicity.
            </p>
          </div>
          <div className="h-96 bg-gradient-to-br from-gray-200 to-gray-300 rounded-none"></div>
        </div>

        {/* Philosophy Section */}
        <div className="max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'ARTISTRY', text: 'Every arrangement is hand-composed using ikebana principles developed over centuries.' },
            { title: 'SCARCITY', text: 'We limit production to preserve quality. Not mass production. Masterwork only.' },
            { title: 'SANCTUARY', text: 'Our space is designed for contemplation. Come pause. Come breathe. Come bloom.' },
          ].map((item, idx) => (
            <div key={idx}>
              <h3 className="text-sm tracking-widest text-gray-800 mb-4" style={{ fontFamily: 'Garamond, serif' }}>{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: 'Garamond, serif' }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  // SERVICES PAGE
  const ServicesPage = () => (
    <div className="pt-20">
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-16 text-gray-900 font-light" style={{ fontFamily: 'Garamond, serif' }}>
            Services
          </h2>
          
          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {services.map((service, idx) => (
              <div key={idx} className="border border-gray-200 p-8 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-light mb-4 text-gray-900" style={{ fontFamily: 'Garamond, serif' }}>
                  {service.name}
                </h3>
                <p className="text-2xl text-gray-800 mb-6 font-light" style={{ fontFamily: 'Garamond, serif' }}>
                  {service.price}
                </p>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: 'Garamond, serif' }}>
                  {service.description}
                </p>
                <button className="w-full py-2 border border-gray-800 text-gray-800 text-sm tracking-widest hover:bg-gray-800 hover:text-white transition-all duration-300" style={{ fontFamily: 'Garamond, serif' }}>
                  BOOK NOW
                </button>
              </div>
            ))}
          </div>

          {/* Membership */}
          <div className="max-w-2xl mx-auto border border-gray-200 p-12 text-center">
            <h3 className="text-2xl font-light mb-4 text-gray-900" style={{ fontFamily: 'Garamond, serif' }}>
              Sanctuary Membership
            </h3>
            <p className="text-3xl text-gray-800 mb-6 font-light" style={{ fontFamily: 'Garamond, serif' }}>
              €400-800/month
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed text-sm" style={{ fontFamily: 'Garamond, serif' }}>
              For those seeking ongoing moments of beauty. Fresh arrangement bi-weekly, seasonal variations, priority appointments, and members-only events.
            </p>
            <button className="px-8 py-2 border border-gray-800 text-gray-800 text-sm tracking-widest hover:bg-gray-800 hover:text-white transition-all duration-300" style={{ fontFamily: 'Garamond, serif' }}>
              INQUIRE
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  // BOOK PAGE
  const BookPage = () => (
    <div className="pt-20">
      <section className="py-20 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl mb-8 text-gray-900 font-light" style={{ fontFamily: 'Garamond, serif' }}>
            Reserve Your Moment
          </h2>
          <p className="text-gray-700 mb-12 leading-relaxed" style={{ fontFamily: 'Garamond, serif' }}>
            Book a 45-minute consultation with NEU BLOOM. We'll explore what draws you to flowers. Discover the arrangement that resonates. Enjoy exceptional coffee while we create.
          </p>
          <p className="text-sm text-gray-600 mb-12" style={{ fontFamily: 'Garamond, serif' }}>
            Please arrive calm. This is your time.
          </p>
          <button className="px-12 py-3 border border-gray-800 text-gray-800 text-sm tracking-widest hover:bg-gray-800 hover:text-white transition-all duration-300" style={{ fontFamily: 'Garamond, serif' }}>
            OPEN CALENDAR
          </button>
          <p className="text-xs text-gray-500 mt-12" style={{ fontFamily: 'Garamond, serif' }}>
            Calendly integration would appear below
          </p>
        </div>
      </section>
    </div>
  );

  // CONTACT PAGE
  const ContactPage = () => (
    <div className="pt-20">
      <section className="py-20 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl mb-12 text-gray-900 font-light" style={{ fontFamily: 'Garamond, serif' }}>
            Contact
          </h2>
          <p className="text-gray-700 mb-12 leading-relaxed" style={{ fontFamily: 'Garamond, serif' }}>
            Questions? Get in touch. We respond within 24 hours.
          </p>
          
          <div className="space-y-8 mb-12">
            <div>
              <h3 className="text-sm tracking-widest text-gray-800 mb-2" style={{ fontFamily: 'Garamond, serif' }}>EMAIL</h3>
              <p className="text-gray-600" style={{ fontFamily: 'Garamond, serif' }}>hello@neubloom.com</p>
            </div>
            <div>
              <h3 className="text-sm tracking-widest text-gray-800 mb-2" style={{ fontFamily: 'Garamond, serif' }}>PHONE</h3>
              <p className="text-gray-600" style={{ fontFamily: 'Garamond, serif' }}>+49 (0) 30 XXXX XXXX</p>
            </div>
            <div>
              <h3 className="text-sm tracking-widest text-gray-800 mb-2" style={{ fontFamily: 'Garamond, serif' }}>LOCATION</h3>
              <p className="text-gray-600" style={{ fontFamily: 'Garamond, serif' }}>Berlin, Germany</p>
            </div>
          </div>

          <form className="space-y-6">
            <input type="text" placeholder="Name" className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-800" style={{ fontFamily: 'Garamond, serif' }} />
            <input type="email" placeholder="Email" className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-800" style={{ fontFamily: 'Garamond, serif' }} />
            <textarea placeholder="Message" rows="5" className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-800" style={{ fontFamily: 'Garamond, serif' }}></textarea>
            <button type="submit" className="w-full py-3 border border-gray-800 text-gray-800 text-sm tracking-widest hover:bg-gray-800 hover:text-white transition-all duration-300" style={{ fontFamily: 'Garamond, serif' }}>
              SEND
            </button>
          </form>
        </div>
      </section>
    </div>
  );

  // Image Modal
  const ImageModal = ({ image, onClose }) => (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white max-w-2xl w-full p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-gray-600 text-sm mb-2" style={{ fontFamily: 'Garamond, serif' }}>{image.year}</p>
            <h3 className="text-2xl text-gray-900 font-light" style={{ fontFamily: 'Garamond, serif' }}>{image.title}</h3>
          </div>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-900">
            <X size={24} />
          </button>
        </div>
        <div className="w-full aspect-square mb-8" style={{ background: image.image }}></div>
        <p className="text-gray-700 leading-relaxed text-sm mb-6" style={{ fontFamily: 'Garamond, serif' }}>
          A carefully composed arrangement featuring seasonal blooms arranged with intentionality and mastery. Each element honors the principles of minimalism and negative space.
        </p>
      </div>
    </div>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-white border-t border-gray-200/30 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h3 className="text-lg tracking-widest font-light mb-4 md:mb-0" style={{ fontFamily: 'Garamond, serif' }}>NEU BLOOM</h3>
          <div className="flex space-x-8 text-sm text-gray-600">
            <button onClick={() => { setCurrentPage('about'); setActiveNav('about'); }} className="hover:text-gray-900 transition" style={{ fontFamily: 'Garamond, serif' }}>About</button>
            <button onClick={() => { setCurrentPage('book'); setActiveNav('book'); }} className="hover:text-gray-900 transition" style={{ fontFamily: 'Garamond, serif' }}>Book</button>
            <button onClick={() => { setCurrentPage('contact'); setActiveNav('contact'); }} className="hover:text-gray-900 transition" style={{ fontFamily: 'Garamond, serif' }}>Contact</button>
            <a href="#" className="hover:text-gray-900 transition" style={{ fontFamily: 'Garamond, serif' }}>Instagram</a>
          </div>
        </div>
        <div className="border-t border-gray-200/30 pt-8 text-center text-xs text-gray-500" style={{ fontFamily: 'Garamond, serif' }}>
          © 2025 NEU BLOOM. All rights reserved.
        </div>
      </div>
    </footer>
  );

  // Page Routing
  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage />;
      case 'works': return <WorksPage />;
      case 'about': return <AboutPage />;
      case 'atelier': return <AboutPage />;
      case 'services': return <ServicesPage />;
      case 'book': return <BookPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="bg-white min-h-screen" style={{ fontFamily: 'Garamond, Georgia, serif' }}>
      <Navigation />
      {renderPage()}
      {selectedImage && <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />}
      <Footer />
    </div>
  );
};

export default NeuBloomWebsite;
