import React, { useState } from 'react';

interface RatingProps {
  max: number;
}

const Rating: React.FC<RatingProps> = ({ max }) => {
  const [rating, setRating] = useState(0);

  const handleRating = (rate: number) => {
    setRating(rate);
  };

  return (
    <div className="flex" aria-label="Rating">
      {[...Array(max)].map((_, index) => (
        <button
          key={index}
          onClick={() => handleRating(index + 1)}
          className={`w-8 h-8 ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
          aria-label={`Rate ${index + 1}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;