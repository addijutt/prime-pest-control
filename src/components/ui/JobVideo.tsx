'use client';

import React, { useEffect, useRef } from 'react';

export type JobVideoSrc = { src: string; poster: string; alt: string; label: string };

/** Short silent loop of real job footage. Plays only while on screen; with reduced motion it stays on the poster frame. */
const JobVideo: React.FC<{ video: JobVideoSrc }> = ({ video }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="job-video">
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        aria-label={video.alt}
        width={480}
        height={600}
        muted
        loop
        playsInline
        preload="none"
      />
      <figcaption className="job-video__label">{video.label}</figcaption>
    </figure>
  );
};

export default JobVideo;
