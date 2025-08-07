import React from 'react';

interface ReviewProps {
  rating: number;
  text: string;
  author: string;
}

const Review: React.FC<ReviewProps> = ({ rating, text, author }) => (
  <div className="bg-gray-50 p-4 rounded-md shadow-md">
    <div className="flex items-center">
      <div className="flex items-center">
        {[...Array(5)].map((_, index) => (
          <span key={index} className={index < rating ? 'text-yellow-400' : 'text-gray-300'}>
            ★
          </span>
        ))}
      </div>
      <span className="ml-2 text-sm text-gray-600">{rating} out of 5</span>
    </div>
    <p className="mt-2 text-gray-700">{text}</p>
    <p className="mt-2 text-sm text-gray-500">- {author}</p>
  </div>
);

export default Review;
