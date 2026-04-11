'use client';

import { categories, Category } from '@/data/events';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import ComputerIcon from '@mui/icons-material/Computer';
import PaletteIcon from '@mui/icons-material/Palette';
import MovieIcon from '@mui/icons-material/Movie';
import GridViewIcon from '@mui/icons-material/GridView';

const categoryIcons: Record<string, React.ReactNode> = {
  All: <GridViewIcon sx={{ fontSize: 15 }} />,
  Gaming: <SportsEsportsIcon sx={{ fontSize: 15 }} />,
  Music: <MusicNoteIcon sx={{ fontSize: 15 }} />,
  Sports: <SportsSoccerIcon sx={{ fontSize: 15 }} />,
  Tech: <ComputerIcon sx={{ fontSize: 15 }} />,
  Art: <PaletteIcon sx={{ fontSize: 15 }} />,
  Film: <MovieIcon sx={{ fontSize: 15 }} />,
};

const categoryColors: Record<string, { active: string; bg: string }> = {
  All: { active: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  Gaming: { active: '#6366f1', bg: 'rgba(99,102,241,0.12)' },
  Music: { active: '#d946ef', bg: 'rgba(217,70,239,0.12)' },
  Sports: { active: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  Tech: { active: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  Art: { active: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  Film: { active: '#f43f5e', bg: 'rgba(244,63,94,0.12)' },
};

interface FilterChipsProps {
  activeCategory: Category;
  onCategoryChange: (cat: Category) => void;
  showLiveOnly: boolean;
  onLiveToggle: () => void;
  counts: Record<string, number>;
}

export default function FilterChips({
  activeCategory,
  onCategoryChange,
  showLiveOnly,
  onLiveToggle,
  counts,
}: FilterChipsProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      flexWrap: 'wrap',
      padding: '0.5rem 0',
    }}>
      {/* Live Now toggle */}
      <button
        onClick={onLiveToggle}
        id="live-filter-toggle"
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '0.55rem 1.1rem',
          borderRadius: 100,
          border: `1px solid ${showLiveOnly ? 'rgba(239,68,68,0.3)' : 'var(--border)'}`,
          background: showLiveOnly ? 'rgba(239,68,68,0.1)' : 'var(--bg-elevated)',
          color: showLiveOnly ? '#ef4444' : 'var(--text-secondary)',
          cursor: 'pointer',
          fontSize: '0.85rem',
          fontWeight: 700,
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          whiteSpace: 'nowrap',
          boxShadow: showLiveOnly ? '0 0 15px rgba(239,68,68,0.2)' : 'none',
        }}
        onMouseEnter={(e) => {
          if (!showLiveOnly) {
            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(239,68,68,0.4)';
            (e.currentTarget as HTMLElement).style.color = '#ef4444';
          }
        }}
        onMouseLeave={(e) => {
          if (!showLiveOnly) {
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
            (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
          }
        }}
      >
        <LiveTvIcon sx={{ fontSize: 16 }} />
        Live Now
        {counts['live'] > 0 && (
          <span style={{
            background: '#ef4444',
            color: 'white',
            borderRadius: 10,
            padding: '0px 6px',
            marginLeft: 4,
            fontSize: '0.7rem', fontWeight: 800,
            boxShadow: '0 2px 4px rgba(239,68,68,0.3)',
          }}>
            {counts['live']}
          </span>
        )}
      </button>

      {/* Divider */}
      <div style={{ width: 1, height: 28, background: 'var(--border)', margin: '0 0.5rem', opacity: 0.5 }} />

      {/* Category chips */}
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        const colors = categoryColors[cat] || { active: '#3b82f6', bg: 'rgba(59,130,246,0.1)' };
        const count = counts[cat] ?? 0;

        return (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            id={`filter-${cat.toLowerCase()}`}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '0.55rem 1.1rem',
              borderRadius: 100,
              border: `1px solid ${isActive ? colors.active + '50' : 'var(--border)'}`,
              background: isActive ? colors.bg : 'var(--bg-elevated)',
              color: isActive ? colors.active : 'var(--text-secondary)',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: isActive ? 700 : 500,
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              transform: isActive ? 'translateY(-1px)' : 'none',
              boxShadow: isActive ? `0 4px 12px ${colors.active}20` : 'none',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.borderColor = colors.active + '40';
                (e.currentTarget as HTMLElement).style.color = colors.active;
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
                (e.currentTarget as HTMLElement).style.transform = 'none';
              }
            }}
          >
            {categoryIcons[cat]}
            {cat}
            {count > 0 && (
              <span style={{
                background: isActive ? colors.active : 'var(--border)',
                color: isActive ? 'white' : 'var(--text-muted)',
                borderRadius: 8,
                padding: '0px 6px',
                fontSize: '0.7rem', fontWeight: 700,
                minWidth: 18,
                textAlign: 'center',
              }}>
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
