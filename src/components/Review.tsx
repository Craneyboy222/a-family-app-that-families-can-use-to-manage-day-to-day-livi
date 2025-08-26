import React from 'react';

interface ReviewProps {
  user: string;
  comment: string;
  rating: number;
}

const Review: React.FC<ReviewProps> = ({ user, comment, rating }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{user}</h3>
        <span className="text-yellow-500">{'⭐'.repeat(rating)}</span>
      </div>
      <p className="mt-2 text-gray-600">{comment}</p>
    </div>
  );
};

export default Review;