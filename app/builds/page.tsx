"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/optics/card";
import {
  ChevronDown,
  ExternalLink,
  Github,
  FileText,
  Rocket,
  Hammer,
  Pause,
  Clock,
  Check,
  Circle,
} from "lucide-react";

/* ---- Types ---- */
type Status = "live" | "building" | "paused" | "planned";
type Division = "commerce" | "software" | "ai" | "labs";

interface Milestone {
  label: string;
  done: boolean;
}

interface Product {
  name: string;
  tagline: string;
  division: Division;
  status: Status;
  progress: number;
  priority: number | null;
  revenueModel: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  docsPath?: string;
  milestones: Milestone[];
  nextStep: string;
  effort: string;
}

/* ---- Animation Variants ---- */
const ease = [0.16, 1, 0.3, 1] as const;

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

/* ---- Status Config ---- */
const statusConfig: Record<
  Status,
  { label: string; color: string; bg: string; icon: React.ReactNode; pulse?: boolean }
> = {
  live: {
    label: "Live",
    color: "text-jade",
    bg: "bg-jade/10 border-jade/20",
    icon: <Rocket className="w-3 h-3" />,
  },
  building: {
    label: "Building",
    color: "text-gold",
    bg: "bg-gold/10 border-gold/20",
    icon: <Hammer className="w-3 h-3" />,
    pulse: true,
  },
  paused: {
    label: "Paused",
    color: "text-amber",
    bg: "bg-amber/10 border-amber/20",
    icon: <Pause className="w-3 h-3" />,
  },
  planned: {
    label: "Planned",
    color: "text-silver",
    bg: "bg-silver/10 border-silver/20",
    icon: <Clock className="w-3 h-3" />,
  },
};

const divisionLabels: Record<Division, string> = {
  commerce: "Paxvio Commerce",
  software: "Paxvio Software",
  ai: "Paxvio AI",
  labs: "Paxvio Labs",
};

const divisionDescriptions: Record<Division, string> = {
  commerce: "Direct sales of custom products",
  software: "SaaS tools for custom product businesses",
  ai: "AI tools for production & creative automation",
  labs: "R&D sandbox for next-gen products",
};

/* ---- Product Data ---- */
const products: Product[] = [
  // Commerce
  {
    name: "Printpire",
    tagline: "B2B + B2C custom print marketplace",
    division: "commerce",
    status: "live",
    progress: 100,
    priority: null,
    revenueModel: "Product margin (40-60%)",
    stack: ["Next.js 16", "Medusa 2.12", "Square", "PostgreSQL"],
    liveUrl: "https://www.printpire.com",
    repoUrl: "https://github.com/PrintpireDev/printpire-store",
    milestones: [
      { label: "Storefront live", done: true },
      { label: "Custom sticker builder", done: true },
      { label: "Square payments", done: true },
      { label: "ShipStation shipping", done: true },
      { label: "Piper AI chat", done: true },
      { label: "Embroidered hats & polos", done: true },
      { label: "Background removal (GPU + CPU)", done: true },
      { label: "Admin dashboard", done: true },
    ],
    nextStep: "Optimize conversion rate",
    effort: "Ongoing",
  },
  {
    name: "The 8th Corner",
    tagline: "Direct-to-consumer retail store",
    division: "commerce",
    status: "live",
    progress: 100,
    priority: null,
    revenueModel: "Product margin (50-70%)",
    stack: ["Next.js", "Medusa", "Square"],
    liveUrl: "https://8th-corner-store.vercel.app",
    milestones: [
      { label: "Storefront live", done: true },
      { label: "Product catalog", done: true },
      { label: "Payment processing", done: true },
    ],
    nextStep: "Expand product catalog",
    effort: "Ongoing",
  },

  // Software
  {
    name: "MintedShot",
    tagline: "AI headshot generator — selfies to studio photos",
    division: "software",
    status: "building",
    progress: 85,
    priority: 1,
    revenueModel: "$29 / $49 / $69 one-time packs",
    stack: ["Next.js 16", "Replicate", "Stripe", "Supabase", "R2"],
    repoUrl: "https://github.com/PrintpireDev/mintedshot",
    docsPath: "product/mintedshot/",
    milestones: [
      { label: "Design spec approved", done: true },
      { label: "Market research", done: true },
      { label: "Project scaffold", done: true },
      { label: "Supabase + R2 + Replicate clients", done: true },
      { label: "Stripe checkout + webhook", done: true },
      { label: "Upload + generate pipeline", done: true },
      { label: "Gallery + download + redo", done: true },
      { label: "Landing page", done: true },
      { label: "Upload / processing / gallery pages", done: true },
      { label: "E2E testing + bugfix", done: true },
      { label: "GitHub deploy", done: true },
      { label: "Domain + Vercel deploy", done: false },
      { label: "Stripe + Replicate accounts", done: false },
      { label: "Run Supabase schema", done: false },
    ],
    nextStep: "Set up accounts + deploy to Vercel",
    effort: "7-day build (code done, setup remaining)",
  },
  {
    name: "LaserVault",
    tagline: "Mobile companion app for laser engravers",
    division: "software",
    status: "paused",
    progress: 25,
    priority: 2,
    revenueModel: "Freemium — $9.99/mo or $49.99/yr",
    stack: ["Expo", "React Native", "Supabase", "RevenueCat"],
    docsPath: "product/laservault/",
    milestones: [
      { label: "Design spec approved", done: true },
      { label: "Market research", done: true },
      { label: "Phase 1 calculator — scaffold", done: true },
      { label: "Phase 1 calculator — core logic", done: true },
      { label: "Phase 2 community database", done: false },
      { label: "Phase 3 AI photo-to-SVG", done: false },
    ],
    nextStep: "Resume after MintedShot launches",
    effort: "4-8 weeks (phased)",
  },
  {
    name: "Design Studio",
    tagline: "Embeddable product customizer for e-commerce",
    division: "software",
    status: "planned",
    progress: 0,
    priority: 3,
    revenueModel: "$29-199/mo SaaS",
    stack: ["Fabric.js", "React", "Shopify API"],
    milestones: [
      { label: "Core editor already built (Printpire)", done: true },
      { label: "Extract into standalone plugin", done: false },
      { label: "Shopify integration", done: false },
      { label: "Merchant dashboard", done: false },
    ],
    nextStep: "Extract Printpire editor into plugin",
    effort: "2-3 months",
  },
  {
    name: "Print API",
    tagline: '"Stripe for print" — REST API for print orders',
    division: "software",
    status: "planned",
    progress: 0,
    priority: 7,
    revenueModel: "5-8% transaction fee",
    stack: ["Node.js", "REST API", "PostgreSQL"],
    milestones: [
      { label: "API design", done: false },
      { label: "Production network", done: false },
      { label: "Developer docs", done: false },
    ],
    nextStep: "Needs production network first",
    effort: "6+ months",
  },
  {
    name: "Merchant Tools",
    tagline: "Standalone e-commerce plugins",
    division: "software",
    status: "planned",
    progress: 0,
    priority: 6,
    revenueModel: "$9-29/mo per tool",
    stack: ["React", "Shopify", "WooCommerce"],
    milestones: [
      { label: "Smart Shipping Calculator", done: false },
      { label: "Product Review Widget", done: false },
      { label: "Checkout Optimizer", done: false },
    ],
    nextStep: "Build shipping calculator first",
    effort: "1 month each",
  },

  // AI
  {
    name: "Paxvio Vision",
    tagline: "AI image processing API — bg removal, upscaling",
    division: "ai",
    status: "paused",
    progress: 60,
    priority: 4,
    revenueModel: "Freemium — $19-99/mo",
    stack: ["Python", "RMBG-2.0", "RunPod", "FastAPI"],
    milestones: [
      { label: "Background removal (HD)", done: true },
      { label: "Auto-cutline generation", done: true },
      { label: "GPU serverless (RunPod)", done: true },
      { label: "API wrapper + billing", done: false },
      { label: "Landing page", done: false },
    ],
    nextStep: "Wrap existing tech in public API",
    effort: "1-2 months",
  },
  {
    name: "Piper",
    tagline: "AI sales chatbot for e-commerce stores",
    division: "ai",
    status: "live",
    progress: 100,
    priority: 5,
    revenueModel: "$49-199/mo SaaS (white-label)",
    stack: ["OpenAI", "Next.js", "Streaming"],
    liveUrl: "https://www.printpire.com",
    milestones: [
      { label: "Product knowledge", done: true },
      { label: "Real-time pricing", done: true },
      { label: "Bilingual (EN/ES)", done: true },
      { label: "Smart coupons", done: true },
      { label: "Deployed on Printpire", done: true },
      { label: "White-label packaging", done: false },
    ],
    nextStep: "Package for other stores",
    effort: "2-3 months",
  },
  {
    name: "Production AI",
    tagline: "AI for production workflow optimization",
    division: "ai",
    status: "planned",
    progress: 0,
    priority: 8,
    revenueModel: "Enterprise contracts",
    stack: ["Python", "ML", "PostgreSQL"],
    milestones: [
      { label: "Order routing AI", done: false },
      { label: "Quality prediction", done: false },
      { label: "Demand forecasting", done: false },
    ],
    nextStep: "Requires significant data first",
    effort: "12+ months",
  },

  // Labs
  {
    name: "Paxvio Labs",
    tagline: "R&D sandbox — test before committing a division",
    division: "labs",
    status: "planned",
    progress: 0,
    priority: null,
    revenueModel: "10-15% of revenue budget",
    stack: ["Various"],
    milestones: [
      { label: "New product categories", done: false },
      { label: "Acquisition pipeline", done: false },
      { label: "AI research partnerships", done: false },
    ],
    nextStep: "Active after $1M ARR",
    effort: "Ongoing",
  },
];

/* ---- Helper ---- */
function getStatusCounts() {
  const counts: Record<Status, number> = { live: 0, building: 0, paused: 0, planned: 0 };
  products.forEach((p) => counts[p.status]++);
  return counts;
}

/* ---- Product Card ---- */
function ProductCard({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);
  const sc = statusConfig[product.status];
  const doneCount = product.milestones.filter((m) => m.done).length;
  const totalCount = product.milestones.length;

  return (
    <motion.div variants={fadeInUp}>
      <Card decorations className="h-full">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="text-pearl text-sm font-semibold tracking-wide">
                {product.name}
              </CardTitle>
              <p className="text-silver text-xs mt-1 leading-relaxed">
                {product.tagline}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {product.priority && (
                <span className="text-[10px] text-silver/50 font-mono">
                  #{product.priority}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${sc.bg} ${sc.color}`}
              >
                {sc.pulse && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gold" />
                  </span>
                )}
                {sc.icon}
                {sc.label}
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Progress bar */}
          {product.progress > 0 && product.progress < 100 && (
            <div className="mb-3">
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-silver">Progress</span>
                <span className="text-gold font-mono">{product.progress}%</span>
              </div>
              <div className="h-1 bg-navy-80 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-gold/80 to-gold rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${product.progress}%` }}
                  transition={{ duration: 1, ease }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
          )}

          {/* Info row */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-silver/70 mb-3">
            <span>{product.revenueModel}</span>
          </div>

          {/* Stack tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {product.stack.map((tech) => (
              <span
                key={tech}
                className="px-1.5 py-0.5 text-[10px] font-mono text-silver/60 bg-navy-80/50 rounded border border-white/[0.04]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3 mb-2">
            {product.liveUrl && (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] text-jade hover:text-jade/80 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Live
              </a>
            )}
            {product.repoUrl && (
              <a
                href={product.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] text-sky hover:text-sky/80 transition-colors"
              >
                <Github className="w-3 h-3" />
                Repo
              </a>
            )}
            {product.docsPath && (
              <span className="inline-flex items-center gap-1 text-[10px] text-silver/50">
                <FileText className="w-3 h-3" />
                {product.docsPath}
              </span>
            )}
          </div>

          {/* Expand toggle */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between text-[10px] text-silver/50 hover:text-gold transition-colors pt-2 border-t border-white/[0.04]"
          >
            <span>
              {doneCount}/{totalCount} milestones
            </span>
            <ChevronDown
              className={`w-3 h-3 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Expanded milestones */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="pt-3 space-y-1.5">
                  {product.milestones.map((m, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px]">
                      {m.done ? (
                        <Check className="w-3 h-3 text-jade shrink-0" />
                      ) : (
                        <Circle className="w-3 h-3 text-silver/30 shrink-0" />
                      )}
                      <span
                        className={m.done ? "text-silver/60 line-through" : "text-pearl/80"}
                      >
                        {m.label}
                      </span>
                    </div>
                  ))}
                  <div className="mt-3 pt-2 border-t border-white/[0.04]">
                    <p className="text-[10px] text-gold/80">
                      Next: {product.nextStep}
                    </p>
                    <p className="text-[10px] text-silver/40 mt-0.5">
                      Effort: {product.effort}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ---- Main Page ---- */
export default function BuildsPage() {
  const counts = getStatusCounts();
  const divisions: Division[] = ["commerce", "software", "ai", "labs"];

  return (
    <main id="main-content" className="pt-24 pb-20">
      {/* Header */}
      <motion.section
        className="px-6 md:px-12 max-w-6xl mx-auto mb-16"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp}>
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Build Tracker
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-pearl tracking-tight mb-4">
            Paxvio Builds
          </h1>
          <div className="gold-line max-w-[120px] mb-6" />
        </motion.div>

        {/* Status summary */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap gap-3"
        >
          {(["live", "building", "paused", "planned"] as Status[]).map((status) => {
            const sc = statusConfig[status];
            return (
              <span
                key={status}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${sc.bg} ${sc.color}`}
              >
                {sc.icon}
                {counts[status]} {sc.label}
              </span>
            );
          })}
        </motion.div>
      </motion.section>

      {/* Divisions */}
      {divisions.map((div) => {
        const divProducts = products.filter((p) => p.division === div);
        if (divProducts.length === 0) return null;

        return (
          <motion.section
            key={div}
            className="px-6 md:px-12 max-w-6xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <h2 className="text-lg font-semibold text-pearl tracking-wide">
                {divisionLabels[div]}
              </h2>
              <p className="text-silver text-xs mt-1">
                {divisionDescriptions[div]}
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {divProducts.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </motion.div>
          </motion.section>
        );
      })}

      {/* Priority Queue */}
      <motion.section
        className="px-6 md:px-12 max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <h2 className="text-lg font-semibold text-pearl tracking-wide">
            Build Priority
          </h2>
          <p className="text-silver text-xs mt-1">
            What gets built next, in order
          </p>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card decorations>
            <CardContent>
              <div className="divide-y divide-white/[0.04]">
                {products
                  .filter((p) => p.priority !== null)
                  .sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99))
                  .map((product) => {
                    const sc = statusConfig[product.status];
                    return (
                      <div
                        key={product.name}
                        className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                      >
                        <span className="text-gold font-mono text-xs font-bold w-6 text-right shrink-0">
                          {product.priority}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-pearl text-xs font-medium truncate">
                            {product.name}
                          </p>
                          <p className="text-silver/50 text-[10px] truncate">
                            {product.nextStep}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${sc.bg} ${sc.color} shrink-0`}
                        >
                          {sc.icon}
                          {sc.label}
                        </span>
                        <span className="text-silver/40 text-[10px] font-mono shrink-0 hidden sm:block">
                          {product.effort}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.section>
    </main>
  );
}
