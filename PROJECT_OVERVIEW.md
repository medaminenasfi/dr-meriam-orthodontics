# Project Overview

## Context
Dr. Meriam Nasfi Bahri is an orthodontist in Gabès, Tunisia. Her patients are children, teenagers and adults, and they speak French, Arabic or English.
The practice needed a professional online presence that:
- explains its treatments (children's and adult orthodontics, dentofacial orthopedics, clear aligners),
- builds trust (the doctor's background, the clinic, visual results),
- turns visits into appointment requests on the channel patients already use: **WhatsApp**,
- works well on phones, where most local traffic comes from.

## Solution
A fast single-page application in Angular 19, deployed as static files:
- **Three languages** loaded at runtime from JSON, with a true right-to-left layout for Arabic.
- **Appointment flow** with validation suited to Tunisian phone numbers. A request goes by email when EmailJS is configured, or is handed to WhatsApp as a pre-filled message. The interface says honestly which of the two happened.
- **No backend to run or pay for.** Hosting is static and free.

## Scope of this iteration (portfolio completion)
Starting from an audit of the existing site:
- fixed 8 bugs, including a form that said "request sent" when nothing had been sent, route titles being overwritten, a flash of untranslated text, and a one-day date-validation error
- accessibility work: an automated WCAG 2.1 A/AA scan with zero serious violations, keyboard and focus management, contrast fixes
- lazy-loaded routes, a 404 page, SEO metadata per route, and a sitemap covering every page
- 38 unit tests and 84 end-to-end checks, where there had been no tests at all
- a **portfolio demo build** in which every contact action is simulated and labelled, so the public demo never contacts the real clinic

## Users and main journeys
1. *A parent on a phone*: reads about children's orthodontics, then requests an appointment and sends it on WhatsApp.
2. *An adult considering aligners*: compares before/after examples and reads the FAQ, then calls the clinic.
3. *An Arabic-speaking patient*: switches to Arabic. The whole layout mirrors (RTL) and the choice is remembered.

## Known content limitations (owner decisions pending)
- The "before/after" pairs on the results page are **illustrative images, not real patient cases**. On a medical site they should be replaced with consented cases, or labelled. The demo build labels them.
- The first gallery photo is captioned "reception area" but shows the doctor in a treatment room.
- Email delivery is not configured (no EmailJS account). The WhatsApp hand-off is the active channel.
