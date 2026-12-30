'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { UserRole } from '@/types';
import { LoadingSpinner } from './LoadingSpinner';

interface DashboardGuardProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

/**
 * Protects private routes while waiting for auth hydration so a page reload
 * never prematurely redirects a logged-in user to /login.
 */
export default function DashboardGuard({
  children,
  allowedRoles,
}: DashboardGuardProps) {
  const { user, authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.replace('/login');
      return;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [user, authLoading, allowedRoles, router]);

  if (authLoading) {
    return <LoadingSpinner label="Verifying your session..." />;
  }

  if (!user) {
    return <LoadingSpinner label="Redirecting to login..." />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <LoadingSpinner label="Redirecting to your dashboard..." />;
  }

  return <>{children}</>;
}
