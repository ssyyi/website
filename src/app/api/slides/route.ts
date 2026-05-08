import { NextResponse } from 'next/server';

export async function GET() {
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
      bg: "from-[#0a2e1a] via-[#1a6b3c] to-[#2d5a27]",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1464822759844-d150f39a96f8?w=1920&h=1080&fit=crop",
      bg: "from-[#1a2e4a] via-[#1a4b6b] to-[#2a3d55]",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
      bg: "from-[#3a1a0a] via-[#6b3d1a] to-[#4a2a10]",
    },
  ];

  return NextResponse.json(slides);
}