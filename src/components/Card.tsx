
import React from 'react';

interface CardProps {
  title: string;
  description: string;
  imageUrl: string;
}

const Card: React.FC<CardProps> = ({ title, description, imageUrl }) => {
  return (
    <div
      style={{ backgroundImage: `url(${imageUrl})` }}
      className="relative h-96 w-full max-w-sm rounded-xl bg-cover bg-center shadow-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-xl"></div>
      <div className="absolute bottom-0 left-0 p-6">
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <p className="mt-2 text-lg text-white">{description}</p>
      </div>
    </div>
  );
};

export default Card;
