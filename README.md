# 🛢️ oil-slick-tracker

> A weekend-built tracker to spotlight suspected oil slick activity from satellite images near Iran’s Kharg Island!

## 🚀 Overview

I built **oil-slick-tracker** as a fast, hackathon-style way to turn “wait, is that an oil slick?” into something you can actually track and share. Satellite images have captured a suspected slick spanning **dozens of square kilometres** near **Iran’s Kharg Island**, and I wanted a simple UI that helps people organize what they’re seeing and how it changes over time.  

This is my passion project for solving a real problem: turning messy visual evidence into structured, browsable updates—without overcomplicating it!

## 📦 Installation

```bash
npm install
npm run dev
```

Then open the app in your browser (typically `http://localhost:3000`).

## 🛠️ Tech Stack

- **Next.js** (App Router + fast iteration)
- **TypeScript** (type-safe vibes 😄)
- **Tailwind CSS** (clean UI, quick styling)
- **Map integration** (to plot locations and areas)
- **Client-side image handling** (to view and compare satellite frames)
- **Charting/metrics helpers** (for simple timelines and change indicators)
- **Validation utilities** (because “just ship it” has limits)

## 📊 Features

- 🗺️ **Interactive map view** for suspected slick locations
- 🖼️ **Satellite image gallery** with easy browsing
- 🧭 **Timeline-style tracking** to see updates over time
- 📍 **Area tagging** (so “dozens of square kilometres” becomes something measurable)
- 🔎 **Change-focused review** to highlight differences between captures
- 📤 **Shareable entries** so updates aren’t trapped in one tab
- ⚡ **Weekend-fast performance** so you can move quickly when you need to

## 🔮 Future Work

- 🧠 Add an **oil-slick likelihood scoring** workflow (human-in-the-loop + heuristics)
- 🧾 Import/export **GeoJSON** and standardized tracking formats
- 🔔 Background **monitoring + alerting** for new satellite captures
- 🧷 Region-based watchlists (Kharg Island + surrounding zones, configurable)
- 🧪 Add a **comparison mode** (overlay, slider, and “blink” diff)
- 📶 Track additional metadata (confidence, source notes, capture conditions)
- 🛰️ Integrate more providers for **satellite image ingestion** automatically
- 🗺️ Heatmaps for suspected concentration and movement patterns over time
- 🧵 Collaborative annotations with lightweight moderation
- 🤡 Turn it into a fully automated pipeline… and then immediately realize it needs humans (self-aware, on brand)

## 🤝 Contributing

Contributions are welcome—open an issue or send a PR and I’ll happily take a look!

## 📝 License

MIT

## About the developer

I’m a solo developer who loves building practical tools that feel useful immediately—especially during hackathons when the goal is rapid iteration and tight feedback loops! I care a lot about clean UX, sensible state management, and that “this just works” polish. I’m the kind of person who believes strong technical fundamentals should be invisible, and that a tracker is only as good as its clarity, so I kept the UI straightforward and the logic easy to reason about.