export type TrackerMetric = {
  spectralMatch: number;
  spectralMax: number;
  textureCoherence: number;
  coherenceMax: number;
  dispersionRisk: number;
  riskMax: number;
};

export type TimelineStep = {
  label: string;
  when: string;
  note: string;
  tone: 'indigo' | 'amber' | 'rose' | 'emerald';
};

export type ScenarioDetailRow = {
  k: string;
  v: React.ReactNode;
  tone?: 'indigo' | 'amber' | 'rose' | 'emerald';
};

export type NewsItem = {
  headline: string;
  summary: string;
  url: string;
  sourceSite: string;
  publishedAtLabel: string;
  tags: string[];
};

export const trackerPageData: {
  lastUpdatedLabel: string;
  seed: number;
  surfaceSeverity: number; // 0..1 for visuals
  metrics: TrackerMetric;
  timeline: TimelineStep[];
  scenario: {
    badgeTone: 'amber' | 'rose' | 'indigo' | 'slate' | 'emerald';
    badgeLabel: string;
    details: ScenarioDetailRow[];
  };
  newsItems: NewsItem[];
} = {
  lastUpdatedLabel: '2026-05-10  (model refresh)',
  seed: 42,
  surfaceSeverity: 0.74,
  metrics: {
    // Hardcoded, plausible dashboard values (no runtime fetching)
    spectralMatch: 78.5,
    spectralMax: 100,
    textureCoherence: 61.2,
    coherenceMax: 100,
    dispersionRisk: 72.0,
    riskMax: 100,
  },
  timeline: [
    {
      label: 'Detection cue appears',
      when: 'T+0h',
      note: 'Satellite sheen signature identified over open waters near Kharg Island.',
      tone: 'indigo',
    },
    {
      label: 'Spatial extent stabilizes',
      when: 'T+6–12h',
      note: 'Observed slick area grows to dozens of square kilometres before flattening.',
      tone: 'amber',
    },
    {
      label: 'Drift forecast tightens',
      when: 'T+12–24h',
      note: 'Surface transport estimates converge on a 24–72 hour movement window.',
      tone: 'emerald',
    },
    {
      label: 'Higher dispersion risk band',
      when: 'T+24–48h',
      note: 'Risk increases as wind-driven spreading becomes more likely.',
      tone: 'rose',
    },
  ],
  scenario: {
    badgeTone: 'rose',
    badgeLabel: 'Suspected spill: active signal',
    details: [
      {
        k: 'Primary location',
        v: 'Near Kharg Island, Iran',
        tone: 'indigo',
      },
      {
        k: 'Likely affected area',
        v: '~ 30–60 km² (reported as dozens of km²)',
        tone: 'amber',
      },
      {
        k: 'Signal interpretation',
        v: 'Suspected oil slick from satellite cues',
        tone: 'rose',
      },
      {
        k: 'Operational window',
        v: '24–72 hours (model drift horizon)',
        tone: 'emerald',
      },
    ],
  },
  newsItems: [
    {
      headline: 'Satellite images show likely oil slick off Iran’s Kharg Island',
      summary:
        'Satellite images have captured a suspected oil slick spanning dozens of square kilometres near Iran’s Kharg Island.',
      url: 'https://www.aljazeera.com/video/newsfeed/2026/5/10/satellite-images-show-likely-oil-slick-off-irans-kharg-island?traffic_source=rss',
      sourceSite: 'Al Jazeera',
      publishedAtLabel: '2026-05-10',
      tags: ['Satellite imagery', 'Oil slick', 'Kharg Island', 'Maritime risk'],
    },
  ],
};
// idk
// recheck this
// works
