'use client';

import Link from 'next/link';
import { Section } from '@/components/common/Section';
import { Card } from '@/components/common/Card';
import { Heart, ArrowRight } from 'lucide-react';

const PROJECTS = [
  {
    id: 'cardiofed',
    name: 'CardioFed',
    description:
      'Federated ECG analysis across multi-cloud hospital nodes. 12-lead classification using smart-voting aggregation with privacy-preserving training.',
    status: 'Active',
    clients: 5,
    lastRun: '2025-03-07 14:32 UTC',
    rounds: 42,
    accuracy: 94.7,
    icon: Heart,
    color: 'text-red-400',
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <Section
        title="Projects"
        subtitle="Select a federated learning project to view its dashboard"
      />

      <div className="grid gap-6">
        {PROJECTS.map((project) => {
          const Icon = project.icon;
          return (
            <Link key={project.id} href={`/${project.id}`}>
              <Card className="group cursor-pointer hover:border-accent-primary transition-all duration-200">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  {/* Left — Info */}
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-xl bg-bg-primary flex items-center justify-center flex-shrink-0">
                      <Icon size={28} className={project.color} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-text-primary group-hover:text-accent-primary transition-colors">
                          {project.name}
                        </h3>
                        <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-green-500/15 text-green-400 border border-green-500/30">
                          {project.status}
                        </span>
                      </div>
                      <p className="text-text-secondary text-sm leading-relaxed max-w-xl">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Right — Quick Stats */}
                  <div className="flex items-center gap-6 pl-19 md:pl-0">
                    <div className="text-center">
                      <p className="text-lg font-bold text-text-primary">{project.accuracy}%</p>
                      <p className="text-text-secondary text-xs">Accuracy</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-text-primary">{project.rounds}</p>
                      <p className="text-text-secondary text-xs">Rounds</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-text-primary">{project.clients}</p>
                      <p className="text-text-secondary text-xs">Clients</p>
                    </div>
                    <ArrowRight
                      size={20}
                      className="text-text-secondary group-hover:text-accent-primary transition-colors ml-2"
                    />
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Empty state hint */}
      <div className="text-center pt-8">
        <p className="text-text-secondary text-sm">
          More projects coming soon — contact the FL admin to onboard a new dataset.
        </p>
      </div>
    </div>
  );
}
