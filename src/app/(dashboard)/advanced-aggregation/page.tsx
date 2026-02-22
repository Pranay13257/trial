'use client';

import { Section } from '@/components/common/Section';
import { Card } from '@/components/common/Card';
import { Shield, Layers, Zap } from 'lucide-react';

export default function AdvancedAggregationPage() {
  return (
    <div className="space-y-12">
      <Section
        title="Hybrid Robust Aggregation"
        subtitle="Combining Krum, FOLA, and FedDF for production-grade resilience"
      >
        <p className="text-text-secondary mb-8">
          This advanced strategy combines three complementary techniques to handle Byzantine attacks, feature misalignment, and model heterogeneity simultaneously.
        </p>
      </Section>

      {/* The Three Pillars */}
      <Section title="The Three Pillars">
        <div className="space-y-6">
          <Card>
            <div className="flex items-start gap-4 mb-4">
              <Shield className="text-accent-primary flex-shrink-0 mt-1" size={28} />
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-text-primary">Krum: Byzantine Defense</h3>
                <p className="text-text-secondary text-sm mt-1">Security Layer</p>
              </div>
            </div>
            <p className="text-text-secondary mb-4">
              Krum is the defensive shield. It detects and removes outlier model updates that could indicate Byzantine (malicious) clients or severely corrupted gradients.
            </p>
            <div className="bg-bg-primary rounded p-4 border border-bg-tertiary">
              <p className="text-text-secondary text-sm font-mono mb-2">Algorithm:</p>
              <ul className="space-y-1 text-text-secondary text-sm ml-4">
                <li>1. Calculate distance between all pairs of updates</li>
                <li>2. For each update, find distance to nearest neighbors</li>
                <li>3. Select update(s) with smallest sum of distances</li>
                <li>4. Discard outliers beyond threshold</li>
              </ul>
            </div>
            <p className="text-text-secondary text-sm mt-4">
              <span className="text-accent-primary font-semibold">Why it works:</span> Honest clients' updates cluster together. Malicious updates are isolated and removed automatically.
            </p>
          </Card>

          <Card>
            <div className="flex items-start gap-4 mb-4">
              <Layers className="text-accent-primary flex-shrink-0 mt-1" size={28} />
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-text-primary">FOLA: Feature Alignment</h3>
                <p className="text-text-secondary text-sm mt-1">Adaptation Layer</p>
              </div>
            </div>
            <p className="text-text-secondary mb-4">
              FOLA (Feature-Only Layer Alignment) aligns feature representations across clients before aggregation, handling cases where clients have trained on different data distributions.
            </p>
            <div className="bg-bg-primary rounded p-4 border border-bg-tertiary">
              <p className="text-text-secondary text-sm font-mono mb-2">Strategy:</p>
              <ul className="space-y-1 text-text-secondary text-sm ml-4">
                <li>• Extract feature layers from each model</li>
                <li>• Compute activation statistics (mean, variance)</li>
                <li>• Align distributions using optimal transport</li>
                <li>• Aggregate aligned representations</li>
              </ul>
            </div>
            <p className="text-text-secondary text-sm mt-4">
              <span className="text-accent-primary font-semibold">Why it works:</span> If Client A's ECG data has different frequency ranges than Client B, FOLA transforms them into a common feature space before averaging.
            </p>
          </Card>

          <Card>
            <div className="flex items-start gap-4 mb-4">
              <Zap className="text-accent-primary flex-shrink-0 mt-1" size={28} />
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-text-primary">FedDF: Knowledge Distillation</h3>
                <p className="text-text-secondary text-sm mt-1">Aggregation Layer</p>
              </div>
            </div>
            <p className="text-text-secondary mb-4">
              FedDF (Federated Distillation) uses ensemble knowledge distillation to combine models even if they have different architectures. It treats aggregation as learning from multiple soft targets.
            </p>
            <div className="bg-bg-primary rounded p-4 border border-bg-tertiary">
              <p className="text-text-secondary text-sm font-mono mb-2">Process:</p>
              <ul className="space-y-1 text-text-secondary text-sm ml-4">
                <li>1. Collect predictions from all client models</li>
                <li>2. Combine predictions as ensemble (soft targets)</li>
                <li>3. Server trains on these pseudo-labels</li>
                <li>4. Results in diverse, robust global model</li>
              </ul>
            </div>
            <p className="text-text-secondary text-sm mt-4">
              <span className="text-accent-primary font-semibold">Why it works:</span> Instead of averaging weights (which assumes same structure), aggregate knowledge by learning what all models agree on.
            </p>
          </Card>
        </div>
      </Section>

      {/* Combined Pipeline */}
      <Section title="The Combined Pipeline" subtitle="How they work together">
        <Card>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="text-accent-primary font-bold text-lg">Step 1</div>
              <div>
                <h4 className="font-semibold text-text-primary mb-1">Krum Preprocessing</h4>
                <p className="text-text-secondary text-sm">
                  Filter client updates. Remove Byzantine or severely skewed updates that deviate significantly from the cluster.
                </p>
              </div>
            </div>

            <div className="h-8 flex justify-center">
              <div className="text-accent-primary text-2xl">↓</div>
            </div>

            <div className="flex gap-4">
              <div className="text-accent-primary font-bold text-lg">Step 2</div>
              <div>
                <h4 className="font-semibold text-text-primary mb-1">FOLA Alignment</h4>
                <p className="text-text-secondary text-sm">
                  Align feature layers across remaining clients to a common representation space.
                </p>
              </div>
            </div>

            <div className="h-8 flex justify-center">
              <div className="text-accent-primary text-2xl">↓</div>
            </div>

            <div className="flex gap-4">
              <div className="text-accent-primary font-bold text-lg">Step 3</div>
              <div>
                <h4 className="font-semibold text-text-primary mb-1">FedDF Aggregation</h4>
                <p className="text-text-secondary text-sm">
                  Use distillation to combine aligned models into a single robust global model.
                </p>
              </div>
            </div>

            <div className="h-8 flex justify-center">
              <div className="text-accent-primary text-2xl">↓</div>
            </div>

            <div className="flex gap-4">
              <div className="text-accent-primary font-bold text-lg">Output</div>
              <div>
                <h4 className="font-semibold text-text-primary mb-1">Robust, Adaptive Global Model</h4>
                <p className="text-text-secondary text-sm">
                  Resistant to Byzantine attacks, aligned across diverse data distributions, and leverages ensemble diversity.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </Section>

      {/* Use Cases */}
      <Section title="When to Use This Strategy">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="High-Risk Environments">
            <p className="text-text-secondary text-sm">
              Use when not all clients are trusted (e.g., competing hospitals, external research institutions). Krum filtering provides Byzantine resilience.
            </p>
          </Card>

          <Card title="Heterogeneous Data">
            <p className="text-text-secondary text-sm">
              Data distributions differ significantly across sites (e.g., ECG signals from different devices/populations). FOLA handles alignment.
            </p>
          </Card>

          <Card title="Model Diversity">
            <p className="text-text-secondary text-sm">
              Clients may use different model architectures or training procedures. FedDF aggregates even with structural differences.
            </p>
          </Card>

          <Card title="Production at Scale">
            <p className="text-text-secondary text-sm">
              For mission-critical systems where robustness matters more than training speed. Slight overhead is worth the safety guarantees.
            </p>
          </Card>
        </div>
      </Section>

      {/* Comparison */}
      <Section title="Comparison with Other Strategies">
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-bg-tertiary">
                  <th className="text-left py-3 px-4 text-text-secondary font-semibold">Strategy</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-semibold">Byzantine</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-semibold">Non-IID</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-semibold">Heterogeneous</th>
                  <th className="text-left py-3 px-4 text-text-secondary font-semibold">Speed</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-bg-tertiary">
                  <td className="py-3 px-4 text-text-primary">FedAvg</td>
                  <td className="py-3 px-4 text-red-400">✗</td>
                  <td className="py-3 px-4 text-red-400">✗</td>
                  <td className="py-3 px-4 text-red-400">✗</td>
                  <td className="py-3 px-4 text-green-400">⚡⚡</td>
                </tr>
                <tr className="border-b border-bg-tertiary">
                  <td className="py-3 px-4 text-text-primary">Krum Only</td>
                  <td className="py-3 px-4 text-green-400">✓</td>
                  <td className="py-3 px-4 text-red-400">✗</td>
                  <td className="py-3 px-4 text-red-400">✗</td>
                  <td className="py-3 px-4 text-yellow-400">⚡</td>
                </tr>
                <tr className="border-b border-bg-tertiary">
                  <td className="py-3 px-4 text-text-primary">Krum + FOLA</td>
                  <td className="py-3 px-4 text-green-400">✓</td>
                  <td className="py-3 px-4 text-yellow-400">◐</td>
                  <td className="py-3 px-4 text-green-400">✓</td>
                  <td className="py-3 px-4 text-yellow-400">⚡</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-text-primary font-semibold">Krum + FOLA + FedDF</td>
                  <td className="py-3 px-4 text-green-400 font-semibold">✓</td>
                  <td className="py-3 px-4 text-green-400 font-semibold">✓</td>
                  <td className="py-3 px-4 text-green-400 font-semibold">✓</td>
                  <td className="py-3 px-4 text-yellow-400 font-semibold">⚬</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </Section>
    </div>
  );
}
