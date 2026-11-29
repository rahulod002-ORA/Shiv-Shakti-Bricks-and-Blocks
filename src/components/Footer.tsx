import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUp,
  Building2,
  Check,
  Clock,
  Compass,
  Copy,
  Layers,
  MapPin,
  Package,
  Phone,
  Share2,
  Truck,
  Users,
} from 'lucide-react';
import {
  DISPLAY_PHONE,
  getIstPlantStatus,
  Lang,
  MAPS_URL,
  OFFICE_PHONE,
  ProductKey,
  UI_COPY,
} from '@/data/catalog';
import { BrandLogoMark } from '@/components/BrandLogo';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const TAP_TRANSITION = { duration: 0.14, ease: EASE_OUT };

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
      <path d='M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z' />
    </svg>
  );
}

interface FooterProps {
  lang: Lang;
  onSelectProduct?: (key: ProductKey) => void;
  isPlantOpen?: boolean;
}

export function Footer({ lang, onSelectProduct, isPlantOpen }: FooterProps) {
  const t = UI_COPY[lang];
  const [shared, setShared] = useState(false);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const plantOpenNow = isPlantOpen ?? getIstPlantStatus().isOpen;

  const handleCopyAddress = () => {
    const text = t.locPlantFull;
    const markCopied = () => {
      setCopiedAddr(true);
      setTimeout(() => setCopiedAddr(false), 2000);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(markCopied);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      markCopied();
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.pageTitle,
          text: t.heroLead,
          url: 'https://shiv-shakti-bricks.vercel.app',
        });
      } catch {
        // User dismissed native share sheet
      }
    } else {
      try {
        await navigator.clipboard.writeText('https://shiv-shakti-bricks.vercel.app');
        setShared(true);
        setTimeout(() => setShared(false), 2500);
      } catch {
        // Clipboard unavailable
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const brickProducts: { key: ProductKey; label: string; size: string }[] = [
    {
      key: 'std_brick',
      label:
        lang === 'gu'
          ? 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ'
          : lang === 'hi'
            ? 'स्टैंडर्ड सीमेंट ईंट'
            : 'Standard concrete brick',
      size: '9" × 4" × 3"',
    },
    {
      key: 'heavy_brick',
      label:
        lang === 'gu'
          ? 'હેવી કોંક્રિટ ઈંટ'
          : lang === 'hi'
            ? 'हैवी कंक्रीट ईंट'
            : 'Heavy concrete brick',
      size: '9" × 4.5" × 3"',
    },
    {
      key: 'block_6',
      label:
        lang === 'gu'
          ? '6 ઇંચ સોલિડ બ્લોક'
          : lang === 'hi'
            ? '6 इंच सॉलिड ब्लॉक'
            : '6-inch solid block',
      size: '12" × 6" × 8"',
    },
    {
      key: 'block_8',
      label:
        lang === 'gu'
          ? '8 ઇંચ હેવી બ્લોક'
          : lang === 'hi'
            ? '8 इंच हैवी ब्लॉक'
            : '8-inch heavy block',
      size: '12" × 8" × 8"',
    },
  ];

  const cementProducts: { key: ProductKey; label: string }[] = [
    {
      key: 'cement_opc',
      label:
        lang === 'gu'
          ? 'OPC 53 ગ્રેડ સિમેન્ટ (50 kg)'
          : lang === 'hi'
            ? 'OPC 53 ग्रेड सीमेंट (50 kg)'
            : 'OPC 53 Grade cement (50 kg)',
    },
    {
      key: 'cement_ppc',
      label:
        lang === 'gu'
          ? 'PPC વેધર-શિલ્ડ સિમેન્ટ (50 kg)'
          : lang === 'hi'
            ? 'PPC वेदर-शील्ड सीमेंट (50 kg)'
            : 'PPC plaster cement (50 kg)',
    },
  ];

  const fleetHighlights = [
    lang === 'gu'
      ? 'ટ્રેક્ટર - ટ્રોલી સાઈટ ડિલિવરી'
      : lang === 'hi'
        ? 'ट्रैक्टर - ट्रॉली साइट डिलीवरी'
        : 'Tractor-trolley site dispatch',
    lang === 'gu'
      ? 'મોટો ટ્રક / ડમ્પર બલ્ક સપ્લાય'
      : lang === 'hi'
        ? 'बड़ा ट्रक / डंपर थोक सप्लाई'
        : 'Heavy truck bulk transport',
  ];

  const quickLinks: { href: string; label: string }[] = [
    { href: '#products', label: t.navProducts },
    { href: '#calculator', label: t.navCalc },
    { href: '#gallery', label: t.navGallery },
    { href: '#reviews', label: t.navReviews },
    { href: '#contacts', label: t.cardTitle },
  ];

  const deliveryTowns =
    lang === 'gu'
      ? ['રાહ', 'થરાદ', 'ધાનેરા', 'વાવ', 'લાખણી', 'સાંચોર', 'ભાભર', 'દિયોદર']
      : lang === 'hi'
        ? ['राह', 'थराद', 'धानेरा', 'वाव', 'लाखणी', 'सांचोर', 'भाभर', 'दियोदर']
        : ['Rah', 'Tharad', 'Dhanera', 'Vav', 'Lakhani', 'Sanchor', 'Bhabhar', 'Deodar'];

  const bulkWaMsg =
    lang === 'gu'
      ? 'નમસ્તે શિવશક્તિ બ્રિક્સ, મારે જથ્થાબંધ ઈંટો અને સિમેન્ટના ભાવ જાણવા છે.'
      : lang === 'hi'
        ? 'नमस्ते शिवशक्ति ब्रिक्स, मुझे थोक ईंटों और सीमेंट के रेट जानने हैं।'
        : 'Hello Shivshakti Bricks, I would like bulk quotes for bricks and cement.';

  return (
    <footer
      id='location'
      role='contentinfo'
      className='border-t border-[#F4F5F6]/14 bg-[#151719] pt-12 pb-24 text-[#D4D7DC] sm:pt-16 lg:pb-12'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Unified Location & Direct Dispatch Panel */}
        <div className='grid grid-cols-1 gap-8 rounded-[16px] border border-[#F4F5F6]/14 bg-[#1C1F22] p-6 sm:p-8 lg:grid-cols-[1.25fr_0.85fr] lg:gap-10'>
          <div>
            <h2 className='section-display-type text-[#F4F5F6]'>{t.locTitle}</h2>
            <p className='mt-3 max-w-2xl text-base leading-relaxed text-[#D4D7DC]'>
              {t.bulkCtaSub}
            </p>

            <dl className='mt-6 space-y-4 text-base text-[#F4F5F6]'>
              <div className='flex items-start gap-3'>
                <MapPin className='mt-1 h-4 w-4 shrink-0 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
                <div>
                  <dt className='text-sm font-semibold text-[#B0B5BE]'>{t.locPlantTitle}</dt>
                  <dd className='mt-0.5 text-base font-medium text-[#F4F5F6]'>{t.locPlantFull}</dd>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <Phone className='mt-1 h-4 w-4 shrink-0 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
                <div>
                  <dt className='text-sm font-semibold text-[#B0B5BE]'>{t.locOfficeTitle}</dt>
                  <dd className='mt-0.5'>
                    <a
                      href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                      className='text-base font-semibold text-[#F4F5F6] underline decoration-[#F4F5F6]/40 underline-offset-4 surface-transition hover:text-white hover:decoration-white tabular-nums'
                    >
                      {t.locOfficeVal}
                    </a>
                  </dd>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <Users className='mt-1 h-4 w-4 shrink-0 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
                <div>
                  <dt className='text-sm font-semibold text-[#B0B5BE]'>{t.locPartnersTitle}</dt>
                  <dd className='mt-0.5 text-base font-medium text-[#D4D7DC]'>{t.locPartnersVal}</dd>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <Clock className='mt-1 h-4 w-4 shrink-0 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
                <div>
                  <dt className='text-sm font-semibold text-[#B0B5BE]'>{t.footerHoursTitle}</dt>
                  <dd className='mt-0.5 flex flex-wrap items-center gap-2 text-base font-medium text-[#D4D7DC]'>
                    <span>{t.footerHoursVal}</span>
                    <span className='inline-flex items-center gap-1.5 rounded-[6px] border border-[#F4F5F6]/14 bg-[#262A2E] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#F4F5F6]'>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          plantOpenNow ? 'bg-emerald-400' : 'bg-[#B0B5BE]'
                        }`}
                        aria-hidden='true'
                      />
                      <span>{plantOpenNow ? t.statusOpenNow : t.statusClosedNow}</span>
                    </span>
                  </dd>
                </div>
              </div>
            </dl>

            <div className='mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
              <motion.a
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                className='inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[#F4F5F6] px-6 text-base font-semibold text-[#151719] surface-transition hover:bg-white sm:w-auto'
              >
                <Phone className='h-4 w-4 shrink-0' strokeWidth={1.5} aria-hidden='true' />
                <span>{t.bulkCtaBtn}</span>
              </motion.a>

              <motion.a
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(bulkWaMsg)}`}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] border border-[#F4F5F6]/18 bg-[#262A2E] px-5 text-base font-semibold text-[#F4F5F6] surface-transition hover:bg-[#32373C] sm:w-auto'
              >
                <WhatsAppIcon />
                <span>WhatsApp</span>
              </motion.a>

              <motion.button
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                type='button'
                onClick={handleCopyAddress}
                className='inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-[#F4F5F6]/18 bg-[#262A2E] px-5 text-base font-semibold text-[#F4F5F6] surface-transition hover:bg-[#32373C] sm:w-auto'
              >
                <AnimatePresence mode='wait' initial={false}>
                  <motion.span
                    key={copiedAddr ? 'check' : 'copy'}
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -2 }}
                    transition={TAP_TRANSITION}
                    className='inline-flex items-center gap-2'
                  >
                    {copiedAddr ? (
                      <Check className='h-4 w-4 text-emerald-400' strokeWidth={1.5} aria-hidden='true' />
                    ) : (
                      <Copy className='h-4 w-4 text-[#D4D7DC]' strokeWidth={1.5} aria-hidden='true' />
                    )}
                    <span>{copiedAddr ? t.copiedText : t.copyBtnText}</span>
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Right Map Yard Column */}
          <div className='flex flex-col justify-between border-t border-[#F4F5F6]/14 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10'>
            <div>
              <h3 className='flex items-center gap-2 text-xl font-bold text-[#F4F5F6]'>
                <MapPin className='h-4 w-4 shrink-0 text-[#D4D7DC]' strokeWidth={1.5} aria-hidden='true' />
                <span>{t.brandTitle}</span>
              </h3>
              <p className='mt-2 text-base leading-relaxed text-[#D4D7DC]'>{t.locPlantFull}</p>
            </div>

            <motion.a
              whileTap={{ scale: 0.98 }}
              transition={TAP_TRANSITION}
              href={MAPS_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] border border-[#F4F5F6]/18 bg-[#262A2E] px-5 text-base font-semibold text-[#F4F5F6] surface-transition hover:bg-[#32373C]'
            >
              <Compass className='h-4 w-4 text-[#D4D7DC]' strokeWidth={1.5} aria-hidden='true' />
              <span>{t.mapBtn}</span>
            </motion.a>
          </div>
        </div>

        {/* Lower Footer Navigation Columns */}
        <div className='mt-12 grid grid-cols-1 gap-8 border-t border-[#F4F5F6]/14 pt-10 sm:grid-cols-2 lg:grid-cols-12'>
          {/* Brand Summary */}
          <div className='lg:col-span-4'>
            <div className='flex items-center gap-3'>
              <BrandLogoMark className='h-12 w-12 shrink-0' />
              <div>
                <h3 className='text-xl font-bold leading-tight text-[#F4F5F6]'>
                  {t.brandTitle}
                </h3>
                <span className='mt-1 block text-sm font-medium text-[#D4D7DC]'>
                  {t.footerTagline}
                </span>
              </div>
            </div>

            <p className='mt-4 text-base leading-relaxed text-[#D4D7DC]'>{t.footerAbout}</p>

            <div className='mt-5 flex flex-wrap items-center gap-2'>
              <motion.a
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.mobileWaMsg)}`}
                target='_blank'
                rel='noopener noreferrer'
                aria-label='WhatsApp'
                className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-[8px] border border-[#F4F5F6]/14 bg-[#1C1F22] text-[#D4D7DC] surface-transition hover:bg-[#262A2E] hover:text-[#F4F5F6]'
              >
                <WhatsAppIcon />
              </motion.a>

              <motion.a
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                aria-label={`Call ${DISPLAY_PHONE}`}
                className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-[8px] border border-[#F4F5F6]/14 bg-[#1C1F22] text-[#D4D7DC] surface-transition hover:bg-[#262A2E] hover:text-[#F4F5F6]'
              >
                <Phone className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
              </motion.a>

              <motion.a
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                href={MAPS_URL}
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Google Maps'
                className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-[8px] border border-[#F4F5F6]/14 bg-[#1C1F22] text-[#D4D7DC] surface-transition hover:bg-[#262A2E] hover:text-[#F4F5F6]'
              >
                <Compass className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
              </motion.a>

              <motion.button
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                type='button'
                onClick={handleShare}
                className='inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[8px] border border-[#F4F5F6]/14 bg-[#1C1F22] px-4 text-sm font-semibold text-[#F4F5F6] surface-transition hover:bg-[#262A2E]'
                aria-label={t.shareLabel}
              >
                {shared ? (
                  <Check className='h-4 w-4 text-emerald-400' strokeWidth={1.5} aria-hidden='true' />
                ) : (
                  <Share2 className='h-4 w-4 text-[#D4D7DC]' strokeWidth={1.5} aria-hidden='true' />
                )}
                <span>{shared ? t.shareCopied : t.shareLabel}</span>
              </motion.button>
            </div>
          </div>

          {/* Column 2: Bricks & Blocks */}
          <div className='lg:col-span-3'>
            <h3 className='mb-3 flex items-center gap-2 text-lg font-bold text-[#F4F5F6]'>
              <Building2 className='h-4 w-4 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
              <span>{t.footerColProducts}</span>
            </h3>

            <ul className='space-y-1 text-base'>
              {brickProducts.map((prod) => (
                <li key={prod.key}>
                  <a
                    href='#calculator'
                    onClick={() => onSelectProduct?.(prod.key)}
                    className='flex min-h-11 flex-col justify-center rounded-[8px] px-2 py-1.5 text-[#D4D7DC] surface-transition hover:bg-[#1C1F22] hover:text-[#F4F5F6]'
                  >
                    <span className='font-semibold text-[#F4F5F6]'>{prod.label}</span>
                    <span className='font-mono text-sm text-[#B0B5BE] tabular-nums'>{prod.size}</span>
                  </a>
                </li>
              ))}
              <li className='pt-2'>
                <span className='inline-flex items-center gap-2 rounded-[6px] border border-[#F4F5F6]/14 bg-[#1C1F22] px-3 py-1.5 font-mono text-sm font-medium text-[#D4D7DC]'>
                  <Layers className='h-4 w-4 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
                  <span>{t.hydCompactionBadge}</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Cement & Fleet */}
          <div className='lg:col-span-3'>
            <h3 className='mb-3 flex items-center gap-2 text-lg font-bold text-[#F4F5F6]'>
              <Package className='h-4 w-4 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
              <span>{t.footerColCement}</span>
            </h3>

            <ul className='space-y-1 text-base'>
              {cementProducts.map((item) => (
                <li key={item.key}>
                  <a
                    href='#calculator'
                    onClick={() => onSelectProduct?.(item.key)}
                    className='flex min-h-11 items-center rounded-[8px] px-2 py-1.5 font-semibold text-[#F4F5F6] surface-transition hover:bg-[#1C1F22]'
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {fleetHighlights.map((text) => (
                <li key={text} className='flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-[#D4D7DC]'>
                  <Truck className='h-4 w-4 shrink-0 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Navigation */}
          <div className='lg:col-span-2'>
            <h3 className='mb-3 flex items-center gap-2 text-lg font-bold text-[#F4F5F6]'>
              <Truck className='h-4 w-4 text-[#B0B5BE]' strokeWidth={1.5} aria-hidden='true' />
              <span>{t.footerColLinks}</span>
            </h3>

            <ul className='grid grid-cols-2 gap-1 text-base sm:grid-cols-1'>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className='flex min-h-11 items-center rounded-[8px] px-2 font-medium text-[#D4D7DC] surface-transition hover:bg-[#1C1F22] hover:text-[#F4F5F6]'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service Areas Strip */}
        <div className='mt-8 flex flex-wrap items-center gap-2 border-t border-[#F4F5F6]/14 pt-6'>
          <span className='mr-1 text-sm font-semibold text-[#D4D7DC]'>{t.footerDeliveryTitle}</span>
          {deliveryTowns.map((town) => (
            <span
              key={town}
              className='rounded-[6px] border border-[#F4F5F6]/14 bg-[#1C1F22] px-3 py-1 text-sm font-medium text-[#F4F5F6]'
            >
              {town}
            </span>
          ))}
        </div>

        {/* Copyright & Back to Top */}
        <div className='mt-6 flex flex-col items-center justify-between gap-4 border-t border-[#F4F5F6]/14 pt-6 text-sm text-[#B0B5BE] sm:flex-row'>
          <p className='text-center sm:text-left'>
            © {new Date().getFullYear()} {t.footerBrand} · {t.footerRights}
          </p>

          <motion.button
            whileTap={{ scale: 0.98 }}
            transition={TAP_TRANSITION}
            type='button'
            onClick={scrollToTop}
            className='inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[8px] border border-[#F4F5F6]/14 bg-[#1C1F22] px-4 text-sm font-semibold text-[#F4F5F6] surface-transition hover:bg-[#262A2E]'
            aria-label={t.footerBackToTop}
          >
            <ArrowUp className='h-4 w-4 text-[#D4D7DC]' strokeWidth={1.5} aria-hidden='true' />
            <span>{t.footerBackToTop}</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
