'use client';

import { Section } from '@/components/common/Section';
import { Card } from '@/components/common/Card';
import { Server, AlertTriangle, MapPin } from 'lucide-react';

export default function InfrastructurePage() {
  return (
    <div className="space-y-12">
      <Section
        title="Cloud Infrastructure & Monetization"
        subtitle="Why microservices + Terraform architecture beats monolithic centralization"
      >
        <p className="text-text-secondary mb-8">
          Understanding the infrastructure challenges of federated learning and how to monetize a distributed platform.
        </p>
      </Section>

      {/* Problem Statement */}
      <Section title="The Monolithic Problem" subtitle="Why centralization fails at scale">
        <div className="space-y-6">
          <Card>
            <div className="flex items-start gap-4 mb-4">
              <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Single Point of Failure</h3>
              </div>
            </div>
            <p className="text-text-secondary mb-4">
              If the central server crashes mid-round, the entire federation stalls. No checkpointing, no recovery. Hours of client compute is wasted.
            </p>
            <div className="bg-bg-primary rounded p-3 border border-red-500/30 text-sm text-text-secondary font-mono">
              Result: Round 1000 fails → All 500 clients' updates lost → Restart from Round 999
            </div>
          </Card>

          <Card>
            <div className="flex items-start gap-4 mb-4">
              <Server className="text-orange-500 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Bandwidth Bottleneck</h3>
              </div>
            </div>
            <p className="text-text-secondary mb-4">
              Aggregating models from 1,000 clients with 100MB models each = 100GB per round. Centralized server needs massive pipe. Network becomes the bottleneck.
            </p>
            <div className="bg-bg-primary rounded p-3 border border-orange-500/30 text-sm text-text-secondary font-mono">
              100GB × 4 rounds/day × 30 days = 12TB/month egress costs (AWS: ~$1.2M)
            </div>
          </Card>

          <Card>
            <div className="flex items-start gap-4 mb-4">
              <MapPin className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Data Gravity Violation</h3>
              </div>
            </div>
            <p className="text-text-secondary mb-4">
              Pulling 1TB hospital ECG data from Azure to a central AWS server = compliance nightmare + latency + cost. HIPAA requires data to stay regional.
            </p>
            <div className="bg-bg-primary rounded p-3 border border-yellow-500/30 text-sm text-text-secondary font-mono">
              Hospital legal team vetoes the architecture. Project blocked.
            </div>
          </Card>
        </div>
      </Section>

      {/* Solution */}
      <Section title="The Microservices Solution">
        <div className="space-y-6">
          <Card title="Distributed Aggregators">
            <p className="text-text-secondary mb-4">
              Instead of one central server, deploy regional aggregator microservices:
            </p>
            <ul className="space-y-2 text-text-secondary text-sm ml-4">
              <li>• <span className="font-semibold">AWS Aggregator</span>: Handles S3 clients in US-East</li>
              <li>• <span className="font-semibold">Azure Aggregator</span>: Handles Blob Storage clients in EU</li>
              <li>• <span className="font-semibold">GCP Aggregator</span>: Handles GCS clients in APAC</li>
              <li>• <span className="font-semibold">Meta-Aggregator</span>: Combines regional aggregations (lightweight)</li>
            </ul>
            <p className="text-text-secondary text-sm mt-4">
              Result: Each region processes locally. Only summaries cross regions. 99.9% less data movement.
            </p>
          </Card>

          <Card title="Fault Tolerance">
            <p className="text-text-secondary mb-4">
              If AWS aggregator goes down, clients auto-failover to Azure aggregator. Training continues.
            </p>
            <div className="bg-bg-primary rounded p-3 border border-green-500/30 text-sm text-text-secondary font-mono">
              Regional failure → Clients retry → Backup aggregator handles request → Round completes
            </div>
          </Card>

          <Card title="Terraform Auto-Scaling">
            <p className="text-text-secondary mb-4">
              Infrastructure as Code dynamically provisions compute:
            </p>
            <ul className="space-y-2 text-text-secondary text-sm ml-4">
              <li>• New hospital joins → Auto-spin EC2 in same region as their S3</li>
              <li>• High CPU load → Terraform scales horizontally</li>
              <li>• Off-peak → Scales down, saves costs</li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* Terraform Architecture */}
      <Section title="Terraform Architecture Breakdown">
        <Card>
          <div className="space-y-4">
            <div className="bg-bg-primary rounded p-4 border border-bg-tertiary">
              <pre className="text-text-secondary text-sm font-mono whitespace-pre-wrap">{`module "aws_aggregator" {
  provider         = aws
  instance_count   = var.aws_clients_count
  instance_type    = "c5.2xlarge"
  ami              = data.aws_ami.ubuntu.id
  s3_mount         = var.client_s3_bucket
  security_group   = aws_security_group.aggregator
}`}</pre>
            </div>

            <p className="text-text-secondary text-sm">
              <span className="text-accent-primary font-semibold">What happens:</span>
            </p>
            <ul className="space-y-1 text-text-secondary text-sm ml-4">
              <li>1. Terraform reads client manifest (150 AWS clients, 80 Azure clients, etc.)</li>
              <li>2. Provisions EC2 in AWS region closest to client data</li>
              <li>3. Mounts S3 bucket with client data (IAM-authenticated, no copying)</li>
              <li>4. Deploys aggregator microservice container</li>
              <li>5. Registers with service mesh for health checks & auto-failover</li>
            </ul>
          </div>
        </Card>
      </Section>

      {/* Monetization */}
      <Section title="SaaS Monetization Models">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Model 1: Pay-Per-Round">
            <p className="text-text-secondary text-sm mb-4">
              Charge per federated training round based on compute resources used.
            </p>
            <div className="bg-bg-primary rounded p-3 border border-accent-primary/30 mb-4">
              <p className="text-text-secondary text-sm font-mono">
                $0.10 per compute-second × rounds
              </p>
            </div>
            <p className="text-text-secondary text-xs">
              <span className="font-semibold">Example:</span> 100 clients × 5 min training = 30,000 compute-seconds = $3,000 per round
            </p>
          </Card>

          <Card title="Model 2: Tiered SaaS">
            <p className="text-text-secondary text-sm mb-4">
              Fixed monthly fee based on participating clients &amp; features.
            </p>
            <div className="bg-bg-primary rounded p-3 border border-accent-primary/30 mb-4">
              <ul className="space-y-1 text-text-secondary text-xs font-mono">
                <li>Starter: $999/mo (up to 10 clients, FedAvg)</li>
                <li>Pro: $4,999/mo (up to 100 clients, all aggregators)</li>
                <li>Enterprise: Custom (unlimited, 24/7 support)</li>
              </ul>
            </div>
            <p className="text-text-secondary text-xs">
              Predictable revenue, easier budgeting for customers.
            </p>
          </Card>

          <Card title="Model 3: Hybrid">
            <p className="text-text-secondary text-sm mb-4">
              Base monthly fee + variable compute overage.
            </p>
            <div className="bg-bg-primary rounded p-3 border border-accent-primary/30 mb-4">
              <p className="text-text-secondary text-sm font-mono">
                $2,000/mo (includes 100K compute-sec) + $0.08/sec after
              </p>
            </div>
            <p className="text-text-secondary text-xs">
              Best of both worlds: predictability + scale.
            </p>
          </Card>

          <Card title="Model 4: Data Marketplace">
            <p className="text-text-secondary text-sm mb-4">
              License trained models or insights to pharma/researchers.
            </p>
            <div className="bg-bg-primary rounded p-3 border border-accent-primary/30 mb-4">
              <p className="text-text-secondary text-sm font-mono">
                Revenue share: 70% hospital, 30% platform
              </p>
            </div>
            <p className="text-text-secondary text-xs">
              Turns FL into a data monetization engine.
            </p>
          </Card>
        </div>
      </Section>

      {/* ROI */}
      <Section title="Business Impact">
        <Card>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-500/10 border border-green-500/30 rounded p-4">
                <p className="text-accent-primary font-bold text-2xl">75%</p>
                <p className="text-text-secondary text-sm">Cost Savings vs. Centralized</p>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded p-4">
                <p className="text-accent-primary font-bold text-2xl">10x</p>
                <p className="text-text-secondary text-sm">Faster Inference (local compute)</p>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded p-4">
                <p className="text-accent-primary font-bold text-2xl">100%</p>
                <p className="text-text-secondary text-sm">HIPAA Compliant</p>
              </div>
            </div>

            <p className="text-text-secondary mt-6">
              For a healthcare network with 500 hospital partners, distributed FL generates:
            </p>
            <ul className="space-y-2 text-text-secondary text-sm ml-4 mt-4">
              <li>• <span className="font-semibold">$10M annual compute savings</span> (vs. centralized)</li>
              <li>• <span className="font-semibold">$3M monthly SaaS revenue</span> (assuming $5K/hospital)</li>
              <li>• <span className="font-semibold">50% operational margin</span> after infrastructure costs</li>
            </ul>
          </div>
        </Card>
      </Section>

      {/* Deployment */}
      <Section title="Multi-Cloud Deployment Example">
        <Card>
          <p className="text-text-secondary text-sm mb-4">
            This shows how Terraform orchestrates three cloud providers transparently:
          </p>
          <div className="space-y-3">
            <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
              <p className="text-text-secondary text-sm font-mono">
                AWS: 150 clients → 15 c5.2xlarge EC2s in us-east-1
              </p>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
              <p className="text-text-secondary text-sm font-mono">
                Azure: 80 clients → 8 Standard_D4s_v3 VMs in westeurope
              </p>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
              <p className="text-text-secondary text-sm font-mono">
                GCP: 120 clients → 12 n1-standard-4 instances in us-central1
              </p>
            </div>
            <div className="bg-green-500/10 border border-green-500/30 rounded p-3 mt-4">
              <p className="text-text-secondary text-sm font-mono">
                Meta-Aggregator (AWS): Combines 3 regional updates every round
              </p>
            </div>
          </div>
        </Card>
      </Section>
    </div>
  );
}
