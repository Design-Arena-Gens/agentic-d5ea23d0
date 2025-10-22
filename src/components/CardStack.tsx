
'use client';

import React, { useState, useMemo } from 'react';
import TinderCard from 'react-tinder-card';
import Card from './Card';

interface Content {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

interface CardStackProps {
  content: Content[];
}

const CardStack: React.FC<CardStackProps> = ({ content }) => {
  const [currentIndex, setCurrentIndex] = useState(content.length - 1);

  const canSwipe = currentIndex >= 0;

  const swiped = (direction: string, id: number) => {
    console.log(`you swiped ${direction} on card with id ${id}`);
    setCurrentIndex(currentIndex - 1);
  };

  const outOfFrame = (id: number) => {
    console.log(`card with id ${id} left the screen!`);
  };

  return (
    <div className="relative flex h-96 w-full max-w-sm items-center justify-center">
      {content.map((item, index) => (
        <TinderCard
          key={item.id}
          onSwipe={(dir) => swiped(dir, item.id)}
          onCardLeftScreen={() => outOfFrame(item.id)}
          preventSwipe={['up', 'down']}
          className="absolute"
        >
          <Card
            title={item.title}
            description={item.description}
            imageUrl={item.imageUrl}
          />
        </TinderCard>
      ))}
    </div>
  );
};

export default CardStack;
