'use client';

import React, { useState, useEffect } from 'react';
import CardStack from '@/components/CardStack';
import Chat from '@/components/Chat';

interface Content {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export default function Home() {
  const [content, setContent] = useState<Content[]>([]);

  useEffect(() => {
    const fetchContent = async () => {
      const response = await fetch('/api/content');
      const data = await response.json();
      setContent(data);
    };

    fetchContent();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-24">
      <h1 className="mb-12 text-5xl font-bold text-gray-800">
        Content Curator Chatbot
      </h1>
      <div className="flex w-full max-w-5xl flex-row justify-between">
        <div className="w-1/2">
          {content.length > 0 && <CardStack content={content} />}
        </div>
        <div className="w-1/2">
          <Chat />
        </div>
      </div>
    </main>
  );
}