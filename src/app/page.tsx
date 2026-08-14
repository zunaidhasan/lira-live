"use client";

import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  Cable,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  CircleDollarSign,
  Clipboard,
  Clock3,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  Gauge,
  Globe2,
  KeyRound,
  Layers3,
  LayoutDashboard,
  LineChart,
  Link2,
  ListFilter,
  LockKeyhole,
  Menu,
  MoreHorizontal,
  Play,
  Plus,
  Radio,
  RefreshCw,
  Search,
  Server,
  Settings2,
  ShieldCheck,
  Sparkles,
  Terminal,
  TrendingUp,
  UserRound,
  UsersRound,
  WalletCards,
  Webhook,
  X,
  Zap,
} from "lucide-react";

type View =
  | "overview"
  | "market"
  | "keys"
  | "usage"
  | "explorer"
  | "docs"
  | "webhooks"
  | "subscription"
  | "account"
  | "admin-overview"
  | "sources"
  | "providers"
  | "users"
  | "subscriptions"
  | "admin-keys"
  | "requests"
  | "admin-webhooks"
  | "logs"
  | "settings"
  | "pricing";

type Workspace = "customer" | "admin";

const marketData = [
  { asset: "US Dollar", symbol: "USD/SYP", global: "1.00", buy: "12,450", sell: "12,600", change: "+1.24%", source: "SP-Today", time: "2 min ago", positive: true, category: "Forex" },
  { asset: "Euro", symbol: "EUR/SYP", global: "1.08", buy: "14,520", sell: "14,700", change: "+0.82%", source: "LiraScope", time: "3 min ago", positive: true, category: "Forex" },
  { asset: "British Pound", symbol: "GBP/SYP", global: "1.27", buy: "16,980", sell: "17,180", change: "-0.31%", source: "SP-Today", time: "4 min ago", positive: false, category: "Currencies" },
  { asset: "Saudi Riyal", symbol: "SAR/SYP", global: "0.27", buy: "3,318", sell: "3,362", change: "+0.18%", source: "Global Currency", time: "4 min ago", positive: true, category: "Currencies" },
  { asset: "Bitcoin", symbol: "BTC/SYP", global: "94,820", buy: "1,180,450,000", sell: "1,188,900,000", change: "+2.46%", source: "LiraScope", time: "1 min ago", positive: true, category: "Crypto" },
  { asset: "Gold 21K", symbol: "XAU/21K", global: "3,345", buy: "1,245,000", sell: "1,275,000", change: "+0.67%", source: "SP-Today", time: "2 min ago", positive: true, category: "Gold" },
  { asset: "Gold 24K", symbol: "XAU/24K", global: "3,525", buy: "1,422,000", sell: "1,450,000", change: "+0.71%", source: "Commodity Provider", time: "5 min ago", positive: true, category: "Gold" },
  { asset: "Silver", symbol: "XAG/SYP", global: "38.24", buy: "14,240", sell: "14,680", change: "-0.14%", source: "Commodity Provider", time: "6 min ago", positive: false, category: "Silver" },
  { asset: "Electricity", symbol: "KWH/SYP", global: "—", buy: "1,250", sell: "1,250", change: "0.00%", source: "Central Bank", time: "15 min ago", positive: true, category: "Electricity" },
];

const categories = ["All assets", "Forex", "Currencies", "Crypto", "Gold", "Silver", "Commodities", "Energy", "Electricity"];

const customerNav: { label: string; items: { id: View; label: string; icon: LucideIcon }[] }[] = [
  { label: "Workspace", items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }, { id: "market", label: "Market data", icon: LineChart }] },
  { label: "Developer tools", items: [{ id: "keys", label: "API keys", icon: KeyRound }, { id: "usage", label: "API usage", icon: Gauge }, { id: "explorer", label: "API explorer", icon: Terminal }, { id: "docs", label: "Documentation", icon: BookOpen }] },
  { label: "Account", items: [{ id: "subscription", label: "Subscription", icon: WalletCards }, { id: "webhooks", label: "Webhooks", icon: Webhook }, { id: "account", label: "Account settings", icon: Settings2 }] },
];

const adminNav: { label: string; items: { id: View; label: string; icon: LucideIcon }[] }[] = [
  { label: "Operations", items: [{ id: "admin-overview", label: "Overview", icon: LayoutDashboard }, { id: "sources", label: "Data sources", icon: Database }, { id: "providers", label: "Providers", icon: Cable }, { id: "market", label: "Market data", icon: LineChart }] },
  { label: "Management", items: [{ id: "users", label: "Users", icon: UsersRound }, { id: "subscriptions", label: "Subscriptions", icon: WalletCards }, { id: "admin-keys", label: "API keys", icon: KeyRound }, { id: "requests", label: "API requests", icon: Activity }] },
  { label: "System", items: [{ id: "admin-webhooks", label: "Webhooks", icon: Webhook }, { id: "logs", label: "System logs", icon: FileCode2 }, { id: "settings", label: "Settings", icon: Settings2 }] },
];

const endpointList = [
  ["Forex", "/api/v1/forex"],
  ["Currencies", "/api/v1/currencies"],
  ["Crypto", "/api/v1/crypto"],
  ["Gold", "/api/v1/gold"],
  ["Silver", "/api/v1/silver"],
  ["Commodities", "/api/v1/commodities"],
  ["Energy", "/api/v1/energy"],
  ["Electricity", "/api/v1/electricity"],
  ["Historical", "/api/v1/historical/USD-SYP"],
];

function Logo({ light = false }: { light?: boolean }) {
  return <div className={`brand ${light ? "brand-light" : ""}`}><span className="brand-mark">L</span><span>Lira <b>Live</b></span></div>;
}

function Trend({ positive = true, value }: { positive?: boolean; value: string }) {
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  return <span className={`trend ${positive ? "trend-up" : "trend-down"}`}><Icon size={13} strokeWidth={2.5} />{value}</span>;
}

function StatusBadge({ status, tone = "success" }: { status: string; tone?: "success" | "warning" | "danger" | "neutral" }) {
  return <span className={`status-badge status-${tone}`}><span className="status-dot" />{status}</span>;
}

function MiniChart({ tone = "gold", className = "" }: { tone?: "gold" | "green" | "blue"; className?: string }) {
  const stroke = tone === "green" ? "#2b9b73" : tone === "blue" ? "#6e8df7" : "#c9a84c";
  const fill = tone === "green" ? "url(#greenFill)" : tone === "blue" ? "url(#blueFill)" : "url(#goldFill)";
  return <svg className={`mini-chart ${className}`} viewBox="0 0 240 72" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="goldFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c9a84c" stopOpacity=".2" /><stop offset="1" stopColor="#c9a84c" stopOpacity="0" /></linearGradient>
      <linearGradient id="greenFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2b9b73" stopOpacity=".18" /><stop offset="1" stopColor="#2b9b73" stopOpacity="0" /></linearGradient>
      <linearGradient id="blueFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6e8df7" stopOpacity=".2" /><stop offset="1" stopColor="#6e8df7" stopOpacity="0" /></linearGradient>
    </defs>
    <path d="M0 60 C18 54 20 57 35 46 S56 50 69 39 S88 45 102 31 S120 37 135 29 S151 32 165 21 S185 29 200 16 S217 20 240 7 L240 72 L0 72Z" fill={fill} />
    <path d="M0 60 C18 54 20 57 35 46 S56 50 69 39 S88 45 102 31 S120 37 135 29 S151 32 165 21 S185 29 200 16 S217 20 240 7" fill="none" stroke={stroke} strokeWidth="2.2" />
  </svg>;
}

function FullChart() {
  return <div className="full-chart-wrap">
    <div className="chart-y-labels"><span>12,800</span><span>12,600</span><span>12,400</span><span>12,200</span><span>12,000</span></div>
    <svg className="full-chart" viewBox="0 0 760 260" preserveAspectRatio="none" aria-label="USD SYP historical chart">
      <defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c9a84c" stopOpacity=".3" /><stop offset="1" stopColor="#c9a84c" stopOpacity="0" /></linearGradient></defs>
      {[18, 72, 126, 180, 234].map((y) => <line key={y} x1="0" y1={y} x2="760" y2={y} stroke="#e9e7df" strokeWidth="1" />)}
      <path d="M0 205 C25 192 40 201 57 181 S92 190 112 166 S148 173 165 144 S201 155 220 137 S249 146 275 117 S311 135 334 105 S366 121 394 92 S430 112 450 78 S483 99 510 68 S543 78 570 51 S599 67 625 43 S657 51 686 27 S725 40 760 12 L760 260 L0 260Z" fill="url(#areaFill)" />
      <path d="M0 205 C25 192 40 201 57 181 S92 190 112 166 S148 173 165 144 S201 155 220 137 S249 146 275 117 S311 135 334 105 S366 121 394 92 S430 112 450 78 S483 99 510 68 S543 78 570 51 S599 67 625 43 S657 51 686 27 S725 40 760 12" fill="none" stroke="#c9a84c" strokeWidth="3" />
      <circle cx="760" cy="12" r="5" fill="#fff" stroke="#c9a84c" strokeWidth="3" />
    </svg>
    <div className="chart-x-labels"><span>Aug 09</span><span>Aug 10</span><span>Aug 11</span><span>Aug 12</span><span>Aug 13</span><span>Aug 14</span><span>Aug 15</span></div>
  </div>;
}

function MetricCard({ icon: Icon, label, value, detail, trend, positive = true, color = "gold" }: { icon: LucideIcon; label: string; value: string; detail: string; trend?: string; positive?: boolean; color?: string }) {
  return <div className="metric-card">
    <div className="metric-top"><span className={`metric-icon metric-${color}`}><Icon size={18} /></span>{trend && <Trend positive={positive} value={trend} />}</div>
    <p className="metric-label">{label}</p>
    <div className="metric-value">{value}</div>
    <p className="metric-detail">{detail}</p>
  </div>;
}

function MarketTable({ compact = false }: { compact?: boolean }) {
  const [category, setCategory] = useState("All assets");
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => marketData.filter((row) => (category === "All assets" || row.category === category) && `${row.asset} ${row.symbol}`.toLowerCase().includes(search.toLowerCase())), [category, search]);
  return <div className="market-table-card">
    {!compact && <div className="table-toolbar"><div className="category-tabs">{categories.map((item) => <button key={item} className={category === item ? "tab-active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search-field"><Search size={15} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search assets" /></label></div>}
    <div className="table-scroll"><table className="data-table"><thead><tr><th>Asset</th><th>Global price</th><th>Buy SYP</th><th>Sell SYP</th><th>24h change</th><th>Updated</th><th>Source</th>{!compact && <th />}</tr></thead><tbody>{filtered.slice(0, compact ? 5 : undefined).map((row) => <tr key={row.symbol}>
      <td><div className="asset-cell"><span className="asset-token">{row.symbol.split("/")[0].slice(0, 3)}</span><div><strong>{row.asset}</strong><small>{row.symbol}</small></div></div></td>
      <td className="mono">{row.global}</td><td className="mono">{row.buy}</td><td className="mono">{row.sell}</td><td><Trend positive={row.positive} value={row.change} /></td><td><span className="muted-text">{row.time}</span></td><td><span className="source-name">{row.source}</span></td>{!compact && <td><button className="icon-button"><MoreHorizontal size={16} /></button></td>}
    </tr>)}</tbody></table></div>
    {filtered.length === 0 && <div className="empty-state">No assets match your search.</div>}
    {compact && <button className="table-footer-link" onClick={() => {}}>View all market data <ArrowRight size={14} /></button>}
  </div>;
}

function SiteLanding({ onOpen }: { onOpen: (view?: View) => void }) {
  return <div className="site-shell">
    <header className="site-nav"><Logo /><nav className="site-links"><button onClick={() => onOpen("market")}>Market</button><button onClick={() => onOpen("explorer")}>API</button><button onClick={() => onOpen("pricing")}>Pricing</button><button onClick={() => onOpen("docs")}>Documentation</button></nav><div className="site-actions"><button className="text-button" onClick={() => onOpen("account")}>Sign in</button><button className="button button-dark" onClick={() => onOpen("pricing")}>Get API key <ArrowRight size={15} /></button></div><button className="mobile-menu"><Menu size={20} /></button></header>
    <main>
      <section className="hero-section"><div className="hero-copy"><div className="eyebrow"><span className="live-dot" /> Trusted data for the Syrian market</div><h1>Financial data<br /><em>in real time.</em></h1><p className="hero-subtitle">The single API for Syrian Lira exchange rates, gold, crypto, commodities, and more. Reliable, normalized, and ready to build with.</p><div className="hero-actions"><button className="button button-gold" onClick={() => onOpen("pricing")}>Start building <ArrowRight size={16} /></button><button className="button button-outline" onClick={() => onOpen("docs")}><BookOpen size={16} /> Read the docs</button></div><div className="hero-proof"><div className="avatar-stack"><span>R</span><span>M</span><span>A</span><span>+</span></div><span>Powering the next generation of<br /><b>Syrian digital businesses</b></span></div></div><div className="hero-visual"><div className="glow-orb" /><div className="terminal-window"><div className="terminal-top"><div className="window-dots"><i /><i /><i /></div><span>GET /api/v1/forex</span><span className="terminal-live"><span className="live-dot" /> live</span></div><div className="terminal-body"><div className="terminal-line terminal-muted">{`{`}</div><div className="terminal-line"><span className="json-key">"asset"</span>: <span className="json-string">"USD"</span>,</div><div className="terminal-line"><span className="json-key">"symbol"</span>: <span className="json-string">"USD/SYP"</span>,</div><div className="terminal-line"><span className="json-key">"buy_price_syp"</span>: <span className="json-number">12450</span>,</div><div className="terminal-line"><span className="json-key">"sell_price_syp"</span>: <span className="json-number">12600</span>,</div><div className="terminal-line"><span className="json-key">"change_24h"</span>: <span className="json-number">1.24</span>,</div><div className="terminal-line"><span className="json-key">"source_count"</span>: <span className="json-number">3</span>,</div><div className="terminal-line"><span className="json-key">"updated_at"</span>: <span className="json-string">"just now"</span></div><div className="terminal-line terminal-muted">{`}`}</div><div className="terminal-response"><Check size={13} /> 200 OK <span>42ms</span></div></div></div><div className="floating-rate"><span className="floating-icon">$</span><div><small>USD / SYP</small><strong>12,450 <Trend positive value="+1.24%" /></strong></div><MiniChart tone="green" /></div><div className="floating-source"><span className="source-pulse" /><span>3 sources synced</span><Check size={14} /></div></div></section>
      <div className="ticker"><div className="ticker-label"><Radio size={14} /> Live market</div><div className="ticker-track">{marketData.slice(0, 5).map((item) => <div className="ticker-item" key={item.symbol}><span>{item.symbol}</span><b>{item.sell}</b><Trend positive={item.positive} value={item.change} /></div>)}<div className="ticker-time"><span className="live-dot" /> Updated moments ago</div></div></div>
      <section className="logo-strip"><span>BUILT FOR</span><b>fintech</b><b>northstar</b><b>commerce<span className="logo-dot">.</span></b><b>سوق</b><b>APPSY</b></section>
      <section className="section-block platform-section"><div className="section-heading centered"><div className="eyebrow">One source of truth</div><h2>Everything you need to<br /><em>build with confidence.</em></h2><p>We collect, normalize, and serve the financial signals your product needs — so you can focus on the experience.</p></div><div className="feature-grid"><div className="feature-card feature-large"><div className="feature-top"><span className="feature-icon gold-icon"><Layers3 size={20} /></span><span className="feature-kicker">01 / NORMALIZED</span></div><h3>One clean schema.<br />Every market source.</h3><p>Different providers, one consistent response. No more wrestling with inconsistent formats or stale data.</p><div className="schema-lines"><div><span>buy_price_syp</span><b>12,450</b></div><div><span>sell_price_syp</span><b>12,600</b></div><div><span>source_count</span><b>3</b></div></div></div><div className="feature-card dark-feature"><div className="feature-top"><span className="feature-icon blue-icon"><Zap size={20} /></span><span className="feature-kicker">02 / LOW LATENCY</span></div><h3>Fast enough for<br />every decision.</h3><p>Redis-backed responses with a resilient fallback network behind every request.</p><div className="latency-stat"><strong>42</strong><span>ms average<br />response time</span><MiniChart tone="blue" /></div></div><div className="feature-card feature-small"><span className="feature-icon green-icon"><ShieldCheck size={20} /></span><h3>Reliable by design</h3><p>Source timestamps, health monitoring, and automatic provider fallback built in.</p><button className="inline-link" onClick={() => onOpen("docs")}>How it works <ArrowRight size={14} /></button></div><div className="feature-card feature-small"><span className="feature-icon purple-icon"><Webhook size={20} /></span><h3>Data that moves</h3><p>Trigger webhooks when rates shift, sources update, or your thresholds are crossed.</p><button className="inline-link" onClick={() => onOpen("webhooks")}>Explore webhooks <ArrowRight size={14} /></button></div></div></section>
      <section className="section-block data-preview-section"><div className="section-heading row-heading"><div><div className="eyebrow">Live, right now</div><h2>Market pulse</h2><p>A snapshot of the data your customers care about.</p></div><button className="button button-outline" onClick={() => onOpen("market")}>Open live dashboard <ArrowRight size={15} /></button></div><div className="public-data-card"><div className="public-data-head"><span><span className="live-dot" /> All markets operational</span><span>Last synced 14:32:08 UTC <RefreshCw size={14} /></span></div><MarketTable compact /></div></section>
      <section className="section-block architecture-section"><div className="section-heading centered"><div className="eyebrow">Under the hood</div><h2>From source to <em>signal.</em></h2></div><div className="architecture-flow"><div className="arch-node"><Globe2 size={20} /><span>External<br />sources</span></div><ArrowRight className="arch-arrow" /><div className="arch-node"><Cable size={20} /><span>Data<br />collectors</span></div><ArrowRight className="arch-arrow" /><div className="arch-node arch-active"><Sparkles size={20} /><span>Normalization<br />engine</span></div><ArrowRight className="arch-arrow" /><div className="arch-node"><Database size={20} /><span>Cache +<br />database</span></div><ArrowRight className="arch-arrow" /><div className="arch-node"><Code2 size={20} /><span>Lira Live<br />API</span></div><ArrowRight className="arch-arrow" /><div className="arch-node"><UsersRound size={20} /><span>Your<br />products</span></div></div></section>
      <section className="cta-section"><div><div className="eyebrow">Ready when you are</div><h2>Build the next layer<br />of <em>Syrian commerce.</em></h2></div><div className="cta-right"><p>Start with a generous free tier. Upgrade when your product takes off.</p><button className="button button-gold" onClick={() => onOpen("pricing")}>Get your API key <ArrowRight size={16} /></button></div></section>
    </main><footer className="site-footer"><Logo /><span>Financial infrastructure for the modern Levant.</span><div><span>© 2026 Lira Live</span><button>Privacy</button><button>Terms</button></div></footer>
  </div>;
}

function Sidebar({ workspace, activeView, onNav, onSwitch, open, onClose }: { workspace: Workspace; activeView: View; onNav: (view: View) => void; onSwitch: () => void; open: boolean; onClose: () => void }) {
  const sections = workspace === "customer" ? customerNav : adminNav;
  return <aside className={`sidebar ${open ? "sidebar-open" : ""}`}><div className="sidebar-head"><Logo /><button className="sidebar-close" onClick={onClose}><X size={18} /></button></div><div className="workspace-switcher"><span className={`workspace-symbol ${workspace === "admin" ? "admin-symbol" : ""}`}>{workspace === "admin" ? "A" : "R"}</span><div><small>{workspace === "admin" ? "Admin workspace" : "Rana&apos;s workspace"}</small><strong>{workspace === "admin" ? "Operations" : "Acme Commerce"}</strong></div><ChevronDown size={15} /></div><div className="side-scroll">{sections.map((section) => <div className="nav-section" key={section.label}><p>{section.label}</p>{section.items.map(({ id, label, icon: Icon }) => <button key={id} className={`side-link ${activeView === id ? "side-link-active" : ""}`} onClick={() => { onNav(id); onClose(); }}><Icon size={17} strokeWidth={activeView === id ? 2.3 : 1.8} /><span>{label}</span>{id === "usage" && <span className="nav-live">73%</span>}</button>)}</div>)}</div><div className="sidebar-bottom"><div className="system-status"><span className="status-dot" /><div><strong>All systems operational</strong><small>Updated just now</small></div></div><button className="switch-workspace" onClick={onSwitch}><RefreshCw size={15} /> Switch to {workspace === "customer" ? "admin" : "app"}</button><div className="user-mini"><span className="user-avatar">RA</span><div><strong>Rana Al-Hassan</strong><small>{workspace === "admin" ? "Administrator" : "Developer"}</small></div><MoreHorizontal size={17} /></div></div></aside>;
}

function AppTopbar({ workspace, activeView, onMenu, onHome, onAdmin }: { workspace: Workspace; activeView: View; onMenu: () => void; onHome: () => void; onAdmin: () => void }) {
  const title = activeView === "admin-overview" ? "Overview" : activeView === "admin-keys" ? "API keys" : activeView === "admin-webhooks" ? "Webhooks" : activeView === "subscription" ? "Subscription" : activeView === "keys" ? "API keys" : activeView === "usage" ? "API usage" : activeView.charAt(0).toUpperCase() + activeView.slice(1);
  return <header className="app-topbar"><button className="topbar-menu" onClick={onMenu}><Menu size={20} /></button><div className="crumbs"><button onClick={onHome}>Lira Live</button><ChevronRight size={14} /><span>{workspace === "admin" ? "Admin" : "Console"}</span><ChevronRight size={14} /><b>{title}</b></div><div className="topbar-actions"><div className="topbar-status"><span className="status-dot" /> API operational</div><button className="topbar-icon"><CircleHelp size={18} /></button><button className="topbar-icon notification"><Bell size={18} /><i /></button><button className="topbar-profile" onClick={onAdmin}><span className="user-avatar">RA</span><ChevronDown size={14} /></button></div></header>;
}

function Overview({ onNav }: { onNav: (view: View) => void }) {
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Friday, August 15, 2026</div><h1>Good morning, Rana <span>✦</span></h1><p>Here&apos;s what&apos;s happening with your data today.</p></div><div className="heading-actions"><button className="button button-outline" onClick={() => onNav("docs")}><BookOpen size={15} /> View docs</button><button className="button button-dark" onClick={() => onNav("explorer")}><Play size={15} /> Test API</button></div></div><div className="data-banner"><div className="data-banner-icon"><Radio size={18} /></div><div><strong>Live market data is flowing</strong><span>All 5 providers are healthy and your data is up to date.</span></div><div className="banner-source"><span className="status-dot" /> 42ms avg latency</div><button onClick={() => onNav("market")}>View market <ArrowRight size={14} /></button></div><div className="metric-grid"><MetricCard icon={Activity} label="API requests today" value="8,492" detail="of 10,000 daily limit" trend="18.4%" positive color="blue" /><MetricCard icon={BarChart3} label="Monthly requests" value="62,840" detail="of 100,000 included" trend="12.8%" positive color="green" /><MetricCard icon={Gauge} label="Remaining requests" value="37,160" detail="Resets in 16 days" color="gold" /><MetricCard icon={KeyRound} label="Active API keys" value="3 / 10" detail="Professional plan" color="purple" /></div><div className="dashboard-grid"><div className="panel usage-panel"><div className="panel-heading"><div><h2>Request activity</h2><p>API calls across all your keys</p></div><button className="select-button">Last 7 days <ChevronDown size={14} /></button></div><div className="usage-total"><strong>18,492</strong><Trend positive value="24.8%" /><span>vs. previous period</span></div><div className="bar-chart"><div className="bar-y"><span>4k</span><span>3k</span><span>2k</span><span>1k</span><span>0</span></div><div className="bars">{[[40,52],[66,76],[54,62],[82,95],[70,83],[92,100],[61,74]].map(([a,b], i) => <div className="bar-group" key={i}><div className="bar bar-soft" style={{ height: `${a}%` }} /><div className="bar bar-main" style={{ height: `${b}%` }} /><small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</small></div>)}</div></div></div><div className="panel plan-panel"><div className="plan-panel-top"><span className="plan-icon"><Sparkles size={18} /></span><span className="plan-pill">PROFESSIONAL</span></div><h2>Built for your<br />next stage.</h2><p>You&apos;re using 62.8% of your monthly requests. Plenty of room to grow.</p><div className="progress-label"><span>Monthly usage</span><b>62.8%</b></div><div className="progress-track"><span style={{ width: "62.8%" }} /></div><button className="plan-link" onClick={() => onNav("subscription")}>Manage subscription <ArrowRight size={14} /></button></div></div><div className="panel market-panel"><div className="panel-heading"><div><h2>Market overview</h2><p>Live rates from your connected sources</p></div><button className="panel-link" onClick={() => onNav("market")}>View all <ArrowRight size={14} /></button></div><MarketTable compact /></div></div>;
}

function MarketView() {
  const [range, setRange] = useState("24H");
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow"><span className="live-dot" /> Live market</div><h1>Market data</h1><p>Real-time signals from Syria&apos;s most trusted sources.</p></div><div className="heading-actions"><span className="sync-label"><RefreshCw size={14} /> Synced 14:32:08 UTC</span><button className="button button-outline"><Download size={15} /> Export</button></div></div><div className="market-hero-grid"><div className="panel selected-asset"><div className="selected-asset-top"><div className="asset-cell"><span className="asset-token asset-token-large">$</span><div><strong>US Dollar</strong><small>USD / SYP · Syrian Lira</small></div></div><StatusBadge status="Live" /></div><div className="selected-price">12,450 <span>SYP</span></div><div className="selected-secondary"><span>Sell <b>12,600 SYP</b></span><Trend positive value="+1.24%" /><span className="updated-inline"><Clock3 size={13} /> 2 min ago</span></div><div className="large-chart"><MiniChart tone="gold" /></div><div className="chart-range">{["24H", "7D", "30D", "3M", "1Y"].map((item) => <button key={item} className={range === item ? "range-active" : ""} onClick={() => setRange(item)}>{item}</button>)}</div></div><div className="panel market-stats"><div className="panel-heading"><div><h2>USD / SYP</h2><p>Price summary · {range}</p></div><button className="icon-button"><MoreHorizontal size={17} /></button></div>{[["Previous rate", "12,298 SYP"],["Highest", "12,612 SYP"],["Lowest", "12,240 SYP"],["Source count", "3 active sources"],["Data accuracy", "99.8%"],["Last update", "2 minutes ago"]].map(([key, value], i) => <div className="stat-row" key={key}><span>{key}</span><b className={i === 4 ? "accuracy" : ""}>{value}</b></div>)}</div></div><div className="panel market-table-full"><div className="panel-heading"><div><h2>All market signals</h2><p>Normalized pricing across 9 tracked assets</p></div><div className="table-controls"><span className="table-source"><span className="status-dot" /> 5 sources active</span></div></div><MarketTable /></div></div>;
}

function ApiKeysView({ onNav }: { onNav: (view: View) => void }) {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = () => { setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Developer tools</div><h1>API keys</h1><p>Secure credentials for authenticating your API requests.</p></div><button className="button button-dark" onClick={() => setShowModal(true)}><Plus size={16} /> Create API key</button></div><div className="security-note"><ShieldCheck size={20} /><div><strong>Keep your keys private</strong><p>Never expose API keys in client-side code or commit them to your repository.</p></div><button className="inline-link" onClick={() => onNav("docs")}>Read security guide <ArrowRight size={14} /></button></div><div className="panel keys-panel"><div className="panel-heading"><div><h2>Active keys <span className="count-pill">3</span></h2><p>Keys can access data according to your plan.</p></div><button className="filter-button"><ListFilter size={15} /> Filter</button></div><div className="key-list"><div className="key-row key-row-head"><span>Key name</span><span>Token</span><span>Status</span><span>Last used</span><span>Created</span><span /></div>{[["Lira Live Production", "ll_live_••••••••••••••••9f21", "2 min ago", "Aug 15, 2026"],["Staging environment", "ll_test_••••••••••••••••4a08", "Yesterday", "Aug 11, 2026"],["Mobile app — iOS", "ll_live_••••••••••••••••b772", "Aug 08, 2026", "Jul 29, 2026"]].map(([name, token, used, created]) => <div className="key-row" key={name}><div className="key-name"><span className="key-icon"><KeyRound size={16} /></span><div><strong>{name}</strong><small>Production access</small></div></div><div className="token-field"><code>{token}</code><button onClick={copy} title="Copy key"><Copy size={14} /></button></div><StatusBadge status="Active" /><span className="muted-text">{used}</span><span className="muted-text">{created}</span><button className="icon-button"><MoreHorizontal size={17} /></button></div>)}</div></div>{showModal && <div className="modal-backdrop" onClick={() => setShowModal(false)}><div className="modal-card" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button><div className="modal-icon"><KeyRound size={20} /></div><h2>Create an API key</h2><p>Give your key a clear name so your team knows where it is used.</p><label className="form-label">Key name<input className="form-input" placeholder="e.g. Production server" /></label><div className="modal-warning"><AlertTriangle size={16} /><span>Your secret will only be shown once.</span></div><div className="modal-actions"><button className="button button-outline" onClick={() => setShowModal(false)}>Cancel</button><button className="button button-dark" onClick={() => setShowModal(false)}>Create key <ArrowRight size={15} /></button></div></div></div>}{copied && <div className="toast"><Check size={15} /> Key copied to clipboard</div>}</div>;
}

function UsageView() {
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Developer tools</div><h1>API usage</h1><p>Understand how your integration is using Lira Live.</p></div><button className="button button-outline"><Download size={15} /> Download report</button></div><div className="metric-grid"><MetricCard icon={Activity} label="Requests today" value="8,492" detail="84.9% of daily limit" trend="18.4%" positive color="blue" /><MetricCard icon={BarChart3} label="This month" value="62,840" detail="of 100,000 requests" trend="12.8%" positive color="green" /><MetricCard icon={Clock3} label="Avg. response time" value="42ms" detail="Across all endpoints" trend="8.2%" positive color="gold" /><MetricCard icon={AlertTriangle} label="Error rate" value="0.12%" detail="Last 30 days" trend="0.04%" positive color="purple" /></div><div className="dashboard-grid"><div className="panel usage-panel wide"><div className="panel-heading"><div><h2>Requests over time</h2><p>Successful and failed requests by day</p></div><button className="select-button">Last 30 days <ChevronDown size={14} /></button></div><div className="usage-total"><strong>62,840</strong><Trend positive value="12.8%" /><span>total requests</span></div><div className="bar-chart tall-chart"><div className="bar-y"><span>20k</span><span>15k</span><span>10k</span><span>5k</span><span>0</span></div><div className="bars">{[44, 58, 48, 76, 66, 88, 56, 71, 62, 80, 68, 92].map((height, i) => <div className="bar-group" key={i}><div className="bar bar-soft" style={{ height: `${height - 12}%` }} /><div className="bar bar-main" style={{ height: `${height}%` }} /><small>{["Jun 01", "04", "07", "10", "13", "16", "19", "22", "25", "28", "Jul 01", "04"][i]}</small></div>)}</div></div></div><div className="panel endpoint-panel"><div className="panel-heading"><div><h2>Top endpoints</h2><p>By request volume</p></div></div>{[["/api/v1/forex", "32.4%", "20,362"],["/api/v1/gold", "21.8%", "13,698"],["/api/v1/currencies", "18.2%", "11,434"],["/api/v1/historical", "12.4%", "7,792"]].map(([endpoint, percent, count], i) => <div className="endpoint-stat" key={endpoint}><div className="endpoint-dot" style={{ background: ["#c9a84c", "#6e8df7", "#2b9b73", "#a77bd1"][i] }} /><div><code>{endpoint}</code><div className="endpoint-progress"><span style={{ width: percent }} /></div></div><b>{count}</b></div>)}</div></div></div>;
}

function ExplorerView() {
  const [endpoint, setEndpoint] = useState(endpointList[0]);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const response = `{
  "asset": "USD",
  "symbol": "USD/SYP",
  "global_price": 1,
  "buy_price_syp": 12450,
  "sell_price_syp": 12600,
  "change_24h": 1.24,
  "updated_at": "2026-08-15T03:00:00Z",
  "source_count": 3
}`;
  return <div className="view-stack explorer-view"><div className="page-heading"><div><div className="eyebrow">Developer tools</div><h1>API explorer</h1><p>Make a live request and see exactly what your integration receives.</p></div><span className="explorer-auth"><LockKeyhole size={14} /> Authenticated as <b>ll_live_••••9f21</b></span></div><div className="explorer-layout"><div className="panel endpoint-sidebar"><div className="endpoint-side-head"><span>Endpoints</span><span className="version-pill">v1</span></div><div className="endpoint-groups">{endpointList.map(([name, path]) => <button key={path} className={endpoint[1] === path ? "endpoint-active" : ""} onClick={() => { setEndpoint([name, path]); setSent(false); }}><span className="method-get">GET</span><span>{name}</span><code>{path}</code></button>)}</div></div><div className="explorer-main"><div className="panel request-panel"><div className="request-line"><span className="method-get method-large">GET</span><code>{endpoint[1]}</code><button className="button button-dark" onClick={() => setSent(true)}><Play size={14} /> Send request</button></div><div className="request-options"><label>Query parameters<input className="form-input" placeholder="symbol=USD/SYP" /></label><label>Environment<div className="select-field">Production <ChevronDown size={14} /></div></label></div></div><div className="panel response-panel"><div className="code-head"><div><span className="response-label">Response</span>{sent && <span className="response-ok"><span className="status-dot" /> 200 OK · 42ms</span>}</div><button className="copy-code" onClick={() => { setCopied(true); window.setTimeout(() => setCopied(false), 1500); }}><Copy size={14} /> {copied ? "Copied" : "Copy JSON"}</button></div><pre className="code-panel"><span className="code-brace">{`{`}</span>{`\n  `}<span className="code-key">"asset"</span>{`: `}<span className="code-string">"USD"</span>{`,\n  `}<span className="code-key">"symbol"</span>{`: `}<span className="code-string">"USD/SYP"</span>{`,\n  `}<span className="code-key">"global_price"</span>{`: `}<span className="code-number">1</span>{`,\n  `}<span className="code-key">"buy_price_syp"</span>{`: `}<span className="code-number">12450</span>{`,\n  `}<span className="code-key">"sell_price_syp"</span>{`: `}<span className="code-number">12600</span>{`,\n  `}<span className="code-key">"change_24h"</span>{`: `}<span className="code-number">1.24</span>{`,\n  `}<span className="code-key">"updated_at"</span>{`: `}<span className="code-string">"2026-08-15T03:00:00Z"</span>{`,\n  `}<span className="code-key">"source_count"</span>{`: `}<span className="code-number">3</span>{`\n`}<span className="code-brace">{`}`}</span></pre><div className="response-note"><Sparkles size={15} /><span>Responses are normalized from 3 sources and cached for 30 seconds.</span><a href="#docs">View schema <ArrowRight size={13} /></a></div></div></div></div></div>;
}

function DocsView() {
  const [copied, setCopied] = useState(false);
  return <div className="view-stack docs-view"><div className="page-heading"><div><div className="eyebrow">Developer tools</div><h1>Documentation</h1><p>Everything you need to ship with Lira Live.</p></div><div className="docs-version"><span className="status-dot" /> API v1.0 <ChevronDown size={14} /></div></div><div className="docs-layout"><aside className="docs-nav"><strong>GETTING STARTED</strong><a className="docs-active">Introduction</a><a>Authentication</a><a>Quickstart</a><strong>API REFERENCE</strong>{["Forex", "Currencies", "Crypto", "Gold & silver", "Commodities", "Electricity", "Historical data"].map((x) => <a key={x}>{x}</a>)}<strong>RESOURCES</strong><a>Rate limits</a><a>Error codes</a><a>Webhooks</a></aside><article className="docs-article"><div className="docs-tag">INTRODUCTION</div><h2>Build with the pulse of the Syrian market.</h2><p className="docs-lead">Lira Live gives you a clean, reliable way to access Syrian Lira exchange rates, precious metals, crypto, and commodity data. One API, normalized across every source.</p><div className="docs-callout"><Sparkles size={18} /><div><strong>Designed for developers</strong><p>Every response includes its source, timestamp, and confidence score so your product can make informed decisions.</p></div></div><h3>Make your first request</h3><p>All requests use your API key in the Authorization header. Here&apos;s a minimal request for the current USD/SYP rate:</p><div className="docs-code"><div><span>curl</span><button onClick={() => { setCopied(true); window.setTimeout(() => setCopied(false), 1500); }}><Copy size={14} /> {copied ? "Copied" : "Copy"}</button></div><pre><span className="code-command">curl</span> https://api.liralive.io/v1/forex <br />  -H <span className="code-string">&quot;Authorization: Bearer YOUR_API_KEY&quot;</span></pre></div><h3>Authentication</h3><p>Authenticate every request using a Bearer token. You can create and manage API keys from your console.</p><div className="docs-code light-code"><div><span>Request header</span><button><Copy size={14} /> Copy</button></div><pre><span className="code-key">Authorization</span>: Bearer YOUR_API_KEY</pre></div><div className="docs-next"><div><small>Next up</small><strong>Explore the API endpoints <ArrowRight size={15} /></strong></div><Terminal size={20} /></div></article><aside className="on-page"><span>ON THIS PAGE</span><a>Introduction</a><a>First request</a><a>Authentication</a><a>Response format</a></aside></div></div>;
}

function WebhooksView() {
  const [added, setAdded] = useState(false);
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Account</div><h1>Webhooks</h1><p>Push market events to your application in real time.</p></div><button className="button button-dark" onClick={() => setAdded(true)}><Plus size={16} /> Add webhook</button></div><div className="webhook-banner"><div className="webhook-banner-icon"><Webhook size={20} /></div><div><strong>Stay ahead of the market</strong><span>Get notified when prices move, data updates, or a source needs attention.</span></div><span className="event-count">4 event types</span></div><div className="webhook-grid"><div className="panel webhooks-list"><div className="panel-heading"><div><h2>Your endpoints</h2><p>{added ? "2" : "1"} configured destination{added ? "s" : ""}</p></div></div>{!added && <div className="empty-webhook"><div className="empty-icon"><Link2 size={20} /></div><strong>No webhooks yet</strong><p>Add an endpoint to start receiving market events.</p><button className="button button-dark" onClick={() => setAdded(true)}><Plus size={15} /> Add your first webhook</button></div>}{<div className={`webhook-row ${added ? "" : "hidden-row"}`}><div className="webhook-url"><span className="status-dot" /><div><strong>Production events</strong><code>https://api.acme.com/hooks/lira</code></div></div><StatusBadge status="Active" /><button className="icon-button"><MoreHorizontal size={17} /></button></div>}{added && <div className="webhook-row"><div className="webhook-url"><span className="status-dot status-dot-gray" /><div><strong>Analytics staging</strong><code>https://staging.acme.com/lira-hook</code></div></div><StatusBadge status="Paused" tone="neutral" /><button className="icon-button"><MoreHorizontal size={17} /></button></div>}</div><div className="panel events-panel"><div className="panel-heading"><div><h2>Event types</h2><p>Choose what your app listens for</p></div></div>{[["Price changed", "Any tracked asset changes", "#c9a84c", true],["2%+ movement", "A significant price movement", "#e9a24b", true],["Data updated", "A source publishes new data", "#6e8df7", false],["Source failure", "A provider stops responding", "#d46b6b", false]].map(([title, desc, color, checked]) => <div className="event-row" key={String(title)}><span className="event-icon" style={{ color: String(color), background: `${String(color)}18` }}><Zap size={15} /></span><div><strong>{title}</strong><small>{desc}</small></div><span className={`toggle ${checked ? "toggle-on" : ""}`}><i /></span></div>)}</div></div><div className="panel payload-panel"><div className="panel-heading"><div><h2>Example payload</h2><p>POST application/json</p></div><button className="copy-code"><Copy size={14} /> Copy</button></div><pre className="payload-code">{`{\n  `}<span className="code-key">&quot;asset&quot;</span>{`: `}<span className="code-string">&quot;USD/SYP&quot;</span>{`,\n  `}<span className="code-key">&quot;previous_price&quot;</span>{`: `}<span className="code-number">12200</span>{`,\n  `}<span className="code-key">&quot;current_price&quot;</span>{`: `}<span className="code-number">12500</span>{`,\n  `}<span className="code-key">&quot;percentage_change&quot;</span>{`: `}<span className="code-number">2.46</span>{`,\n  `}<span className="code-key">&quot;direction&quot;</span>{`: `}<span className="code-string">&quot;up&quot;</span>{`,\n  `}<span className="code-key">&quot;timestamp&quot;</span>{`: `}<span className="code-string">&quot;2026-08-15T03:00:00Z&quot;</span>{`\n}`}</pre></div></div>;
}

function PricingView({ onStart }: { onStart: () => void }) {
  const plans = [{ name: "Free", price: "$0", note: "For exploring the API", features: ["100 API requests/day", "Basic currency data", "Basic documentation", "1 API key"] }, { name: "Starter", price: "$19", note: "For early-stage products", features: ["10,000 requests/month", "Currency, gold & silver", "Crypto data", "3 API keys"] }, { name: "Professional", price: "$49", note: "For growing businesses", features: ["100,000 requests/month", "All market categories", "Historical data", "10 API keys", "Webhooks included"], featured: true }, { name: "Enterprise", price: "Custom", note: "For teams at scale", features: ["Unlimited custom requests", "Dedicated support", "Priority data sources", "Custom integration"] }];
  return <div className="view-stack pricing-view"><div className="pricing-intro"><div className="eyebrow">Simple, transparent pricing</div><h1>Start small.<br /><em>Scale without limits.</em></h1><p>Everything you need to bring reliable Syrian financial data into your product. No surprises, no lock-in.</p><div className="billing-toggle"><button className="billing-active">Monthly</button><button>Yearly <span>Save 20%</span></button></div></div><div className="pricing-grid">{plans.map((plan) => <div className={`price-card ${plan.featured ? "price-featured" : ""}`} key={plan.name}>{plan.featured && <span className="popular-pill">MOST POPULAR</span>}<div className="price-card-name">{plan.name}</div><div className="price-value">{plan.price}{plan.price !== "Custom" && <small>/month</small>}</div><p>{plan.note}</p><div className="price-divider" />{plan.features.map((feature) => <div className="price-feature" key={feature}><Check size={15} />{feature}</div>)}<button className={`button ${plan.featured ? "button-gold" : "button-outline"}`} onClick={onStart}>{plan.name === "Enterprise" ? "Talk to sales" : plan.name === "Free" ? "Get started" : "Choose " + plan.name}<ArrowRight size={14} /></button></div>)}</div><div className="pricing-footnote"><ShieldCheck size={16} /> All plans include secure API key authentication, source timestamps, and access to our status page.</div></div>;
}

function AdminOverview({ onNav }: { onNav: (view: View) => void }) {
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Operations · Friday, Aug 15</div><h1>System overview</h1><p>Monitor the health of Lira Live at a glance.</p></div><div className="heading-actions"><span className="admin-live"><span className="status-dot" /> Production</span><button className="button button-outline"><Download size={15} /> Export report</button></div></div><div className="metric-grid admin-metrics"><MetricCard icon={UsersRound} label="Total users" value="2,847" detail="+124 this month" trend="4.6%" positive color="blue" /><MetricCard icon={CircleDollarSign} label="Active subscribers" value="642" detail="$21,380 MRR" trend="8.2%" positive color="green" /><MetricCard icon={Activity} label="API requests today" value="1.24M" detail="99.94% success rate" trend="14.8%" positive color="gold" /><MetricCard icon={KeyRound} label="Active API keys" value="4,192" detail="Across 2,847 users" color="purple" /></div><div className="panel architecture-panel"><div className="panel-heading"><div><h2>Data pipeline</h2><p>Real-time flow across the Lira Live infrastructure</p></div><button className="panel-link" onClick={() => onNav("sources")}>Manage sources <ArrowRight size={14} /></button></div><div className="admin-pipeline"><div className="pipeline-step"><span className="pipeline-number">01</span><Globe2 size={20} /><strong>External sources</strong><small>5 connected</small></div><div className="pipeline-connector"><span /><ArrowRight size={15} /></div><div className="pipeline-step"><span className="pipeline-number">02</span><Cable size={20} /><strong>Collectors</strong><small>All running</small></div><div className="pipeline-connector"><span /><ArrowRight size={15} /></div><div className="pipeline-step pipeline-step-active"><span className="pipeline-number">03</span><Sparkles size={20} /><strong>Normalization</strong><small>99.8% accuracy</small></div><div className="pipeline-connector"><span /><ArrowRight size={15} /></div><div className="pipeline-step"><span className="pipeline-number">04</span><Database size={20} /><strong>Cache + DB</strong><small>12.4 GB stored</small></div><div className="pipeline-connector"><span /><ArrowRight size={15} /></div><div className="pipeline-step"><span className="pipeline-number">05</span><Code2 size={20} /><strong>Public API</strong><small>42ms average</small></div></div></div><div className="admin-dashboard-grid"><div className="panel usage-panel"><div className="panel-heading"><div><h2>API requests</h2><p>Last 7 days across all customers</p></div><button className="select-button">7 days <ChevronDown size={14} /></button></div><div className="usage-total"><strong>8.42M</strong><Trend positive value="14.8%" /><span>total calls</span></div><div className="bar-chart"><div className="bar-y"><span>2M</span><span>1.5M</span><span>1M</span><span>500k</span><span>0</span></div><div className="bars">{[48, 67, 58, 82, 73, 95, 78].map((h, i) => <div className="bar-group" key={i}><div className="bar bar-soft" style={{ height: `${h - 16}%` }} /><div className="bar bar-main" style={{ height: `${h}%` }} /><small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</small></div>)}</div></div></div><div className="panel source-health"><div className="panel-heading"><div><h2>Source health</h2><p>Current provider status</p></div><button className="icon-button" onClick={() => onNav("sources")}><ArrowRight size={16} /></button></div>{[["SP-Today", "Forex, Gold", "42ms", "success"],["LiraScope", "Forex, Crypto", "68ms", "success"],["Central Bank of Syria", "Official rates", "—", "success"],["Commodity Provider", "Gold, Silver", "124ms", "warning"]].map(([name, data, latency, status]) => <div className="health-row" key={name}><span className={`health-icon health-${status}`}><Server size={15} /></span><div><strong>{name}</strong><small>{data}</small></div><span className="health-latency">{latency}</span><span className={`health-check ${status}`}><Check size={13} /></span></div>)}</div></div></div>;
}

function SourcesView() {
  const sources = [["SP-Today", "API", "Active", "1 min ago", "Forex, Gold", "42ms"], ["LiraScope", "API", "Active", "2 min ago", "Forex, Crypto", "68ms"], ["Central Bank of Syria", "Official", "Active", "15 min ago", "Official rates", "—"], ["Global Currency Provider", "API", "Active", "4 min ago", "Currencies", "85ms"], ["Commodity Provider", "Scraper", "Warning", "30 min ago", "Gold, Silver", "124ms"]];
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Operations</div><h1>Data sources</h1><p>Manage the providers feeding your normalized market data.</p></div><button className="button button-dark"><Plus size={16} /> Add data source</button></div><div className="source-summary"><div><span className="summary-number">5</span><div><strong>Connected sources</strong><small>Across 8 market categories</small></div></div><div><span className="summary-number summary-green">4</span><div><strong>Healthy now</strong><small>One source needs attention</small></div></div><div><span className="summary-number">99.8%</span><div><strong>Data accuracy</strong><small>Across all active sources</small></div></div></div><div className="panel source-table-panel"><div className="panel-heading"><div><h2>All data sources</h2><p>Last connection health check 30 seconds ago</p></div><button className="filter-button"><ListFilter size={15} /> Filter</button></div><div className="table-scroll"><table className="data-table source-table"><thead><tr><th>Source</th><th>Type</th><th>Status</th><th>Last update</th><th>Data coverage</th><th>Latency</th><th /></tr></thead><tbody>{sources.map(([name, type, status, update, data, latency]) => <tr key={name}><td><div className="asset-cell"><span className="source-logo"><Server size={15} /></span><div><strong>{name}</strong><small>Source ID: src_{name.slice(0, 3).toLowerCase()}29</small></div></div></td><td><span className="muted-text">{type}</span></td><td><StatusBadge status={status} tone={status === "Warning" ? "warning" : "success"} /></td><td><span className="muted-text">{update}</span></td><td><span className="coverage-tags">{data.split(", ").map((tag) => <i key={tag}>{tag}</i>)}</span></td><td><span className="mono muted-text">{latency}</span></td><td><button className="icon-button"><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table></div></div></div>;
}

function ProvidersView() {
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Operations</div><h1>Provider management</h1><p>Configure priority and fallback logic for every data category.</p></div><button className="button button-dark"><Plus size={16} /> Add provider</button></div><div className="fallback-banner"><div className="fallback-flow"><span className="priority-label">PRIORITY ROUTING</span><div className="fallback-provider active"><span>01</span><div><strong>LiraScope</strong><small>Primary provider</small></div><StatusBadge status="Active" /></div><ArrowRight size={18} /><div className="fallback-provider"><span>02</span><div><strong>SP-Today</strong><small>First fallback</small></div><StatusBadge status="Active" /></div><ArrowRight size={18} /><div className="fallback-provider"><span>03</span><div><strong>Global Currency</strong><small>Second fallback</small></div><StatusBadge status="Active" /></div></div><div className="fallback-copy"><Sparkles size={18} /><strong>Automatic fallback is on</strong><p>If a primary source fails, traffic moves to the next healthy provider in under 5 seconds.</p></div></div><div className="panel providers-panel"><div className="panel-heading"><div><h2>Connected providers</h2><p>5 providers across your data pipeline</p></div><button className="filter-button"><ListFilter size={15} /> Filter</button></div><div className="provider-list">{[["LiraScope", "https://api.lirascope.com/v2", "Primary", "12 / min", "01", "Enabled"],["SP-Today", "https://api.sptoday.news/rates", "Fallback 1", "30 / min", "02", "Enabled"],["Global Currency Provider", "https://api.globalcurrency.io", "Fallback 2", "60 / min", "03", "Enabled"],["Commodity Provider", "https://data.commodity.net", "Gold & silver", "20 / min", "04", "Enabled"],["Central Bank of Syria", "https://cb.gov.sy/rates", "Official rates", "10 / hour", "05", "Enabled"]].map(([name, url, role, limit, priority, enabled]) => <div className="provider-row" key={name}><span className="provider-number">{priority}</span><span className="provider-avatar"><Globe2 size={17} /></span><div className="provider-main"><strong>{name}</strong><code>{url}</code></div><span className="role-pill">{role}</span><div className="provider-limit"><small>Request limit</small><b>{limit}</b></div><span className="toggle toggle-on"><i /></span><button className="icon-button"><MoreHorizontal size={17} /></button></div>)}</div></div></div>;
}

function UsersView() {
  const users = [["Rana Al-Hassan", "rana@acmecommerce.co", "Professional", "62,840", "3", "Active", "Aug 15, 2026"], ["Omar Digital", "omar@omardigital.io", "Starter", "8,421", "1", "Active", "Aug 12, 2026"], ["Levant Market", "hello@levant.market", "Professional", "94,210", "6", "Active", "Aug 08, 2026"], ["SyriaPay", "dev@syriapay.com", "Enterprise", "1,240,820", "14", "Active", "Jul 28, 2026"], ["Al Sham Stores", "it@alshamstores.com", "Free", "4,210", "1", "Suspended", "Jul 21, 2026"]];
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Management</div><h1>Users</h1><p>2,847 total accounts across the Lira Live platform.</p></div><button className="button button-outline"><Download size={15} /> Export users</button></div><div className="user-toolbar"><label className="search-field"><Search size={15} /><input placeholder="Search by name or email" /></label><button className="filter-button"><ListFilter size={15} /> All plans <ChevronDown size={14} /></button><button className="filter-button">All status <ChevronDown size={14} /></button></div><div className="panel users-panel"><div className="table-scroll"><table className="data-table"><thead><tr><th>User</th><th>Plan</th><th>API requests</th><th>Keys</th><th>Status</th><th>Created</th><th /></tr></thead><tbody>{users.map(([name, email, plan, requests, keys, status, date]) => <tr key={email}><td><div className="user-cell"><span className="table-avatar">{name.split(" ").map((part) => part[0]).join("")}</span><div><strong>{name}</strong><small>{email}</small></div></div></td><td><span className={`plan-text ${plan.toLowerCase()}`}>{plan}</span></td><td><span className="mono">{requests}</span></td><td>{keys}</td><td><StatusBadge status={status} tone={status === "Suspended" ? "danger" : "success"} /></td><td><span className="muted-text">{date}</span></td><td><button className="icon-button"><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table></div><div className="pagination"><span>Showing 1–5 of 2,847 users</span><div><button className="page-arrow">‹</button><button className="page-current">1</button><button className="page-arrow">2</button><button className="page-arrow">3</button><span>...</span><button className="page-arrow">›</button></div></div></div></div>;
}

function LogsView() {
  const logs = [["SUCCESS", "SP-Today data updated", "SP-Today", "2 min ago", "Rates for 6 assets normalized successfully"], ["WARNING", "LiraScope response delayed", "LiraScope", "12 min ago", "Response time exceeded 500ms threshold"], ["SUCCESS", "Cache refresh completed", "Redis Cache", "18 min ago", "2,840 keys refreshed · 99.9% hit rate"], ["ERROR", "Central Bank source unavailable", "Central Bank", "24 min ago", "Connection timed out after 3 retries"], ["WEBHOOK", "USD/SYP crossed 2% threshold", "Webhook #wh_29", "32 min ago", "Delivered successfully to 3 endpoints"]];
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">System</div><h1>System logs</h1><p>A complete audit trail of your data infrastructure.</p></div><div className="heading-actions"><button className="filter-button"><ListFilter size={15} /> Filter logs</button><button className="button button-outline"><Download size={15} /> Export</button></div></div><div className="log-summary"><div><span className="log-summary-icon log-success"><Check size={16} /></span><div><strong>1,842</strong><small>Successful today</small></div></div><div><span className="log-summary-icon log-warning"><AlertTriangle size={16} /></span><div><strong>24</strong><small>Warnings today</small></div></div><div><span className="log-summary-icon log-error"><X size={16} /></span><div><strong>3</strong><small>Errors today</small></div></div><label className="search-field"><Search size={15} /><input placeholder="Search logs" /></label></div><div className="panel logs-panel"><div className="log-head"><span>Event</span><span>Source</span><span>Status</span><span>Time</span><span>Details</span><span /></div>{logs.map(([status, event, source, time, details]) => <div className="log-row" key={event}><span className={`log-type log-type-${status.toLowerCase()}`}>{status}</span><strong>{event}</strong><span className="muted-text">{source}</span><span className="muted-text">{time}</span><span className="log-detail">{details}</span><button className="icon-button"><ChevronRight size={16} /></button></div>)}</div></div>;
}

function SimpleSubscription({ onNav }: { onNav: (view: View) => void }) {
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Account</div><h1>Subscription</h1><p>Manage your plan and billing preferences.</p></div><button className="button button-dark" onClick={() => onNav("pricing")}>Compare plans <ArrowRight size={15} /></button></div><div className="current-plan-card"><div className="current-plan-copy"><div className="plan-topline"><span className="plan-icon"><Sparkles size={18} /></span><span className="plan-pill">CURRENT PLAN</span></div><h2>Professional</h2><p>Everything you need to power your growing product.</p><div className="plan-price">$49 <small>/ month</small></div></div><div className="plan-usage-box"><div className="progress-label"><span>Monthly API requests</span><b>62.8%</b></div><div className="progress-track"><span style={{ width: "62.8%" }} /></div><p>62,840 of 100,000 requests used</p><button className="button button-outline">Manage billing <ExternalLink size={14} /></button></div></div><div className="subscription-grid"><div className="panel"><div className="panel-heading"><div><h2>Plan benefits</h2><p>Included in Professional</p></div></div><div className="benefit-list">{["100,000 requests/month", "All market categories", "Historical data access", "10 API keys", "Webhooks and alerts", "Priority support"].map((x) => <div key={x}><Check size={15} />{x}</div>)}</div></div><div className="panel billing-panel"><div className="panel-heading"><div><h2>Billing details</h2><p>Next invoice on Sep 15, 2026</p></div><button className="icon-button"><MoreHorizontal size={17} /></button></div><div className="billing-line"><span>Professional plan</span><b>$49.00</b></div><div className="billing-line"><span>Tax</span><b>$0.00</b></div><div className="billing-total"><span>Total</span><b>$49.00 USD</b></div><div className="card-row"><span className="card-brand">VISA</span><span>•••• 4242</span><button className="inline-link">Edit</button></div></div></div></div>;
}

function AdminKeysView() {
  return <div className="view-stack"><div className="page-heading"><div><div className="eyebrow">Management</div><h1>API keys</h1><p>Monitor and manage credentials across all customer accounts.</p></div><button className="button button-outline"><Download size={15} /> Export keys</button></div><div className="metric-grid"><MetricCard icon={KeyRound} label="Total keys" value="4,192" detail="Across all users" trend="9.4%" positive color="gold" /><MetricCard icon={ShieldCheck} label="Active keys" value="3,980" detail="94.9% of total" color="green" /><MetricCard icon={AlertTriangle} label="Revoked this month" value="84" detail="Down from 102 last month" color="purple" /><MetricCard icon={Activity} label="Requests by keys" value="1.24M" detail="Today" trend="14.8%" positive color="blue" /></div><div className="panel keys-panel"><div className="panel-heading"><div><h2>Recently active keys</h2><p>Credentials with activity in the last 24 hours</p></div><label className="search-field"><Search size={15} /><input placeholder="Search keys" /></label></div><div className="key-list admin-key-list"><div className="key-row key-row-head"><span>Key</span><span>Owner</span><span>Token</span><span>Requests today</span><span>Status</span><span /></div>{[["Production API", "Rana Al-Hassan", "ll_live_••••9f21", "8,492"],["Mobile production", "SyriaPay", "ll_live_••••d019", "24,810"],["Storefront", "Levant Market", "ll_live_••••b44a", "12,280"]].map(([key, owner, token, requests]) => <div className="key-row" key={token}><div className="key-name"><span className="key-icon"><KeyRound size={16} /></span><strong>{key}</strong></div><span>{owner}</span><div className="token-field"><code>{token}</code><Copy size={14} /></div><span className="mono">{requests}</span><StatusBadge status="Active" /><button className="icon-button"><MoreHorizontal size={17} /></button></div>)}</div></div></div>;
}

function AppShell({ onExit, initialView }: { onExit: () => void; initialView: View }) {
  const [workspace, setWorkspace] = useState<Workspace>("customer");
  const [activeView, setActiveView] = useState<View>(initialView);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const nav = (view: View) => { setActiveView(view); setSidebarOpen(false); };
  const switchWorkspace = () => { const next = workspace === "customer" ? "admin" : "customer"; setWorkspace(next); setActiveView(next === "admin" ? "admin-overview" : "overview"); };
  const renderView = () => {
    if (activeView === "overview") return <Overview onNav={nav} />;
    if (activeView === "market") return <MarketView />;
    if (activeView === "keys") return <ApiKeysView onNav={nav} />;
    if (activeView === "usage" || activeView === "requests") return <UsageView />;
    if (activeView === "explorer") return <ExplorerView />;
    if (activeView === "docs") return <DocsView />;
    if (activeView === "webhooks" || activeView === "admin-webhooks") return <WebhooksView />;
    if (activeView === "pricing") return <PricingView onStart={() => nav("overview")} />;
    if (activeView === "subscription") return <SimpleSubscription onNav={nav} />;
    if (activeView === "sources") return <SourcesView />;
    if (activeView === "providers") return <ProvidersView />;
    if (activeView === "users") return <UsersView />;
    if (activeView === "logs") return <LogsView />;
    if (activeView === "admin-keys") return <AdminKeysView />;
    if (activeView === "admin-overview") return <AdminOverview onNav={nav} />;
    return <Overview onNav={nav} />;
  };
  return <div className="app-shell"><Sidebar workspace={workspace} activeView={activeView} onNav={nav} onSwitch={switchWorkspace} open={sidebarOpen} onClose={() => setSidebarOpen(false)} /><div className="app-content"><AppTopbar workspace={workspace} activeView={activeView} onMenu={() => setSidebarOpen(true)} onHome={onExit} onAdmin={switchWorkspace} /><main className="app-main">{renderView()}</main></div></div>;
}

export default function HomePage() {
  const [screen, setScreen] = useState<"site" | "app">("site");
  const [initialView, setInitialView] = useState<View>("overview");
  const openApp = (view: View = "overview") => { setInitialView(view); setScreen("app"); };
  if (screen === "site") return <SiteLanding onOpen={openApp} />;
  return <AppShell initialView={initialView} onExit={() => setScreen("site")} />;
}
