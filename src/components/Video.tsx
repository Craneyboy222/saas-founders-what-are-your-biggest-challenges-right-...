import React from 'react';

interface VideoProps {
  src: string;
  poster?: string;
  controls?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, poster, controls = true, className }) => (
  <video src={src} poster={poster} controls={controls} className={`w-full ${className}`} aria-label="Video content">
    Your browser does not support the video tag.
  </video>
);

export default Video;