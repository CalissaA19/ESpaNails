# E Spa Nails — PRD

## Original Problem Statement
Build a luxury single-page website for **E Spa Nails** — Tucson neighborhood luxury nail spa.
Positioning: *"The trusted neighborhood luxury nail spa where every guest leaves feeling beautiful."*
Tagline: **Luxury Nails. Lasting Confidence.**

Brand:
- Champagne Gold #D9B56D · Soft Ivory #F8F4EF · Dusty Rose #D9A5A5 · Charcoal #1F1F1F · Warm White #FCFBF9
- Fonts: Playfair Display (headings) + Inter (body)

## User Choices (confirmed)
- Booking via contact form saved to DB + tel: phone link
- Real contact info: **(520) 908-8558** · **2955 W Valencia Rd #111, Tucson, AZ 85746**
- Gallery: curated luxury Unsplash images
- VIP & Exit Intent signups: stored in DB with admin view
- Email service: none yet (DB only)

## Architecture
- **Backend**: FastAPI + Motor/MongoDB. Endpoints:
  - `POST /api/bookings`, `POST /api/vip-signups` (public)
  - `GET /api/admin/bookings`, `/admin/vip-signups`, `/admin/stats` (X-Admin-Token header)
- **Frontend**: React + Tailwind + shadcn/ui + framer-motion-ready
  - Routes: `/` (Home), `/admin` (Admin dashboard)
  - Sections: Hero, SocialProof, About, Services, WhyUs, Testimonials, Gallery, BeforeAfter, SpecialOffer, VIPMembership, Booking, FAQ, FinalCTA, Footer + FloatingMobileCTA + ExitIntentPopup

## Implemented (2026-12-13)
- Full luxury landing page (14 sections) with Playfair Display + Inter, champagne gold accents on warm ivory base
- Booking contact form (saves to MongoDB)
- VIP Club signup form + Exit Intent popup (mouseleave + 25s fallback) — saves to MongoDB
- Admin dashboard at `/admin` (token: `espa-admin-2025`) — stats + bookings + vip tables, tab switching
- Before/After interactive slider, gallery with hover overlay, FAQ accordion, floating mobile CTA
- 14/14 backend tests + full Playwright e2e flow passed (100%)

## Test Credentials
- Admin token: `espa-admin-2025` → stored in `/app/backend/.env` as `ADMIN_TOKEN`

## Backlog / Next Up
- **P1** Replace stock gallery photos with real client work (upload flow)
- **P1** Connect Resend/SendGrid so VIP/exit intent signups auto-receive 10% off offer email/SMS
- **P2** Booking confirmation email + admin email notification on new booking
- **P2** Calendar integration (Vagaro / Google Booking) for real-time availability
- **P2** Per-technician booking ("Book with Tommy") leveraging review name-recognition
- **P3** Instagram feed embed in gallery
- **P3** Spanish translation toggle (Tucson market)
