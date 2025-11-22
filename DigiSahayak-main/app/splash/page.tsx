'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/login'); // next page after splash
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      {/* Logo */}
      <Image 
        src="/logo.png" 
        alt="DigiSahayak Logo" 
        width={150} 
        height={150} 
        priority 
      />

      {/* App Name */}
      <h1 className="text-3xl font-bold text-blue-600 mt-4">
        DigiSahayak
      </h1>

      {/* Tagline */}
      <p className="text-gray-500 mt-2 text-center">
        Your Digital Companion
      </p>

      {/* Loading animation */}
      <div className="mt-6 animate-pulse text-blue-600 font-medium">
        Loading...
      </div>
    </div>
  );
}
