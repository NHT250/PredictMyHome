import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, MapPin, Grid, Map as MapIcon, Bed, Bath, Square, TrendingUp, Heart } from 'lucide-react';

const PROPERTIES = [
  {
    id: 'obsidian-monolith',
    title: 'The Obsidian Monolith',
    location: 'Hillside Enclave, Beverly Hills',
    price: 4250000,
    beds: 5,
    baths: 4.5,
    sqft: 5400,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    tag: 'Featured'
  },
  {
    id: 'quartz-retreat',
    title: 'The Quartz Retreat',
    location: 'Aspen Woods',
    price: 3890000,
    beds: 4,
    baths: 3,
    sqft: 3200,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
    tag: 'Pre-Market'
  },
  {
    id: 'azure-cantilever',
    title: 'Azure Cantilever',
    location: 'Coastal Ridge',
    price: 5100000,
    beds: 6,
    baths: 5,
    sqft: 6100,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800',
    tag: 'Price Drop'
  },
  {
    id: 'ivory-pavilion',
    title: 'The Ivory Pavilion',
    location: 'Sanctuary Estates',
    price: 4950000,
    beds: 5,
    baths: 4,
    sqft: 4800,
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800',
    tag: 'New'
  }
];

export default function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-80 flex-shrink-0">
          <div className="sticky top-24 space-y-8">
            <h2 className="text-2xl font-extrabold tracking-tight mb-6 font-headline text-primary">Refine Search</h2>
            
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-widest font-bold text-slate-500">Location</label>
              <div className="relative">
                <input className="w-full bg-white border border-slate-200 px-4 py-3 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Enter city or district..." type="text" />
                <MapPin className="absolute right-3 top-3 text-slate-400 w-5 h-5" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase tracking-widest font-bold text-slate-500">Price Range</label>
                <span className="text-xs font-bold text-primary">$500k - $2.5M</span>
              </div>
              <input className="w-full h-1.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-primary" type="range" />
            </div>

            <button className="w-full bg-secondary text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all hover:opacity-90 shadow-lg shadow-secondary/20">
              Apply Filters
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-primary">Exclusive Listings</h1>
              <p className="text-slate-500 text-sm mt-1">Found 128 curated architectural properties in London</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-slate-100 rounded-lg p-1">
                <button className="p-2 bg-white rounded shadow-sm text-primary">
                  <Grid className="w-5 h-5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                  <MapIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PROPERTIES.map((property, i) => (
              <motion.div 
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <Link to={`/property/${property.id}`}>
                  <div className="relative h-64 overflow-hidden">
                    <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-primary/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded backdrop-blur-md">{property.tag}</span>
                    </div>
                    <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/40 transition-all" onClick={(e) => e.preventDefault()}>
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-extrabold text-primary tracking-tight">{property.title}</h3>
                        <p className="text-sm text-slate-500">{property.location}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-black text-primary">${property.price.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 py-4 border-y border-slate-100">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Bed className="w-4 h-4" />
                        <span className="text-sm font-bold">{property.beds} Beds</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Bath className="w-4 h-4" />
                        <span className="text-sm font-bold">{property.baths} Baths</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Square className="w-4 h-4" />
                        <span className="text-sm font-bold">{property.sqft.toLocaleString()} sqft</span>
                      </div>
                    </div>
                    <div className="prediction-pulse bg-slate-50 p-4 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">AI Prediction</p>
                        <p className="text-sm font-bold text-secondary">High Investment Potential</p>
                      </div>
                      <button className="text-primary font-bold text-xs hover:underline">View Insights</button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
