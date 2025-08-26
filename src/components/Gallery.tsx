import React from 'react';

interface GalleryProps {
  images: { url: string, description: string }[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <div key={index} className="border border-gray-300 rounded overflow-hidden">
          <img src={image.url} alt={image.description} className="w-full h-auto" />
          <p className="p-2 text-sm">{image.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Gallery;