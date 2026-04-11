'use client';

interface VideoPlayerProps {
  youtubeId: string;
  title: string;
}

export default function VideoPlayer({ youtubeId, title }: VideoPlayerProps) {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* 16:9 responsive container */}
      <div style={{
        position: 'relative',
        paddingTop: '56.25%',
        background: '#000',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 0 60px rgba(124,58,237,0.2)',
      }}>
        <iframe
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '100%', height: '100%',
            border: 'none',
          }}
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&rel=0&modestbranding=1&controls=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}
