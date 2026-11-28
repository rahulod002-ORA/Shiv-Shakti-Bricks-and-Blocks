# Requirements: Shiv Shakti Bricks & Block

**Defined:** 2026-11-28
**Core Value:** Empower local builders and contractors in Banaskantha to transparently calculate brick requirements and order directly from the manufacturer with zero friction via WhatsApp and phone.

## v1 Requirements

### Language & Localization
- [ ] **LANG-01**: User can switch between Gujarati (ગુજરાતી), Hindi (हिंदी), and English with a single tap in the navigation bar
- [ ] **LANG-02**: All product specifications, order buttons, and instructions dynamically update in the selected language

### Enhanced Product Catalog & Specifications
- [ ] **PROD-01**: Detailed technical cards for 4 primary categories:
  - Hydraulic Cement & Kapchi Bricks (all sizes)
  - Number 1 Red Clay Kiln Bricks (Avval)
  - Number 2 Red Clay Kiln Bricks (Doyam)
  - Concrete Solid Blocks & Interlocking Paver Blocks
- [ ] **PROD-02**: Compressive strength ratings (N/mm²), standard dimensions, water absorption rates, and ideal building use cases clearly displayed
- [ ] **PROD-03**: Quick "Order This Product" button on each card opening WhatsApp with that product pre-selected

### Visual Gallery & Factory Proof
- [ ] **GALL-01**: Photo gallery showcasing hydraulic pressure molding, outdoor sun curing, kiln firing, and tractor-trolley dispatch
- [ ] **GALL-02**: Responsive lightbox/modal allowing contractors to zoom in on brick finish and edge sharpness

### Advanced Logistics & Quantity Estimator
- [ ] **CALC-01**: Real-time calculator supporting both piece-count and room/wall dimension estimations (sq ft to brick count)
- [ ] **CALC-02**: Vehicle fleet breakdown showing estimated tractor-trolley loads (approx 2,500-3,000 bricks/trip) vs heavy truck loads (approx 5,000-7,000 bricks/trip)
- [ ] **CALC-03**: Instant WhatsApp quotation generator with pre-formatted message including brick type, quantity, estimated loads, and delivery town

### Social Proof, SEO & Sharing
- [ ] **TRUST-01**: Customer testimonials from local builders and contractors in Rah, Tharad, Dhanera, and Vav
- [ ] **SEO-01**: Structured LocalBusiness JSON-LD schema markup with geo-coordinates, telephone numbers, and operating hours
- [ ] **SEO-02**: OpenGraph (OG) image & metadata tags for rich link previews when shared on WhatsApp and Facebook

## v2 Requirements (Deferred)
- **ADMIN-01**: Google Sheets API integration to automatically log website order inquiries
- **TRACK-02**: SMS/WhatsApp automated dispatch notification for confirmed vehicle shipments

## Out of Scope
| Feature | Reason |
|---------|--------|
| Online Credit Card / Payment Gateway | Cash on delivery & direct UPI upon dispatch is standard practice in regional construction supply; avoids gateway fees |
| User Account Registration | Construction contractors require quick zero-friction ordering without password barriers |
| Mobile App (APK/iOS) | Responsive PWA/web application is faster to open from WhatsApp links with zero download requirement |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| LANG-01 | Phase 1: Localization & Modern UI | Pending |
| LANG-02 | Phase 1: Localization & Modern UI | Pending |
| PROD-01 | Phase 2: Technical Catalog & Gallery | Pending |
| PROD-02 | Phase 2: Technical Catalog & Gallery | Pending |
| PROD-03 | Phase 2: Technical Catalog & Gallery | Pending |
| GALL-01 | Phase 2: Technical Catalog & Gallery | Pending |
| GALL-02 | Phase 2: Technical Catalog & Gallery | Pending |
| CALC-01 | Phase 3: Logistics Estimator & Trust | Pending |
| CALC-02 | Phase 3: Logistics Estimator & Trust | Pending |
| CALC-03 | Phase 3: Logistics Estimator & Trust | Pending |
| TRUST-01 | Phase 3: Logistics Estimator & Trust | Pending |
| SEO-01 | Phase 4: SEO & Production Release | Pending |
| SEO-02 | Phase 4: SEO & Production Release | Pending |

**Coverage:**
- v1 requirements: 13 total
- Mapped to phases: 13
- Unmapped: 0 ✓

---
*Requirements defined: 2026-11-28*
