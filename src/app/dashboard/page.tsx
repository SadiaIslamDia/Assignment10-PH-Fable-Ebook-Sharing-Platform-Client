'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export default function DashboardRedirectPage() {
  const { user, authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace('/login');
    } else {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [user, authLoading, router]);

  return <LoadingSpinner label="Opening your dashboard..." />;
}
