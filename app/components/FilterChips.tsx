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
      gap: '0.5rem',
      flexWrap: 'wrap',
      padding: '0.25rem 0',
    }}>
      {/* Live Now toggle */}
      <button
        onClick={onLiveToggle}
        id="live-filter-toggle"
        style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '0.45rem 0.9rem',
          borderRadius: 100,
          border: `1px solid ${showLiveOnly ? 'rgba(239,68,68,0.5)' : 'var(--border)'}`,
          background: showLiveOnly ? 'rgba(239,68,68,0.15)' : 'var(--bg-elevated)',
          color: showLiveOnly ? '#ef4444' : 'var(--text-secondary)',
          cursor: 'pointer',
          fontSize: '0.8rem',
          fontWeight: 600,
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
        }}
      >
        <LiveTvIcon sx={{ fontSize: 14 }} />
        Live Now
        {counts['live'] > 0 && (
          <span style={{
            background: '#ef4444',
            color: 'white',
            borderRadius: '50%',
            width: 18, height: 18,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.65rem', fontWeight: 700,
          }}>
            {counts['live']}
          </span>
        )}
      </button>

      {/* Divider */}
      <div style={{ width: 1, height: 24, background: 'var(--border)', flexShrink: 0 }} />

      {/* Category chips */}
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        const colors = categoryColors[cat];
        const count = counts[cat] ?? 0;

        return (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            id={`filter-${cat.toLowerCase()}`}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '0.45rem 0.9rem',
              borderRadius: 100,
              border: `1px solid ${isActive ? colors.active + '80' : 'var(--border)'}`,
              background: isActive ? colors.bg : 'var(--bg-elevated)',
              color: isActive ? colors.active : 'var(--text-secondary)',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: isActive ? 700 : 500,
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              transform: isActive ? 'scale(1.02)' : 'scale(1)',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.borderColor = colors.active + '50';
                (e.currentTarget as HTMLElement).style.color = colors.active;
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
              }
            }}
          >
            {categoryIcons[cat]}
            {cat}
            {count > 0 && (
              <span style={{
                background: isActive ? colors.active : 'var(--bg-modal)',
                color: isActive ? 'white' : 'var(--text-muted)',
                borderRadius: 6,
                padding: '0px 5px',
                fontSize: '0.65rem', fontWeight: 700,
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
