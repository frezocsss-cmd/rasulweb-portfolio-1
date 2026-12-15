import { useCallback, useEffect, useRef } from "react";
import {
  LuBell,
  LuChartLine,
  LuChartPie,
  LuLayoutDashboard,
  LuPackage,
  LuSearch,
  LuSettings,
  LuShoppingCart,
  LuTrendingUp,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import { technologies } from "../config/site";
import { useOrder } from "../context/order";
import { usePreferences } from "../context/usePreferences";
import { ArrowUpRight } from "./icons";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const crmNav = [
  { label: "Dashboard", Icon: LuLayoutDashboard, active: true },
  { label: "Analytics", Icon: LuChartLine },
  { label: "Clients", Icon: LuUsers },
  { label: "Orders", Icon: LuShoppingCart },
  { label: "Settings", Icon: LuSettings },
];

const crmStats = [
  { label: "Revenue", value: "$24.8k", delta: "+12.4%", Icon: LuWallet },
  { label: "Clients", value: "1,284", delta: "+8.1%", Icon: LuUsers },
  { label: "Orders", value: "342", delta: "+5.6%", Icon: LuPackage },
  { label: "Conversion", value: "4.8%", delta: "+1.2%", Icon: LuTrendingUp },
];

const crmClients = [
  { name: "Amina K.", tag: "VIP", amount: "$1,240", status: "Paid" },
  { name: "Bekzod T.", tag: "New", amount: "$860", status: "Pending" },
  { name: "Dilnoza S.", tag: "Pro", amount: "$2,150", status: "Paid" },
];

const crmOrders = [
  { id: "#1042", label: "Landing page", amount: "$320", status: "Paid" },
  { id: "#1041", label: "Online store", amount: "$1,450", status: "Active" },
  { id: "#1040", label: "CRM setup", amount: "$680", status: "Paid" },
];

function Dashboard() {
  return (
    <div className="aw-crm">
      <aside className="aw-crm-side">
        <div className="aw-crm-brand">
          <span className="aw-crm-logo">R</span>
          <b>rasul<span>web</span></b>
        </div>
        <nav className="aw-crm-nav">
          {crmNav.map(({ label, Icon, active }) => (
            <span key={label} data-active={active ? "true" : "false"}>
              <Icon className="aw-crm-ic" />
              {label}
            </span>
          ))}
        </nav>
        <div className="aw-crm-user">
          <span className="aw-crm-avatar">R</span>
          <div>
            <b>Rasul</b>
            <small>Admin</small>
          </div>
        </div>
      </aside>

      <div className="aw-crm-main">
        <div className="aw-crm-head">
          <div>
            <small>Overview</small>
            <h4>CRM Dashboard</h4>
          </div>
          <div className="aw-crm-tools">
            <span className="aw-crm-search">
              <LuSearch className="aw-crm-ic" />
              Search...
            </span>
            <span className="aw-crm-bell">
              <LuBell className="aw-crm-ic" />
            </span>
            <span className="aw-crm-avatar">RR</span>
          </div>
        </div>

        <div className="aw-crm-stats">
          {crmStats.map(({ label, value, delta, Icon }) => (
            <div className="aw-crm-stat" key={label}>
              <span className="aw-crm-stat-ic">
                <Icon className="aw-crm-ic" />
              </span>
              <div>
                <small>{label}</small>
                <b>{value}</b>
                <em>{delta}</em>
              </div>
            </div>
          ))}
        </div>

        <div className="aw-crm-charts">
          <div className="aw-crm-chart aw-crm-chart--line">
            <div className="aw-crm-chart-head">
              <b>Revenue analytics</b>
              <span>Last 7 days</span>
            </div>
            <svg viewBox="0 0 320 96" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="awCrmFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4fa9ae" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#4fa9ae" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="rgba(33,30,29,0.08)" strokeWidth="1">
                <line x1="0" y1="24" x2="320" y2="24" />
                <line x1="0" y1="48" x2="320" y2="48" />
                <line x1="0" y1="72" x2="320" y2="72" />
              </g>
              <path
                d="M0 78 L45 62 L90 68 L135 44 L180 50 L225 28 L270 34 L320 12 L320 96 L0 96 Z"
                fill="url(#awCrmFill)"
              />
              <path
                d="M0 78 L45 62 L90 68 L135 44 L180 50 L225 28 L270 34 L320 12"
                fill="none"
                stroke="#4fa9ae"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="225" cy="28" r="4" fill="#fff" stroke="#4fa9ae" strokeWidth="2.4" />
            </svg>
            <div className="aw-crm-axis">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>

          <div className="aw-crm-chart aw-crm-chart--pie">
            <div className="aw-crm-chart-head">
              <b>Traffic</b>
              <LuChartPie className="aw-crm-ic" />
            </div>
            <div className="aw-crm-donut">
              <span>68%</span>
            </div>
            <ul className="aw-crm-legend">
              <li><i data-c="0" />Organic <b>62%</b></li>
              <li><i data-c="1" />Ads <b>24%</b></li>
              <li><i data-c="2" />Direct <b>14%</b></li>
            </ul>
          </div>
        </div>

        <div className="aw-crm-bottom">
          <div className="aw-crm-table">
            <div className="aw-crm-chart-head">
              <b>Clients</b>
              <span>View all</span>
            </div>
            <table>
              <thead>
                <tr><th>Name</th><th>Status</th><th>Total</th></tr>
              </thead>
              <tbody>
                {crmClients.map((client) => (
                  <tr key={client.name}>
                    <td><span className="aw-crm-mini-avatar">{client.name.charAt(0)}</span>{client.name}</td>
                    <td><span className="aw-crm-pill" data-status={client.status.toLowerCase()}>{client.status}</span></td>
                    <td>{client.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="aw-crm-orders">
            <div className="aw-crm-chart-head">
              <b>Orders</b>
              <span>Live</span>
            </div>
            <ul>
              {crmOrders.map((order) => (
                <li key={order.id}>
                  <div>
                    <b>{order.label}</b>
                    <small>{order.id}</small>
                  </div>
                  <div>
                    <b>{order.amount}</b>
                    <span className="aw-crm-pill" data-status={order.status.toLowerCase()}>{order.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Laptop() {
  return (
    <div className="aw-laptop-stage">
      <div className="aw-orb aw-orb-1" data-parallax="0.06" />
      <div className="aw-orb aw-orb-2" data-parallax="-0.05" />
      <div className="aw-orb aw-orb-3" data-parallax="0.09" />
      <div className="aw-orb aw-orb-4" data-parallax="-0.08" />
      <div className="aw-laptop" data-laptop>
        <div className="aw-laptop-lid">
          <div className="aw-laptop-screen">
            <div className="aw-screen-bar">
              <i /><i /><i />
              <span>rasulweb</span>
            </div>
            <Dashboard />
          </div>
        </div>
        <div className="aw-laptop-base" />
      </div>
      <span className="aw-float-card one" aria-hidden="true">UI / UX</span>
      <span className="aw-float-card two" aria-hidden="true">React · 2026</span>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const { openOrder } = useOrder();
  const { t } = usePreferences();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.style.setProperty("--hero-p", "0");
      return;
    }

    const desktopMq = window.matchMedia("(min-width: 1081px)");
    let raf = 0;
    const update = () => {
      raf = 0;
      let progress;
      if (desktopMq.matches) {
        const total = Math.max(section.offsetHeight - window.innerHeight, 1);
        progress = clamp(-section.getBoundingClientRect().top / total, 0, 1);
      } else {
        progress = clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1);
      }
      section.style.setProperty("--hero-p", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      raf = 0;
      section.style.setProperty("--mx", x.toFixed(4));
      section.style.setProperty("--my", y.toFixed(4));
    };
    const onMove = (event) => {
      x = event.clientX / window.innerWidth - 0.5;
      y = event.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
      section.style.removeProperty("--mx");
      section.style.removeProperty("--my");
    };
  }, []);

  const open = useCallback(() => openOrder(), [openOrder]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="aw-hero"
    >
      <div className="aw-hero-pin">
        <div className="aw-container aw-hero-grid">
          <div className="aw-hero-copy">
            <span className="aw-kicker animate-rise" style={{ animationDelay: "60ms" }}>
              {t.aqua.hero.eyebrow}
            </span>
            <h1 className="aw-hero-title">
              <span className="aw-line animate-rise" style={{ animationDelay: "110ms" }}>
                {t.site.owner}
              </span>
              <span className="aw-line animate-rise" style={{ animationDelay: "200ms" }}>
                <em>{t.about.code.role}</em>
              </span>
            </h1>
            <p className="aw-hero-intro animate-rise" style={{ animationDelay: "300ms" }}>
              {t.aqua.hero.intro}
            </p>
            <div className="aw-hero-ctas animate-rise" style={{ animationDelay: "380ms" }}>
              <a href="#projects" className="aw-btn aw-btn-primary">
                {t.hero.viewProjects}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button type="button" className="aw-btn aw-btn-glass" onClick={open}>
                {t.hero.orderSite}
              </button>
            </div>
            <div className="aw-hero-stack animate-rise" style={{ animationDelay: "460ms" }}>
              <span className="aw-hero-stack-label">{t.aqua.hero.stack}</span>
              {technologies.map((tech) => (
                <span key={tech} className="aw-chip">{tech}</span>
              ))}
            </div>
          </div>

          <div className="aw-hero-glow" />
          <Laptop />
        </div>
        <div className="aw-hero-scroll">
          <span className="aw-scroll-line" />
          {t.aqua.hero.scroll}
        </div>
      </div>
    </section>
  );
}
