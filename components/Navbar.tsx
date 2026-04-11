'use client';

import Link from 'next/link';
import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LiveTvIcon from '@mui/icons-material/LiveTv';

interface NavbarProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  showSearch?: boolean;
}

export default function Navbar({ searchQuery = '', onSearchChange, showSearch = true }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifPop, setNotifPop] = useState(false);

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(10, 10, 15, 0.85)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', height: '64px', gap: '1.5rem' }}>
          
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--primary-gradient)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
            }}>
              <LiveTvIcon sx={{ fontSize: 20, color: 'white' }} />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--text-primary)', letterSpacing: '-0.04em' }}>
              Stream<span style={{ color: 'var(--primary)' }}>Verse</span>
            </span>
          </Link>

          {/* Desktop Search */}
          {showSearch && (
            <div style={{ flex: 1, maxWidth: 480, display: 'flex', alignItems: 'center', position: 'relative' }}
              className="hidden-mobile">
              <SearchIcon sx={{ position: 'absolute', left: 12, color: 'var(--text-secondary)', fontSize: 20 }} />
              <input
                type="text"
                placeholder="Search events, artists, teams..."
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 1rem 0.55rem 2.5rem',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  color: 'var(--text-primary)',
                  fontSize: '0.875rem',
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => (e.target.style.borderColor = 'var(--primary)')}
                onBlur={(e) => (e.target.style.borderColor = 'var(--border)')}
              />
            </div>
          )}

          {/* Nav Links (desktop) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginLeft: 'auto' }}
            className="hidden-mobile">
            {['Live', 'Upcoming', 'Categories'].map((item) => (
              <Link key={item} href="/" style={{
                textDecoration: 'none',
                color: 'var(--text-secondary)',
                padding: '0.4rem 0.75rem',
                borderRadius: 8,
                fontSize: '0.875rem',
                fontWeight: 500,
                transition: 'all 0.2s',
              }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--text-primary)';
                  (e.target as HTMLElement).style.background = 'var(--bg-elevated)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--text-secondary)';
                  (e.target as HTMLElement).style.background = 'transparent';
                }}>
                {item}
              </Link>
            ))}
          </div>

          {/* Right icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
            <button
              onClick={() => setNotifPop(!notifPop)}
              style={{
                position: 'relative',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '0.5rem',
                cursor: 'pointer',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                transition: 'all 0.2s',
              }}
              title="Notifications"
            >
              <NotificationsIcon sx={{ fontSize: 20 }} />
              <span style={{
                position: 'absolute', top: 4, right: 4,
                width: 8, height: 8, borderRadius: '50%',
                background: 'var(--accent-live)',
                border: '1.5px solid var(--bg-base)',
              }} />
            </button>

            {/* Avatar */}
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--bg-elevated)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer',
              color: 'var(--primary)', flexShrink: 0,
              border: '1.5px solid var(--primary)',
            }}>
              U
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '0.5rem',
                cursor: 'pointer',
                color: 'var(--text-secondary)',
                display: 'none',
              }}
              className="show-mobile"
            >
              {mobileOpen ? <CloseIcon sx={{ fontSize: 20 }} /> : <MenuIcon sx={{ fontSize: 20 }} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            padding: '1rem 0',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}>
            {showSearch && (
              <div style={{ position: 'relative', marginBottom: '0.5rem' }}>
                <SearchIcon sx={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', fontSize: 18 }} />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem 1rem 0.6rem 2.5rem',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--text-primary)',
                    fontSize: '0.875rem',
                  }}
                />
              </div>
            )}
            {['Live', 'Upcoming', 'Categories'].map((item) => (
              <Link key={item} href="/" style={{
                textDecoration: 'none',
                color: 'var(--text-secondary)',
                padding: '0.6rem 0.75rem',
                borderRadius: 8,
                fontSize: '0.9rem',
                fontWeight: 500,
              }}>
                {item}
              </Link>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
