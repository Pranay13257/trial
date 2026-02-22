'use client';

import { Section } from '@/components/common/Section';
import { Card } from '@/components/common/Card';
import { AGGREGATORS } from '@/lib/constants';

export default function AggregatorsPage() {
  return (
    <div className="space-y-12">
      <Section
        title="The Evolution of Aggregators"
        subtitle="From classical averaging to intelligent ensemble methods"
      >
        <p className="text-text-secondary mb-8">
          This timeline shows how federated learning aggregation evolved to handle real-world challenges: non-IID data, system heterogeneity, Byzantine attacks, and feature adaptation.
        </p>
      </Section>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent-primary" />

        <div className="space-y-8">
          {AGGREGATORS.map((agg, idx) => (
            <div key={agg.id} className="ml-24">
              {/* Timeline dot */}
              <div className="absolute -left-5 -ml-3 w-6 h-6 bg-accent-primary border-4 border-bg-primary rounded-full" />

              <Card className="hover:border-accent-primary transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-text-primary">{agg.name}</h3>
                    <p className="text-accent-secondary text-xs font-medium">{agg.fullName}</p>
                    <p className="text-accent-primary text-sm font-semibold mt-1">{agg.year}</p>
                  </div>
                  <span className="text-text-secondary bg-bg-primary px-3 py-1 rounded-full text-sm">
                    #{idx + 1}
                  </span>
                </div>
                <p className="text-text-secondary mb-4">{agg.description}</p>

                {/* When to Use */}
                <div className="mt-4 p-4 bg-bg-primary rounded border border-bg-tertiary">
                  <p className="text-sm text-text-secondary">
                    <span className="font-semibold text-green-400">When to Use:</span> {agg.whenToUse}
                  </p>
                </div>

                {/* Disadvantage */}
                <div className="mt-2 p-4 bg-bg-primary rounded border border-bg-tertiary">
                  <p className="text-sm text-text-secondary">
                    <span className="font-semibold text-red-400">Disadvantage:</span> {agg.disadvantage}
                  </p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <Section title="The Voting Strategy">
        <Card>
          <h3 className="text-text-primary font-semibold mb-4">Smart Selection</h3>
          <p className="text-text-secondary mb-4">
            Instead of using one aggregator permanently, the transformation layer evaluates local data characteristics:
          </p>
          <ul className="space-y-2 text-text-secondary text-sm">
            <li className="flex gap-3">
              <span className="text-accent-primary">→</span>
              <span><span className="font-semibold">Non-IID Detection:</span> If data is skewed, switch to FedProx/SCAFFOLD</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent-primary">→</span>
              <span><span className="font-semibold">Byzantine Threats:</span> Use Krum filtering first</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent-primary">→</span>
              <span><span className="font-semibold">Feature Shift:</span> Apply FedBN for adaptation</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent-primary">→</span>
              <span><span className="font-semibold">Convergence Speed:</span> Use FedAdam for acceleration</span>
            </li>
          </ul>
        </Card>
      </Section>
    </div>
  );
}
