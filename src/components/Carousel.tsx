import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((currentIndex + 1) % images.length);
  const prev = () => setCurrentIndex((currentIndex - 1 + images.length) % images.length);

  return (
    <div className="relative" aria-label="Carousel Component">
      <img src={images[currentIndex]} alt={`Slide ${currentIndex + 1}`} className="w-full h-auto" />
      <button onClick={prev} className="absolute left-0 top-1/2 transform -translate-y-1/2 p-2 bg-gray-700 text-white">
        ‹
      </button>
      <button onClick={next} className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 bg-gray-700 text-white">
        ›
      </button>
    </div>
  );
};

export default Carousel;
