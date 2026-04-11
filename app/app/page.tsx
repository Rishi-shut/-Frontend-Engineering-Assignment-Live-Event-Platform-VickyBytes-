'use client';

import { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import EventCard from '@/components/EventCard';
import FilterChips from '@/components/FilterChips';
import { events, Category, categories } from '@/data/events';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import SearchOffIcon from '@mui/icons-material/SearchOff';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [showLiveOnly, setShowLiveOnly] = useState(false);

  const liveCount = events.filter((e) => e.isLive).length;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { live: liveCount };
    categories.forEach((cat) => {
      counts[cat] = cat === 'All' ? events.length : events.filter((e) => e.category === cat).length;
    });
    return counts;
  }, [liveCount]);

  const filtered = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        !searchQuery ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.streamer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
      const matchesLive = !showLiveOnly || event.isLive;
      return matchesSearch && matchesCategory && matchesLive;
    });
  }, [searchQuery, activeCategory, showLiveOnly]);

  const liveEvents = filtered.filter((e) => e.isLive);
  const upcomingEvents = filtered.filter((e) => !e.isLive);

  return (
    <div className="mesh-bg" style={{ minHeight: '100vh' }}>
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} showSearch />

      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>

        {/* Hero */}
        <section style={{ textAlign: 'center', padding: '3rem 1rem 2.5rem', position: 'relative' }}>
          {/* Glow blob */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -60%)',
            width: 600, height: 300,
            background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.25)',
            borderRadius: 100, padding: '0.35rem 1rem',
            marginBottom: '1.2rem',
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#ef4444',
              display: 'inline-block',
              animation: 'livePulse 1.5s ease-in-out infinite',
            }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ef4444', letterSpacing: '0.06em' }}>
              {liveCount} EVENTS LIVE RIGHT NOW
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
            color: 'var(--text-primary)',
          }}>
            Watch the World's Best{' '}
            <span className="gradient-text">Live Events</span>
          </h1>

          <p style={{
            fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
            color: 'var(--text-secondary)',
            maxWidth: 560,
            margin: '0 auto 2rem',
            lineHeight: 1.65,
          }}>
            From esports championships to live concerts, sports, and tech conferences — stream it all in one place.
          </p>

          {/* Stats row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            {[
              { label: 'Live Events', value: liveCount, icon: <LiveTvIcon sx={{ fontSize: 18, color: '#ef4444' }} /> },
              { label: 'Total Events', value: events.length, icon: <WhatshotIcon sx={{ fontSize: 18, color: 'var(--accent-gold)' }} /> },
              { label: 'Categories', value: categories.length - 1, icon: '🎯' },
            ].map(({ label, value, icon }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 2 }}>
                  {typeof icon === 'string' ? <span style={{ fontSize: '1rem' }}>{icon}</span> : icon}
                  <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{value}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Filters */}
        <section style={{ marginBottom: '2rem' }}>
          <div style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: '1rem 1.25rem',
            overflowX: 'auto',
          }}>
            <FilterChips
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              showLiveOnly={showLiveOnly}
              onLiveToggle={() => setShowLiveOnly(!showLiveOnly)}
              counts={categoryCounts}
            />
          </div>
        </section>

        {/* Result count */}
        {(searchQuery || activeCategory !== 'All' || showLiveOnly) && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Showing <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> event{filtered.length !== 1 ? 's' : ''}
            {searchQuery && <> for "<em style={{ color: 'var(--primary-light)' }}>{searchQuery}</em>"</>}
          </p>
        )}

        {/* No results */}
        {filtered.length === 0 && (
          <div style={{
            textAlign: 'center', padding: '5rem 2rem',
            color: 'var(--text-secondary)',
          }}>
            <SearchOffIcon sx={{ fontSize: 64, color: 'var(--text-muted)', marginBottom: '1rem', display: 'block', margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>No events found</h3>
            <p style={{ fontSize: '0.9rem' }}>Try different search terms or filters</p>
          </div>
        )}

        {/* Live Now Section */}
        {liveEvents.length > 0 && (
          <section style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.25rem' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: 8, padding: '0.3rem 0.75rem',
              }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#ef4444', display: 'inline-block', animation: 'livePulse 1.5s ease-in-out infinite' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#ef4444', letterSpacing: '0.05em' }}>LIVE NOW</span>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{liveEvents.length} event{liveEvents.length > 1 ? 's' : ''}</span>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}>
              {liveEvents.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Section */}
        {upcomingEvents.length > 0 && (
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {showLiveOnly || liveEvents.length === 0 ? 'All Events' : 'Upcoming Events'}
              </h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{upcomingEvents.length} event{upcomingEvents.length > 1 ? 's' : ''}</span>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}>
              {upcomingEvents.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </section>
        )}
      </main>

      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '2rem 1.5rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span><strong style={{ color: 'var(--primary-light)' }}>StreamVerse</strong> — Live Event Streaming Platform</span>
          <span>Built for VickyBytes Frontend Assignment • 2026</span>
        </div>
      </footer>
    </div>
  );
}
