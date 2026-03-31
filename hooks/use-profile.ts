import { useAuth } from '@fastshot/auth';
import { useAppStore } from '@/store/useAppStore';
import type { UserRole } from '@/store/types';

export function useProfile() {
  const { user } = useAuth();
  const isPro = useAppStore((s) => s.isPro);

  const name =
    user?.user_metadata?.name ||
    user?.email?.split('@')[0] ||
    'Student';
  const role = (user?.user_metadata?.role || 'student') as UserRole;
  const email = user?.email || '';

  return {
    name,
    email,
    role,
    isPro,
    avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4F46E5&color=fff&size=200`,
  };
}
