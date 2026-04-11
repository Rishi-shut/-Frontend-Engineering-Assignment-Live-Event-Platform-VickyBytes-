'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import VideoPlayer from '@/components/VideoPlayer';
import LiveChat from '@/components/LiveChat';
import { Event, formatViewerCount, formatScheduledDate } from '@/data/events';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShareIcon from '@mui/icons-material/Share';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import TimerIcon from '@mui/icons-material/Timer';
import CheckIcon from '@mui/icons-material/Check';
import TagIcon from '@mui/icons-material/Tag';
import PeopleIcon from '@mui/icons-material/People';

const categoryColors: Record<string, string> = {
  Gaming: '#7c3aed',
  Music: '#ec4899',
  Sports: '#22c55e',
  Tech: '#06b6d4',
  Art: '#f97316',
  Film: '#eab308',
};

interface Props {
  event: Event;
}

export default function EventStreamingPage({ event }: Props) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(event.likes);
  const [shared, setShared] = useState(false);

  const { date, time } = formatScheduledDate(event.scheduledAt);
  const catColor = categoryColors[event.category] || '#7c3aed';

  const handleShare = () => {
    setShared(true);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    setTimeout(() => setShared(false), 2500);
  };

  return (
    <div className="mesh-bg" style={{ minHeight: '100vh' }}>
      <Navbar showSearch={false} />

      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '1.5rem 1.5rem 4rem' }}>

        {/* Back + breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1.25rem' }}>
          <Link href="/" style={{
            display: 'flex', alignItems: 'center', gap: 6,
            textDecoration: 'none',
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            fontWeight: 500,
            padding: '0.4rem 0.75rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            transition: 'all 0.2s',
          }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
            }}
          >
            <ArrowBackIcon sx={{ fontSize: 16 }} />
            Back to Events
          </Link>

          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>›</span>
          <span style={{
            fontSize: '0.75rem', color: 'var(--text-muted)',
            overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
            maxWidth: 300,
          }}>
            {event.title}
          </span>
        </div>

        {/* Main content: Video + Chat */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 360px',
          gap: '1.25rem',
          alignItems: 'start',
        }}
          className="streaming-grid"
        >
          {/* LEFT: Video + Info */}
          <div>
            {/* Video player */}
            <div style={{ marginBottom: '1rem' }}>
              <VideoPlayer youtubeId={event.youtubeId} title={event.title} />
            </div>

            {/* Title + live indicator */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: '0.75rem', flexWrap: 'wrap' }}>
              {event.isLive && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: 'rgba(239,68,68,0.12)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  borderRadius: 8, padding: '0.3rem 0.75rem',
                  flexShrink: 0,
                }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#ef4444', display: 'inline-block', animation: 'livePulse 1.5s ease-in-out infinite' }} />
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ef4444', letterSpacing: '0.05em' }}>LIVE</span>
                </div>
              )}
              <span style={{
                fontSize: '0.75rem', fontWeight: 600,
                color: catColor,
                background: `${catColor}18`,
                border: `1px solid ${catColor}40`,
                borderRadius: 8, padding: '0.3rem 0.75rem',
              }}>
                {event.category}
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1.3,
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
            }}>
              {event.title}
            </h1>

            {/* Meta row */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.25rem',
              padding: '0.75rem 1rem',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              borderRadius: 12,
            }}>
              {/* Streamer */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${catColor}, ${catColor}66)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.65rem', fontWeight: 800, color: 'white', flexShrink: 0,
                }}>
                  {event.streamerAvatar}
                </div>
                <div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Host</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{event.streamer}</div>
                </div>
              </div>

              <div style={{ width: 1, background: 'var(--border)' }} />

              {/* Viewers (live) or schedule */}
              {event.isLive ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <VisibilityIcon sx={{ fontSize: 16, color: '#ef4444' }} />
                  <div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Watching</div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ef4444' }}>{formatViewerCount(event.viewerCount)}</div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CalendarTodayIcon sx={{ fontSize: 16, color: 'var(--primary-light)' }} />
                  <div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Scheduled</div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{date} · {time}</div>
                  </div>
                </div>
              )}

              <div style={{ width: 1, background: 'var(--border)' }} />

              {/* Duration */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <TimerIcon sx={{ fontSize: 16, color: 'var(--text-muted)' }} />
                <div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Duration</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{event.duration}</div>
                </div>
              </div>

              <div style={{ width: 1, background: 'var(--border)' }} />

              {/* Likes */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <PeopleIcon sx={{ fontSize: 16, color: 'var(--text-muted)' }} />
                <div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Interested</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{formatViewerCount(likeCount)}</div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => { setLiked(!liked); setLikeCount(c => liked ? c - 1 : c + 1); }}
                id="stream-like-btn"
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '0.65rem 1.25rem',
                  background: liked ? 'rgba(239,68,68,0.12)' : 'var(--bg-surface)',
                  border: `1px solid ${liked ? 'rgba(239,68,68,0.4)' : 'var(--border)'}`,
                  borderRadius: 12, cursor: 'pointer',
                  color: liked ? '#ef4444' : 'var(--text-secondary)',
                  fontSize: '0.875rem', fontWeight: 600,
                  transition: 'all 0.2s',
                  transform: liked ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                {liked ? <FavoriteIcon sx={{ fontSize: 18 }} /> : <FavoriteBorderIcon sx={{ fontSize: 18 }} />}
                {liked ? 'Liked' : 'Like'} · {formatViewerCount(likeCount)}
              </button>

              <button
                onClick={handleShare}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '0.65rem 1.25rem',
                  background: shared ? 'rgba(34,197,94,0.12)' : 'var(--bg-surface)',
                  border: `1px solid ${shared ? 'rgba(34,197,94,0.4)' : 'var(--border)'}`,
                  borderRadius: 12, cursor: 'pointer',
                  color: shared ? '#22c55e' : 'var(--text-secondary)',
                  fontSize: '0.875rem', fontWeight: 600,
                  transition: 'all 0.2s',
                }}
              >
                {shared ? <CheckIcon sx={{ fontSize: 18 }} /> : <ShareIcon sx={{ fontSize: 18 }} />}
                {shared ? 'Link Copied!' : 'Share'}
              </button>
            </div>

            {/* Description */}
            <section style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              padding: '1.5rem',
            }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                About This Event
              </h2>
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.75,
                marginBottom: '1.25rem',
              }}>
                {event.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {event.tags.map((tag) => (
                  <span key={tag} style={{
                    display: 'flex', alignItems: 'center', gap: 4,
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: '0.25rem 0.6rem',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    fontWeight: 500,
                  }}>
                    <TagIcon sx={{ fontSize: 11 }} />
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT: Live Chat */}
          <div style={{ 
            height: 600,
            position: 'sticky',
            top: 80,
          }}
            className="chat-panel"
          >
            <LiveChat viewerCount={event.viewerCount} />
          </div>
        </div>
      </main>

      <style jsx>{`
        @media (max-width: 900px) {
          .streaming-grid {
            grid-template-columns: 1fr !important;
          }
          .chat-panel {
            height: 480px !important;
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
}
