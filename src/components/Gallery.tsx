import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div role="list" className="grid grid-cols-3 gap-4" aria-label="Image Gallery">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Gallery item ${index + 1}`}
          className="w-full h-auto"
          role="listitem"
        />
      ))}
    </div>
  );
};

export default Gallery;
