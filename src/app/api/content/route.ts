
import { NextResponse } from 'next/server';

const content = [
  {
    id: 1,
    title: 'The Future of AI',
    description: 'Exploring the impact of AI on various industries.',
    imageUrl: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
  },
  {
    id: 2,
    title: 'Sustainable Living',
    description: 'Tips and tricks for a more sustainable lifestyle.',
    imageUrl: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
  },
  {
    id: 3,
    title: 'The Art of Mindfulness',
    description: 'A guide to practicing mindfulness in your daily life.',
    imageUrl: 'https://images.unsplash.com/photo-1528716321680-815a8cdb8cbe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80',
  },
  {
    id: 4,
    title: 'The Rise of Remote Work',
    description: 'How remote work is changing the landscape of employment.',
    imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
  },
  {
    id: 5,
    title: 'The World of Cryptocurrencies',
    description: 'An introduction to the exciting world of digital currencies.',
    imageUrl: 'https://images.unsplash.com/photo-1621417454913-b415a1c3753d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
  },
];

export async function GET() {
  return NextResponse.json(content);
}
