# Shiv Shakti Bricks & Block (શિવશક્તિ બ્રિક્સ & બ્લોક)

## What This Is

A high-converting, mobile-first promotional website and direct order-inquiry portal for **Shiv Shakti Bricks & Block**, a brick manufacturing plant located on Rah - Dhanera Highway, Tharad, Banaskantha (Gujarat). It enables home builders, contractors, and farmers across North Gujarat to inspect brick varieties, estimate wholesale costs, and place instant delivery orders via WhatsApp and direct calling.

## Core Value

Empower local builders and contractors in Banaskantha to transparently calculate brick requirements and order directly from the manufacturer with zero friction via WhatsApp and phone.

## Requirements

### Validated

- ✓ **CORE-01**: Single-page mobile-responsive web storefront in Gujarati & English — v1.0
- ✓ **CORE-02**: Visiting card integration with direct phone calling for Gautambhai (Office: 97371 17981), Ashokbhai (63538 13958), and Prajapati (95746 03511) — v1.0
- ✓ **CORE-03**: Interactive wholesale price & bulk quantity estimator with WhatsApp order dispatch — v1.0
- ✓ **CORE-04**: Manufacturing location, Google Maps route button, and physical plant details on Rah-Dhanera Highway — v1.0
- ✓ **CORE-05**: Cloud deployment on Vercel with clean URL support — v1.0

### Active

- [ ] **ENH-01**: Multi-language toggle (Gujarati / Hindi / English) for broader contractor accessibility
- [ ] **ENH-02**: Expanded technical product catalog for Hydraulic Cement Bricks (all sizes), Red Kiln Bricks (Avval & Doyam), Concrete Solid Blocks, and Interlocking Paver Tiles with compressive strength & dimensions
- [ ] **ENH-03**: High-resolution photo gallery showcasing hydraulic manufacturing press, sun curing yard, and stockyard stacks
- [ ] **ENH-04**: Advanced logistics calculator with tractor/truck load estimation and distance-based delivery notes
- [ ] **ENH-05**: Local customer testimonials and builder trust badges (lab-tested strength, low water absorption)
- [ ] **ENH-06**: LocalBusiness JSON-LD schema markup & OpenGraph social sharing meta tags for WhatsApp previews

### Out of Scope

- **Online Payment Gateway (Razorpay/Stripe)** — Cash on delivery (COD) and direct UPI/bank transfer upon site dispatch are standard for construction logistics in this region; online card gateways add unwanted transaction fees.
- **Full Backend Database / Auth System** — Unnecessary server complexity and maintenance overhead; WhatsApp order messaging and static Vercel hosting deliver 100% uptime with zero hosting costs.

## Context

- **Business Name**: શિવશક્તિ બ્રિક્સ & બ્લોક (Shivshakti Bricks & Block)
- **Key Products**: સિમેન્ટ, રેતી, કપચી અને હાઇડ્રોલિક પ્રેશરથી બનાવેલ તમામ સાઈઝની ઈંટો તથા લાલ ઈંટો.
- **Factory Location**: Rah - Dhanera Highway, Beside Hanuman Dairy, Rah, Taluka Tharad, Dist. Banaskantha - 385310.
- **Primary Order Channel**: WhatsApp direct messaging & phone calling to key partners.
- **Target Audience**: Home builders, commercial contractors, and agricultural construction in Tharad, Dhanera, Vav, Deesa, Sanchor, and Banaskantha.

## Constraints

- **Hosting**: Vercel Static Hosting (zero server cost, instant global CDN delivery).
- **Language**: Primary Gujarati with English and Hindi availability.
- **Mobile First**: 90%+ target users access via Android smartphones on mobile networks.
- **Asset Size**: Optimized compressed images for fast loading on 4G rural mobile connections.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Static HTML5/CSS3/Vanilla JS | Maximum load speed, zero framework bloat, instant Vercel deploys | ✓ Good |
| Direct WhatsApp Integration | Local contractors prefer WhatsApp over web forms or account logins | ✓ Good |
| Bilingual Gujarati & English | Matches local trade preferences while maintaining professional credibility | ✓ Good |
| Vercel Deployment | Fast, free, reliable HTTPS hosting with automated previews | ✓ Good |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-11-28 after GSD initialization*
