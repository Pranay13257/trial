'use client';

import Link from 'next/link';
import { isAuthenticated } from '@/lib/auth';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace('/projects');
    } else {
      setChecked(true);
    }
  }, [router]);

  if (!checked) return null;

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-bg-tertiary">
        <h1 className="text-xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
          FedLearn Platform
        </h1>
        <Link
          href="/auth"
          className="px-5 py-2 bg-accent-primary text-bg-primary font-semibold rounded-lg text-sm hover:bg-accent-secondary transition-colors"
        >
          Login
        </Link>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl text-center">
          <p className="text-accent-primary text-sm font-semibold tracking-widest uppercase mb-4">
            Multi-Cloud Federated Learning
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary leading-tight mb-6">
            Train Models Where Your Data Lives
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed mb-10">
            A dynamic, smart-voting aggregation platform — cloud-agnostic, multi-tenant, and production-grade. Bring the code to the data, not the other way around.
          </p>
          <Link
            href="/auth"
            className="inline-block px-8 py-3 bg-accent-primary text-bg-primary font-semibold rounded-lg hover:bg-accent-secondary transition-colors"
          >
            Get Started →
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-8 py-4 border-t border-bg-tertiary text-center">
        <p className="text-text-secondary text-xs">Four of a Kind — Federated Learning Research</p>
      </footer>
    </div>
  );
}
