---
title: WA Rail-Served Properties
blurb: An inventory of every parcel in Washington State with private rail access — 662 parcels, $9.4B in assessed value.
description: An interactive map and concentration analysis of rail-served industrial real estate in Washington State. Built on USDOT Bureau of Transportation Statistics rail network data crossed against statewide parcel layers from county GIS sources.
category: geospatial
year: 2026
plate: 5
figure:
  src: figures/wa-rail-properties.jpg
  alt: Washington State with the freight rail network drawn in ink and the rail-served parcels as red dots sized by assessed value
  caption: Rail-served parcels over the North American rail network, sized by assessed value.
  ratio: '2090/1398'
  source: BTS NARN rail lines, county assessor parcels
tech:
  - MapLibre GL JS
  - OpenFreeMap
  - GeoJSON
  - Python
status: Live
role: Analyst and builder. A 2022 master's capstone, refreshed in 2026.
scale:
  - 662 parcels across 28 counties and 15 industries
  - $9.4B assessed, across the 518 parcels with a value above zero
proof:
  - Live map and public repository
  - Every parcel without a mapped spur nearby checked on satellite imagery; the 9 removed are listed with their reasons
  - Every statistic computed in the page from the loaded GeoJSON
  - No tracking, API keys, or third-party tokens
artifact:
  label: Property inventory
  detail: 662 parcels · 28 counties · 15 industries · $9.4B assessed
caseStudy:
  question: Where are the rail-served industrial parcels in Washington, and what do they reveal about industrial-real-estate concentration?
  data: BTS NARN rail network, WA State GIS parcel layer, county assessor records.
  method: Python spatial intersection of parcels with rail centerlines and manual review (2022); in 2026, a cross-check against OpenStreetMap spur and siding track, with the 39 parcels that had no mapped spur nearby reviewed on satellite imagery and 9 removed. MapLibre client for interactive exploration.
  signal: A complete public-facing inventory of a scarce industrial real-estate category — rail access cannot be retrofitted, so the existing 662 parcels are effectively the universe.
  why: Rail-connected industrial real estate is structurally fixed inventory; concentration patterns in this dataset are the kind of pattern an analyst would want to see.
links:
  repo: https://github.com/aschulz714/wa-rail-properties
  demo: https://aschulz714.github.io/wa-rail-properties/
embedDemo: false
demoFirst: true
demoCaption: 'The live map. Zoom in to see parcel outlines; filter by industry, and click a dot or outline for its details.'
featured: true
---

## What it does

An interactive map of every parcel in Washington State where a freight rail spur extends onto private property — connecting the site directly to the North American rail network. 662 parcels across 28 counties and 15 industries, with $9.4B in combined assessed value across the 518 parcels that have an assessor value above zero.

## Why it matters

Rail access cannot be retrofitted. The cost and complexity of building a new spur (right-of-way negotiation, track-grade engineering, FRA approvals) means the existing inventory is effectively fixed — new rail-served parcels aren't being created at scale. That makes the 662 parcels here a near-complete map of a scarce industrial real-estate category. Concentration is the most legible finding: the top 2 grain operators alone hold 57 combined parcels, Agriculture &amp; Food covers 47% of the dataset, and King + Pierce counties account for ~26% of statewide rail-served inventory.

## What's in the build

- Map-first single-page tool: 100vh MapLibre map with glass-panel overlays for the parcel filter, basemap toggle, and rail-network filters by railroad class and track type
- Slide-out drawer (right) holds narrative — overview, key findings, methodology, notes
- Light / Satellite basemap toggle (OpenFreeMap Positron + Esri World Imagery), with foreground line colors auto-adapting for satellite contrast
- 5 industry-tier toggles (multi-select) plus a 15-industry drill-down list
- Per-parcel popup with owner, county, address, acres, assessed value, and a direct link to the county assessor record
- Parcel outlines at street-level zoom for 553 of the 662 parcels, from the 2026 statewide parcel layer, kept only where the parcel ID, location and acreage all agree
- All statistics computed live from the loaded GeoJSON — no precomputation
- No tracking, no API keys, no third-party tokens

## Note on vintage

Parcel attributes are a 2022-02-15 snapshot from the Washington State Geospatial Open Data Portal and county assessors. The 2026 refresh is the visualization layer — pipeline, filtering, drawer UX, satellite basemap, and the concentration analysis. The original 2022 capstone is preserved unchanged in separate repos as an artifact. In November 2026 the 39 parcels with no mapped spur nearby were checked by eye on satellite imagery; 9 with no rail service to the property were removed, and the map's repository lists each with the reason.
