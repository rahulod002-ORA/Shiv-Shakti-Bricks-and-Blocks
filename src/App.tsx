import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  ArrowUpRight,
  Calculator,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  MapPin,
  Package,
  Phone,
  Star,
  Tractor,
  Truck,
  Users,
  ZoomIn,
} from 'lucide-react';
import { AnimatedBackground } from '@/components/motion-primitives/animated-background';
import { AnimatedGroup } from '@/components/motion-primitives/animated-group';
import { AnimatedNumber } from '@/components/motion-primitives/animated-number';
import { BorderTrail } from '@/components/motion-primitives/border-trail';
import { InView } from '@/components/motion-primitives/in-view';
import {
  MorphingDialog,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogDescription,
  MorphingDialogImage,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from '@/components/motion-primitives/morphing-dialog';
import { ScrollProgress } from '@/components/motion-primitives/scroll-progress';
import { SlidingNumber } from '@/components/motion-primitives/sliding-number';
import { TextEffect } from '@/components/motion-primitives/text-effect';
import { TransitionPanel } from '@/components/motion-primitives/transition-panel';
import { Footer } from '@/components/Footer';
import {
  buildOrderInquiryUrl,
  buildProductInquiryUrl,
  DISPLAY_PHONE,
  GALLERY_ITEMS,
  imgSrc,
  Lang,
  MAPS_URL,
  OFFICE_PHONE,
  ProductItem,
  ProductKey,
  PRODUCTS,
  ProductTabKey,
  TESTIMONIALS,
  UI_COPY,
} from '@/data/catalog';

const PRICE_SPRING = { stiffness: 260, damping: 26, mass: 0.4 };
const TAP_SPRING = { type: 'spring' as const, stiffness: 450, damping: 30 };

type SectionId = 'products' | 'calculator' | 'gallery' | 'reviews' | 'location';

function WhatsAppIcon({ className = 'w-[18px] h-[18px]' }: { className?: string }) {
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

function ProductCard({
  product,
  lang,
  onSelectCalc,
}: {
  product: ProductItem;
  lang: Lang;
  onSelectCalc: (key: ProductKey) => void;
}) {
  const t = UI_COPY[lang];
  const itemCopy = product.copy[lang];
  const unitLabel = product.categoryGroup === 'cement' ? t.bagPerText : t.unitPerText;
  const waHref = buildProductInquiryUrl(product, lang);

  return (
    <article className='hover-card-lift flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white'>
      <div className='relative h-[175px] overflow-hidden bg-slate-200 sm:h-[205px]'>
        <img
          src={imgSrc(product.imgBase, 480, 75)}
          srcSet={`${imgSrc(product.imgBase, 480, 75)} 480w, ${imgSrc(product.imgBase, 800, 80)} 800w`}
          sizes='(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 380px'
          alt={itemCopy.alt}
          width={480}
          height={315}
          loading='lazy'
          decoding='async'
          className='card-zoom-img h-full w-full object-cover transition-transform duration-300'
        />
        <span
          className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-xs font-extrabold ${product.badgeColorClass}`}
        >
          {itemCopy.badge}
        </span>
      </div>

      <div className='flex flex-1 flex-col p-4 sm:p-5'>
        <h3 className='mb-1.5 text-lg font-extrabold text-slate-900 sm:text-xl'>
          {itemCopy.title}
        </h3>
        <p className='mb-3 text-sm leading-relaxed text-slate-600'>{itemCopy.desc}</p>

        <table className='mb-3.5 w-full border-collapse border-t border-slate-200 text-xs sm:text-sm'>
          <tbody>
            {product.specs.map((row) => (
              <tr key={row.labelKey + row.valKey} className='border-b border-slate-200'>
                <td className='py-1.5 pr-2 font-semibold text-slate-600'>
                  {t.specs[row.labelKey]}
                </td>
                <td className='py-1.5 text-right font-bold text-slate-900 tabular-nums'>
                  {t.specs[row.valKey]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className='mt-auto flex items-center justify-between gap-2 border-t border-slate-200 pt-3'>
          <div className={`text-lg font-extrabold tabular-nums sm:text-xl ${product.priceColorClass}`}>
            ₹{product.rateDisplay}{' '}
            <span className='text-xs font-semibold text-slate-600'>{unitLabel}</span>
          </div>

          <div className='flex items-center gap-2'>
            <motion.a
              whileTap={{ scale: 0.94 }}
              transition={TAP_SPRING}
              href={waHref}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`WhatsApp inquiry for ${itemCopy.shortName}`}
              className='inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-emerald-300 bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
            >
              <WhatsAppIcon />
            </motion.a>
            <motion.button
              whileTap={{ scale: 0.96 }}
              transition={TAP_SPRING}
              type='button'
              onClick={() => onSelectCalc(product.key)}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-4 text-sm font-bold ${product.btnColorClass}`}
            >
              {t.orderBtn}
            </motion.button>
          </div>
        </div>
      </div>
    </article>
  );
}

function CategorySection({
  category,
  lang,
  onSelectCalc,
}: {
  category: 'bricks' | 'cement';
  lang: Lang;
  onSelectCalc: (key: ProductKey) => void;
}) {
  const t = UI_COPY[lang];
  const items = PRODUCTS.filter((p) => p.categoryGroup === category);
  const isCement = category === 'cement';

  return (
    <div className='mb-8 last:mb-0'>
      <div
        className={`mb-4 flex flex-col items-start justify-between gap-2.5 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:p-5 ${
          isCement
            ? 'border-sky-200 bg-gradient-to-r from-sky-50 to-white'
            : 'border-red-200 bg-gradient-to-r from-red-50 to-white'
        }`}
      >
        <div className='flex items-center gap-3'>
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
              isCement
                ? 'border-sky-200 bg-sky-50 text-sky-700'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
            aria-hidden='true'
          >
            {isCement ? (
              <Package className='h-5 w-5' />
            ) : (
              <svg width='22' height='22' viewBox='0 0 32 32' fill='none'>
                <rect x='2' y='4' width='28' height='7' rx='1.5' fill='#B91C1C' />
                <rect x='2' y='14' width='13' height='7' rx='1.5' fill='#B91C1C' />
                <rect x='17' y='14' width='13' height='7' rx='1.5' fill='#FBBF24' />
                <rect x='2' y='24' width='28' height='7' rx='1.5' fill='#B91C1C' />
              </svg>
            )}
          </div>
          <div>
            <h3 className='text-base font-extrabold text-slate-900 sm:text-lg'>
              {isCement ? t.cat2Title : t.cat1Title}
            </h3>
            <p className='text-xs text-slate-600 sm:text-sm'>
              {isCement ? t.cat2Desc : t.cat1Desc}
            </p>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${
            isCement
              ? 'border-sky-200 bg-sky-50 text-sky-800'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {isCement ? t.cat2Tag : t.cat1Tag}
        </span>
      </div>

      <InView
        once
        variants={{
          hidden: { opacity: 0, y: 14 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        viewOptions={{ once: true, margin: '0px 0px -30px 0px' }}
      >
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {items.map((item) => (
            <ProductCard
              key={item.key}
              product={item}
              lang={lang}
              onSelectCalc={onSelectCalc}
            />
          ))}
        </div>
      </InView>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('shiv_shakti_lang');
      if (saved === 'gu' || saved === 'hi' || saved === 'en') return saved;
    } catch {
      // ignore storage failure
    }
    return 'gu';
  });

  const [activeTab, setActiveTab] = useState<ProductTabKey>('all');
  const [selectedProductKey, setSelectedProductKey] = useState<ProductKey>('std_brick');
  const [qtyInput, setQtyInput] = useState<string>('3000');
  const [siteLocation, setSiteLocation] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('products');

  const qtyFieldRef = useRef<HTMLInputElement>(null);
  const t = UI_COPY[lang];

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.key === selectedProductKey) ?? PRODUCTS[0],
    [selectedProductKey]
  );

  const numericQty = useMemo(() => {
    const parsed = parseInt(qtyInput, 10);
    return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
  }, [qtyInput]);

  const estimatedTotal = useMemo(
    () => Math.max(0, Math.round(selectedProduct.rate * numericQty)),
    [selectedProduct.rate, numericQty]
  );

  const trolleyTrips = numericQty === 0 ? 0 : Math.max(1, Math.ceil(numericQty / selectedProduct.tractorCap));
  const truckTrips = numericQty === 0 ? 0 : Math.max(1, Math.ceil(numericQty / selectedProduct.truckCap));
  const useTruck = numericQty > selectedProduct.truckThreshold;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    try {
      localStorage.setItem('shiv_shakti_lang', lang);
    } catch {
      // ignore storage failure
    }
  }, [lang, t.pageTitle]);

  useEffect(() => {
    const sectionIds: SectionId[] = ['products', 'calculator', 'gallery', 'reviews', 'location'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectProductInCalc = (nextKey: ProductKey, shouldScroll = false) => {
    const prevFleet = selectedProduct.fleetType;
    const nextItem = PRODUCTS.find((p) => p.key === nextKey) ?? PRODUCTS[0];
    setSelectedProductKey(nextKey);
    if (nextItem.fleetType !== prevFleet) {
      setQtyInput(String(nextItem.defaultQty));
    }
    if (shouldScroll) {
      document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQtyChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    setQtyInput(cleaned);
  };

  const handleSendOrder = () => {
    if (numericQty <= 0) {
      alert(t.invalidQtyMsg);
      qtyFieldRef.current?.focus();
      return;
    }
    const url = buildOrderInquiryUrl({
      product: selectedProduct,
      qty: numericQty,
      site: siteLocation.trim() || 'Rah / Tharad Area',
      total: estimatedTotal,
      lang,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyAddress = () => {
    const text = t.locPlantFull;
    const markCopied = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        markCopied();
      });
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

  const tabIndex = activeTab === 'all' ? 0 : activeTab === 'bricks' ? 1 : 2;
  const activeUnitLabel =
    selectedProduct.fleetType === 'cement'
      ? t.unitCement
      : selectedProduct.fleetType === 'block'
        ? t.unitBlock
        : t.unitBrick;

  const qtyFieldLabel =
    selectedProduct.fleetType === 'cement'
      ? t.lblQtyCement
      : selectedProduct.fleetType === 'block'
        ? t.lblQtyBlock
        : t.lblQtyBrick;

  const matchedPresetId = selectedProduct.presets.includes(numericQty) ? String(numericQty) : '';

  const tractorNoteText =
    selectedProduct.fleetType === 'cement'
      ? t.fleetNoteCementTractor
      : selectedProduct.fleetType === 'block'
        ? t.fleetNoteBlockTractor
        : t.fleetNoteBrickTractor;

  const truckNoteText =
    selectedProduct.fleetType === 'cement'
      ? t.fleetNoteCementTruck
      : selectedProduct.fleetType === 'block'
        ? t.fleetNoteBlockTruck
        : t.fleetNoteBrickTruck;

  const mobileNavItems: Array<{ id: SectionId; label: string; isCalc?: boolean }> = [
    { id: 'products', label: t.mNavProducts },
    { id: 'calculator', label: t.mNavCalc, isCalc: true },
    { id: 'gallery', label: t.mNavGallery },
    { id: 'reviews', label: t.mNavReviews },
    { id: 'location', label: t.mNavLocation },
  ];

  return (
    <MotionConfig reducedMotion='user'>
      <div className='min-h-screen bg-[#FAFAFA] text-slate-900'>
        {/* Top Auspicious Bar */}
        <div className='flex flex-wrap justify-center gap-3.5 bg-[#78350F] px-3 py-1.5 text-center text-xs font-bold tracking-wide text-amber-100 sm:gap-6 sm:text-sm'>
          <span>॥ શ્રી ગણેશાય નમઃ ॥</span>
          <span>॥ શ્રી કુળદેવી માતાય નમઃ ॥</span>
        </div>

        {/* Sticky Mobile-First Header with ScrollProgress */}
        <header className='sticky top-0 z-40 border-b border-red-100 bg-white/95 shadow-sm backdrop-blur-md'>
          <div className='mx-auto flex max-w-[1240px] items-center justify-between gap-2 px-3 py-2 sm:px-5 sm:py-2.5'>
            <a href='#' className='flex min-w-0 flex-1 items-center gap-2.5'>
              <motion.div
                whileTap={{ scale: 0.94 }}
                transition={TAP_SPRING}
                className='flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-700 to-red-900 shadow-sm sm:h-11 sm:w-11'
              >
                <BrandLogoSvg />
              </motion.div>
              <div className='min-w-0'>
                <h1 className='text-[0.95rem] font-extrabold leading-tight text-red-700 sm:text-xl'>
                  {t.brandTitle}
                </h1>
                <span className='mt-0.5 block text-[0.7rem] font-bold tracking-wide text-slate-600 sm:text-xs'>
                  {t.brandSub}
                </span>
              </div>
            </a>

            <div className='flex shrink-0 items-center gap-2.5'>
              <nav className='hidden lg:block' aria-label='Primary navigation'>
                <ul className='flex items-center gap-5 text-sm font-bold text-slate-800'>
                  <li>
                    <a href='#products' className='transition-colors hover:text-red-700'>
                      {t.navProducts}
                    </a>
                  </li>
                  <li>
                    <a href='#calculator' className='transition-colors hover:text-red-700'>
                      {t.navCalc}
                    </a>
                  </li>
                  <li>
                    <a href='#gallery' className='transition-colors hover:text-red-700'>
                      {t.navGallery}
                    </a>
                  </li>
                  <li>
                    <a href='#reviews' className='transition-colors hover:text-red-700'>
                      {t.navReviews}
                    </a>
                  </li>
                  <li>
                    <a href='#contacts' className='transition-colors hover:text-red-700'>
                      {t.navContacts}
                    </a>
                  </li>
                  <li>
                    <a href='#location' className='transition-colors hover:text-red-700'>
                      {t.navLocation}
                    </a>
                  </li>
                </ul>
              </nav>

              {/* Language Switcher with Motion-Primitives AnimatedBackground */}
              <div
                className='inline-flex items-center gap-0.5 rounded-full border border-slate-200 bg-slate-50 p-0.5'
                role='group'
                aria-label='Language selector'
              >
                <AnimatedBackground
                  defaultValue={lang}
                  className='rounded-full bg-red-700 shadow-xs'
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.3 }}
                  onValueChange={(val) => {
                    if (val === 'gu' || val === 'hi' || val === 'en') setLang(val);
                  }}
                >
                  {[
                    { id: 'gu', label: 'ગુજ', aria: 'Change language to Gujarati' },
                    { id: 'hi', label: 'हिंदी', aria: 'Change language to Hindi' },
                    { id: 'en', label: 'EN', aria: 'Change language to English' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type='button'
                      data-id={item.id}
                      aria-label={item.aria}
                      aria-pressed={lang === item.id}
                      className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full px-2.5 text-xs font-bold sm:px-3.5 sm:text-sm ${
                        lang === item.id ? 'text-white' : 'text-slate-600'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </AnimatedBackground>
              </div>

              <motion.a
                whileTap={{ scale: 0.96 }}
                transition={TAP_SPRING}
                href='#calculator'
                className='hidden min-h-[44px] items-center rounded-full bg-red-700 px-5 text-sm font-bold text-white shadow-sm hover:bg-red-800 md:inline-flex'
              >
                {t.navOrderBtn}
              </motion.a>
            </div>
          </div>

          {/* Mobile & Tablet Horizontal Quick-Jump Strip with Scroll-Spy Active Pill */}
          <nav
            className='no-scrollbar flex items-center gap-2 overflow-x-auto border-t border-slate-100 px-3 py-1.5 lg:hidden'
            aria-label='Mobile quick navigation'
          >
            {mobileNavItems.map((navItem) => {
              const isActive = activeSection === navItem.id;
              return (
                <a
                  key={navItem.id}
                  href={`#${navItem.id}`}
                  onClick={() => setActiveSection(navItem.id)}
                  className={`relative inline-flex min-h-[44px] shrink-0 items-center rounded-full border px-3.5 text-xs font-bold ${
                    isActive
                      ? 'border-slate-900 text-white'
                      : navItem.isCalc
                        ? 'border-red-200 bg-red-50 text-red-900'
                        : 'border-slate-200 bg-slate-100 text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId='activeMobileSectionPill'
                      transition={{ type: 'spring', bounce: 0.16, duration: 0.3 }}
                      className='pointer-events-none absolute inset-0 rounded-full bg-slate-900'
                    />
                  )}
                  <span className='relative z-10'>{navItem.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Motion-Primitives ScrollProgress hairline */}
          <ScrollProgress className='absolute bottom-0 bg-gradient-to-r from-red-600 via-red-700 to-amber-500' />
        </header>

        <main>
          {/* Hero Section with TextEffect + AnimatedGroup Choreography */}
          <section className='border-b border-slate-200 bg-[radial-gradient(circle_at_top_left,#FFF7ED_0%,#FFFFFF_65%,#FEF2F2_100%)] px-4 py-5 sm:px-6 sm:py-10 lg:py-14'>
            <div className='mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-5 lg:grid-cols-[1.2fr_0.85fr] lg:items-center lg:gap-10'>
              <div>
                <h2 className='mb-3 text-[1.45rem] font-extrabold leading-snug text-slate-900 sm:text-3xl lg:text-4xl'>
                  <TextEffect
                    key={lang}
                    as='span'
                    per='word'
                    preset='fade-in-blur'
                    speedReveal={1.5}
                    className='inline'
                  >
                    {t.heroHeadingLead}
                  </TextEffect>
                  <motion.span
                    key={`brand-${lang}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className='mt-1 block text-red-700'
                  >
                    {t.brandTitle}
                  </motion.span>
                </h2>

                <AnimatedGroup preset='blur-slide' staggerChildren={0.055}>
                  <div>
                    <motion.a
                      whileTap={{ scale: 0.98 }}
                      transition={TAP_SPRING}
                      href={MAPS_URL}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='mb-3.5 inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-900 hover:bg-red-100 sm:text-sm'
                    >
                      <MapPin className='h-4 w-4 shrink-0' />
                      <span>{t.heroLocChip}</span>
                      <ArrowUpRight className='ml-auto h-4 w-4 shrink-0' />
                    </motion.a>
                  </div>

                  <p className='mb-3.5 rounded-xl border-[1.5px] border-red-300 bg-red-50 px-4 py-3 text-sm font-bold leading-relaxed text-red-900 sm:text-base'>
                    {t.heroQuote}
                  </p>

                  <p className='mb-4 text-sm leading-relaxed text-slate-600 sm:text-base'>
                    {t.heroLead}
                  </p>

                  <div className='flex flex-col gap-2.5 sm:flex-row sm:flex-wrap'>
                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      transition={TAP_SPRING}
                      href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.heroWaGreeting)}`}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-green-700 px-5 text-sm font-bold text-white shadow-sm hover:bg-green-800 sm:w-auto sm:text-base'
                    >
                      <WhatsAppIcon />
                      <span>{t.heroWhatsApp}</span>
                    </motion.a>
                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      transition={TAP_SPRING}
                      href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                      className='inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-red-700 px-5 text-sm font-bold text-white shadow-sm hover:bg-red-800 sm:w-auto sm:text-base'
                    >
                      <Phone className='h-4 w-4' />
                      <span>{t.heroCall}</span>
                    </motion.a>
                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      transition={TAP_SPRING}
                      href='#calculator'
                      className='inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-red-300 bg-white px-5 text-sm font-bold text-red-900 hover:bg-red-50 sm:w-auto sm:text-base'
                    >
                      <Calculator className='h-4 w-4' />
                      <span>{t.heroCalcBtn}</span>
                    </motion.a>
                  </div>
                </AnimatedGroup>
              </div>

              {/* Contacts Card (Flattened rows with staggered entrance) */}
              <div
                id='contacts'
                className='rounded-2xl border-[1.5px] border-red-300 bg-white p-4 shadow-md sm:p-6'
              >
                <div className='mb-2 border-b-[1.5px] border-red-100 pb-2.5'>
                  <h3 className='text-lg font-extrabold text-red-700 sm:text-xl'>{t.cardTitle}</h3>
                  <p className='text-xs text-slate-600 sm:text-sm'>{t.cardSub}</p>
                </div>

                <AnimatedGroup preset='slide' staggerChildren={0.05}>
                  {t.partners.map((partner) => (
                    <div
                      key={partner.name}
                      className='flex items-center justify-between gap-2.5 border-b border-slate-200 py-3 last:border-b-0 last:pb-0.5'
                    >
                      <div className='min-w-0'>
                        <div className='text-sm font-bold text-slate-900 sm:text-base'>
                          {partner.name}
                        </div>
                        <span
                          className={`mt-1 inline-block rounded px-2 py-0.5 text-[0.72rem] font-extrabold ${partner.tagClass}`}
                        >
                          {partner.tag}
                        </span>
                      </div>
                      <motion.a
                        whileTap={{ scale: 0.95 }}
                        transition={TAP_SPRING}
                        href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                        aria-label={`Call ${partner.name} ${DISPLAY_PHONE}`}
                        className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold whitespace-nowrap text-white tabular-nums sm:text-sm ${partner.btnClass}`}
                      >
                        <Phone className='h-3.5 w-3.5' />
                        <span>{DISPLAY_PHONE}</span>
                      </motion.a>
                    </div>
                  ))}
                </AnimatedGroup>
              </div>
            </div>
          </section>

          {/* Products Catalog with AnimatedBackground Tabs & TransitionPanel */}
          <section id='products' className='mx-auto max-w-[1240px] px-4 py-9 sm:px-6 sm:py-14'>
            <div className='mx-auto mb-6 max-w-2xl text-center'>
              <h2 className='text-2xl font-extrabold text-slate-900 sm:text-3xl'>
                {t.prodTitle}
              </h2>
              <p className='mt-1.5 text-sm text-slate-600 sm:text-base'>{t.prodSub}</p>
            </div>

            <div
              className='no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1'
              role='tablist'
              aria-label='Product categories'
            >
              <AnimatedBackground
                defaultValue={activeTab}
                className='rounded-full bg-slate-900'
                transition={{ type: 'spring', bounce: 0.16, duration: 0.32 }}
                onValueChange={(val) => {
                  if (val === 'all' || val === 'bricks' || val === 'cement') {
                    setActiveTab(val);
                  }
                }}
              >
                {[
                  { id: 'all', label: t.tabAll },
                  { id: 'bricks', label: t.tabBricks },
                  { id: 'cement', label: t.tabCement },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type='button'
                    role='tab'
                    data-id={tab.id}
                    aria-selected={activeTab === tab.id}
                    className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border px-4 text-xs font-bold whitespace-nowrap sm:text-sm ${
                      activeTab === tab.id
                        ? 'border-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </AnimatedBackground>
            </div>

            <TransitionPanel
              activeIndex={tabIndex}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              variants={{
                enter: { opacity: 0, y: 10 },
                center: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -10 },
              }}
            >
              {[
                <div key='panel-all'>
                  <CategorySection
                    category='bricks'
                    lang={lang}
                    onSelectCalc={(k) => handleSelectProductInCalc(k, true)}
                  />
                  <CategorySection
                    category='cement'
                    lang={lang}
                    onSelectCalc={(k) => handleSelectProductInCalc(k, true)}
                  />
                </div>,
                <CategorySection
                  key='panel-bricks'
                  category='bricks'
                  lang={lang}
                  onSelectCalc={(k) => handleSelectProductInCalc(k, true)}
                />,
                <CategorySection
                  key='panel-cement'
                  category='cement'
                  lang={lang}
                  onSelectCalc={(k) => handleSelectProductInCalc(k, true)}
                />,
              ]}
            </TransitionPanel>
          </section>

          {/* Price & Fleet Calculator (SlidingNumber, AnimatedNumber, BorderTrail) */}
          <section
            id='calculator'
            className='border-y border-slate-200 bg-white px-4 py-9 sm:px-6 sm:py-14'
          >
            <div className='mx-auto max-w-[1240px]'>
              <div className='mx-auto mb-6 max-w-2xl text-center'>
                <h2 className='text-2xl font-extrabold text-slate-900 sm:text-3xl'>
                  {t.calcTitle}
                </h2>
                <p className='mt-1.5 text-sm text-slate-600 sm:text-base'>{t.calcSub}</p>
              </div>

              <div className='grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-9'>
                <div>
                  <div className='mb-4'>
                    <label
                      htmlFor='brickType'
                      className='mb-1.5 block text-sm font-bold text-slate-900'
                    >
                      {t.lblBrickType}
                    </label>
                    <select
                      id='brickType'
                      value={selectedProductKey}
                      onChange={(e) => handleSelectProductInCalc(e.target.value as ProductKey)}
                      className='min-h-[48px] w-full rounded-xl border-[1.5px] border-slate-300 bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 focus:border-red-700 focus:outline-none'
                    >
                      <optgroup label={t.optGroupBricks}>
                        {PRODUCTS.filter((p) => p.categoryGroup === 'bricks').map((p) => (
                          <option key={p.key} value={p.key}>
                            {p.copy[lang].shortName} (₹{p.rate})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={t.optGroupCement}>
                        {PRODUCTS.filter((p) => p.categoryGroup === 'cement').map((p) => (
                          <option key={p.key} value={p.key}>
                            {p.copy[lang].shortName} (₹{p.rate})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div className='mb-4'>
                    <div className='mb-1.5 flex items-center justify-between gap-2'>
                      <AnimatePresence mode='popLayout' initial={false}>
                        <motion.label
                          key={`${lang}-${selectedProduct.fleetType}`}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          htmlFor='brickQty'
                          className='text-sm font-bold text-slate-900'
                        >
                          {qtyFieldLabel}
                        </motion.label>
                      </AnimatePresence>
                      <span
                        className='inline-flex items-center rounded-full bg-slate-900 px-3 py-0.5 text-sm font-extrabold text-red-300 tabular-nums lg:hidden'
                        aria-live='polite'
                      >
                        ₹
                        <AnimatedNumber value={estimatedTotal} springOptions={PRICE_SPRING} />
                      </span>
                    </div>
                    <input
                      ref={qtyFieldRef}
                      id='brickQty'
                      type='number'
                      min={0}
                      step={selectedProduct.step}
                      inputMode='numeric'
                      pattern='[0-9]*'
                      value={qtyInput}
                      onChange={(e) => handleQtyChange(e.target.value)}
                      onKeyDown={(e) => {
                        if (['-', 'e', 'E', '+'].includes(e.key)) e.preventDefault();
                      }}
                      className='min-h-[48px] w-full rounded-xl border-[1.5px] border-slate-300 bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 focus:border-red-700 focus:outline-none'
                    />

                    {/* Preset Chips with Motion-Primitives AnimatedBackground */}
                    <div className='mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4'>
                      <AnimatedBackground
                        defaultValue={matchedPresetId}
                        className='rounded-lg bg-red-700'
                        transition={{ type: 'spring', bounce: 0.16, duration: 0.28 }}
                        onValueChange={(val) => {
                          if (val) setQtyInput(val);
                        }}
                      >
                        {selectedProduct.presets.map((presetVal) => {
                          const id = String(presetVal);
                          const active = matchedPresetId === id;
                          return (
                            <button
                              key={id}
                              type='button'
                              data-id={id}
                              className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg border text-sm font-bold tabular-nums ${
                                active
                                  ? 'border-red-700 text-white'
                                  : 'border-slate-300 bg-white text-slate-900'
                              }`}
                            >
                              {presetVal.toLocaleString('en-IN')}
                            </button>
                          );
                        })}
                      </AnimatedBackground>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor='siteLocation'
                      className='mb-1.5 block text-sm font-bold text-slate-900'
                    >
                      {t.lblLoc}
                    </label>
                    <input
                      id='siteLocation'
                      type='text'
                      value={siteLocation}
                      onChange={(e) => setSiteLocation(e.target.value)}
                      placeholder={t.locPlaceholder}
                      className='min-h-[48px] w-full rounded-xl border-[1.5px] border-slate-300 bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:border-red-700 focus:outline-none'
                    />
                  </div>
                </div>

                {/* Summary Card */}
                <div className='rounded-2xl bg-slate-900 p-6 text-center text-white shadow-md sm:p-8'>
                  <div className='text-sm text-slate-200'>{t.calcEst}</div>
                  <div
                    id='totalAmount'
                    className='my-2 flex items-center justify-center text-4xl font-extrabold text-red-300 tabular-nums sm:text-5xl'
                  >
                    ₹
                    <AnimatedNumber value={estimatedTotal} springOptions={PRICE_SPRING} />
                  </div>
                  <div className='mb-2.5 flex items-center justify-center gap-1.5 text-sm font-bold text-amber-200 tabular-nums'>
                    <span>{t.summaryBrickLabel}</span>
                    <SlidingNumber value={numericQty} />
                    <AnimatePresence mode='popLayout' initial={false}>
                      <motion.span
                        key={`${lang}-${activeUnitLabel}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                      >
                        {activeUnitLabel}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className='mb-4 text-xs text-slate-300'>{t.calcNote}</p>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    transition={TAP_SPRING}
                    type='button'
                    onClick={handleSendOrder}
                    className='inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-green-700 px-5 text-sm font-bold text-white shadow-sm hover:bg-green-800 sm:text-base'
                  >
                    <WhatsAppIcon />
                    <span>{t.calcSendBtn}</span>
                  </motion.button>
                </div>
              </div>

              {/* Fleet Logistics (Flattened top-divider container, BorderTrail on recommended card) */}
              <div className='mt-6 border-t border-slate-200 pt-5'>
                <div className='mb-3 flex items-center gap-2 text-base font-extrabold text-slate-900'>
                  <Truck className='h-5 w-5 text-red-700' />
                  <span>{t.fleetHeader}</span>
                </div>

                <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                  {/* Tractor / Pickup Card */}
                  <motion.div
                    layout='position'
                    animate={{ scale: !useTruck ? 1 : 0.99 }}
                    transition={{ duration: 0.2 }}
                    className={`relative overflow-hidden rounded-xl border-[1.5px] p-4 ${
                      !useTruck
                        ? 'border-emerald-700 bg-emerald-50/70'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    {!useTruck && (
                      <BorderTrail
                        size={72}
                        className='bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-500'
                      />
                    )}
                    <div className='mb-1 flex items-center justify-between gap-2'>
                      <span className='inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900'>
                        <Tractor className='h-4 w-4' />
                        <span>
                          {selectedProduct.fleetType === 'cement'
                            ? t.fleetTractorCement
                            : t.fleetTractorBrick}
                        </span>
                      </span>
                      <AnimatePresence mode='popLayout' initial={false}>
                        <motion.span
                          key={!useTruck ? 'rec' : 'small'}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.16 }}
                          data-testid='tractor-badge'
                          className={`rounded-full px-2.5 py-0.5 text-[0.72rem] font-extrabold ${
                            !useTruck
                              ? 'bg-emerald-800 text-white'
                              : 'bg-slate-200 text-slate-800'
                          }`}
                        >
                          {!useTruck ? t.badgeTractorRec : t.badgeSmallLoad}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <div className='flex items-baseline gap-1.5 text-xl font-extrabold text-red-700 tabular-nums'>
                      <SlidingNumber value={trolleyTrips} />
                      <span>{trolleyTrips === 1 ? t.tripWord : t.tripsWord}</span>
                    </div>
                    <p className='mt-1 text-xs leading-relaxed text-slate-600'>{tractorNoteText}</p>
                  </motion.div>

                  {/* Heavy Truck Card */}
                  <motion.div
                    layout='position'
                    animate={{ scale: useTruck ? 1 : 0.99 }}
                    transition={{ duration: 0.2 }}
                    className={`relative overflow-hidden rounded-xl border-[1.5px] p-4 ${
                      useTruck
                        ? 'border-emerald-700 bg-emerald-50/70'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    {useTruck && (
                      <BorderTrail
                        size={72}
                        className='bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-500'
                      />
                    )}
                    <div className='mb-1 flex items-center justify-between gap-2'>
                      <span className='inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900'>
                        <Truck className='h-4 w-4' />
                        <span>{t.fleetTruck}</span>
                      </span>
                      <AnimatePresence mode='popLayout' initial={false}>
                        <motion.span
                          key={useTruck ? 'rec' : 'bulk'}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.16 }}
                          data-testid='truck-badge'
                          className={`rounded-full px-2.5 py-0.5 text-[0.72rem] font-extrabold ${
                            useTruck
                              ? 'bg-emerald-800 text-white'
                              : 'bg-slate-200 text-slate-800'
                          }`}
                        >
                          {useTruck ? t.badgeTractorRec : t.badgeTruckRec}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <div className='flex items-baseline gap-1.5 text-xl font-extrabold text-red-700 tabular-nums'>
                      <SlidingNumber value={truckTrips} />
                      <span>{truckTrips === 1 ? t.tripWord : t.tripsWord}</span>
                    </div>
                    <p className='mt-1 text-xs leading-relaxed text-slate-600'>{truckNoteText}</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section with Motion-Primitives MorphingDialog */}
          <section
            id='gallery'
            className='border-b border-slate-200 bg-slate-50 px-4 py-9 sm:px-6 sm:py-14'
          >
            <div className='mx-auto max-w-[1240px]'>
              <div className='mx-auto mb-6 max-w-2xl text-center'>
                <h2 className='text-2xl font-extrabold text-slate-900 sm:text-3xl'>
                  {t.galTitle}
                </h2>
                <p className='mt-1.5 text-sm text-slate-600 sm:text-base'>{t.galSub}</p>
                <p className='mt-2 text-xs font-bold text-red-700 sm:hidden' aria-hidden='true'>
                  {t.galSwipeHint}
                </p>
              </div>

              <InView
                once
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                viewOptions={{ once: true, margin: '0px 0px -30px 0px' }}
              >
                <div className='flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible lg:grid-cols-3'>
                  {GALLERY_ITEMS.map((item) => {
                    const gCopy = item.copy[lang];
                    return (
                      <MorphingDialog
                        key={item.id}
                        transition={{ type: 'spring', bounce: 0.08, duration: 0.32 }}
                      >
                        <MorphingDialogTrigger
                          ariaLabel={`${gCopy.title} - ${t.zoomLabel}`}
                          className='hover-card-lift flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white active:scale-[0.985] sm:w-auto'
                        >
                          <div className='relative h-[185px] w-full overflow-hidden bg-slate-200 sm:h-[210px]'>
                            <MorphingDialogImage
                              src={imgSrc(item.imgBase, 480, 75)}
                              srcSet={`${imgSrc(item.imgBase, 480, 75)} 480w, ${imgSrc(item.imgBase, 800, 80)} 800w`}
                              sizes='(max-width: 639px) 82vw, (max-width: 1023px) 46vw, 380px'
                              alt={gCopy.title}
                              width={480}
                              height={315}
                              className='card-zoom-img h-full w-full object-cover transition-transform duration-300'
                            />
                            <span className='absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-2.5 py-1 text-[0.72rem] font-bold text-white'>
                              <ZoomIn className='h-3.5 w-3.5' />
                              <span>{t.zoomLabel}</span>
                            </span>
                          </div>
                          <div className='p-4'>
                            <MorphingDialogTitle>
                              <h3 className='mb-1 text-base font-extrabold text-slate-900 sm:text-lg'>
                                {gCopy.title}
                              </h3>
                            </MorphingDialogTitle>
                            <p className='text-xs leading-relaxed text-slate-600 sm:text-sm'>
                              {gCopy.desc}
                            </p>
                          </div>
                        </MorphingDialogTrigger>

                        <MorphingDialogContainer>
                          <MorphingDialogContent className='relative w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-2xl'>
                            <div className='h-[240px] w-full bg-slate-950 sm:h-[380px]'>
                              <MorphingDialogImage
                                src={imgSrc(item.imgBase, 960, 82)}
                                alt={gCopy.title}
                                width={960}
                                height={540}
                                className='h-full w-full object-cover'
                              />
                            </div>
                            <div className='flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6'>
                              <div>
                                <MorphingDialogTitle>
                                  <h3 className='mb-1 text-lg font-extrabold text-slate-900 sm:text-xl'>
                                    {gCopy.title}
                                  </h3>
                                </MorphingDialogTitle>
                                <MorphingDialogDescription
                                  disableLayoutAnimation
                                  variants={{
                                    initial: { opacity: 0, y: 8 },
                                    animate: { opacity: 1, y: 0 },
                                    exit: { opacity: 0, y: 8 },
                                  }}
                                >
                                  <p className='text-sm text-slate-600'>{gCopy.desc}</p>
                                </MorphingDialogDescription>
                              </div>
                              <motion.a
                                whileTap={{ scale: 0.96 }}
                                transition={TAP_SPRING}
                                href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.lightboxWaMsg)}`}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-green-700 px-5 text-sm font-bold text-white hover:bg-green-800'
                              >
                                <WhatsAppIcon />
                                <span>{t.lightboxWaText}</span>
                              </motion.a>
                            </div>
                            <MorphingDialogClose className='inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-red-700' />
                          </MorphingDialogContent>
                        </MorphingDialogContainer>
                      </MorphingDialog>
                    );
                  })}
                </div>
              </InView>
            </div>
          </section>

          {/* Testimonials Section with InView Entrance */}
          <section id='reviews' className='border-b border-slate-200 bg-white px-4 py-9 sm:px-6 sm:py-14'>
            <div className='mx-auto max-w-[1240px]'>
              <div className='mx-auto mb-6 max-w-2xl text-center'>
                <h2 className='text-2xl font-extrabold text-slate-900 sm:text-3xl'>
                  {t.testiTitle}
                </h2>
                <p className='mt-1.5 text-sm text-slate-600 sm:text-base'>{t.testiSub}</p>
                <p className='mt-2 text-xs font-bold text-red-700 sm:hidden' aria-hidden='true'>
                  {t.testiSwipeHint}
                </p>
              </div>

              <InView
                once
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                viewOptions={{ once: true, margin: '0px 0px -40px 0px' }}
              >
                <div className='flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible lg:grid-cols-3'>
                  {TESTIMONIALS[lang].map((rev) => (
                    <article
                      key={rev.author}
                      className='hover-card-lift flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:w-auto sm:p-6'
                    >
                      <div>
                        <div className='mb-3 flex gap-0.5 text-amber-500' aria-label='5 out of 5 stars'>
                          {[0, 1, 2, 3, 4].map((idx) => (
                            <Star key={idx} className='h-4 w-4 fill-current' />
                          ))}
                        </div>
                        <p className='mb-4 text-sm italic leading-relaxed text-slate-700'>
                          {rev.text}
                        </p>
                      </div>

                      <div className='flex items-center gap-3 border-t border-slate-200 pt-3'>
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-base font-extrabold text-white ${rev.avatarClass}`}
                        >
                          {rev.initials}
                        </div>
                        <div>
                          <h3 className='text-sm font-extrabold text-slate-900 sm:text-base'>
                            {rev.author}
                          </h3>
                          <p className='text-xs text-slate-600'>{rev.role}</p>
                          <span className='mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-emerald-800'>
                            <CheckCircle2 className='h-3.5 w-3.5' />
                            <span>{t.testiVer}</span>
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </InView>
            </div>
          </section>

          {/* Location & Directions */}
          <section id='location' className='bg-gray-900 px-4 py-10 text-white sm:px-6 sm:py-14'>
            <InView
              once
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              viewOptions={{ once: true, margin: '0px 0px -40px 0px' }}
            >
              <div className='mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-7 md:grid-cols-2 md:gap-10'>
                <div>
                  <h2 className='mb-2.5 text-2xl font-extrabold text-red-300 sm:text-3xl'>
                    {t.locTitle}
                  </h2>
                  <p className='mb-5 text-sm text-slate-300 sm:text-base'>{t.locSub}</p>

                  <p className='mb-3 flex items-start gap-2.5 text-sm text-slate-100 sm:text-base'>
                    <MapPin className='mt-0.5 h-5 w-5 shrink-0 text-red-400' />
                    <span>
                      <strong>{t.locPlantTitle}</strong> {t.locPlantFull}
                    </span>
                  </p>
                  <p className='mb-3 flex items-start gap-2.5 text-sm text-slate-100 sm:text-base'>
                    <Phone className='mt-0.5 h-5 w-5 shrink-0 text-red-400' />
                    <span>
                      <strong>{t.locOfficeTitle}</strong>{' '}
                      <a
                        href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                        className='font-bold text-red-300 underline underline-offset-4'
                      >
                        {t.locOfficeVal}
                      </a>
                    </span>
                  </p>
                  <p className='mb-4 flex items-start gap-2.5 text-sm text-slate-100 sm:text-base'>
                    <Users className='mt-0.5 h-5 w-5 shrink-0 text-red-400' />
                    <span>
                      <strong>{t.locPartnersTitle}</strong> {t.locPartnersVal}
                    </span>
                  </p>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    transition={TAP_SPRING}
                    type='button'
                    onClick={handleCopyAddress}
                    className='inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 text-sm font-bold text-slate-100 hover:bg-slate-700 sm:w-auto'
                  >
                    <AnimatePresence mode='wait' initial={false}>
                      <motion.span
                        key={copied ? 'check' : 'copy'}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.14 }}
                        className='inline-flex items-center gap-2'
                      >
                        {copied ? (
                          <Check className='h-4 w-4 text-emerald-400' />
                        ) : (
                          <Copy className='h-4 w-4' />
                        )}
                        <span>{copied ? t.copiedText : t.copyBtnText}</span>
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                </div>

                <div className='rounded-2xl border border-gray-700 bg-gray-800 p-6 text-center sm:p-8'>
                  <div
                    className='mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-red-400/40 bg-red-500/15 text-red-400'
                    aria-hidden='true'
                  >
                    <MapPin className='h-7 w-7' />
                  </div>
                  <h3 className='mb-1.5 text-xl font-extrabold text-red-300'>{t.mapBrandTitle}</h3>
                  <p className='mb-5 text-sm text-slate-200'>{t.mapText}</p>
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    transition={TAP_SPRING}
                    href={MAPS_URL}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-red-700 px-5 text-sm font-bold text-white hover:bg-red-800 sm:w-auto'
                  >
                    <Compass className='h-4 w-4' />
                    <span>{t.mapBtn}</span>
                  </motion.a>
                </div>
              </div>
            </InView>
          </section>
        </main>

        <Footer lang={lang} onSelectProduct={(k) => handleSelectProductInCalc(k, true)} />

        {/* Mobile Sticky Action Bar with Smooth Entrance & Tactile Feedback */}
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className='fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 px-2.5 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] shadow-[0_-4px_18px_rgba(15,23,42,0.12)] backdrop-blur-md lg:hidden'
          role='region'
          aria-label='Quick actions'
        >
          <motion.a
            whileTap={{ scale: 0.95 }}
            transition={TAP_SPRING}
            href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
            className='inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-700 px-2 text-xs font-bold whitespace-nowrap text-white'
          >
            <Phone className='h-4 w-4' />
            <span>{t.mobileCall}</span>
          </motion.a>
          <motion.a
            whileTap={{ scale: 0.95 }}
            transition={TAP_SPRING}
            href='#calculator'
            className='inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-2 text-xs font-bold whitespace-nowrap text-white'
          >
            <Calculator className='h-4 w-4' />
            <span>{t.mobileCalc}</span>
          </motion.a>
          <motion.a
            whileTap={{ scale: 0.95 }}
            transition={TAP_SPRING}
            href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.mobileWaMsg)}`}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-green-700 px-2 text-xs font-bold whitespace-nowrap text-white'
          >
            <WhatsAppIcon className='h-4 w-4' />
            <span>{t.mobileWa}</span>
          </motion.a>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
