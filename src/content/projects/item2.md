---
title: Item2
blurb: An AI-assisted asset graph that extracts physical facilities from SEC filings, geocodes them, matches authority records, and preserves evidence.
description: Item2 turns public-company filings into a verified, geocoded database of the physical assets companies own and operate.
category: ai-automation
projectType: data-system
year: 2026
plate: 4
figure:
  src: figures/item2-facility-map.jpg
  alt: The Item2 facility map, with a list of facilities by company on the left, a map of North America with 43 points labeled by stock ticker in the middle, and a how-to-read panel on the right
  caption: "The Item2 facility map: 43 facilities from 25 companies' annual reports, each shown only after three location checks run by an AI reviewer."
  ratio: '1520/889'
  fit: cover
  source: 'Item2 facility map, data snapshot 2026-11-26. Basemap: U.S. Geological Survey.'
gallery:
  - src: figures/item2-facility-detail.jpg
    alt: One facility selected on the Item2 map, a power plant in Louisiana, with the sentence from the annual report that names it, its coordinates and their source, and a dated aerial photo
    caption: One facility selected. The panel quotes the sentence in the annual report, gives the coordinates and where they come from, and shows the dated aerial photo the location was checked against.
    ratio: '1360/851'
    fit: cover
    source: 'Item2 facility map, data snapshot 2026-11-26. Basemap: U.S. Geological Survey.'
tech:
  - Python
  - FastAPI
  - PostgreSQL / PostGIS
  - Alembic
  - OpenAI / Anthropic
  - Docker
status: Active build
role: Founder, product architect, and AI-directed developer
scale:
  - 485 companies and 1,058 SEC filings ingested
  - 11,714 facility candidates extracted and geocoded
  - 152 assets through the full verification gate
proof:
  - Tested Python package with CLI and FastAPI review interface
  - Alembic migration chain and fresh-database verification
  - Central guards protecting human-reviewed geometry
  - Git-based operating rules for agent planning, testing, and rollback
artifact:
  label: Applied AI data platform
  detail: A Python and PostGIS system for extracting, resolving, reviewing, and maintaining public-company facility data.
caseStudy:
  question: Can scattered facility disclosures be converted into a trustworthy asset-level database?
  data: SEC 10-K filings, facility descriptions, geocoding providers, public authority registries, and human review evidence.
  method: Parse filings, use LLMs for structured extraction, geocode through a provider waterfall, match authority records, enforce review guards, and record provenance at every stage.
  signal: The difficult product is not extraction alone—it is preserving evidence, resolving ambiguity, and preventing automated stages from overwriting reviewed truth.
  why: It demonstrates applied AI inside a controlled data pipeline rather than AI as a standalone interface.
featured: true
featuredRank: 3
---

## What it does

Item2 extracts the physical facilities disclosed in public-company filings and turns them into a versioned asset graph. A candidate begins with filing evidence, passes through structured LLM extraction and a multi-provider geocoding waterfall, can be matched against authority registries, and remains subject to human review before it becomes trusted data.

## Why it matters

Facility information is scattered across prose, exhibits, registries, addresses, and inconsistent naming. Extraction is only the first step. A useful product must preserve where each fact came from, distinguish approximate from precise locations, prevent automated repairs from overwriting reviewed truth, and show what changed between filings.

## Architecture and controls

- SEC access goes through one rate-limited client with caching and fail-fast behavior.
- LLM output becomes structured candidate data rather than final truth.
- Geocoding providers form an explicit waterfall with recorded provenance.
- Authority matches can add evidence, but location conflicts veto unsafe updates.
- Central database guards protect human-reviewed geometry.
- Alembic migrations rebuild the database from an empty state and are tested for model drift.
- Git records the implementation history, while project rules require plans, tests, and rollback paths for non-trivial agent work.

## What I am learning

AI can accelerate extraction, code generation, debugging, and research, but the durable product is the surrounding evidence system: schemas, provenance, review states, guards, tests, and a clear boundary between machine suggestion and human decision.

## Where to see it

Nothing opens from this page. Item2 is a private build: the repository and the review interface are not public. Email me and I will walk through it.
