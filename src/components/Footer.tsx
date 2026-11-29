import { useState } from 'react';
import {
  ArrowUp,
  Clock,
  Compass,
  MapPin,
  Phone,
  Share2,
  Check,
  Building2,
  Package,
  Layers,
  Truck,
} from 'lucide-react';
import {
  DISPLAY_PHONE,
  Lang,
  MAPS_URL,
  OFFICE_PHONE,
  ProductKey,
  UI_COPY,
} from '@/data/catalog';

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
      <path d='M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z' />
    </svg>
  );
}

function BrandLogoSvg() {
  return (
    <svg width='24' height='24' viewBox='0 0 32 32' fill='none' aria-hidden='true'>
      <rect x='2' y='3' width='28' height='6.5' rx='1.5' fill='#FFFFFF' fillOpacity='0.95' />
      <rect x='2' y='12.5' width='12.5' height='6.5' rx='1.5' fill='#FFFFFF' fillOpacity='0.9' />
      <rect x='17.5' y='12.5' width='12.5' height='6.5' rx='1.5' fill='#FBBF24' />
      <rect x='2' y='22' width='28' height='6.5' rx='1.5' fill='#FFFFFF' fillOpacity='0.95' />
    </svg>
  );
}

interface FooterProps {
  lang: Lang;
  onSelectProduct?: (key: ProductKey) => void;
}

export function Footer({ lang, onSelectProduct }: FooterProps) {
  const t = UI_COPY[lang];
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.pageTitle,
          text: t.heroQuote,
          url: 'https://shiv-shakti-bricks.vercel.app',
        });
      } catch (err) {
        // User dismissed
      }
    } else {
      try {
        await navigator.clipboard.writeText('https://shiv-shakti-bricks.vercel.app');
        setShared(true);
        setTimeout(() => setShared(false), 2500);
      } catch (err) {
        // Fallback
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const productsList: { key: ProductKey; label: string; size: string }[] = [
    {
      key: 'std_brick',
      label: lang === 'gu' ? 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ' : lang === 'hi' ? 'स्टैंडर्ड सीमेंट ईंट' : 'Standard Concrete Brick',
      size: '9" x 4" x 3"',
    },
    {
      key: 'heavy_brick',
      label: lang === 'gu' ? 'હેવી કોંક્રિટ ઈંટ' : lang === 'hi' ? 'हैवी कंक्रीट ईंट' : 'Heavy Concrete Brick',
      size: '9" x 4.5" x 3"',
    },
    {
      key: 'block_6',
      label: lang === 'gu' ? '૬ ઇંચ સોલિડ બ્લોક' : lang === 'hi' ? '६ इंच सॉलिड ब्लॉक' : '6-Inch Solid Block',
      size: '12" x 6" x 8"',
    },
    {
      key: 'block_8',
      label: lang === 'gu' ? '૮ ઇંચ હેવી બ્લોક' : lang === 'hi' ? '८ इंच हैवी ब्लॉक' : '8-Inch Heavy Block',
      size: '12" x 8" x 8"',
    },
  ];

  const cementServices: { label: string; badge?: string }[] = [
    {
      label: lang === 'gu' ? 'ઓ.પી.સી. ૫૩ ગ્રેડ સિમેન્ટ (50 kg)' : lang === 'hi' ? 'ओ.पी.सी. 53 ग्रेड सीमेंट (50 kg)' : 'OPC 53 Grade Cement (50kg)',
      badge: 'OPC 53',
    },
    {
      label: lang === 'gu' ? 'પી.પી.સી. વેધર-પ્રૂફ સિમેન્ટ (50 kg)' : lang === 'hi' ? 'पी.पी.सी. वेदर-प्रूफ सीमेंट (50 kg)' : 'PPC Weather-Shield Cement (50kg)',
      badge: 'PPC',
    },
    {
      label: lang === 'gu' ? 'ટ્રેક્ટર - ટ્રોલી સાઈટ ટ્રાન્સપોર્ટ' : lang === 'hi' ? 'ट्रैक्टर - ट्रॉली साइट ट्रांसपोर्ट' : 'Tractor-Trolley Site Dispatch',
    },
    {
      label: lang === 'gu' ? 'મોટો ટ્રક / ડમ્પર બલ્ક ડિલિવરી' : lang === 'hi' ? 'भारी ट्रक / डंपर थोक डिलीवरी' : 'Heavy Truck Bulk Transport',
    },
    {
      label: lang === 'gu' ? 'ફેક્ટરી ડાયરેક્ટ હોલસેલ ભાવ' : lang === 'hi' ? 'कारखाना प्रत्यक्ष थोक भाव' : 'Factory Direct Wholesale Rates',
    },
  ];

  const quickLinks: { href: string; label: string }[] = [
    { href: '#products', label: t.navProducts },
    { href: '#calculator', label: t.navCalc },
    { href: '#gallery', label: t.navGallery },
    { href: '#reviews', label: t.navReviews },
    { href: '#location', label: t.navLocation },
  ];

  const deliveryTowns =
    lang === 'gu'
      ? ['રાહ', 'થરાદ', 'ધાનેરા', 'વાવ', 'લાખણી', 'સાંચોર', 'ભાભર', 'દિયોદર']
      : lang === 'hi'
      ? ['राह', 'थराद', 'धानेरा', 'वाव', 'लाखणी', 'सांचोर', 'भाभर', 'दियोदर']
      : ['Rah', 'Tharad', 'Dhanera', 'Vav', 'Lakhani', 'Sanchor', 'Bhabhar', 'Deodar'];

  return (
    <footer
      className='relative border-t border-slate-800 bg-[#0B0F19] text-slate-300 pt-12 pb-[calc(88px+env(safe-area-inset-bottom,0px))] lg:pb-8'
      role='contentinfo'
    >
      <div className='mx-auto max-w-[1240px] px-4 sm:px-6'>
        {/* Pre-footer: Bulk Materials CTA Callout Banner (builders9 style) */}
        <div className='relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-700/70 bg-gradient-to-br from-[#161D2B] via-[#121722] to-[#0D121B] p-6 sm:p-8 md:p-10 shadow-2xl'>
          <div
            className='pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl'
            aria-hidden='true'
          />
          <div
            className='pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-red-600/10 blur-3xl'
            aria-hidden='true'
          />

          <div className='relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6'>
            <div className='max-w-2xl'>
              <h2 className='text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight'>
                {t.bulkCtaTitle}
              </h2>
              <p className='mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed'>
                {t.bulkCtaSub}
              </p>
            </div>

            <div className='flex flex-wrap items-center gap-3 shrink-0'>
              <a
                href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                className='inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#FACC15] px-6 sm:px-7 py-3 text-sm sm:text-base font-extrabold text-slate-950 shadow-[0_6px_22px_rgba(250,204,21,0.3)] transition-all hover:bg-[#EAB308] hover:scale-[1.03] active:scale-[0.98]'
              >
                <Phone className='h-4 w-4 shrink-0 text-slate-950' />
                <span>{t.bulkCtaBtn}</span>
              </a>

              <a
                href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(
                  lang === 'gu'
                    ? 'નમસ્તે શિવશક્તિ બ્રિક્સ, મારે જથ્થાબંધ ઈંટો અને સિમેન્ટના ભાવ જાણવા છે.'
                    : lang === 'hi'
                    ? 'नमस्ते शिवशक्ति ब्रिक्स, मुझे थोक ईंटों और सीमेंट के रेट जानने हैं।'
                    : 'Hello Shivshakti Bricks, I would like bulk quotes for bricks and cement.'
                )}`}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-600 bg-slate-800/90 px-5 py-3 text-sm font-bold text-slate-100 transition hover:bg-slate-700 active:scale-[0.98]'
              >
                <WhatsAppIcon className='h-4 w-4 text-emerald-400' />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Multi-Column Main Footer */}
        <div className='mt-12 sm:mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12'>
          {/* Column 1: Brand & Contact Info (Span 4) */}
          <div className='lg:col-span-4 flex flex-col justify-between'>
            <div>
              <div className='flex items-center gap-3'>
                <div
                  className='flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-800 shadow-md ring-1 ring-white/20'
                  aria-hidden='true'
                >
                  <BrandLogoSvg />
                </div>
                <div>
                  <h3 className='font-sans font-extrabold text-lg text-white leading-tight tracking-wide'>
                    {t.brandTitle}
                  </h3>
                  <span className='block text-xs font-semibold text-amber-400 tracking-wider uppercase'>
                    {t.footerTagline}
                  </span>
                </div>
              </div>

              <p className='mt-4 text-sm text-slate-300 leading-relaxed'>
                {t.footerAbout}
              </p>

              {/* Contact Details List */}
              <div className='mt-5 space-y-2.5 text-xs sm:text-sm text-slate-300'>
                <p className='flex items-start gap-2.5'>
                  <Phone className='mt-0.5 h-4 w-4 shrink-0 text-red-400' />
                  <span>
                    <strong className='text-white'>{t.locOfficeTitle}</strong>{' '}
                    <a
                      href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                      className='text-amber-300 hover:underline font-bold'
                    >
                      +91 {DISPLAY_PHONE}
                    </a>
                  </span>
                </p>

                <p className='flex items-start gap-2.5'>
                  <MapPin className='mt-0.5 h-4 w-4 shrink-0 text-red-400' />
                  <span>
                    <strong className='text-white'>{t.locPlantTitle}</strong> {t.mapText}
                  </span>
                </p>

                <p className='flex items-start gap-2.5'>
                  <Clock className='mt-0.5 h-4 w-4 shrink-0 text-amber-400' />
                  <span>
                    <strong className='text-white'>{t.footerHoursTitle}:</strong> {t.footerHoursVal}
                  </span>
                </p>
              </div>
            </div>

            {/* Social & Action Buttons */}
            <div className='mt-6 flex flex-wrap items-center gap-2.5'>
              <a
                href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.mobileWaMsg)}`}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-emerald-400 transition hover:bg-emerald-600 hover:text-white'
                aria-label='WhatsApp'
              >
                <WhatsAppIcon className='h-4 w-4' />
              </a>

              <a
                href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-red-400 transition hover:bg-red-600 hover:text-white'
                aria-label='Call'
              >
                <Phone className='h-4 w-4' />
              </a>

              <a
                href={MAPS_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-sky-400 transition hover:bg-sky-600 hover:text-white'
                aria-label='Google Maps'
              >
                <Compass className='h-4 w-4' />
              </a>

              <button
                type='button'
                onClick={handleShare}
                className='inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/80 px-3 text-xs font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white'
                aria-label='Share Website'
              >
                {shared ? <Check className='h-3.5 w-3.5 text-emerald-400' /> : <Share2 className='h-3.5 w-3.5' />}
                <span>{shared ? (lang === 'gu' ? 'લિંક કોપી થઈ!' : 'Copied!') : (lang === 'gu' ? 'શેર કરો' : 'Share')}</span>
              </button>
            </div>
          </div>

          {/* Column 2: Popular Products (Span 3) */}
          <div className='lg:col-span-3'>
            <h4 className='text-xs font-bold uppercase tracking-widest text-amber-400 mb-4 flex items-center gap-1.5'>
              <Building2 className='h-3.5 w-3.5 text-amber-400' />
              <span>{t.footerColProducts}</span>
            </h4>

            <ul className='space-y-3 text-sm'>
              {productsList.map((prod) => (
                <li key={prod.key}>
                  <a
                    href='#calculator'
                    onClick={() => onSelectProduct?.(prod.key)}
                    className='group flex flex-col text-slate-300 hover:text-white transition-colors'
                  >
                    <span className='font-medium group-hover:text-amber-300 transition-colors'>
                      {prod.label}
                    </span>
                    <span className='text-xs text-slate-400'>{prod.size}</span>
                  </a>
                </li>
              ))}
              <li className='pt-1'>
                <span className='inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/60 px-2 py-1 text-xs text-slate-300'>
                  <Layers className='h-3 w-3 text-red-400' />
                  <span>M20 - M30 Hydraulic Compaction</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Cement & Logistics (Span 2) */}
          <div className='lg:col-span-2'>
            <h4 className='text-xs font-bold uppercase tracking-widest text-amber-400 mb-4 flex items-center gap-1.5'>
              <Package className='h-3.5 w-3.5 text-amber-400' />
              <span>{t.footerColCement}</span>
            </h4>

            <ul className='space-y-3 text-sm'>
              {cementServices.map((item, idx) => (
                <li key={idx}>
                  <a
                    href='#products'
                    className='group block text-slate-300 hover:text-white transition-colors'
                  >
                    <span className='group-hover:text-amber-300 transition-colors'>
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Links & Delivery Areas (Span 3) */}
          <div className='lg:col-span-3'>
            <h4 className='text-xs font-bold uppercase tracking-widest text-amber-400 mb-4 flex items-center gap-1.5'>
              <Truck className='h-3.5 w-3.5 text-amber-400' />
              <span>{t.footerColLinks}</span>
            </h4>

            <ul className='space-y-2 text-sm'>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className='text-slate-300 hover:text-amber-300 transition-colors'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className='mt-5 pt-4 border-t border-slate-800'>
              <span className='block text-xs font-bold text-slate-200 mb-2'>
                {t.footerDeliveryTitle}
              </span>
              <div className='flex flex-wrap gap-1.5'>
                {deliveryTowns.map((town) => (
                  <span
                    key={town}
                    className='rounded-md border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 text-[11px] text-slate-300 font-medium'
                  >
                    {town}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className='mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400'>
          <p className='text-center sm:text-left'>
            © {new Date().getFullYear()} <strong className='text-slate-200'>{t.footerBrand}</strong> • {t.footerRights}
          </p>

          <div className='flex items-center gap-4'>
            <span className='hidden md:inline-block text-slate-400'>
              {t.footerDesignedFor}
            </span>

            <button
              type='button'
              onClick={scrollToTop}
              className='inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition'
              aria-label={t.footerBackToTop}
            >
              <ArrowUp className='h-3.5 w-3.5 text-amber-400' />
              <span>{t.footerBackToTop}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
