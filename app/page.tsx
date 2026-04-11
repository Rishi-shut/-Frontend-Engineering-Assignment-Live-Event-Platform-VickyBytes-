'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import FilterChips from '../components/FilterChips';
import { initialEvents, EventCategory } from '../data/events';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import GroupsIcon from '@mui/icons-material/Groups';
import LiveTvIcon from '@mui/icons-material/LiveTv';

export default function EventListingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'All'>('All');
  const [liveOnly, setLiveOnly] = useState(false);
  const [events, setEvents] = useState(initialEvents);
  const [isLoaded, setIsLoaded] = useState(false);

  // Animation on load
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch = 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.streamer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
      const matchesLive = !liveOnly || event.isLive;

      return matchesSearch && matchesCategory && matchesLive;
    });
  }, [searchTerm, selectedCategory, liveOnly, events]);

  const stats = [
    { label: 'Active Streams', value: '428', icon: <LiveTvIcon sx={{ color: '#3b82f6' }} /> },
    { label: 'Live Viewers', value: '1.2M+', icon: <GroupsIcon sx={{ color: '#3b82f6' }} /> },
    { label: 'Events Today', value: '15', icon: <TrendingUpIcon sx={{ color: '#3b82f6' }} /> },
  ];

  // Calculate counts for categories and live status
  const counts = useMemo(() => {
    const c: Record<string, number> = { live: 0 };
    events.forEach(e => {
      if (e.isLive) c.live++;
      c[e.category] = (c[e.category] || 0) + 1;
    });
    return c;
  }, [events]);

  return (
    <div className="min-h-screen pb-20">
      <Navbar onSearchChange={setSearchTerm} searchQuery={searchTerm} />
      
      <main className="max-w-[1600px] w-full mx-auto px-4 pt-10 sm:pt-16 lg:px-12">
        
        {/* HERO SECTION */}
        <section className={`transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ marginBottom: '4rem' }}>
          <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12 border border-white/5 shadow-2xl" style={{ background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.6) 100%)', backdropFilter: 'blur(20px)' }}>
            {/* Background Blob */}
            <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -z-10"></div>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
              <div className="max-w-2xl text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  StreamVerse Live
                </div>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
                  Next-Generation <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Live Experiences.</span>
                </h1>
                <p className="text-slate-400 text-lg sm:text-xl mb-10 max-w-xl leading-relaxed font-medium">
                  Join millions watching exclusive concerts, premium esports, and tech keynotes in zero-latency 8K quality with immersive interactivity.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-12 pt-4">
                  {stats.map((stat, i) => (
                    <div key={i} className="flex flex-col items-center md:items-start group">
                      <div className="flex items-center gap-2.5 text-primary font-bold text-2xl mb-1.5 group-hover:scale-110 transition-transform">
                        {stat.icon}
                        {stat.value}
                      </div>
                      <div className="text-text-muted text-xs uppercase font-bold tracking-widest">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="hidden lg:block w-80 h-80 relative group">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl group-hover:bg-primary/50 transition-colors"></div>
                <div className="relative z-10 w-full h-full glass rounded-[40px] border border-white/10 flex items-center justify-center overflow-hidden shadow-glow">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
                  <LiveTvIcon sx={{ fontSize: 140, color: 'var(--primary)', filter: 'drop-shadow(0 0 20px rgba(59,130,246,0.5))' }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FILTERS SECTION */}
        <section className="py-2 mb-8">
          <FilterChips 
            activeCategory={selectedCategory as any} 
            onCategoryChange={setSelectedCategory}
            showLiveOnly={liveOnly}
            onLiveToggle={() => setLiveOnly(!liveOnly)}
            counts={counts}
          />
        </section>

        {/* GRIDS SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 xl:gap-10">
          {filteredEvents.map((event, index) => (
            <div 
              key={event.id}
              className={`transition-all duration-700 delay-[${index * 50}ms] transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <EventCard event={event} index={index} />
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-40">
            <LiveTvIcon sx={{ fontSize: 80, color: 'var(--white-10)', mb: 2 }} />
            <h3 className="text-2xl font-bold mb-2">No events found</h3>
            <p className="text-muted">Try adjusting your filters or search term</p>
            <button 
              onClick={() => {setSearchTerm(''); setSelectedCategory('All'); setLiveOnly(false);}}
              className="mt-6 text-primary font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
