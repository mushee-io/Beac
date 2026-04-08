import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  ArrowRight,
  Bell,
  CheckCircle2,
  ChevronRight,
  Eye,
  Gauge,
  Globe2,
  Hexagon,
  Layers3,
  LockKeyhole,
  Radar,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  WalletCards,
  Zap,
} from 'lucide-react';
import './styles.css';

const newTokens = [
  { name: 'Aster USD', chain: 'Base', score: 91, signal: 'Fresh liquidity', trend: '+28%' },
  { name: 'Manta Yield', chain: 'Arbitrum', score: 84, signal: 'Verified deployer', trend: '+17%' },
  { name: 'Nova LST', chain: 'Ethereum', score: 79, signal: 'Clean ownership', trend: '+11%' },
];

const popularTokens = [
  { name: 'USDC', chain: 'Multi-chain', score: 98, signal: 'Institutional-grade', volume: '$8.4B' },
  { name: 'ETH', chain: 'Ethereum', score: 96, signal: 'Blue-chip asset', volume: '$21.2B' },
  { name: 'LINK', chain: 'Ethereum', score: 89, signal: 'Oracle leader', volume: '$918M' },
];

const badTokens = [
  { name: 'MoonRift', chain: 'BSC', score: 12, signal: 'Honeypot pattern', severity: 'Critical' },
  { name: 'xPepeVault', chain: 'Polygon', score: 18, signal: 'Proxy risk', severity: 'High' },
  { name: 'YieldTiger', chain: 'Base', score: 24, signal: 'Owner concentration', severity: 'High' },
];

const monitors = [
  { label: 'Wallet exposure', value: '$42.8M', delta: '12 risk clusters', icon: WalletCards },
  { label: 'Contracts watched', value: '18,204', delta: '241 new alerts', icon: Eye },
  { label: 'Stablecoin flows', value: '$1.9B', delta: '99.2% resolved', icon: Activity },
];

const risks = [
  'Sanctions and mixer proximity',
  'Honeypot and transfer-tax detection',
  'Owner privilege and proxy analysis',
  'Liquidity health and holder concentration',
];

function App() {
  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="nav">
        <a className="brand" href="#" aria-label="Beacon home">
          <span className="brand-mark">
            <Hexagon size={20} />
          </span>
          <span>Beacon</span>
        </a>

        <div className="nav-links" aria-label="Primary navigation">
          <a href="#diligence">Due Diligence</a>
          <a href="#monitors">Monitors</a>
          <a href="#api">API</a>
          <a href="#pricing">YC Stack</a>
        </div>

        <div className="nav-actions">
          <button className="ghost-button">Login</button>
          <button className="primary-button small">
            Request access
            <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      <section className="hero" id="diligence">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={16} />
            Real-time decisioning for digital finance
          </div>
          <h1>On-chain risk intelligence that feels like a command center.</h1>
          <p>
            Search any wallet, token, or contract and get investor-grade diligence in
            seconds: exposure, exploit history, entity labels, liquidity health, and
            monitoring workflows in one premium interface.
          </p>

          <div className="search-card" role="search">
            <Search size={22} />
            <input
              aria-label="Search wallet, token, contract, or ENS"
              placeholder="Search wallet, token, contract, ENS, or domain"
            />
            <button>
              Run scan
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="hero-actions">
            <button className="primary-button">
              Start due diligence
              <Zap size={18} />
            </button>
            <button className="secondary-button">
              View API docs
              <Globe2 size={18} />
            </button>
          </div>
        </div>

        <div className="hero-panel" aria-label="Live risk dashboard preview">
          <div className="panel-topline">
            <span>Live wallet review</span>
            <span className="live-pill">Live</span>
          </div>
          <div className="risk-meter">
            <div>
              <p>Risk score</p>
              <strong>82</strong>
              <span>Low exposure</span>
            </div>
            <div className="meter-orb">
              <Gauge size={54} />
            </div>
          </div>
          <div className="panel-grid">
            <Metric label="Clean funds" value="94.8%" tone="good" />
            <Metric label="Mixer proximity" value="0.2%" tone="good" />
            <Metric label="Unverified contracts" value="3" tone="warn" />
            <Metric label="Alert latency" value="1.4s" tone="good" />
          </div>
          <div className="timeline">
            <TimelineItem icon={ShieldCheck} title="Contract verified" text="Source and proxy implementation match." />
            <TimelineItem icon={Bell} title="Monitor armed" text="24/7 webhook alerts for exposure shifts." />
            <TimelineItem icon={TriangleAlert} title="Watch item" text="One counterparty has elevated exploit proximity." />
          </div>
        </div>
      </section>

      <section className="monitor-strip" id="monitors">
        {monitors.map((item) => (
          <div className="monitor-card" key={item.label}>
            <item.icon size={22} />
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small>{item.delta}</small>
          </div>
        ))}
      </section>

      <section className="token-sections">
        <TokenColumn title="New Token Discovery" badge="Fresh" items={newTokens} />
        <TokenColumn title="Popular Tokens" badge="Trusted" items={popularTokens} />
        <TokenColumn title="Bad Tokens" badge="Flagged" items={badTokens} danger />
      </section>

      <section className="intelligence" id="api">
        <div>
          <div className="eyebrow">
            <Radar size={16} />
            Intelligence API
          </div>
          <h2>Decisioning APIs for teams that need speed and auditability.</h2>
          <p>
            Beacon packages wallet risk, token diligence, sanctions screening, and
            monitoring into clean APIs built for fintech, exchanges, funds, and security
            teams.
          </p>
          <div className="risk-list">
            {risks.map((risk) => (
              <span key={risk}>
                <CheckCircle2 size={18} />
                {risk}
              </span>
            ))}
          </div>
        </div>

        <div className="api-card">
          <div className="api-header">
            <Layers3 size={22} />
            <span>Risk Graph Query</span>
          </div>
          <pre>{`POST /v1/risk/scan
{
  "subject": "0x71C...e92",
  "chain": "ethereum",
  "depth": "counterparty_graph",
  "webhooks": true
}`}</pre>
          <div className="api-result">
            <LockKeyhole size={18} />
            SOC2-ready logs, signed responses, and sub-second enrichment.
          </div>
        </div>
      </section>

      <section className="yc-section" id="pricing">
        <div className="yc-card">
          <span className="yc-kicker">YC-style structure</span>
          <h2>Clear product tiers. Obvious buyer journey. No mystery.</h2>
          <p>
            Built around a sharper SaaS motion: public explorer, team workspace,
            enterprise API, and monitoring automations that can expand account value.
          </p>
          <button className="primary-button">
            Book a 15 min demo
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="tier-stack">
          <Tier title="Explorer" price="$0" text="Searchable public risk reports and token discovery." />
          <Tier title="Team" price="$499/mo" text="Watchlists, wallet exposure, alerts, exports, and review queues." featured />
          <Tier title="Enterprise" price="Custom" text="Dedicated API capacity, audit logs, SLAs, and private labels." />
        </div>
      </section>

      <footer>
        <span>Beacon Risk Intelligence</span>
        <span>Built for diligence, monitoring, and API-first decisioning.</span>
      </footer>
    </main>
  );
}

function Metric({ label, value, tone }) {
  return (
    <div className={`metric metric-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function TimelineItem({ icon: Icon, title, text }) {
  return (
    <div className="timeline-item">
      <Icon size={18} />
      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
    </div>
  );
}

function TokenColumn({ title, badge, items, danger = false }) {
  return (
    <section className="token-column" aria-labelledby={title.replaceAll(' ', '-').toLowerCase()}>
      <div className="section-heading">
        <div>
          <span>{badge}</span>
          <h2 id={title.replaceAll(' ', '-').toLowerCase()}>{title}</h2>
        </div>
        <a href="#">
          View all
          <ArrowRight size={16} />
        </a>
      </div>
      <div className="token-list">
        {items.map((item) => (
          <article className={`token-card ${danger ? 'danger' : ''}`} key={item.name}>
            <div className="token-icon">
              {danger ? <ShieldAlert size={22} /> : <ShieldCheck size={22} />}
            </div>
            <div>
              <strong>{item.name}</strong>
              <span>{item.chain} · {item.signal}</span>
            </div>
            <div className="token-score">
              <span>{item.score}</span>
              <small>{item.trend || item.volume || item.severity}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Tier({ title, price, text, featured = false }) {
  return (
    <article className={`tier ${featured ? 'featured' : ''}`}>
      <span>{title}</span>
      <strong>{price}</strong>
      <p>{text}</p>
    </article>
  );
}

createRoot(document.getElementById('root')).render(<App />);
