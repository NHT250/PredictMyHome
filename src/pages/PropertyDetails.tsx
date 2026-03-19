import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Square, 
  Bed, 
  Bath, 
  TrendingUp, 
  MapPin, 
  Phone, 
  Calendar, 
  ArrowLeft, 
  ArrowRight, 
  Grid, 
  Download,
  Mail,
  User
} from 'lucide-react';

const PROPERTY_DATA = {
  id: 'obsidian-monolith',
  title: 'The Obsidian Monolith',
  price: 4250000,
  area: 5400,
  beds: 5,
  baths: 4.5,
  location: 'Hillside Enclave, Beverly Hills',
  description: `Defined by its cantilevered volumes and seamless integration with the surrounding topography, the Obsidian Monolith represents a zenith in contemporary residential engineering. The structure utilizes a high-performance thermal envelope and passive solar orientation, ensuring environmental efficiency without compromising aesthetic purity.

The interior spaces are curated around a central double-height atrium, which serves as a lung for the property, facilitating natural ventilation and flooding the living zones with diffused northern light. Premium materials, including brushed basalts and white oak, provide a tactile landscape that evolves with the sun's trajectory throughout the day.

Located in the exclusive Hillside Enclave, the property offers unparalleled privacy while maintaining proximity to the district's emerging cultural and culinary hubs. Every sightline has been meticulously calculated to capture framing views of the valley, transforming the horizon into living art.`,
  images: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000',
  ],
  agent: {
    name: 'Julian Vance',
    role: 'Senior Partner',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
  },
  similar: [
    {
      id: 'quartz-retreat',
      title: 'The Quartz Retreat',
      price: 3890000,
      beds: 4,
      location: 'Aspen Woods',
      tag: 'Pre-Market',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'azure-cantilever',
      title: 'Azure Cantilever',
      price: 5100000,
      beds: 6,
      location: 'Coastal Ridge',
      tag: 'Price Drop',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'ivory-pavilion',
      title: 'The Ivory Pavilion',
      price: 4950000,
      beds: 5,
      location: 'Sanctuary Estates',
      image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=600',
    },
  ]
};

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // In a real app, we'd fetch data based on ID
  const property = PROPERTY_DATA;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    navigate('/inquiry-success');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-slate-50 min-h-screen"
    >
      {/* Gallery Section */}
      <section className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[600px] mb-12">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-2xl group"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={property.images[0]} 
              alt={property.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <span className="bg-secondary text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-3 inline-block">Featured Property</span>
              <h1 className="text-5xl font-extrabold tracking-tighter font-headline">{property.title}</h1>
            </div>
          </motion.div>
          
          <div className="md:col-span-1 overflow-hidden rounded-2xl relative group">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={property.images[1]} alt="Interior" />
          </div>
          
          <div className="md:col-span-1 overflow-hidden rounded-2xl relative group">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={property.images[2]} alt="Kitchen" />
          </div>
          
          <div className="md:col-span-2 overflow-hidden rounded-2xl relative group">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={property.images[3]} alt="Master Bedroom" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all cursor-pointer">
              <div className="bg-white/90 px-6 py-3 rounded-full flex items-center gap-3 shadow-xl">
                <Grid className="w-5 h-5 text-primary" />
                <span className="font-bold text-primary text-xs uppercase tracking-widest">View 24 Photos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 space-y-12">
            {/* Features Bar */}
            <div className="bg-white rounded-2xl p-8 flex flex-wrap gap-12 items-center shadow-sm border border-slate-100">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Price</span>
                <div className="text-4xl font-black text-primary font-headline">${property.price.toLocaleString()}</div>
              </div>
              
              <div className="h-12 w-[1px] bg-slate-100 hidden sm:block"></div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <Square className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Area</span>
                  <span className="text-lg font-bold">{property.area.toLocaleString()} <span className="text-xs font-medium opacity-40">sqft</span></span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <Bed className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Beds</span>
                  <span className="text-lg font-bold">{property.beds}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <Bath className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Baths</span>
                  <span className="text-lg font-bold">{property.baths}</span>
                </div>
              </div>
            </div>

            {/* Prediction Pulse */}
            <div className="bg-white rounded-2xl p-8 border-l-4 border-secondary relative overflow-hidden shadow-sm">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-bold font-headline text-primary flex items-center gap-3">
                    <TrendingUp className="text-secondary w-6 h-6" />
                    Predictive Market Analysis
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 max-w-md font-medium leading-relaxed">
                    Our proprietary algorithm predicts a 4.2% equity growth in this specific micro-neighborhood over the next 18 months.
                  </p>
                </div>
                <button className="bg-secondary text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-[0.15em] hover:opacity-90 transition-all shadow-lg shadow-secondary/20 whitespace-nowrap">
                  Download Report
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-8">
              <h2 className="text-3xl font-extrabold tracking-tight font-headline text-primary">Architectural Narrative</h2>
              <div className="bg-slate-200 h-[1px] w-full"></div>
              <div className="text-slate-600 text-lg font-light leading-relaxed space-y-6 whitespace-pre-line">
                {property.description}
              </div>
            </div>

            {/* Map Section */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold font-headline text-primary flex items-center gap-3">
                <MapPin className="w-6 h-6" />
                Precise Location
              </h2>
              <div className="w-full h-96 rounded-2xl overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-1000 border border-slate-200 shadow-inner">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                  alt="Map Location" 
                />
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <aside className="sticky top-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-50">
                  <img className="w-full h-full object-cover" src={property.agent.image} alt={property.agent.name} />
                </div>
                <div>
                  <h4 className="font-bold text-primary font-headline text-lg">{property.agent.name}</h4>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{property.agent.role}</span>
                </div>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input 
                      className="w-full bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary/5 pl-12 py-4 font-medium transition-all text-sm" 
                      placeholder="Enter your name" 
                      type="text"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input 
                      className="w-full bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary/5 pl-12 py-4 font-medium transition-all text-sm" 
                      placeholder="email@example.com" 
                      type="email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Inquiry Message</label>
                  <textarea 
                    className="w-full bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary/5 px-4 py-4 font-medium transition-all text-sm resize-none" 
                    placeholder="I am interested in viewing this property..." 
                    rows={4}
                  ></textarea>
                </div>

                <button className="w-full bg-primary text-white py-5 rounded-xl font-bold tracking-[0.1em] text-xs uppercase hover:bg-primary/90 transition-all active:scale-[0.98] shadow-xl shadow-primary/20">
                  Submit Inquiry
                </button>
              </form>

              <div className="mt-10 pt-10 border-t border-slate-100 space-y-4">
                <button className="flex items-center gap-4 text-xs font-bold text-primary hover:text-secondary transition-colors w-full uppercase tracking-widest">
                  <Phone className="w-4 h-4" />
                  Request Direct Callback
                </button>
                <button className="flex items-center gap-4 text-xs font-bold text-primary hover:text-secondary transition-colors w-full uppercase tracking-widest">
                  <Calendar className="w-4 h-4" />
                  Schedule Virtual Tour
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Listings */}
        <section className="mt-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight font-headline text-primary">Contextual Discoveries</h2>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-primary">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-primary">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {property.similar.map((item) => (
              <Link key={item.id} to={`/property/${item.id}`} className="bg-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100">
                <div className="h-72 overflow-hidden relative">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={item.image} alt={item.title} />
                  {item.tag && (
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-lg">
                      {item.tag}
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">{item.location}</span>
                  <h3 className="text-2xl font-extrabold text-primary font-headline mb-6 tracking-tight">{item.title}</h3>
                  <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                    <span className="text-xl font-black text-primary">${item.price.toLocaleString()}</span>
                    <div className="flex items-center gap-3 text-slate-400">
                      <Bed className="w-4 h-4" />
                      <span className="text-xs font-bold">{item.beds}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </motion.div>
  );
}
