import React from 'react';
import { trackerPageData } from '@/lib/data';

function Badge({ tone, children }: { tone: 'amber' | 'rose' | 'indigo' | 'slate' | 'emerald'; children: React.ReactNode }) {
  const toneClass =
    tone === 'amber'
      ? 'bg-amber-500/15 text-amber-200 ring-1 ring-amber-500/30'
      : tone === 'rose'
        ? 'bg-rose-500/15 text-rose-200 ring-1 ring-rose-500/30'
        : tone === 'indigo'
          ? 'bg-indigo-500/15 text-indigo-200 ring-1 ring-indigo-500/30'
          : tone === 'emerald'
            ? 'bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-500/30'
            : 'bg-slate-500/15 text-slate-200 ring-1 ring-slate-500/30';

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${toneClass}`}>
      {children}
    </span>
  );
}

function Stat({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone: 'indigo' | 'amber' | 'emerald' | 'rose' }) {
  const toneRing =
    tone === 'indigo'
      ? 'from-indigo-500/25 to-indigo-500/0'
      : tone === 'amber'
        ? 'from-amber-500/25 to-amber-500/0'
        : tone === 'emerald'
          ? 'from-emerald-500/25 to-emerald-500/0'
          : 'from-rose-500/25 to-rose-500/0';

  const toneText =
    tone === 'indigo'
      ? 'text-indigo-100'
      : tone === 'amber'
        ? 'text-amber-100'
        : tone === 'emerald'
          ? 'text-emerald-100'
          : 'text-rose-100';

  return (
    <div className="relative rounded-2xl bg-slate-900/40 p-4 ring-1 ring-white/10">
      <div className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${toneRing}`} />
      <div className="relative">
        <div className="text-xs font-medium text-slate-300">{label}</div>
        <div className={`mt-2 text-3xl font-semibold tracking-tight ${toneText}`}>{value}</div>
        {hint ? <div className="mt-1 text-xs text-slate-400">{hint}</div> : null}
      </div>
    </div>
  );
}

function ProgressBar({ label, value, max, tone }: { label: string; value: number; max: number; tone: 'amber' | 'rose' | 'indigo' | 'emerald' }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const fill =
    tone === 'amber'
      ? 'from-amber-400 to-amber-600'
      : tone === 'rose'
        ? 'from-rose-400 to-rose-600'
        : tone === 'emerald'
          ? 'from-emerald-400 to-emerald-600'
          : 'from-indigo-400 to-indigo-600';

  return (
    <div className="rounded-xl bg-slate-900/40 p-4 ring-1 ring-white/10">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-medium text-slate-200">{label}</div>
        <div className="text-xs font-semibold text-slate-300">{Math.round(pct)}%</div>
      </div>
      <div className="mt-3 h-2 rounded-full bg-white/5">
        <div className={`h-2 rounded-full bg-gradient-to-r ${fill}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>{value.toFixed(1)}</span>
        <span>/ {max.toFixed(1)}</span>
      </div>
    </div>
  );
}

function DataRow({ k, v, tone }: { k: string; v: React.ReactNode; tone?: 'indigo' | 'amber' | 'rose' | 'emerald' }) {
  const toneText =
    tone === 'amber'
      ? 'text-amber-200'
      : tone === 'rose'
        ? 'text-rose-200'
        : tone === 'emerald'
          ? 'text-emerald-200'
          : 'text-indigo-200';
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 py-2 last:border-b-0">
      <div className="text-sm text-slate-400">{k}</div>
      <div className={`text-sm font-semibold ${tone ? toneText : 'text-slate-200'}`}>{v}</div>
    </div>
  );
}

function OceanSurface({ severity, seed }: { severity: number; seed: number }) {
  // purely visual, no client needed
  const s = Math.max(0, Math.min(1, severity));
  const opacity = 0.22 + s * 0.35;
  const blur = 18 + s * 10;
  const drift = 18 + s * 26;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 ring-1 ring-white/10">
      {/* grid + vignette */}
      <div className="absolute inset-0 opacity-50 [background:radial-gradient(1200px_circle_at_50%_0%,rgba(99,102,241,0.25),transparent_55%),linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:100%_100%,48px_48px]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_10%,rgba(56,189,248,0.18),transparent_55%),radial-gradient(900px_circle_at_80%_30%,rgba(244,63,94,0.12),transparent_60%)]" />
      <div className="absolute inset-0 [mask-image:radial-gradient(closest-side_at_50%_40%,black,transparent_75%)]" />

      {/* animated sheen */}
      <div
        className="absolute -inset-24"
        style={{
          opacity,
          filter: `blur(${blur}px) saturate(1.05)`,
          transform: `translate3d(${seed % 7}px, ${-(seed % 9)}px, 0)`,
        }}
      >
        <div
          className="h-[520px] w-[760px] rounded-full bg-gradient-to-r from-cyan-400/70 via-indigo-400/30 to-rose-400/40"
          style={{
            backgroundSize: '200% 200%',
            // no client: rely on CSS keyframes
          }}
        />
      </div>

      {/* oil slick texture blob */}
      <div
        className="absolute left-1/2 top-1/2 h-[380px] w-[540px] -translate-x-1/2 -translate-y-1/2"
        style={{ opacity: 0.25 + s * 0.55 }}
      >
        <div
          className="h-full w-full rounded-[45%] bg-gradient-to-br from-slate-200/10 via-cyan-300/20 to-slate-200/10 ring-1 ring-white/10"
          style={{
            filter: 'blur(0px)',
            boxShadow: `0 0 0 1px rgba(255,255,255,0.03), 0 28px 120px rgba(56,189,248,0.10)`,
          }}
        />
        <div
          className="absolute inset-0 rounded-[45%] bg-[conic-gradient(from_180deg,rgba(255,255,255,0.00),rgba(255,255,255,0.25),rgba(255,255,255,0.00))] opacity-50"
          style={{ animationDuration: `${10 + drift / 6}s` }}
        />
      </div>

      {/* overlay label */}
      <div className="relative p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-slate-300">Tracker / Surface</div>
            <div className="mt-1 text-lg font-semibold text-slate-100">Oil-slick likelihood map</div>
            <div className="mt-1 text-xs text-slate-400">Visual model based on satellite cues near Kharg Island</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400">Confidence</div>
            <div className="mt-1 text-2xl font-semibold text-indigo-100">{Math.round(65 + s * 25)}%</div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge tone="indigo">Kharg Island</Badge>
          <Badge tone="amber">Dozens of km²</Badge>
          <Badge tone="rose">Suspected discharge</Badge>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-90 [background:radial-gradient(700px_circle_at_60%_40%,rgba(59,130,246,0.22),transparent_55%)]" />
    </div>
  );
}

export default function Page() {
  const d = trackerPageData;
  const item = d.newsItems[0];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8">
      {/* Top header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500/20 via-cyan-400/10 to-rose-500/15 ring-1 ring-white/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C7.2 2 3.4 5.9 3.4 10.7c0 4.7 3.8 9.5 8.6 11.3 4.8-1.8 8.6-6.6 8.6-11.3C20.6 5.9 16.8 2 12 2Z" stroke="rgba(165,180,252,0.9)" strokeWidth="1.6" />
                <path d="M7.5 11.2c1.1-1.7 3-2.8 5.1-2.8 1.6 0 3 .6 4.1 1.6" stroke="rgba(129,140,248,0.95)" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M8.3 14.6c.9 1.2 2.4 2 4.1 2 1.2 0 2.3-.4 3.2-1.1" stroke="rgba(252,165,165,0.95)" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-100">News-Tracker</h1>
              <p className="mt-0.5 text-sm text-slate-400">Quantitative / temporal state for ongoing events</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge tone="indigo">Tracker archetype: Surface</Badge>
            <Badge tone="amber">Event: Suspected oil slick</Badge>
            <Badge tone="emerald">Last update: {d.lastUpdatedLabel}</Badge>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/40 p-4 ring-1 ring-white/10 w-full md:w-[360px]">
          <div className="text-xs font-medium text-slate-300">Headline</div>
          <div className="mt-2 text-sm font-semibold text-slate-100 leading-snug">{item.headline}</div>
          <div className="mt-2 text-xs text-slate-400">{item.sourceSite}</div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-500/20 px-3 py-2 text-xs font-semibold text-indigo-100 ring-1 ring-indigo-400/30 hover:bg-indigo-500/25"
              aria-label="Open source"
            >
              Open source
              <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7" stroke="rgba(199,210,254,0.95)" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M10 7H17V14" stroke="rgba(199,210,254,0.95)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="text-right">
              <div className="text-xs text-slate-500">Published</div>
              <div className="text-sm font-semibold text-slate-200">{item.publishedAtLabel}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <OceanSurface severity={d.surfaceSeverity} seed={d.seed} />
        </div>

        <div className="lg:col-span-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Stat label="Estimated affected area" value="~ 30–60 km²" hint="From satellite-observed slick extent" tone="amber" />
            <Stat label="Coast proximity" value="Off Kharg" hint="Near terminal-adjacent waters" tone="indigo" />
            <Stat label="Spill likelihood" value="High" hint="Suspected / signal present" tone="rose" />
            <Stat label="Expected drift window" value="24–72h" hint="Modeled surface transport" tone="emerald" />
          </div>

          <div className="mt-6 rounded-3xl bg-slate-900/40 p-5 ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-slate-300">Quantitative signals</div>
                <div className="mt-1 text-lg font-semibold text-slate-100">Surface tracker readings</div>
              </div>
              <Badge tone="rose">Now</Badge>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              <ProgressBar label="Oil-slick spectral match" value={d.metrics.spectralMatch} max={d.metrics.spectralMax} tone="indigo" />
              <ProgressBar label="Sheen coherence / texture" value={d.metrics.textureCoherence} max={d.metrics.coherenceMax} tone="amber" />
              <ProgressBar label="Dispersion risk" value={d.metrics.dispersionRisk} max={d.metrics.riskMax} tone="rose" />
            </div>

            <div className="mt-5 rounded-2xl bg-slate-950/40 p-4 ring-1 ring-white/10">
              <div className="text-sm font-semibold text-slate-100">Event timeline (model)</div>
              <div className="mt-3 space-y-3">
                {d.timeline.map((t) => (
                  <div key={t.label} className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 h-2.5 w-2.5 rounded-full ${t.tone === 'indigo' ? 'bg-indigo-400' : t.tone === 'amber' ? 'bg-amber-400' : t.tone === 'rose' ? 'bg-rose-400' : 'bg-emerald-400'}`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <div className="text-xs font-semibold text-slate-200">{t.label}</div>
                        <div className="text-xs text-slate-500">{t.when}</div>
                      </div>
                      <div className="mt-1 text-xs text-slate-400">{t.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-slate-900/40 p-5 ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-slate-300">Scenario</div>
                <div className="mt-1 text-lg font-semibold text-slate-100">Kharg Island surface risk</div>
              </div>
              <Badge tone={d.scenario.badgeTone}>{d.scenario.badgeLabel}</Badge>
            </div>

            <div className="mt-4 rounded-2xl bg-slate-950/40 p-4 ring-1 ring-white/10">
              <div className="text-sm font-semibold text-slate-100">Key parameters</div>
              <div className="mt-3">
                {d.scenario.details.map((row) => (
                  <DataRow key={row.k} k={row.k} v={row.v} tone={row.tone} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-slate-900/40 p-5 ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-slate-300">News item</div>
                <div className="mt-1 text-lg font-semibold text-slate-100">Source context</div>
              </div>
              <Badge tone="indigo">Satellite evidence</Badge>
            </div>

            <div className="mt-4">
              <div className="rounded-2xl bg-slate-950/40 p-4 ring-1 ring-white/10">
                <div className="text-sm font-semibold text-slate-100">Summary</div>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.summary}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {item.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-950/40 p-4 ring-1 ring-white/10">
                <div className="text-sm font-semibold text-slate-100">Attribution</div>
                <div className="mt-2 text-xs text-slate-400">
                  News source:{' '}
                  <a
                    className="text-indigo-200 underline decoration-indigo-400/40 hover:decoration-indigo-300"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.sourceSite}
                  </a>
                </div>
                <div className="mt-2 text-xs text-slate-500">Location focus: near Iran’s Kharg Island</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// hmm
// recheck this
