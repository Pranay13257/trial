'use client';

import { useState } from 'react';
import { Section } from '@/components/common/Section';
import { Card } from '@/components/common/Card';
import {
  Heart,
  Activity,
  Users,
  Server,
  Database,
  TrendingUp,
  BarChart3,
  HardDrive,
  Plus,
  CheckCircle,
  AlertTriangle,
  Zap,
  Globe,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

/* ───────────────── STATIC DEMO DATA ───────────────── */

const ACCURACY_HISTORY = [
  { round: 'R1', accuracy: 72.1, loss: 0.89 },
  { round: 'R5', accuracy: 78.3, loss: 0.71 },
  { round: 'R10', accuracy: 82.6, loss: 0.58 },
  { round: 'R15', accuracy: 86.1, loss: 0.47 },
  { round: 'R20', accuracy: 88.9, loss: 0.38 },
  { round: 'R25', accuracy: 91.2, loss: 0.31 },
  { round: 'R30', accuracy: 92.8, loss: 0.26 },
  { round: 'R35', accuracy: 93.5, loss: 0.22 },
  { round: 'R40', accuracy: 94.3, loss: 0.19 },
  { round: 'R42', accuracy: 94.7, loss: 0.18 },
];

const VOTING_RESULTS = [
  { name: 'FedAvg', votes: 8, color: '#3b82f6' },
  { name: 'FedProx', votes: 14, color: '#8b5cf6' },
  { name: 'SCAFFOLD', votes: 11, color: '#06b6d4' },
  { name: 'FedBN', votes: 6, color: '#f59e0b' },
  { name: 'MOON', votes: 3, color: '#ef4444' },
];

const CLIENTS = [
  {
    id: 'client-01',
    name: 'AWS US-East (Hospital A)',
    cloud: 'AWS',
    region: 'us-east-1',
    status: 'online',
    samples: 12_400,
    lastSeen: '2 min ago',
  },
  {
    id: 'client-02',
    name: 'GCP Europe (Hospital B)',
    cloud: 'GCP',
    region: 'europe-west1',
    status: 'online',
    samples: 9_800,
    lastSeen: '1 min ago',
  },
  {
    id: 'client-03',
    name: 'Azure Asia (Hospital C)',
    cloud: 'Azure',
    region: 'southeastasia',
    status: 'online',
    samples: 11_200,
    lastSeen: '4 min ago',
  },
  {
    id: 'client-04',
    name: 'AWS US-West (Clinic D)',
    cloud: 'AWS',
    region: 'us-west-2',
    status: 'online',
    samples: 7_600,
    lastSeen: '3 min ago',
  },
  {
    id: 'client-05',
    name: 'GCP India (Research Lab E)',
    cloud: 'GCP',
    region: 'asia-south1',
    status: 'offline',
    samples: 5_300,
    lastSeen: '12 hr ago',
  },
];

const INFRA_USAGE = [
  { label: 'Compute Nodes', value: '5 / 8', pct: 62, icon: Server },
  { label: 'vCPUs Allocated', value: '40 / 64', pct: 62, icon: Zap },
  { label: 'Memory (GB)', value: '96 / 128', pct: 75, icon: HardDrive },
  { label: 'Bucket Storage', value: '214 GB / 500 GB', pct: 43, icon: Database },
];

/* ───────────────── COMPONENT ───────────────── */

export default function CardioFedPage() {
  const [showTerraform, setShowTerraform] = useState(false);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-500/15 flex items-center justify-center">
            <Heart size={26} className="text-red-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">CardioFed</h1>
            <p className="text-text-secondary text-sm">Federated 12-Lead ECG Classification</p>
          </div>
        </div>
        <span className="self-start sm:self-auto px-3 py-1 text-xs font-semibold rounded-full bg-green-500/15 text-green-400 border border-green-500/30">
          Active — Round 42
        </span>
      </div>

      {/* ─── KPI Cards Row ─── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Global Accuracy', value: '94.7%', sub: '+0.4 last round', icon: TrendingUp, color: 'text-green-400' },
          { label: 'Fed Rounds', value: '42', sub: 'Last: 2025-03-07 14:32', icon: Activity, color: 'text-accent-primary' },
          { label: 'Active Clients', value: '4 / 5', sub: '1 offline', icon: Users, color: 'text-yellow-400' },
          { label: 'API Calls (24h)', value: '1,284', sub: 'Rate limit: 5,000/day', icon: BarChart3, color: 'text-purple-400' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <div className="flex items-start justify-between mb-3">
                <Icon size={20} className={kpi.color} />
                <p className="text-xs text-text-secondary">{kpi.sub}</p>
              </div>
              <p className="text-2xl font-bold text-text-primary">{kpi.value}</p>
              <p className="text-text-secondary text-xs mt-1">{kpi.label}</p>
            </Card>
          );
        })}
      </div>

      {/* ─── Accuracy History Chart ─── */}
      <Section title="Accuracy History" subtitle="Global model performance across federated rounds">
        <Card>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={ACCURACY_HISTORY}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="round" stroke="#94a3b8" fontSize={12} />
              <YAxis domain={[60, 100]} stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
                labelStyle={{ color: '#f1f5f9' }}
                itemStyle={{ color: '#f1f5f9' }}
              />
              <Line type="monotone" dataKey="accuracy" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} name="Accuracy (%)" />
              <Line type="monotone" dataKey="loss" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 4 }} name="Loss" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </Section>

      {/* ─── Voting Results ─── */}
      <Section title="Aggregator Voting Results" subtitle="Smart-voting distribution over 42 rounds">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={VOTING_RESULTS}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="votes"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {VOTING_RESULTS.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h4 className="text-sm font-semibold text-text-primary mb-4">Vote Breakdown</h4>
            <div className="space-y-3">
              {VOTING_RESULTS.map((v) => (
                <div key={v.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: v.color }} />
                  <span className="text-text-secondary text-sm flex-1">{v.name}</span>
                  <span className="text-text-primary font-semibold text-sm">{v.votes} rounds</span>
                  <div className="w-24 h-2 bg-bg-primary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(v.votes / 42) * 100}%`, backgroundColor: v.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-text-secondary text-xs mt-5">
              The transformation layer votes each round based on data characteristics (non-IID level, feature drift, client health).
            </p>
          </Card>
        </div>
      </Section>

      {/* ─── Client Management ─── */}
      <Section title="Client Nodes" subtitle="Federated participants across cloud providers">
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-text-secondary border-b border-bg-tertiary">
                  <th className="text-left py-3 px-2 font-medium">Client</th>
                  <th className="text-left py-3 px-2 font-medium">Cloud</th>
                  <th className="text-left py-3 px-2 font-medium">Region</th>
                  <th className="text-right py-3 px-2 font-medium">Samples</th>
                  <th className="text-center py-3 px-2 font-medium">Status</th>
                  <th className="text-right py-3 px-2 font-medium">Last Seen</th>
                </tr>
              </thead>
              <tbody>
                {CLIENTS.map((c) => (
                  <tr key={c.id} className="border-b border-bg-tertiary/50 hover:bg-bg-primary/50">
                    <td className="py-3 px-2 text-text-primary font-medium">{c.name}</td>
                    <td className="py-3 px-2">
                      <span className="px-2 py-0.5 rounded text-xs bg-bg-primary text-accent-primary border border-bg-tertiary">
                        {c.cloud}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-text-secondary">{c.region}</td>
                    <td className="py-3 px-2 text-right text-text-primary">{c.samples.toLocaleString()}</td>
                    <td className="py-3 px-2 text-center">
                      {c.status === 'online' ? (
                        <span className="inline-flex items-center gap-1 text-green-400 text-xs">
                          <CheckCircle size={14} /> Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-yellow-400 text-xs">
                          <AlertTriangle size={14} /> Offline
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-2 text-right text-text-secondary">{c.lastSeen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add Client */}
          <div className="mt-6 pt-4 border-t border-bg-tertiary">
            <button
              onClick={() => setShowTerraform(!showTerraform)}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-accent-primary text-bg-primary rounded-lg hover:bg-accent-secondary transition-colors"
            >
              <Plus size={16} /> Add Client Node
            </button>

            {showTerraform && (
              <div className="mt-4 p-4 bg-bg-primary rounded-lg border border-bg-tertiary">
                <div className="flex items-center gap-2 mb-3">
                  <Globe size={16} className="text-accent-primary" />
                  <h4 className="text-sm font-semibold text-text-primary">
                    Terraform will provision the following
                  </h4>
                </div>
                <pre className="text-xs text-text-secondary overflow-x-auto leading-relaxed">
{`resource "aws_instance" "fl_client_06" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t3.xlarge"
  subnet_id     = var.client_subnet_id

  tags = {
    Name    = "cardiofed-client-06"
    Project = "CardioFed"
    Role    = "fl-client"
  }
}

resource "aws_s3_bucket" "client_06_data" {
  bucket = "cardiofed-client-06-ecg-data"

  tags = {
    Project = "CardioFed"
  }
}

# Security group, IAM role, and VPN peering
# are auto-provisioned by the FL orchestrator.`}
                </pre>
                <p className="mt-3 text-text-secondary text-xs">
                  This is a static demonstration. In production, clicking &ldquo;Add Client&rdquo; triggers <code className="text-accent-primary">terraform apply</code> via the orchestrator API to spin up compute + storage in the target cloud region.
                </p>
              </div>
            )}
          </div>
        </Card>
      </Section>

      {/* ─── Infrastructure Usage ─── */}
      <Section title="Infrastructure Usage" subtitle="Resource utilisation across all nodes">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INFRA_USAGE.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label}>
                <Icon size={18} className="text-accent-primary mb-3" />
                <p className="text-lg font-bold text-text-primary">{item.value}</p>
                <p className="text-text-secondary text-xs mb-3">{item.label}</p>
                <div className="w-full h-2 bg-bg-primary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${item.pct}%`,
                      backgroundColor: item.pct > 80 ? '#ef4444' : item.pct > 60 ? '#f59e0b' : '#22c55e',
                    }}
                  />
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* ─── Recent Rounds Table ─── */}
      <Section title="Recent Federated Rounds" subtitle="Last 5 training rounds">
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-text-secondary border-b border-bg-tertiary">
                  <th className="text-left py-3 px-2 font-medium">Round</th>
                  <th className="text-left py-3 px-2 font-medium">Aggregator</th>
                  <th className="text-right py-3 px-2 font-medium">Accuracy</th>
                  <th className="text-right py-3 px-2 font-medium">Loss</th>
                  <th className="text-right py-3 px-2 font-medium">Clients</th>
                  <th className="text-right py-3 px-2 font-medium">Duration</th>
                  <th className="text-right py-3 px-2 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { round: 42, agg: 'FedProx', acc: 94.7, loss: 0.18, clients: 4, dur: '3m 12s', ts: '2025-03-07 14:32' },
                  { round: 41, agg: 'SCAFFOLD', acc: 94.3, loss: 0.19, clients: 5, dur: '4m 01s', ts: '2025-03-07 11:15' },
                  { round: 40, agg: 'FedProx', acc: 93.9, loss: 0.21, clients: 5, dur: '3m 47s', ts: '2025-03-06 22:48' },
                  { round: 39, agg: 'FedAvg', acc: 93.5, loss: 0.22, clients: 5, dur: '2m 58s', ts: '2025-03-06 18:30' },
                  { round: 38, agg: 'FedBN', acc: 93.1, loss: 0.24, clients: 4, dur: '3m 33s', ts: '2025-03-06 14:05' },
                ].map((r) => (
                  <tr key={r.round} className="border-b border-bg-tertiary/50 hover:bg-bg-primary/50">
                    <td className="py-3 px-2 text-text-primary font-semibold">R{r.round}</td>
                    <td className="py-3 px-2">
                      <span className="px-2 py-0.5 rounded text-xs bg-accent-primary/15 text-accent-primary border border-accent-primary/30">
                        {r.agg}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right text-green-400 font-medium">{r.acc}%</td>
                    <td className="py-3 px-2 text-right text-text-secondary">{r.loss}</td>
                    <td className="py-3 px-2 text-right text-text-primary">{r.clients}</td>
                    <td className="py-3 px-2 text-right text-text-secondary">{r.dur}</td>
                    <td className="py-3 px-2 text-right text-text-secondary">{r.ts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </Section>

      {/* ─── Rate Limits ─── */}
      <Section title="Usage & Rate Limits">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: 'API Requests', used: 1284, limit: 5000, unit: '/day' },
            { label: 'Model Uploads', used: 42, limit: 100, unit: '/month' },
            { label: 'Data Ingress', used: 18.4, limit: 50, unit: 'GB /day' },
          ].map((rl) => (
            <Card key={rl.label}>
              <p className="text-text-secondary text-xs mb-2">{rl.label}</p>
              <p className="text-xl font-bold text-text-primary">
                {rl.used.toLocaleString()} <span className="text-text-secondary text-sm font-normal">/ {rl.limit.toLocaleString()}{rl.unit}</span>
              </p>
              <div className="mt-3 w-full h-2 bg-bg-primary rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(rl.used / rl.limit) * 100}%`,
                    backgroundColor: (rl.used / rl.limit) > 0.8 ? '#ef4444' : '#3b82f6',
                  }}
                />
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
