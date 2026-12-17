
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const VIDEO_SRC = '/assets/deepa-walk.mp4';

export default function HeroVideo({ play }: { play: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !play || reduce) return;

    video.currentTime = 0;

    video.play().catch(() => {
      setEnded(true);
    });
  }, [play, reduce]);

  const handleEnded = () => {
    setEnded(true);
  };

  const replay = () => {
    const video = videoRef.current;

    if (!video || reduce) return;

    setEnded(false);
    video.currentTime = 0;
    video.play().catch(() => setEnded(true));
  };

  return (
    <div
      className={`hero-film relative mx-auto h-full w-fit ${
        ended || reduce ? 'is-idle' : ''
      }`}
    >
      <video
        ref={videoRef}
        aria-label="Deepa Chauhan walking toward the camera"
        className="hero-film__media block h-full w-auto max-w-none select-none object-contain"
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        onEnded={handleEnded}
        onDoubleClick={replay}
      />
    </div>
  );
}
