'use client';


import Navbar from '../../../components/Navbar';
import VideoPlayer from '../../../components/VideoPlayer';
import LiveChat from '../../../components/LiveChat';
import { Event } from '../../../data/events';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import CheckIcon from '@mui/icons-material/Check';
import PersonIcon from '@mui/icons-material/Person';
import TagIcon from '@mui/icons-material/Tag';

interface Props {
  event: Event;
}

import React, { useState } from 'react';

export default function EventStreamingPage({ event }: Props) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(event.likes);
  const [shared, setShared] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleShare = () => {
    setShared(true);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-[1600px] mx-auto px-4 pt-8 pb-12 sm:px-6 lg:px-12 w-full">
        <div className={`grid grid-cols-1 ${event.isLive ? 'lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_400px] gap-8 xl:gap-12' : 'max-w-5xl mx-auto gap-12'} streaming-grid`}>
          
          {/* LEFT: Video & Details */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-black border border-white/5">
              <VideoPlayer youtubeId={event.youtubeId} title={event.title} />
            </div>

            <section className="py-6 sm:px-2">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black mb-2">{event.title}</h1>
                  <div className="flex items-center gap-4 text-muted text-sm">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5">
                      <PersonIcon sx={{ fontSize: 16 }} />
                      {event.streamer}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 uppercase tracking-wider font-bold text-[10px]">
                      {event.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={handleLike}
                    className={`flex items-center cursor-pointer gap-2 px-6 py-2.5 rounded-full transition-all duration-300 font-bold border ${
                      liked 
                        ? 'bg-red-500/10 text-red-500 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
                        : 'bg-white/5 text-text-primary border-transparent hover:bg-white/10'
                    }`}
                  >
                    {liked ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
                    {likeCount.toLocaleString()}
                  </button>
                  <button 
                    onClick={handleShare}
                    className={`flex items-center cursor-pointer gap-2 px-6 py-2.5 rounded-full transition-all duration-300 font-bold border ${
                      shared 
                        ? 'bg-green-500/10 text-green-500 border-green-500/30' 
                        : 'bg-white/5 text-text-primary border-transparent hover:bg-white/10'
                    }`}
                  >
                    {shared ? <CheckIcon fontSize="small" /> : <ShareIcon fontSize="small" />}
                    {shared ? 'Copied' : 'Share'}
                  </button>
                </div>
              </div>

              <div className="h-px bg-white/5 w-full mb-6"></div>

              <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                About this event
              </h2>
              <div className="mb-8 pl-5 border-l-2 border-primary/50 relative py-1">
                <p className="text-text-secondary leading-relaxed text-[1rem] italic">
                  {event.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {event.tags.map(tag => (
                  <span key={tag} style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 12px',
                    borderRadius: '99px',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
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

            {/* OFFLINE COMMENTS: Renders below description just like YouTube! */}
            {!event.isLive && (
              <div className="mt-8 border-t border-white/5 pt-10">
                <LiveChat viewerCount={Math.floor(event.likes * 0.012)} isLive={false} />
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR: Live Chat (ONLY for active streams) */}
          {event.isLive && (
            <div style={{ 
              height: 600,
              position: 'sticky',
              top: 80,
            }}
              className="chat-panel"
            >
              <LiveChat viewerCount={event.viewerCount} isLive={true} />
            </div>
          )}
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
