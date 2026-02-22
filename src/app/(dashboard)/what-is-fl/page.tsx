'use client';

import { Section } from '@/components/common/Section';
import { Card } from '@/components/common/Card';
import { Database, Zap, Lock, Cloud } from 'lucide-react';

export default function WhatIsFlPage() {
  return (
    <div className="space-y-12">
      <Section
        title="The True Meaning of Federated Learning"
        subtitle="Beyond Privacy: Distributed Compute, Data Gravity, and Efficiency"
      >
        <p className="text-text-secondary leading-relaxed">
          Most people think Federated Learning is just about privacy. It&apos;s not. FL is a fundamental shift in how we approach data, compute, and infrastructure &mdash; bringing the code to the data, not the other way around.
        </p>
      </Section>

      {/* Core Concepts */}
      <Section title="Core Pillars" subtitle="What makes FL different">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <div className="flex items-start gap-4 mb-4">
              <Database className="text-accent-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Data Gravity</h3>
              </div>
            </div>
            <p className="text-text-secondary">
              In traditional ML, data moves to the model. With FL, the model moves to the data. This eliminates exorbitant data transfer costs, especially for terabyte-scale ECG datasets spread across hospitals and cloud providers.
            </p>
          </Card>

          <Card>
            <div className="flex items-start gap-4 mb-4">
              <Zap className="text-accent-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Distributed Compute</h3>
              </div>
            </div>
            <p className="text-text-secondary">
              Instead of a monolithic server processing everything sequentially, computation is parallelized across client nodes. Each client processes its local data independently and sends only lightweight model updates.
            </p>
          </Card>

          <Card>
            <div className="flex items-start gap-4 mb-4">
              <Lock className="text-accent-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Privacy by Design</h3>
              </div>
            </div>
            <p className="text-text-secondary">
              Raw data never leaves the client. Only model updates are shared. This enables compliance with HIPAA, GDPR, and other regulations without complex anonymization pipelines.
            </p>
          </Card>

          <Card>
            <div className="flex items-start gap-4 mb-4">
              <Cloud className="text-accent-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Multi-Cloud Flexibility</h3>
              </div>
            </div>
            <p className="text-text-secondary">
              Data sits in AWS S3, Azure Blob Storage, or GCP buckets. Our Terraform orchestration spins up localized compute nodes exactly where the data lives, avoiding vendor lock-in.
            </p>
          </Card>
        </div>
      </Section>

      {/* Architecture */}
      <Section title="The Architecture" subtitle="How data flows without moving">
        <Card className="mb-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Phase 1: Transformation</h3>
          <p className="text-text-secondary mb-4">
            Client data arrives in different formats (CSV, Parquet, HDF5) with different schemas. The transformation layer:
          </p>
          <ul className="space-y-2 text-text-secondary text-sm ml-4">
            <li>• Standardizes data into a unified tensor shape</li>
            <li>• Applies normalization and preprocessing</li>
            <li>• Detects data heterogeneity and imbalance</li>
            <li>• Ensures model inputs are consistent across all clients</li>
          </ul>
        </Card>

        <Card className="mb-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Phase 2: Local Training</h3>
          <p className="text-text-secondary mb-4">
            Each client trains the model locally on their transformed data:
          </p>
          <ul className="space-y-2 text-text-secondary text-sm ml-4">
            <li>• Client receives global model</li>
            <li>• Trains for E local epochs</li>
            <li>• Computes model update (gradient or full model)</li>
            <li>• Sends only the update to server</li>
          </ul>
        </Card>

        <Card className="mb-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Phase 3: Smart Voting</h3>
          <p className="text-text-secondary mb-4">
            The aggregator layer doesn't blindly average. It analyzes:
          </p>
          <ul className="space-y-2 text-text-secondary text-sm ml-4">
            <li>• Data distribution shifts (triggers FedBN)</li>
            <li>• Byzantine-like anomalies (activates Krum filtering)</li>
            <li>• Model drift magnitude (chooses SCAFFOLD or FedProx)</li>
            <li>• Convergence trends (applies FedAdam for acceleration)</li>
          </ul>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Phase 4: Global Update</h3>
          <p className="text-text-secondary mb-4">
            The chosen aggregator combines updates intelligently:
          </p>
          <ul className="space-y-2 text-text-secondary text-sm ml-4">
            <li>• Filters out Byzantine or corrupted updates</li>
            <li>• Weights contributions based on client data quality</li>
            <li>• Produces new global model</li>
            <li>• Sends back to all clients for next round</li>
          </ul>
        </Card>
      </Section>

      {/* Why It Matters */}
      <Section title="Why This Matters">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Cost Efficiency">
            <p className="text-text-secondary text-sm mb-4">
              A hospital with 1TB of daily ECG data would pay millions in egress fees to move data to a central server. With FL, no movement. Compute localization = savings.
            </p>
          </Card>

          <Card title="Regulatory Compliance">
            <p className="text-text-secondary text-sm mb-4">
              Healthcare and finance data can't leave certain regions. FL enables training without centralized data, solving HIPAA, GDPR, and local data residency mandates.
            </p>
          </Card>

          <Card title="System Heterogeneity">
            <p className="text-text-secondary text-sm mb-4">
              Clients have different compute power. fl-admin-dashboard aggregators normalize for slow devices, stragglers, and partial client participation.
            </p>
          </Card>

          <Card title="Real-Time Responsiveness">
            <p className="text-text-secondary text-sm mb-4">
              No need to wait for centralized ETL pipelines. Models train on live client data and update asynchronously, enabling faster adaptation to new patterns.
            </p>
          </Card>
        </div>
      </Section>

      {/* The Problem Statement */}
      <Section title="The Old Way vs. The New Way">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Monolithic Architecture" className="border-red-500/30">
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>• All data centralizes in one place</li>
              <li>• Single point of failure</li>
              <li>• Massive ingress/egress costs</li>
              <li>• Privacy and compliance issues</li>
              <li>• Slow and resource-intensive</li>
              <li>• Doesn't scale with data volume</li>
            </ul>
          </Card>

          <Card title="Federated Learning" className="border-accent-primary/30">
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>• Data stays where it is</li>
              <li>• Distributed resilience</li>
              <li>• Zero data transfer</li>
              <li>• Built-in privacy</li>
              <li>• Parallelized compute</li>
              <li>• Scales horizontally with clients</li>
            </ul>
          </Card>
        </div>
      </Section>
    </div>
  );
}
