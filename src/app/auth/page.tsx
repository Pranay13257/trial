'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { setAuthToken, setAuthUser } from '@/lib/auth';
import type { AuthUser } from '@/lib/types';

export default function AuthPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Mock authentication - replace with real API call
      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      const mockUser: AuthUser = {
        id: '1',
        email,
        name: email.split('@')[0],
        role: 'admin',
      };

      const mockToken = 'mock_token_' + Math.random().toString(36).substr(2, 9);

      setAuthToken(mockToken);
      setAuthUser(mockUser);

      router.push('/projects');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-bg-secondary border border-bg-tertiary rounded-lg p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary mb-2">FedLearn</h1>
            <p className="text-text-secondary">Sign in to access the platform</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2 bg-bg-primary border border-bg-tertiary rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-primary transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-bg-primary border border-bg-tertiary rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent-primary transition-colors"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 px-4 py-2 bg-accent-primary hover:bg-accent-secondary text-bg-primary font-semibold rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-bg-primary rounded-lg border border-bg-tertiary">
            <p className="text-text-secondary text-xs text-center">
              Demo: Use any email/password combination to test
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
