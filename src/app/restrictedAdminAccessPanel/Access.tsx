"use client"
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function Access() {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'F2') {
        router.push('/restrictedAdminAccessPanel');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);
  return null;
}
