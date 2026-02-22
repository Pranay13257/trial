'use client';

import { useEffect, useState } from 'react';
import { getAuthUser } from '@/lib/auth';
import type { AuthUser } from '@/lib/types';

export const Header = () => {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(getAuthUser());
  }, []);

  return (
    <header className="bg-bg-secondary border-b border-bg-tertiary px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-text-primary text-lg font-semibold">Dynamic Multi-Cloud Federated Learning</h2>
          {user && <p className="text-text-secondary text-sm mt-1">{user.email}</p>}
        </div>
      </div>
    </header>
  );
};
