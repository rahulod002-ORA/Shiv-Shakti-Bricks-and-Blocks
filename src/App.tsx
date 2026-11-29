import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  ArrowUpRight,
  Calculator,
  Layers,
  MapPin,
  Package,
  Phone,
  Tractor,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { AnimatedBackground } from '@/components/motion-primitives/animated-background';
import { AnimatedNumber } from '@/components/motion-primitives/animated-number';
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
import { SlidingNumber } from '@/components/motion-primitives/sliding-number';
import { TransitionPanel } from '@/components/motion-primitives/transition-panel';
import { Footer } from '@/components/Footer';
import { BrandLogoMark } from '@/components/BrandLogo';
import { BrickBlueprintSvg, ProcessSchematicSvg } from '@/components/MasonryVisual';
import {
  buildOrderInquiryUrl,
  buildProductInquiryUrl,
  DISPLAY_PHONE,
  GALLERY_ITEMS,
  HERO_PLANT_PHOTO,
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

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const TAP_TRANSITION = { duration: 0.14, ease: EASE_OUT };
const UI_TRANSITION = { type: 'tween' as const, duration: 0.2, ease: EASE_OUT };
const NUMBER_SPRING = { stiffness: 300, damping: 36, mass: 0.4 };

type SectionId = 'products' | 'calculator' | 'gallery' | 'reviews' | 'location';

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
      <path d='M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z' />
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
    <article className='flex flex-col overflow-hidden rounded-[12px] border border-[#1F1B16]/10 bg-[#FFFFFF] surface-transition hover:border-[#1F1B16]/25'>
      <div className='aspect-[4/3] w-full overflow-hidden border-b border-[#1F1B16]/10 bg-[#EFE9DF]'>
        {product.photoSrc ? (
          <img
            src={product.photoSrc}
            alt={itemCopy.alt}
            width={640}
            height={480}
            loading='lazy'
            decoding='async'
            className='h-full w-full object-cover'
          />
        ) : product.blueprint ? (
          <BrickBlueprintSvg variant={product.blueprint} />
        ) : null}
      </div>

      <div className='flex flex-1 flex-col p-5 sm:p-6'>
        <div className='mb-2 flex items-center justify-between gap-2'>
          <span className='font-mono text-xs text-[#7B7266]'>{itemCopy.badge}</span>
          <span className='rounded-[6px] border border-[#1F1B16]/10 bg-[#EFE9DF] px-2 py-0.5 font-mono text-xs text-[#1F1B16] tabular-nums'>
            ₹{product.rateDisplay}
          </span>
        </div>

        <h3 className='text-lg font-medium leading-snug text-[#1F1B16]'>
          {itemCopy.title}
        </h3>
        <p className='mt-2 mb-4 text-sm leading-relaxed text-[#5E554A]'>{itemCopy.desc}</p>

        <table className='mb-4 w-full border-collapse border-t border-[#1F1B16]/10 text-xs sm:text-sm'>
          <tbody>
            {product.specs.map((row) => (
              <tr key={row.labelKey + row.valKey} className='border-b border-[#1F1B16]/8'>
                <td className='py-2 pr-3 text-[#5E554A]'>{t.specs[row.labelKey]}</td>
                <td className='py-2 text-right font-mono text-xs font-medium text-[#1F1B16] tabular-nums sm:text-sm'>
                  {t.specs[row.valKey]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className='mt-auto flex items-center justify-between gap-3 pt-2'>
          <div className='text-xl font-semibold text-[#1F1B16] tabular-nums'>
            ₹{product.rateDisplay}{' '}
            <span className='text-xs font-normal text-[#7B7266]'>{unitLabel}</span>
          </div>

          <div className='flex items-center gap-2'>
            <motion.a
              whileTap={{ scale: 0.98 }}
              transition={TAP_TRANSITION}
              href={waHref}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`WhatsApp inquiry for ${itemCopy.shortName}`}
              className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-[8px] border border-[#1F1B16]/12 bg-[#EFE9DF] text-[#1F1B16] surface-transition hover:bg-[#E5DDD0]'
            >
              <WhatsAppIcon />
            </motion.a>
            <motion.button
              whileTap={{ scale: 0.98 }}
              transition={TAP_TRANSITION}
              type='button'
              onClick={() => onSelectCalc(product.key)}
              className='inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[8px] bg-[#1F1B16] px-4 text-sm font-medium text-[#FFFFFF] surface-transition hover:bg-[#332D25]'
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
    <div className='mb-12 last:mb-0'>
      <div className='mb-6 flex flex-col justify-between gap-2 border-b border-[#1F1B16]/10 pb-4 sm:flex-row sm:items-end'>
        <div className='flex items-start gap-3'>
          <div
            className='mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#1F1B16]/10 bg-[#EFE9DF] text-[#5E554A]'
            aria-hidden='true'
          >
            {isCement ? (
              <Package className='h-4 w-4' strokeWidth={1.5} />
            ) : (
              <Layers className='h-4 w-4' strokeWidth={1.5} />
            )}
          </div>
          <div>
            <h3 className='text-lg font-semibold text-[#1F1B16]'>
              {isCement ? t.cat2Title : t.cat1Title}
            </h3>
            <p className='mt-1 text-sm text-[#5E554A]'>{isCement ? t.cat2Desc : t.cat1Desc}</p>
          </div>
        </div>
        <span className='font-mono text-xs text-[#7B7266] tabular-nums'>
          0{items.length}
        </span>
      </div>

      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        {items.map((item) => (
          <ProductCard
            key={item.key}
            product={item}
            lang={lang}
            onSelectCalc={onSelectCalc}
          />
        ))}
      </div>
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

  const mobileNavItems: Array<{ id: SectionId; label: string }> = [
    { id: 'products', label: t.mNavProducts },
    { id: 'calculator', label: t.mNavCalc },
    { id: 'gallery', label: t.mNavGallery },
    { id: 'reviews', label: t.mNavReviews },
    { id: 'location', label: t.mNavLocation },
  ];

  return (
    <MotionConfig reducedMotion='user'>
      <div className='min-h-screen bg-[#F8FAFC] text-[#1F1B16]'>
        {/* Top Auspicious Strip */}
        <div className='flex flex-wrap justify-center gap-4 border-b border-[#EFE9DE]/10 bg-[#1C1A18] px-4 py-1.5 text-center text-xs text-[#EFE9DE] sm:gap-8'>
          <span>॥ શ્રી ગણેશાય નમઃ ॥</span>
          <span>॥ શ્રી કુળદેવી માતાય નમઃ ॥</span>
        </div>

        {/* Sticky Header */}
        <header className='sticky top-0 z-40 border-b border-[#1F1B16]/10 bg-[#FFFFFF]'>
          <div className='mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 lg:px-8'>
            <a href='#' className='flex min-w-0 items-center gap-2 sm:gap-3'>
              <BrandLogoMark className='h-9 w-9 shrink-0 sm:h-11 sm:w-11' />
              <div className='min-w-0'>
                <span className='block text-sm font-semibold leading-tight text-[#1F1B16] sm:text-lg'>
                  {t.brandTitle}
                </span>
                <span className='block text-xs leading-tight text-[#5E554A]'>
                  {t.brandSub}
                </span>
              </div>
            </a>

            <div className='flex shrink-0 items-center gap-3'>
              <nav className='hidden lg:block' aria-label='Primary navigation'>
                <ul className='flex items-center gap-6 text-sm font-medium text-[#5E554A]'>
                  <li>
                    <a href='#products' className='surface-transition hover:text-[#1F1B16]'>
                      {t.navProducts}
                    </a>
                  </li>
                  <li>
                    <a href='#calculator' className='surface-transition hover:text-[#1F1B16]'>
                      {t.navCalc}
                    </a>
                  </li>
                  <li>
                    <a href='#gallery' className='surface-transition hover:text-[#1F1B16]'>
                      {t.navGallery}
                    </a>
                  </li>
                  <li>
                    <a href='#reviews' className='surface-transition hover:text-[#1F1B16]'>
                      {t.navReviews}
                    </a>
                  </li>
                  <li>
                    <a href='#location' className='surface-transition hover:text-[#1F1B16]'>
                      {t.navLocation}
                    </a>
                  </li>
                </ul>
              </nav>

              {/* Language Switcher */}
              <div
                className='inline-flex items-center gap-1 rounded-[8px] border border-[#1F1B16]/10 bg-[#EFE9DF] p-1'
                role='group'
                aria-label='Language selector'
              >
                <AnimatedBackground
                  defaultValue={lang}
                  className='rounded-[6px] bg-[#1F1B16]'
                  transition={UI_TRANSITION}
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
                      className={`inline-flex min-h-11 min-w-9 cursor-pointer items-center justify-center rounded-[6px] px-2 text-xs font-medium surface-transition sm:min-h-9 sm:min-w-10 sm:px-3 ${
                        lang === item.id ? 'text-[#FFFFFF]' : 'text-[#5E554A] hover:text-[#1F1B16]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </AnimatedBackground>
              </div>

              <motion.a
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                href='#calculator'
                className='hidden h-9 items-center rounded-[8px] bg-[#B91C1C] px-4 text-sm font-medium text-[#FFFFFF] surface-transition hover:bg-[#991B1B] md:inline-flex'
              >
                {t.navOrderBtn}
              </motion.a>
            </div>
          </div>

          {/* Mobile Section Strip with Clean Bottom Indicator */}
          <nav
            className='no-scrollbar flex items-center justify-between gap-2 overflow-x-auto border-t border-[#1F1B16]/8 px-4 lg:hidden'
            aria-label='Mobile quick navigation'
          >
            {mobileNavItems.map((navItem) => {
              const isActive = activeSection === navItem.id;
              return (
                <a
                  key={navItem.id}
                  href={`#${navItem.id}`}
                  onClick={() => setActiveSection(navItem.id)}
                  className={`relative inline-flex min-h-11 shrink-0 items-center px-1 text-xs font-medium whitespace-nowrap surface-transition ${
                    isActive ? 'text-[#1F1B16]' : 'text-[#7B7266]'
                  }`}
                >
                  <span>{navItem.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId='activeMobileSectionUnderline'
                      transition={UI_TRANSITION}
                      className='pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[#B91C1C]'
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </header>

        <main>
          {/* Hero: Plain Warm Surface, Real Yard Visual & Single Brand Accent */}
          <section className='border-b border-[#1F1B16]/10 bg-[#F8FAFC] py-8 sm:py-12 lg:py-16'>
            <div className='mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-8'>
              <div>
                <a
                  href={MAPS_URL}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex min-h-11 items-center gap-2 text-xs font-medium text-[#5E554A] surface-transition hover:text-[#B91C1C] sm:text-sm'
                >
                  <MapPin className='h-4 w-4 shrink-0 text-[#B91C1C]' strokeWidth={1.5} aria-hidden='true' />
                  <span>{t.heroLocChip}</span>
                  <ArrowUpRight className='h-4 w-4 shrink-0 text-[#7B7266]' strokeWidth={1.5} aria-hidden='true' />
                </a>

                <h1 className='mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-[#1F1B16] sm:text-5xl'>
                  {t.heroHeading}
                </h1>

                <p className='mt-4 max-w-xl text-base leading-relaxed text-[#5E554A] sm:text-lg'>
                  {t.heroLead}
                </p>

                <div className='mt-6 flex flex-col gap-3 sm:flex-row sm:items-center'>
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    transition={TAP_TRANSITION}
                    href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.heroWaGreeting)}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[#B91C1C] px-5 text-sm font-medium text-[#FFFFFF] surface-transition hover:bg-[#991B1B] sm:w-auto sm:text-base'
                  >
                    <WhatsAppIcon />
                    <span>{t.heroWhatsApp}</span>
                  </motion.a>

                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    transition={TAP_TRANSITION}
                    href='#calculator'
                    className='inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] border border-[#1F1B16]/14 bg-[#EFE9DF] px-5 text-sm font-medium text-[#1F1B16] surface-transition hover:bg-[#E5DDD0] sm:w-auto sm:text-base'
                  >
                    <Calculator className='h-4 w-4 text-[#5E554A]' strokeWidth={1.5} aria-hidden='true' />
                    <span>{t.heroCalcBtn}</span>
                  </motion.a>
                </div>
              </div>

              {/* Hero Right Column: Real Yard Visual + Streamlined Plant Desk */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className='space-y-4'
              >
                <figure className='overflow-hidden rounded-[16px] border border-[#1F1B16]/10 bg-[#FFFFFF]'>
                  <img
                    src={HERO_PLANT_PHOTO}
                    alt={t.heroPlantCaption}
                    width={960}
                    height={540}
                    decoding='async'
                    className='aspect-[16/9] w-full object-cover'
                  />
                  <figcaption className='border-t border-[#1F1B16]/10 px-4 py-3 font-mono text-xs text-[#5E554A]'>
                    {t.heroPlantCaption}
                  </figcaption>
                </figure>

                {/* Streamlined Direct Contacts Card */}
                <div
                  id='contacts'
                  className='rounded-[16px] border border-[#1F1B16]/10 bg-[#FFFFFF] p-5'
                >
                  <div className='flex flex-col justify-between gap-3 border-b border-[#1F1B16]/10 pb-4 sm:flex-row sm:items-center'>
                    <div>
                      <h2 className='text-base font-semibold text-[#1F1B16]'>{t.cardTitle}</h2>
                      <p className='mt-0.5 text-xs text-[#5E554A]'>{t.cardSub}</p>
                    </div>
                    <motion.a
                      whileTap={{ scale: 0.98 }}
                      transition={TAP_TRANSITION}
                      href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                      className='inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#1F1B16] px-4 text-sm font-medium text-[#FFFFFF] tabular-nums surface-transition hover:bg-[#332D25]'
                    >
                      <Phone className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                      <span>{t.callNumberLabel}</span>
                    </motion.a>
                  </div>

                  <div className='divide-y divide-[#1F1B16]/8 pt-1'>
                    {t.partners.map((partner) => (
                      <div
                        key={partner.name}
                        className='flex items-center justify-between gap-3 py-2.5 last:pb-0'
                      >
                        <span className='text-sm font-medium text-[#1F1B16]'>{partner.name}</span>
                        <span className='font-mono text-xs text-[#7B7266]'>{partner.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Products Catalog (Balanced 2x2 Bricks Grid & 1x2 Cement Grid) */}
          <section id='products' className='mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20'>
            <div className='mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end'>
              <div className='max-w-2xl'>
                <h2 className='text-2xl font-semibold text-[#1F1B16] sm:text-3xl'>
                  {t.prodTitle}
                </h2>
                <p className='mt-2 text-sm text-[#5E554A] sm:text-base'>{t.prodSub}</p>
              </div>

              <div
                className='no-scrollbar inline-flex shrink-0 gap-1 overflow-x-auto rounded-[8px] border border-[#1F1B16]/10 bg-[#EFE9DF] p-1'
                role='tablist'
                aria-label='Product categories'
              >
                <AnimatedBackground
                  defaultValue={activeTab}
                  className='rounded-[6px] bg-[#1F1B16]'
                  transition={UI_TRANSITION}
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
                      className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] px-4 text-xs font-medium whitespace-nowrap surface-transition sm:text-sm ${
                        activeTab === tab.id
                          ? 'text-[#FFFFFF]'
                          : 'text-[#5E554A] hover:text-[#1F1B16]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </AnimatedBackground>
              </div>
            </div>

            <TransitionPanel
              activeIndex={tabIndex}
              transition={UI_TRANSITION}
              variants={{
                enter: { opacity: 0, y: 6 },
                center: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -6 },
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

          {/* Price & Fleet Calculator */}
          <section
            id='calculator'
            className='border-y border-[#1F1B16]/10 bg-[#FFFFFF] py-12 sm:py-16 lg:py-20'
          >
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
              <div className='mb-8 max-w-2xl'>
                <h2 className='text-2xl font-semibold text-[#1F1B16] sm:text-3xl'>
                  {t.calcTitle}
                </h2>
                <p className='mt-2 text-sm text-[#5E554A] sm:text-base'>{t.calcSub}</p>
              </div>

              <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10'>
                <div className='space-y-5'>
                  <div>
                    <label
                      htmlFor='brickType'
                      className='mb-2 block text-sm font-medium text-[#1F1B16]'
                    >
                      {t.lblBrickType}
                    </label>
                    <select
                      id='brickType'
                      value={selectedProductKey}
                      onChange={(e) => handleSelectProductInCalc(e.target.value as ProductKey)}
                      className='min-h-12 w-full rounded-[8px] border border-[#1F1B16]/16 bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#1F1B16] surface-transition focus:border-[#B91C1C] focus:outline-none sm:text-base'
                    >
                      <optgroup label={t.optGroupBricks}>
                        {PRODUCTS.filter((p) => p.categoryGroup === 'bricks').map((p) => (
                          <option key={p.key} value={p.key}>
                            {p.copy[lang].shortName} (₹{p.rateDisplay})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={t.optGroupCement}>
                        {PRODUCTS.filter((p) => p.categoryGroup === 'cement').map((p) => (
                          <option key={p.key} value={p.key}>
                            {p.copy[lang].shortName} (₹{p.rateDisplay})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <div className='mb-2 flex items-center justify-between gap-2'>
                      <AnimatePresence mode='popLayout' initial={false}>
                        <motion.label
                          key={`${lang}-${selectedProduct.fleetType}`}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={TAP_TRANSITION}
                          htmlFor='brickQty'
                          className='text-sm font-medium text-[#1F1B16]'
                        >
                          {qtyFieldLabel}
                        </motion.label>
                      </AnimatePresence>
                      <span
                        className='font-mono text-sm font-medium text-[#B91C1C] tabular-nums lg:hidden'
                        aria-live='polite'
                      >
                        ₹
                        <AnimatedNumber value={estimatedTotal} springOptions={NUMBER_SPRING} />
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
                      className='min-h-12 w-full rounded-[8px] border border-[#1F1B16]/16 bg-[#F8FAFC] px-4 py-2.5 font-mono text-base font-medium text-[#1F1B16] tabular-nums surface-transition focus:border-[#B91C1C] focus:outline-none'
                    />

                    {/* Preset Chips */}
                    <div className='mt-2.5 grid grid-cols-2 gap-1 rounded-[8px] border border-[#1F1B16]/10 bg-[#EFE9DF] p-1 sm:grid-cols-4'>
                      <AnimatedBackground
                        defaultValue={matchedPresetId}
                        className='rounded-[6px] bg-[#1F1B16]'
                        transition={UI_TRANSITION}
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
                              className={`inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-[6px] font-mono text-sm font-medium tabular-nums surface-transition ${
                                active
                                  ? 'text-[#FFFFFF]'
                                  : 'text-[#5E554A] hover:text-[#1F1B16]'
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
                      className='mb-2 block text-sm font-medium text-[#1F1B16]'
                    >
                      {t.lblLoc}
                    </label>
                    <input
                      id='siteLocation'
                      type='text'
                      value={siteLocation}
                      onChange={(e) => setSiteLocation(e.target.value)}
                      placeholder={t.locPlaceholder}
                      className='min-h-12 w-full rounded-[8px] border border-[#1F1B16]/16 bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#1F1B16] placeholder:text-[#7B7266] surface-transition focus:border-[#B91C1C] focus:outline-none sm:text-base'
                    />
                  </div>
                </div>

                {/* Dark Stone Estimate Slip */}
                <div className='rounded-[16px] border border-[#1F1B16]/10 bg-[#161513] p-6 text-[#EFE9DE] sm:p-8'>
                  <div className='text-xs font-medium text-[#AAA398]'>{t.calcEst}</div>
                  <div
                    id='totalAmount'
                    className='mt-2 flex items-baseline text-4xl font-semibold text-[#EFE9DE] tabular-nums sm:text-5xl'
                  >
                    ₹
                    <AnimatedNumber value={estimatedTotal} springOptions={NUMBER_SPRING} />
                  </div>
                  <div className='mt-3 flex items-center gap-2 font-mono text-sm text-[#AAA398] tabular-nums'>
                    <span>{t.summaryBrickLabel}</span>
                    <SlidingNumber value={numericQty} />
                    <AnimatePresence mode='popLayout' initial={false}>
                      <motion.span
                        key={`${lang}-${activeUnitLabel}`}
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        transition={TAP_TRANSITION}
                      >
                        {activeUnitLabel}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className='mt-2 mb-6 text-xs text-[#8A847A]'>{t.calcNote}</p>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    transition={TAP_TRANSITION}
                    type='button'
                    onClick={handleSendOrder}
                    className='inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#B91C1C] px-5 text-sm font-medium text-[#FFFFFF] surface-transition hover:bg-[#991B1B] sm:text-base'
                  >
                    <WhatsAppIcon />
                    <span>{t.calcSendBtn}</span>
                  </motion.button>
                </div>
              </div>

              {/* Fleet Logistics Split (Calm Highlight Without BorderTrail Loop) */}
              <div className='mt-10 border-t border-[#1F1B16]/10 pt-8'>
                <div className='mb-4 flex items-center gap-2 text-sm font-medium text-[#1F1B16] sm:text-base'>
                  <Truck className='h-4 w-4 text-[#5E554A]' strokeWidth={1.5} aria-hidden='true' />
                  <span>{t.fleetHeader}</span>
                </div>

                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  {/* Tractor / Pickup Card */}
                  <div
                    className={`rounded-[12px] border p-5 surface-transition ${
                      !useTruck
                        ? 'border-[#B91C1C]/40 bg-[#F8FAFC]'
                        : 'border-[#1F1B16]/10 bg-[#FFFFFF]'
                    }`}
                  >
                    <div className='mb-2 flex items-center justify-between gap-2'>
                      <span className='inline-flex items-center gap-2 text-sm font-medium text-[#1F1B16]'>
                        <Tractor className='h-4 w-4 text-[#5E554A]' strokeWidth={1.5} aria-hidden='true' />
                        <span>
                          {selectedProduct.fleetType === 'cement'
                            ? t.fleetTractorCement
                            : t.fleetTractorBrick}
                        </span>
                      </span>
                      <span
                        data-testid='tractor-badge'
                        className={`inline-flex items-center gap-2 rounded-[6px] px-2 py-1 font-mono text-xs ${
                          !useTruck
                            ? 'bg-[#B91C1C]/10 text-[#B91C1C]'
                            : 'bg-[#EFE9DF] text-[#7B7266]'
                        }`}
                      >
                        {!useTruck && <span className='h-2 w-2 rounded-full bg-[#B91C1C]' aria-hidden='true' />}
                        <span>{!useTruck ? t.badgeRecommended : t.badgeAlternate}</span>
                      </span>
                    </div>
                    <div className='flex items-baseline gap-2 text-2xl font-semibold text-[#1F1B16] tabular-nums'>
                      <SlidingNumber value={trolleyTrips} />
                      <span className='text-sm font-normal text-[#5E554A]'>
                        {trolleyTrips === 1 ? t.tripWord : t.tripsWord}
                      </span>
                    </div>
                    <p className='mt-2 text-xs leading-relaxed text-[#5E554A]'>{tractorNoteText}</p>
                  </div>

                  {/* Heavy Truck Card */}
                  <div
                    className={`rounded-[12px] border p-5 surface-transition ${
                      useTruck
                        ? 'border-[#B91C1C]/40 bg-[#F8FAFC]'
                        : 'border-[#1F1B16]/10 bg-[#FFFFFF]'
                    }`}
                  >
                    <div className='mb-2 flex items-center justify-between gap-2'>
                      <span className='inline-flex items-center gap-2 text-sm font-medium text-[#1F1B16]'>
                        <Truck className='h-4 w-4 text-[#5E554A]' strokeWidth={1.5} aria-hidden='true' />
                        <span>{t.fleetTruck}</span>
                      </span>
                      <span
                        data-testid='truck-badge'
                        className={`inline-flex items-center gap-2 rounded-[6px] px-2 py-1 font-mono text-xs ${
                          useTruck
                            ? 'bg-[#B91C1C]/10 text-[#B91C1C]'
                            : 'bg-[#EFE9DF] text-[#7B7266]'
                        }`}
                      >
                        {useTruck && <span className='h-2 w-2 rounded-full bg-[#B91C1C]' aria-hidden='true' />}
                        <span>{useTruck ? t.badgeRecommended : t.badgeAlternate}</span>
                      </span>
                    </div>
                    <div className='flex items-baseline gap-2 text-2xl font-semibold text-[#1F1B16] tabular-nums'>
                      <SlidingNumber value={truckTrips} />
                      <span className='text-sm font-normal text-[#5E554A]'>
                        {truckTrips === 1 ? t.tripWord : t.tripsWord}
                      </span>
                    </div>
                    <p className='mt-2 text-xs leading-relaxed text-[#5E554A]'>{truckNoteText}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section (Real Plant Photos & Process Elevation Diagrams) */}
          <section id='gallery' className='py-12 sm:py-16 lg:py-20'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
              <div className='mb-8 max-w-2xl'>
                <h2 className='text-2xl font-semibold text-[#1F1B16] sm:text-3xl'>
                  {t.galTitle}
                </h2>
                <p className='mt-2 text-sm text-[#5E554A] sm:text-base'>{t.galSub}</p>
              </div>

              <div className='flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3'>
                {GALLERY_ITEMS.map((item) => {
                  const gCopy = item.copy[lang];
                  return (
                    <MorphingDialog
                      key={item.id}
                      transition={{ type: 'tween', duration: 0.28, ease: EASE_OUT }}
                    >
                      <MorphingDialogTrigger
                        ariaLabel={`${gCopy.title} - ${t.zoomLabel}`}
                        className='flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[12px] border border-[#1F1B16]/10 bg-[#FFFFFF] text-left surface-transition hover:border-[#1F1B16]/25 sm:w-auto'
                      >
                        <div className='relative aspect-[4/3] w-full overflow-hidden border-b border-[#1F1B16]/10 bg-[#EFE9DF]'>
                          {item.photoSrc ? (
                            <MorphingDialogImage
                              src={item.photoSrc}
                              alt={gCopy.title}
                              width={640}
                              height={480}
                              className='h-full w-full object-cover'
                            />
                          ) : item.schematic ? (
                            <ProcessSchematicSvg variant={item.schematic} />
                          ) : null}
                          <span className='absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-[6px] bg-[#161513]/85 px-3 py-1 text-xs font-medium text-[#EFE9DE]'>
                            <ZoomIn className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                            <span>{t.zoomLabel}</span>
                          </span>
                        </div>
                        <div className='p-5'>
                          <MorphingDialogTitle>
                            <h3 className='text-base font-medium text-[#1F1B16]'>
                              {gCopy.title}
                            </h3>
                          </MorphingDialogTitle>
                          <p className='mt-1.5 text-sm leading-relaxed text-[#5E554A]'>
                            {gCopy.desc}
                          </p>
                        </div>
                      </MorphingDialogTrigger>

                      <MorphingDialogContainer>
                        <MorphingDialogContent className='relative w-full max-w-2xl overflow-hidden rounded-[16px] border border-[#1F1B16]/12 bg-[#FFFFFF]'>
                          <div className='aspect-[16/10] w-full border-b border-[#1F1B16]/10 bg-[#EFE9DF]'>
                            {item.photoSrc ? (
                              <MorphingDialogImage
                                src={item.photoSrc}
                                alt={gCopy.title}
                                width={960}
                                height={600}
                                loading='eager'
                                className='h-full w-full object-cover'
                              />
                            ) : item.schematic ? (
                              <ProcessSchematicSvg variant={item.schematic} />
                            ) : null}
                          </div>
                          <div className='flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between'>
                            <div>
                              <MorphingDialogTitle>
                                <h3 className='text-lg font-semibold text-[#1F1B16]'>
                                  {gCopy.title}
                                </h3>
                              </MorphingDialogTitle>
                              <MorphingDialogDescription
                                disableLayoutAnimation
                                variants={{
                                  initial: { opacity: 0, y: 6 },
                                  animate: { opacity: 1, y: 0 },
                                  exit: { opacity: 0, y: 6 },
                                }}
                              >
                                <p className='mt-1 text-sm text-[#5E554A]'>{gCopy.desc}</p>
                              </MorphingDialogDescription>
                            </div>
                            <motion.a
                              whileTap={{ scale: 0.98 }}
                              transition={TAP_TRANSITION}
                              href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.lightboxWaMsg)}`}
                              target='_blank'
                              rel='noopener noreferrer'
                              className='inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#B91C1C] px-4 text-sm font-medium text-[#FFFFFF] surface-transition hover:bg-[#991B1B]'
                            >
                              <WhatsAppIcon />
                              <span>{t.lightboxWaText}</span>
                            </motion.a>
                          </div>
                          <MorphingDialogClose className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[8px] border border-[#EFE9DE]/20 bg-[#161513]/85 text-[#EFE9DE] surface-transition hover:bg-[#161513]' />
                        </MorphingDialogContent>
                      </MorphingDialogContainer>
                    </MorphingDialog>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Local Builders & Contractors Testimonials */}
          <section id='reviews' className='border-t border-[#1F1B16]/10 bg-[#FFFFFF] py-12 sm:py-16 lg:py-20'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
              <div className='mb-8 max-w-2xl'>
                <h2 className='text-2xl font-semibold text-[#1F1B16] sm:text-3xl'>
                  {t.testiTitle}
                </h2>
                <p className='mt-2 text-sm text-[#5E554A] sm:text-base'>{t.testiSub}</p>
              </div>

              <div className='flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3'>
                {TESTIMONIALS[lang].map((rev) => (
                  <article
                    key={rev.author}
                    className='flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-[12px] border border-[#1F1B16]/10 bg-[#F8FAFC] p-6 sm:w-auto'
                  >
                    <p className='mb-6 text-sm leading-relaxed text-[#1F1B16]'>
                      {rev.text}
                    </p>

                    <div className='flex items-center gap-3 border-t border-[#1F1B16]/8 pt-4'>
                      <div
                        className='flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#1F1B16]/12 bg-[#EFE9DF] font-mono text-xs font-medium text-[#1F1B16]'
                        aria-hidden='true'
                      >
                        {rev.initials}
                      </div>
                      <div>
                        <h3 className='text-sm font-medium text-[#1F1B16]'>{rev.author}</h3>
                        <p className='text-xs text-[#5E554A]'>{rev.role}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer lang={lang} onSelectProduct={(k) => handleSelectProductInCalc(k, true)} />

        {/* Mobile Bottom Bar (One Primary Accent + Quiet Secondary Controls) */}
        <div
          className='fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[#1F1B16]/12 bg-[#FFFFFF] px-4 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] lg:hidden'
          role='region'
          aria-label='Quick actions'
        >
          <motion.a
            whileTap={{ scale: 0.98 }}
            transition={TAP_TRANSITION}
            href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
            className='inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[#1F1B16]/14 bg-[#EFE9DF] px-2 text-xs font-medium whitespace-nowrap text-[#1F1B16]'
          >
            <Phone className='h-4 w-4 text-[#5E554A]' strokeWidth={1.5} aria-hidden='true' />
            <span>{t.mobileCall}</span>
          </motion.a>
          <motion.a
            whileTap={{ scale: 0.98 }}
            transition={TAP_TRANSITION}
            href='#calculator'
            className='inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[#1F1B16]/14 bg-[#EFE9DF] px-2 text-xs font-medium whitespace-nowrap text-[#1F1B16]'
          >
            <Calculator className='h-4 w-4 text-[#5E554A]' strokeWidth={1.5} aria-hidden='true' />
            <span>{t.mobileCalc}</span>
          </motion.a>
          <motion.a
            whileTap={{ scale: 0.98 }}
            transition={TAP_TRANSITION}
            href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.mobileWaMsg)}`}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[#B91C1C] px-2 text-xs font-medium whitespace-nowrap text-[#FFFFFF]'
          >
            <WhatsAppIcon />
            <span>{t.mobileWa}</span>
          </motion.a>
        </div>
      </div>
    </MotionConfig>
  );
}
