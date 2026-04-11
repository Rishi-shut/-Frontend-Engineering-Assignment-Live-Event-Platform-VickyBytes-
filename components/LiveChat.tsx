'use client';

import { useState, useEffect, useRef } from 'react';
import SendIcon from '@mui/icons-material/Send';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import PeopleIcon from '@mui/icons-material/People';
import { ChatMessage, initialMessages, simulatedMessages } from '@/data/chatMessages';
import { formatViewerCount } from '@/data/events';

interface LiveChatProps {
  viewerCount: number;
  isLive?: boolean;
}

const emojis = ['🔥', '💜', '🎉', '👀', '🚀', '💯', '😂', '🙌', '⚡', '🎮', '🏆', '❤️'];

export default function LiveChat({ viewerCount, isLive = true }: LiveChatProps) {
  const [messages, setMessages] = useState<any[]>(() => 
    initialMessages.map((msg, i) => ({
      ...msg,
      id: `init-${i}`,
      // Deterministic initial time to prevent hydration mismatch
      timestamp: new Date(2026, 0, 1, 10, i),
    }))
  );
  
  // Re-calculate timestamps on mount to avoid hydration mismatch
  useEffect(() => {
    setMessages((prev) => 
      prev.map((msg, i) => ({
        ...msg,
        timestamp: new Date(Date.now() - (initialMessages.length - i) * 60000)
      }))
    );
  }, []);

  const [input, setInput] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [liveViewers, setLiveViewers] = useState(viewerCount || 12);
  const containerRef = useRef<HTMLDivElement>(null);
  const idxRef = useRef(0);

  // Auto-scroll logic that stays within the container and avoids "page yanking"
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check if the user is near the bottom (within 150px)
    const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 150;
    
    if (isNearBottom || messages.length <= initialMessages.length + 1) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  // Simulate incoming messages
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const msg = simulatedMessages[idxRef.current % simulatedMessages.length];
      idxRef.current++;
      setMessages((prev) => [
        ...prev.slice(-80), // keep max 80 messages
        {
          ...msg,
          id: `sim-${Date.now()}-${Math.random()}`,
          timestamp: new Date(),
        },
      ]);
      // Fluctuate viewer count slightly based on scale
      setLiveViewers((v) => {
        const fluctuationRange = Math.max(2, Math.floor(v * 0.01));
        const delta = Math.floor(Math.random() * (fluctuationRange * 2) - fluctuationRange);
        return Math.max(5, v + delta);
      });
    }, 2200 + Math.random() * 1200);
    return () => clearInterval(interval);
  }, [viewerCount, isLive]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        user: 'You',
        avatar: 'YO',
        color: '#7c3aed',
        message: input.trim(),
        timestamp: new Date(),
      },
    ]);
    setInput('');
    setShowEmoji(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: isLive ? '100%' : 'auto',
      background: isLive ? 'var(--bg-surface)' : 'transparent',
      border: isLive ? '1px solid var(--border)' : 'none',
      borderRadius: isLive ? 16 : 0,
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: isLive ? '0.85rem 1rem' : '0 0 1.5rem 0',
        borderBottom: isLive ? '1px solid var(--border)' : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: isLive ? 'var(--bg-elevated)' : 'transparent',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {isLive && (
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: '#ef4444',
              animation: 'livePulse 1.5s ease-in-out infinite',
            }} />
          )}
          <span style={{ fontWeight: 700, fontSize: isLive ? '0.9rem' : '1.3rem', color: 'var(--text-primary)' }}>
            {isLive ? 'Live Chat' : 'Comments'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
          {isLive ? (
            <>
              <PeopleIcon sx={{ fontSize: 14 }} />
              <span>{formatViewerCount(liveViewers)}</span>
            </>
          ) : (
            <span>{Math.floor(viewerCount * 2.8)} Comments</span>
          )}
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={containerRef}
        style={{
          flex: 1,
          overflowY: isLive ? 'auto' : 'visible',
          padding: isLive ? '0.75rem' : '0',
          display: 'flex',
          flexDirection: 'column',
          gap: isLive ? '0.4rem' : '1.5rem',
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'flex-start',
              animation: 'slideInRight 0.25s ease-out',
              padding: msg.isSystem ? '0.3rem 0.5rem' : '0.2rem 0.3rem',
              borderRadius: 8,
              background: msg.isSystem ? 'rgba(59,130,246,0.1)' : 'transparent',
              border: msg.isSystem ? '1px solid rgba(59,130,246,0.2)' : 'none',
            }}
          >
            {/* Avatar */}
            <div style={{
              width: 24, height: 24,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${msg.color}, ${msg.color}88)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.55rem', fontWeight: 800, color: 'white',
              flexShrink: 0,
              marginTop: 1,
            }}>
              {msg.avatar}
            </div>

            {/* Content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: '0.72rem', fontWeight: 700,
                  color: msg.color,
                  flexShrink: 0,
                }}>
                  {msg.user}
                </span>
                <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>
                  {formatTime(msg.timestamp)}
                </span>
              </div>
              <p style={{
                fontSize: '0.78rem',
                color: msg.isSystem ? 'var(--primary-light)' : 'var(--text-secondary)',
                lineHeight: 1.4,
                wordBreak: 'break-word',
                margin: 0,
                fontWeight: msg.isSystem ? 600 : 400,
              }}>
                {msg.message}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Emoji picker */}
      {showEmoji && (
        <div style={{
          padding: '0.5rem 0.75rem',
          borderTop: '1px solid var(--border)',
          display: 'flex', flexWrap: 'wrap', gap: 4,
          background: 'var(--bg-elevated)',
          flexShrink: 0,
          order: isLive ? undefined : -1,
        }}>
          {emojis.map((em) => (
            <button
              key={em}
              onClick={() => setInput((i) => i + em)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: '1.2rem', padding: '0.2rem',
                borderRadius: 6, transition: 'transform 0.15s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = 'scale(1.3)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
            >
              {em}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{
        padding: isLive ? '0.75rem' : '0',
        borderTop: isLive ? '1px solid var(--border)' : 'none',
        display: 'flex', gap: 8,
        background: isLive ? 'var(--bg-elevated)' : 'transparent',
        flexShrink: 0,
        order: isLive ? undefined : -1,
        marginBottom: isLive ? 0 : '2rem',
      }}>
        <button
          onClick={() => setShowEmoji(!showEmoji)}
          title="Emoji"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: showEmoji ? 'var(--primary-light)' : 'var(--text-muted)',
            padding: '0.3rem', borderRadius: 8,
            transition: 'color 0.2s',
            fontSize: '1.1rem',
            display: 'flex', alignItems: 'center',
          }}
        >
          <EmojiEmotionsIcon sx={{ fontSize: 20 }} />
        </button>

        <input
          type="text"
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Say something..."
          maxLength={200}
          style={{
            flex: 1,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '0.5rem 0.75rem',
            color: 'var(--text-primary)',
            fontSize: '0.82rem',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => (e.target.style.borderColor = 'var(--primary)')}
          onBlur={(e) => (e.target.style.borderColor = 'var(--border)')}
        />

        <button
          onClick={sendMessage}
          id="chat-send-btn"
          disabled={!input.trim()}
          title="Send"
          style={{
            background: input.trim() ? 'var(--primary-gradient)' : 'var(--bg-surface)',
            border: 'none',
            borderRadius: 10,
            padding: '0.5rem 0.75rem',
            cursor: input.trim() ? 'pointer' : 'default',
            color: input.trim() ? 'white' : 'var(--text-muted)',
            transition: 'all 0.2s',
            display: 'flex', alignItems: 'center',
          }}
        >
          <SendIcon sx={{ fontSize: 18 }} />
        </button>
      </div>
    </div>
  );
}
