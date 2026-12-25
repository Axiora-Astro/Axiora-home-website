<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Owners and managers of small businesses and startups who have a spreadsheet and no data background. They arrive from a search, a shared report or a social post, and want to know quickly whether this gives them an answer they can use.

## Product Purpose
The site for Axiora, a desktop app (Windows, macOS) that turns one Excel or CSV file into a finished report: dashboard, summary and recommendations. The site explains it, creates accounts, shows plans and usage, and handles the desktop app's browser login. Success is a visitor who understands the report within seconds and creates an account.

## Positioning
A finished report, not a conversation. One spreadsheet in; a dashboard, summary, recommendations and follow-up answers out, without prompts or formulas.

## Operating Context
Static Astro site on axiora.software. Supabase and the Axiora backend serve sign-in, plans and usage from the browser. The desktop app sends users to `/?desktop_login=true&desktop_callback=...`; that flow must keep working from the homepage.

## Capabilities and Constraints
- The app reads CSV and Excel. It exports PDF, PowerPoint and `.axr`.
- Dashboard questions: suggested (1 to 20), typed, or imported from Word. Each ticked question becomes a chart.
- What leaves the computer: the file itself stays. For AI features the engine sends column names, totals, up to 5 common values per column, and up to 5 sample rows, plus the user's questions and query results, through Axiora's server to an AI provider. Never claim that nothing is sent, that the app works offline, or that results are always identical.
- There is no public download yet; the download page says so. There is no mailing-list endpoint.
- Plans come live from the backend: 7-day free trial, Pro, Business (coming soon).

## Brand Commitments
- Same identity as the desktop app: see `axiora-desktop-app/DESIGN.md`. Ultramarine #1918FA, Readex Pro, square blocks with one quarter-round corner, the fluted blue panel.
- Name: Axiora. Tagline: "Data Analysis Made Simple".

## Evidence on Hand
- The awards and Goia below are true, but the founder removed them from the site. Do not add them back unasked.
- First place, Delta Tech Summit, graduation projects (photo).
- First place, Creativa hackathon, EGP 25,000 (photo).
- Customer: Goia (logo).
- No user numbers, ratings, testimonials or benchmarks. Do not invent any.

## Product Principles
1. Show the report itself before describing it.
2. Every number on the page comes from a named sample file.
3. Say plainly what is sent and what isn't.
4. No button leads nowhere.
