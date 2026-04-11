'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShareIcon from '@mui/icons-material/Share';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CheckIcon from '@mui/icons-material/Check';
import { Event, formatViewerCount, formatScheduledDate } from '@/data/events';

interface EventCardProps {
  event: Event;
  index: number;
}

const categoryColors: Record<string, string> = {
  Gaming: '#6366f1',
  Music: '#d946ef',
  Sports: '#10b981',
  Tech: '#3b82f6',
  Art: '#f59e0b',
  Film: '#f43f5e',
};

export default function EventCard({ event, index }: EventCardProps) {
  const router = useRouter();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(event.likes);
  const [shared, setShared] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { date, time } = formatScheduledDate(event.scheduledAt);
  const catColor = categoryColors[event.category] || '#7c3aed';

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShared(true);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/event/${event.id}`);
    }
    setTimeout(() => setShared(false), 2000);
  };

  const handleView = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/event/${event.id}`);
  };

  const animDelay = (index % 12) * 50;

  return (
    <article
      onClick={() => router.push(`/event/${event.id}`)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: 'var(--bg-surface)',
        border: `1px solid ${isHovered ? 'var(--primary)' : 'var(--border)'}`,
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: isHovered
          ? 'var(--shadow-refined)'
          : '0 4px 6px -1px rgba(0, 0, 0, 0.2)',
        animationDelay: `${animDelay}ms`,
        animationFillMode: 'both',
      }}
      className="fade-in-up"
    >
      {/* Image */}
      <div style={{ position: 'relative', paddingTop: '56.25%', overflow: 'hidden', background: 'var(--bg-elevated)' }}>
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event.image}
            alt={event.title}
            onError={() => setImgError(true)}
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            }}
          />
        ) : (
          <div style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(135deg, ${catColor}33, var(--bg-elevated))`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <PlayCircleIcon sx={{ fontSize: 64, color: catColor, opacity: 0.5 }} />
          </div>
        )}

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,10,15,0.8) 0%, transparent 50%)',
        }} />

        {/* Badges row */}
        <div style={{
          position: 'absolute', top: 10, left: 10, right: 10,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          {/* Live / category badge */}
          {event.isLive ? (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              background: 'rgba(239,68,68,0.9)',
              backdropFilter: 'blur(8px)',
              padding: '3px 10px', borderRadius: 20,
              fontSize: '0.7rem', fontWeight: 700, color: 'white',
              letterSpacing: '0.05em',
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: 'white',
                display: 'inline-block',
                animation: 'livePulse 1.5s ease-in-out infinite',
              }} />
              LIVE
            </div>
          ) : (
            <div style={{
              background: `${catColor}cc`,
              backdropFilter: 'blur(8px)',
              padding: '3px 10px', borderRadius: 20,
              fontSize: '0.7rem', fontWeight: 600, color: 'white',
            }}>
              {event.category}
            </div>
          )}

          {/* Viewer count (live only) */}
          {event.isLive && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
              padding: '3px 8px', borderRadius: 20,
              fontSize: '0.7rem', color: 'var(--text-secondary)',
            }}>
              <VisibilityIcon sx={{ fontSize: 12 }} />
              {formatViewerCount(event.viewerCount)}
            </div>
          )}
        </div>

        {/* Duration badge (bottom right) */}
        <div style={{
          position: 'absolute', bottom: 8, right: 8,
          background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
          padding: '2px 8px', borderRadius: 6,
          fontSize: '0.7rem', color: 'white', fontWeight: 500,
        }}>
          {event.duration}
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Streamer + category */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '0.5rem' }}>
          <div style={{
            width: 24, height: 24, borderRadius: '50%',
            background: `linear-gradient(135deg, ${catColor}, var(--bg-elevated))`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.6rem', fontWeight: 700, color: 'white', flexShrink: 0,
          }}>
            {event.streamerAvatar}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            {event.streamer}
          </span>
          {!event.isLive && (
            <span style={{
              marginLeft: 'auto',
              fontSize: '0.65rem', fontWeight: 600,
              color: catColor,
              background: `${catColor}20`,
              padding: '2px 6px', borderRadius: 6,
            }}>
              {event.category}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: '0.95rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.35,
          marginBottom: '0.6rem',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          letterSpacing: '-0.01em',
        }}>
          {event.title}
        </h3>

        {/* Date/Time */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          fontSize: '0.75rem', color: 'var(--text-secondary)',
          marginBottom: '0.9rem',
        }}>
          <CalendarTodayIcon sx={{ fontSize: 13, color: 'var(--primary-light)' }} />
          <span>{date}</span>
          <span style={{ color: 'var(--text-muted)' }}>·</span>
          <span>{time}</span>
        </div>

        {/* Actions row */}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: 'auto' }}>
          
          {/* Like */}
          <button
            onClick={handleLike}
            id={`like-btn-${event.id}`}
            title="Like"
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              padding: '0.4rem 0.7rem',
              background: liked ? 'rgba(239,68,68,0.15)' : 'var(--bg-elevated)',
              border: `1px solid ${liked ? 'rgba(239,68,68,0.4)' : 'var(--border)'}`,
              borderRadius: 10, cursor: 'pointer',
              color: liked ? '#ef4444' : 'var(--text-secondary)',
              fontSize: '0.75rem', fontWeight: 600,
              transition: 'all 0.2s',
              transform: liked ? 'scale(1.05)' : 'scale(1)',
            }}
          >
            {liked
              ? <FavoriteIcon sx={{ fontSize: 15 }} />
              : <FavoriteBorderIcon sx={{ fontSize: 15 }} />
            }
            {(likeCount / 1000).toFixed(1)}K
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            title="Share"
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              padding: '0.4rem 0.7rem',
              background: shared ? 'rgba(34,197,94,0.15)' : 'var(--bg-elevated)',
              border: `1px solid ${shared ? 'rgba(34,197,94,0.4)' : 'var(--border)'}`,
              borderRadius: 10, cursor: 'pointer',
              color: shared ? '#22c55e' : 'var(--text-secondary)',
              fontSize: '0.75rem', fontWeight: 600,
              transition: 'all 0.2s',
            }}
          >
            {shared ? <CheckIcon sx={{ fontSize: 15 }} /> : <ShareIcon sx={{ fontSize: 15 }} />}
            {shared ? 'Copied!' : 'Share'}
          </button>

          {/* View */}
          <button
            onClick={handleView}
            id={`view-btn-${event.id}`}
            title="Watch event"
            style={{
              marginLeft: 'auto',
              display: 'flex', alignItems: 'center', gap: 4,
              padding: '0.45rem 1.1rem',
              background: 'var(--primary-gradient)',
              border: 'none',
              borderRadius: 10, cursor: 'pointer',
              color: 'white',
              fontSize: '0.75rem', fontWeight: 700,
              transition: 'all 0.2s',
              boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 16px rgba(59,130,246,0.4)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(59,130,246,0.3)';
            }}
          >
            <PlayCircleIcon sx={{ fontSize: 16 }} />
            WATCH
          </button>
        </div>
      </div>
    </article>
  );
}
