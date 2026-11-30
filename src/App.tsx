import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  ArrowUpRight,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Layers,
  MapPin,
  Minus,
  Package,
  Phone,
  Plus,
  Ruler,
  Tractor,
  Trash2,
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
import { Tilt } from '@/components/core/tilt';
import { Footer } from '@/components/Footer';
import { BrandLogoMark } from '@/components/BrandLogo';
import { BrickBlueprintSvg, ProcessSchematicSvg } from '@/components/MasonryVisual';
import { HeroBricksCanvas } from '@/components/HeroBricksCanvas';
import { EXPO_OUT_EASE, OpeningTextTransition } from '@/components/OpeningTextTransition';
import {
  buildMultiOrderInquiryUrl,
  buildProductInquiryUrl,
  DELIVERY_PRESETS,
  DISPLAY_PHONE,
  estimateMasonryFromWall,
  GALLERY_ITEMS,
  getIstPlantStatus,
  HERO_PLANT_PHOTO,
  Lang,
  MAPS_URL,
  MASONRY_COMPARE_SPECS,
  MasonryKey,
  OFFICE_PHONE,
  ProductItem,
  ProductKey,
  PRODUCTS,
  ProductTabKey,
  TESTIMONIALS,
  UI_COPY,
  WallThickness,
} from '@/data/catalog';

const EASE_OUT = EXPO_OUT_EASE;
const TAP_TRANSITION = { duration: 0.14, ease: EASE_OUT };
const UI_TRANSITION = { type: 'tween' as const, duration: 0.2, ease: EASE_OUT };
const NUMBER_SPRING = { stiffness: 300, damping: 36, mass: 0.4 };

type SectionId = 'products' | 'calculator' | 'gallery' | 'reviews' | 'location';
type CalcMode = 'qty' | 'wall';

interface DispatchLine {
  key: ProductKey;
  qty: number;
}

interface RatesFeed {
  updatedAt?: string;
  plantStatusOverride?: 'auto' | 'open' | 'closed';
  rates?: Partial<Record<ProductKey, number>>;
}

function isMasonryKey(key: ProductKey): key is MasonryKey {
  return (
    key === 'std_brick' ||
    key === 'heavy_brick' ||
    key === 'block_6' ||
    key === 'block_8'
  );
}

function formatTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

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
    <Tilt rotationFactor={8} isRevese className='h-full'>
      <article className='flex h-full flex-col overflow-hidden rounded-[12px] border border-[#17181A]/14 bg-[#FCFCFB] surface-transition hover:border-[#17181A]/30 hover:shadow-lg'>
        <div className='aspect-[4/3] w-full overflow-hidden border-b border-[#17181A]/12 bg-[#E6E5E0]'>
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
            <span className='font-mono text-sm font-medium text-[#555961]'>{itemCopy.badge}</span>
            <span className='rounded-[6px] border border-[#17181A]/14 bg-[#E6E5E0] px-2.5 py-1 font-mono text-sm font-semibold text-[#17181A] tabular-nums'>
              ₹{product.rateDisplay}
            </span>
          </div>

          <h3 className='text-xl font-bold leading-snug text-[#17181A] sm:text-2xl'>
            {itemCopy.title}
          </h3>
          <p className='mt-2 mb-4 text-base leading-relaxed text-[#383B40]'>{itemCopy.desc}</p>

          <table className='mb-4 w-full border-collapse border-t border-[#17181A]/12 text-sm sm:text-base'>
            <tbody>
              {product.specs.map((row) => (
                <tr key={row.labelKey + row.valKey} className='border-b border-[#17181A]/10'>
                  <td className='py-2.5 pr-3 font-medium text-[#383B40]'>
                    {t.specs[row.labelKey]}
                  </td>
                  <td className='py-2.5 text-right font-mono text-sm font-semibold text-[#17181A] tabular-nums sm:text-base'>
                    {t.specs[row.valKey]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className='mt-auto flex items-center justify-between gap-3 pt-2'>
            <div className='font-heading text-2xl font-bold text-[#17181A] tabular-nums sm:text-3xl'>
              ₹{product.rateDisplay}{' '}
              <span className='font-sans text-sm font-medium text-[#555961] sm:text-base'>
                {unitLabel}
              </span>
            </div>

            <div className='flex items-center gap-2'>
              <motion.a
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                href={waHref}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`WhatsApp inquiry for ${itemCopy.shortName}`}
                className='inline-flex min-h-12 min-w-12 items-center justify-center rounded-[8px] border border-[#17181A]/16 bg-[#E6E5E0] text-[#17181A] surface-transition hover:bg-[#DAD8D1]'
              >
                <WhatsAppIcon />
              </motion.a>
              <motion.button
                whileTap={{ scale: 0.98 }}
                transition={TAP_TRANSITION}
                type='button'
                onClick={() => onSelectCalc(product.key)}
                className='inline-flex min-h-12 cursor-pointer items-center justify-center rounded-[8px] bg-[#17181A] px-5 text-sm font-semibold text-[#F4F5F6] surface-transition hover:bg-[#262A2E] sm:text-base'
              >
                {t.orderBtn}
              </motion.button>
            </div>
          </div>
        </div>
      </article>
    </Tilt>
  );
}

function MasonrySizeComparator({
  products,
  lang,
  onSelectCalc,
}: {
  products: ProductItem[];
  lang: Lang;
  onSelectCalc: (key: ProductKey) => void;
}) {
  const t = UI_COPY[lang];

  return (
    <div className='mb-6 rounded-[12px] border border-[#17181A]/14 bg-[#FCFCFB] p-4 sm:p-5'>
      <div className='mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#17181A]/10 pb-3'>
        <div className='flex items-center gap-2 text-base font-bold text-[#17181A]'>
          <Ruler className='h-4 w-4 shrink-0 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
          <span>{t.compareTitle}</span>
        </div>
        <span className='font-mono text-xs font-medium text-[#555961]'>
          12&quot; × 6&quot; × 8&quot; / 12&quot; × 8&quot; × 8&quot; = 4 {t.compareEquivWord}
        </span>
      </div>

      <div className='divide-y divide-[#17181A]/10'>
        {MASONRY_COMPARE_SPECS.map((spec) => {
          const matchedProduct = products.find((p) => p.key === spec.key);
          if (!matchedProduct) return null;
          const isBlock = spec.key === 'block_6' || spec.key === 'block_8';
          return (
            <button
              key={spec.key}
              type='button'
              onClick={() => onSelectCalc(spec.key)}
              className='flex min-h-11 w-full cursor-pointer flex-col gap-2 rounded-[8px] px-2 py-2.5 text-left surface-transition hover:bg-[#F2F2EF] sm:flex-row sm:items-center sm:justify-between'
            >
              <div className='min-w-0 sm:w-5/12'>
                <span className='block text-sm font-semibold text-[#17181A] sm:text-base'>
                  {matchedProduct.copy[lang].shortName}
                </span>
                <span className='font-mono text-xs text-[#555961] tabular-nums'>
                  {spec.dimensionsIn} · {spec.strengthLabel}
                </span>
              </div>

              <div className='flex flex-1 items-center gap-3'>
                <div
                  className='h-2.5 flex-1 overflow-hidden rounded-[4px] bg-[#E6E5E0]'
                  aria-hidden='true'
                >
                  <div
                    className={`h-full rounded-[4px] ${
                      isBlock ? 'bg-[#B91C1C]' : 'bg-[#17181A]'
                    }`}
                    style={{ width: `${spec.areaWidthPct}%` }}
                  />
                </div>
                <span className='w-28 shrink-0 font-mono text-xs font-semibold text-[#383B40] tabular-nums'>
                  {spec.brickEquiv} {t.compareEquivWord}
                </span>
              </div>

              <span className='font-mono text-sm font-semibold text-[#17181A] tabular-nums sm:text-right'>
                ₹{matchedProduct.rateDisplay}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CategorySection({
  category,
  products,
  lang,
  onSelectCalc,
}: {
  category: 'bricks' | 'cement';
  products: ProductItem[];
  lang: Lang;
  onSelectCalc: (key: ProductKey) => void;
}) {
  const t = UI_COPY[lang];
  const items = products.filter((p) => p.categoryGroup === category);
  const isCement = category === 'cement';

  return (
    <div className='mb-12 last:mb-0'>
      <div className='mb-6 flex flex-col justify-between gap-2 border-b border-[#17181A]/14 pb-4 sm:flex-row sm:items-end'>
        <div className='flex items-start gap-3'>
          <div
            className='mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#17181A]/14 bg-[#E6E5E0] text-[#383B40]'
            aria-hidden='true'
          >
            {isCement ? (
              <Package className='h-4 w-4' strokeWidth={1.5} />
            ) : (
              <Layers className='h-4 w-4' strokeWidth={1.5} />
            )}
          </div>
          <div>
            <h3 className='text-xl font-bold text-[#17181A] sm:text-2xl'>
              {isCement ? t.cat2Title : t.cat1Title}
            </h3>
            <p className='mt-1 text-base text-[#383B40]'>{isCement ? t.cat2Desc : t.cat1Desc}</p>
          </div>
        </div>
        <span className='font-mono text-sm font-semibold text-[#555961] tabular-nums'>
          0{items.length}
        </span>
      </div>

      {!isCement && (
        <MasonrySizeComparator products={products} lang={lang} onSelectCalc={onSelectCalc} />
      )}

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

  const [ratesFeed, setRatesFeed] = useState<RatesFeed | null>(null);
  const [nowClock, setNowClock] = useState<Date>(() => new Date());
  const [activeTab, setActiveTab] = useState<ProductTabKey>('all');
  const [selectedProductKey, setSelectedProductKey] = useState<ProductKey>('std_brick');
  const [qtyInput, setQtyInput] = useState<string>('3000');
  const [qtyError, setQtyError] = useState<boolean>(false);
  const [siteLocation, setSiteLocation] = useState<string>('');
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('products');

  // Calculator mode: direct qty vs wall dimensions
  const [calcMode, setCalcMode] = useState<CalcMode>('qty');
  const [wallMasonryKey, setWallMasonryKey] = useState<MasonryKey>('std_brick');
  const [wallLengthInput, setWallLengthInput] = useState<string>('20');
  const [wallHeightInput, setWallHeightInput] = useState<string>('10');
  const [wallThickness, setWallThickness] = useState<WallThickness>('double');

  // Multi-item Dispatch Load Builder
  const [dispatchLoad, setDispatchLoad] = useState<DispatchLine[]>([]);

  // Feedback & swipe rail state
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [galleryIdx, setGalleryIdx] = useState<number>(0);
  const [reviewsIdx, setReviewsIdx] = useState<number>(0);
  const [hasSwitchedLang, setHasSwitchedLang] = useState<boolean>(false);

  const qtyFieldRef = useRef<HTMLInputElement>(null);
  const galleryRailRef = useRef<HTMLDivElement>(null);
  const reviewsRailRef = useRef<HTMLDivElement>(null);

  const t = UI_COPY[lang];

  const handleChangeLang = (nextLang: Lang) => {
    if (nextLang !== lang) {
      setHasSwitchedLang(true);
      setLang(nextLang);
    }
  };

  // Fetch optional dynamic daily rate override without blocking initial render
  useEffect(() => {
    const controller = new AbortController();
    const feedUrl = import.meta.env.VITE_RATES_URL || '/rates.json';
    fetch(feedUrl, { cache: 'no-cache', signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RatesFeed | null) => {
        if (data && typeof data === 'object') {
          setRatesFeed(data);
        }
      })
      .catch(() => {
        // Offline or network blocked; bundled default rates remain active
      });
    return () => controller.abort();
  }, []);

  // Keep IST status indicator synchronized each minute
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowClock(new Date());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const liveProducts = useMemo<ProductItem[]>(() => {
    if (!ratesFeed?.rates) return PRODUCTS;
    return PRODUCTS.map((item) => {
      const override = ratesFeed.rates?.[item.key];
      if (typeof override === 'number' && Number.isFinite(override) && override > 0) {
        return {
          ...item,
          rate: override,
          rateDisplay: override.toFixed(2),
        };
      }
      return item;
    });
  }, [ratesFeed]);

  const isPlantOpen = useMemo(() => {
    if (ratesFeed?.plantStatusOverride === 'open') return true;
    if (ratesFeed?.plantStatusOverride === 'closed') return false;
    return getIstPlantStatus(nowClock).isOpen;
  }, [ratesFeed?.plantStatusOverride, nowClock]);

  const selectedProduct = useMemo(
    () => liveProducts.find((p) => p.key === selectedProductKey) ?? liveProducts[0],
    [liveProducts, selectedProductKey]
  );

  const numericQty = useMemo(() => {
    const parsed = parseInt(qtyInput, 10);
    return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
  }, [qtyInput]);

  const singleEstimatedTotal = useMemo(
    () => Math.max(0, Math.round(selectedProduct.rate * numericQty)),
    [selectedProduct.rate, numericQty]
  );

  // Unified quote slip: either multi-item list or current single selection
  const slipItems = useMemo(() => {
    if (dispatchLoad.length === 0) {
      return [{ product: selectedProduct, qty: numericQty }];
    }
    return dispatchLoad
      .map((line) => ({
        product: liveProducts.find((p) => p.key === line.key) ?? liveProducts[0],
        qty: line.qty,
      }))
      .filter((entry) => entry.qty > 0);
  }, [dispatchLoad, liveProducts, numericQty, selectedProduct]);

  const estimatedTotal = useMemo(() => {
    if (dispatchLoad.length === 0) return singleEstimatedTotal;
    return slipItems.reduce(
      (sum, entry) => sum + Math.round(entry.product.rate * entry.qty),
      0
    );
  }, [dispatchLoad.length, singleEstimatedTotal, slipItems]);

  const totalCombinedQty = useMemo(
    () => slipItems.reduce((sum, entry) => sum + entry.qty, 0),
    [slipItems]
  );

  const hasCombinedSlip = dispatchLoad.length > 0;

  const trolleyTrips = useMemo(() => {
    if (!hasCombinedSlip) {
      return numericQty === 0 ? 0 : Math.max(1, Math.ceil(numericQty / selectedProduct.tractorCap));
    }
    const loadUnits = slipItems.reduce(
      (sum, entry) => sum + entry.qty / entry.product.tractorCap,
      0
    );
    return loadUnits <= 0 ? 0 : Math.max(1, Math.ceil(loadUnits));
  }, [hasCombinedSlip, numericQty, selectedProduct.tractorCap, slipItems]);

  const truckTrips = useMemo(() => {
    if (!hasCombinedSlip) {
      return numericQty === 0 ? 0 : Math.max(1, Math.ceil(numericQty / selectedProduct.truckCap));
    }
    const loadUnits = slipItems.reduce(
      (sum, entry) => sum + entry.qty / entry.product.truckCap,
      0
    );
    return loadUnits <= 0 ? 0 : Math.max(1, Math.ceil(loadUnits));
  }, [hasCombinedSlip, numericQty, selectedProduct.truckCap, slipItems]);

  const useTruck = useMemo(() => {
    if (!hasCombinedSlip) {
      return numericQty > selectedProduct.truckThreshold;
    }
    const tractorRatio = slipItems.reduce(
      (sum, entry) => sum + entry.qty / entry.product.tractorCap,
      0
    );
    return (
      tractorRatio > 1.5 ||
      slipItems.some((entry) => entry.qty > entry.product.truckThreshold)
    );
  }, [hasCombinedSlip, numericQty, selectedProduct.truckThreshold, slipItems]);

  // Wall Size Estimation
  const wallEstimate = useMemo(() => {
    const lengthFt = parseFloat(wallLengthInput) || 0;
    const heightFt = parseFloat(wallHeightInput) || 0;
    return estimateMasonryFromWall({
      lengthFt,
      heightFt,
      productKey: wallMasonryKey,
      thickness: wallThickness,
    });
  }, [wallHeightInput, wallLengthInput, wallMasonryKey, wallThickness]);

  const wallMasonryProduct = useMemo(
    () => liveProducts.find((p) => p.key === wallMasonryKey) ?? liveProducts[0],
    [liveProducts, wallMasonryKey]
  );

  const wallEstCost = useMemo(
    () => Math.round(wallMasonryProduct.rate * wallEstimate.units),
    [wallMasonryProduct.rate, wallEstimate.units]
  );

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
    const nextItem = liveProducts.find((p) => p.key === nextKey) ?? liveProducts[0];
    setSelectedProductKey(nextKey);
    if (isMasonryKey(nextKey)) {
      setWallMasonryKey(nextKey);
    }
    if (nextItem.fleetType !== prevFleet) {
      setQtyInput(String(nextItem.defaultQty));
      setQtyError(false);
    }
    if (shouldScroll) {
      document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQtyChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    setQtyInput(cleaned);
    const val = parseInt(cleaned, 10);
    if (!Number.isNaN(val) && val > 0) {
      setQtyError(false);
    }
  };

  const handleAddToSlip = () => {
    if (numericQty <= 0) {
      setQtyError(true);
      qtyFieldRef.current?.focus();
      return;
    }
    setQtyError(false);
    setDispatchLoad((prev) => {
      const existing = prev.find((line) => line.key === selectedProduct.key);
      if (existing) {
        return prev.map((line) =>
          line.key === selectedProduct.key ? { ...line, qty: numericQty } : line
        );
      }
      return [...prev, { key: selectedProduct.key, qty: numericQty }];
    });
  };

  const handleAdjustLineQty = (key: ProductKey, delta: number) => {
    const step = liveProducts.find((p) => p.key === key)?.step ?? 50;
    setDispatchLoad((prev) =>
      prev
        .map((line) =>
          line.key === key ? { ...line, qty: Math.max(0, line.qty + delta * step) } : line
        )
        .filter((line) => line.qty > 0)
    );
  };

  const handleRemoveLine = (key: ProductKey) => {
    setDispatchLoad((prev) => prev.filter((line) => line.key !== key));
  };

  const handleApplyWallEstimate = () => {
    if (wallEstimate.units <= 0) return;
    setSelectedProductKey(wallMasonryKey);
    setQtyInput(String(wallEstimate.units));
    setQtyError(false);
    setCalcMode('qty');
  };

  const handleSendOrder = () => {
    if (!hasCombinedSlip && numericQty <= 0) {
      setQtyError(true);
      if (calcMode !== 'qty') setCalcMode('qty');
      qtyFieldRef.current?.focus();
      return;
    }
    const validItems = slipItems.filter((item) => item.qty > 0);
    if (!validItems.length) {
      setQtyError(true);
      if (calcMode !== 'qty') setCalcMode('qty');
      qtyFieldRef.current?.focus();
      return;
    }
    const url = buildMultiOrderInquiryUrl({
      items: validItems,
      site: siteLocation.trim() || 'Rah / Tharad Area',
      total: estimatedTotal,
      trolleyTrips,
      truckTrips,
      useTruck,
      lang,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyPhone = () => {
    const phoneRaw = DISPLAY_PHONE.replace(/\s+/g, '');
    const markCopied = () => {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(phoneRaw).then(markCopied).catch(markCopied);
    } else {
      const ta = document.createElement('textarea');
      ta.value = phoneRaw;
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

  const handleSelectDeliveryPreset = (presetId: string, label: string) => {
    setSelectedPresetId(presetId);
    setSiteLocation(label);
  };

  const handleRailScroll = (
    container: HTMLDivElement | null,
    count: number,
    setIdx: (idx: number) => void
  ) => {
    if (!container) return;
    const firstChild = container.firstElementChild as HTMLElement | null;
    const stepPx = (firstChild?.offsetWidth ?? 300) + 16;
    const approx = Math.round(container.scrollLeft / stepPx);
    setIdx(Math.max(0, Math.min(count - 1, approx)));
  };

  const scrollRailTo = (
    container: HTMLDivElement | null,
    targetIdx: number,
    count: number,
    setIdx: (idx: number) => void
  ) => {
    if (!container) return;
    const clamped = Math.max(0, Math.min(count - 1, targetIdx));
    const child = container.children.item(clamped) as HTMLElement | null;
    if (!child) return;
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.scrollTo({
      left: child.offsetLeft - container.offsetLeft,
      behavior: reduce ? 'auto' : 'smooth',
    });
    setIdx(clamped);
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
  const activeDeliveryPreset = DELIVERY_PRESETS.find((d) => d.id === selectedPresetId) ?? null;

  const tractorNoteText = hasCombinedSlip
    ? t.combinedFleetNoteTractor
    : selectedProduct.fleetType === 'cement'
      ? t.fleetNoteCementTractor
      : selectedProduct.fleetType === 'block'
        ? t.fleetNoteBlockTractor
        : t.fleetNoteBrickTractor;

  const truckNoteText = hasCombinedSlip
    ? t.combinedFleetNoteTruck
    : selectedProduct.fleetType === 'cement'
      ? t.fleetNoteCementTruck
      : selectedProduct.fleetType === 'block'
        ? t.fleetNoteBlockTruck
        : t.fleetNoteBrickTruck;

  const navLinks: Array<{ id: SectionId; label: string }> = [
    { id: 'products', label: t.navProducts },
    { id: 'calculator', label: t.navCalc },
    { id: 'gallery', label: t.navGallery },
    { id: 'reviews', label: t.navReviews },
    { id: 'location', label: t.navLocation },
  ];

  const mobileNavItems: Array<{ id: SectionId; label: string }> = [
    { id: 'products', label: t.mNavProducts },
    { id: 'calculator', label: t.mNavCalc },
    { id: 'gallery', label: t.mNavGallery },
    { id: 'reviews', label: t.mNavReviews },
    { id: 'location', label: t.mNavLocation },
  ];

  const reviewItems = TESTIMONIALS[lang];

  return (
    <MotionConfig reducedMotion='user'>
      <div className='min-h-screen bg-[#F2F2EF] text-[#17181A]'>
        {/* Top Auspicious Strip */}
        <div
          style={{ animationDuration: '260ms', animationDelay: '0ms' }}
          className='hero-block-animate flex flex-wrap justify-center gap-4 border-b border-[#F4F5F6]/14 bg-[#151719] px-4 py-2 text-center text-sm font-medium text-[#F4F5F6] sm:gap-8'
        >
          <span>॥ શ્રી ગણેશાય નમઃ ॥</span>
          <span>॥ શ્રી કુળદેવી માતાય નમઃ ॥</span>
        </div>

        {/* Sticky Header */}
        <header className='sticky top-0 z-40 border-b border-[#17181A]/14 bg-[#FCFCFB]'>
          <div className='mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 lg:px-8'>
            <a href='#' className='flex min-w-0 items-center gap-2 sm:gap-3'>
              <BrandLogoMark className='h-9 w-9 shrink-0 sm:h-11 sm:w-11' />
              <div className='min-w-0'>
                <span className='font-heading block text-base font-bold leading-tight text-[#17181A] sm:text-xl'>
                  {t.brandTitle}
                </span>
                <span className='block text-xs font-medium leading-tight text-[#383B40] sm:text-sm'>
                  {t.brandSub}
                </span>
              </div>
            </a>

            <div className='flex shrink-0 items-center gap-3'>
              <nav className='hidden lg:block' aria-label='Primary navigation'>
                <ul className='flex items-center gap-6 text-base font-semibold'>
                  {navLinks.map((nav) => {
                    const isActive = activeSection === nav.id;
                    return (
                      <li key={nav.id}>
                        <a
                          href={`#${nav.id}`}
                          onClick={() => setActiveSection(nav.id)}
                          className={`relative inline-flex py-1.5 surface-transition ${
                            isActive
                              ? 'text-[#17181A]'
                              : 'text-[#383B40] hover:text-[#17181A]'
                          }`}
                        >
                          <span>{nav.label}</span>
                          {isActive && (
                            <motion.span
                              layoutId='activeDesktopNav'
                              transition={UI_TRANSITION}
                              className='pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[#B91C1C]'
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Language Switcher */}
              <div
                className='inline-flex items-center gap-1 rounded-[8px] border border-[#17181A]/14 bg-[#E6E5E0] p-1'
                role='group'
                aria-label='Language selector'
              >
                <AnimatedBackground
                  defaultValue={lang}
                  className='rounded-[6px] bg-[#17181A]'
                  transition={UI_TRANSITION}
                  onValueChange={(val) => {
                    if (val === 'gu' || val === 'hi' || val === 'en') handleChangeLang(val);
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
                      className={`inline-flex min-h-11 min-w-9 cursor-pointer items-center justify-center rounded-[6px] px-2 text-xs font-semibold surface-transition sm:min-h-10 sm:min-w-11 sm:px-3 sm:text-sm ${
                        lang === item.id ? 'text-[#F4F5F6]' : 'text-[#383B40] hover:text-[#17181A]'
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
                className='hidden h-10 items-center rounded-[8px] bg-[#B91C1C] px-5 text-base font-semibold text-[#FCFCFB] surface-transition hover:bg-[#991B1B] md:inline-flex'
              >
                {t.navOrderBtn}
              </motion.a>
            </div>
          </div>

          {/* Mobile Section Strip */}
          <nav
            className='no-scrollbar flex items-center justify-between gap-2 overflow-x-auto border-t border-[#17181A]/10 px-4 lg:hidden'
            aria-label='Mobile quick navigation'
          >
            {mobileNavItems.map((navItem) => {
              const isActive = activeSection === navItem.id;
              return (
                <a
                  key={navItem.id}
                  href={`#${navItem.id}`}
                  onClick={() => setActiveSection(navItem.id)}
                  className={`relative inline-flex min-h-11 shrink-0 items-center px-1 text-sm font-semibold whitespace-nowrap surface-transition ${
                    isActive ? 'text-[#17181A]' : 'text-[#555961]'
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
          {/* Hero Section */}
          <section className='relative overflow-hidden border-b border-[#17181A]/14 bg-[#F2F2EF] py-8 sm:py-12 lg:py-16'>
            <HeroBricksCanvas />
            <div className='relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-8'>
              <div>
                <a
                  href={MAPS_URL}
                  target='_blank'
                  rel='noopener noreferrer'
                  style={{ animationDuration: '300ms', animationDelay: '20ms' }}
                  className='hero-block-animate inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#383B40] surface-transition hover:text-[#B91C1C] sm:text-base'
                >
                  <MapPin className='h-4 w-4 shrink-0 text-[#B91C1C]' strokeWidth={1.5} aria-hidden='true' />
                  <span>{t.heroLocChip}</span>
                  <ArrowUpRight className='h-4 w-4 shrink-0 text-[#555961]' strokeWidth={1.5} aria-hidden='true' />
                </a>

                <h1 className='hero-display-type mt-3 text-[#17181A]'>
                  <OpeningTextTransition
                    key={hasSwitchedLang ? `hero-h1-swap-${lang}` : 'hero-h1-open'}
                    animateWords={!hasSwitchedLang}
                    text={t.heroHeading}
                    baseDelayMs={40}
                    wordStaggerMs={30}
                    durationMs={400}
                  />
                </h1>

                <p
                  key={hasSwitchedLang ? `hero-lead-swap-${lang}` : 'hero-lead-open'}
                  style={{
                    animationDuration: hasSwitchedLang ? '180ms' : '360ms',
                    animationDelay: hasSwitchedLang ? '0ms' : '190ms',
                  }}
                  className={`${
                    hasSwitchedLang ? 'hero-swap-animate' : 'hero-block-animate'
                  } mt-4 max-w-xl text-base leading-relaxed font-medium text-[#383B40] sm:text-xl`}
                >
                  {t.heroLead}
                </p>

                <div
                  style={{ animationDuration: '360ms', animationDelay: '260ms' }}
                  className='hero-block-animate mt-6 flex flex-col gap-3 sm:flex-row sm:items-center'
                >
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    transition={TAP_TRANSITION}
                    href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.heroWaGreeting)}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-[8px] bg-[#B91C1C] px-6 text-base font-semibold text-[#FCFCFB] surface-transition hover:bg-[#991B1B] sm:w-auto sm:text-lg'
                  >
                    <WhatsAppIcon />
                    <span>{t.heroWhatsApp}</span>
                  </motion.a>

                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    transition={TAP_TRANSITION}
                    href='#calculator'
                    className='inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-[8px] border border-[#17181A]/20 bg-[#E6E5E0] px-6 text-base font-semibold text-[#17181A] surface-transition hover:bg-[#DAD8D1] sm:w-auto sm:text-lg'
                  >
                    <Calculator className='h-4 w-4 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
                    <span>{t.heroCalcBtn}</span>
                  </motion.a>
                </div>
              </div>

              {/* Hero Right Column: Real Yard Visual + Direct Contacts */}
              <div
                style={{ animationDuration: '400ms', animationDelay: '130ms' }}
                className='hero-block-animate space-y-4'
              >
                <figure className='overflow-hidden rounded-[16px] border border-[#17181A]/14 bg-[#FCFCFB]'>
                  <img
                    src={HERO_PLANT_PHOTO}
                    alt={t.heroPlantCaption}
                    width={960}
                    height={540}
                    loading='eager'
                    fetchPriority='high'
                    decoding='async'
                    className='aspect-[16/9] w-full object-cover'
                  />
                  <figcaption className='border-t border-[#17181A]/12 px-4 py-3 font-mono text-xs font-medium text-[#383B40] sm:text-sm'>
                    {t.heroPlantCaption}
                  </figcaption>
                </figure>

                {/* Streamlined Direct Contacts Card */}
                <div
                  id='contacts'
                  className='rounded-[16px] border border-[#17181A]/14 bg-[#FCFCFB] p-5 sm:p-6'
                >
                  <div className='flex flex-col justify-between gap-3 border-b border-[#17181A]/12 pb-4 sm:flex-row sm:items-start'>
                    <div>
                      <h2 className='text-xl font-bold text-[#17181A] sm:text-2xl'>{t.cardTitle}</h2>
                      <p className='mt-0.5 text-sm font-medium text-[#383B40]'>{t.cardSub}</p>
                      <p className='mt-2 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#383B40] sm:text-sm'>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isPlantOpen ? 'bg-emerald-600' : 'bg-[#555961]'
                          }`}
                          aria-hidden='true'
                        />
                        <span>{isPlantOpen ? t.statusOpenNow : t.statusClosedNow}</span>
                      </p>
                    </div>
                    <div className='flex flex-wrap items-center gap-2'>
                      <motion.a
                        whileTap={{ scale: 0.98 }}
                        transition={TAP_TRANSITION}
                        href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
                        className='inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#17181A] px-5 text-base font-semibold text-[#F4F5F6] tabular-nums surface-transition hover:bg-[#262A2E]'
                      >
                        <Phone className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                        <span>{t.callNumberLabel}</span>
                      </motion.a>

                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        transition={TAP_TRANSITION}
                        type='button'
                        onClick={handleCopyPhone}
                        aria-label={t.copyPhoneBtn}
                        className='inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-[#17181A]/18 bg-[#E6E5E0] px-4 text-sm font-semibold text-[#17181A] surface-transition hover:bg-[#DAD8D1]'
                      >
                        {copiedPhone ? (
                          <Check className='h-4 w-4 text-emerald-700' strokeWidth={1.5} aria-hidden='true' />
                        ) : (
                          <Copy className='h-4 w-4 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
                        )}
                        <span>{copiedPhone ? t.phoneCopiedLabel : t.copyPhoneBtn}</span>
                      </motion.button>
                    </div>
                  </div>

                  <div className='divide-y divide-[#17181A]/10 pt-1'>
                    {t.partners.map((partner) => (
                      <div
                        key={partner.name}
                        className='flex items-center justify-between gap-3 py-3 last:pb-0'
                      >
                        <span className='text-base font-semibold text-[#17181A] sm:text-lg'>
                          {partner.name}
                        </span>
                        <span className='font-mono text-xs font-semibold text-[#555961] sm:text-sm'>
                          {partner.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Products Catalog */}
          <section
            id='products'
            className='mx-auto max-w-7xl overflow-x-clip px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20'
          >
            <div className='mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end'>
              <div className='max-w-2xl'>
                <h2 className='section-display-type text-[#17181A]'>{t.prodTitle}</h2>
                <p className='mt-2 text-base font-medium text-[#383B40] sm:text-lg'>{t.prodSub}</p>
                <p className='mt-2 font-mono text-xs font-medium text-[#555961]'>
                  {t.liveRateBadge}
                  {ratesFeed?.updatedAt ? ` · ${ratesFeed.updatedAt}` : ''}
                </p>
              </div>

              <div
                className='no-scrollbar inline-flex shrink-0 gap-1 overflow-x-auto rounded-[8px] border border-[#17181A]/14 bg-[#E6E5E0] p-1'
                role='tablist'
                aria-label='Product categories'
              >
                <AnimatedBackground
                  defaultValue={activeTab}
                  className='rounded-[6px] bg-[#17181A]'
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
                      className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] px-4 text-sm font-semibold whitespace-nowrap surface-transition sm:text-base ${
                        activeTab === tab.id
                          ? 'text-[#F4F5F6]'
                          : 'text-[#383B40] hover:text-[#17181A]'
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
                    products={liveProducts}
                    lang={lang}
                    onSelectCalc={(k) => handleSelectProductInCalc(k, true)}
                  />
                  <CategorySection
                    category='cement'
                    products={liveProducts}
                    lang={lang}
                    onSelectCalc={(k) => handleSelectProductInCalc(k, true)}
                  />
                </div>,
                <CategorySection
                  key='panel-bricks'
                  category='bricks'
                  products={liveProducts}
                  lang={lang}
                  onSelectCalc={(k) => handleSelectProductInCalc(k, true)}
                />,
                <CategorySection
                  key='panel-cement'
                  category='cement'
                  products={liveProducts}
                  lang={lang}
                  onSelectCalc={(k) => handleSelectProductInCalc(k, true)}
                />,
              ]}
            </TransitionPanel>
          </section>

          {/* Price, Wall Estimator & Fleet Calculator */}
          <section
            id='calculator'
            className='border-y border-[#17181A]/14 bg-[#FCFCFB] py-12 sm:py-16 lg:py-20'
          >
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
              <div className='mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end'>
                <div className='max-w-2xl'>
                  <h2 className='section-display-type text-[#17181A]'>{t.calcTitle}</h2>
                  <p className='mt-2 text-base font-medium text-[#383B40] sm:text-lg'>{t.calcSub}</p>
                </div>

                {/* Calculator Input Mode Switcher */}
                <div
                  className='inline-flex shrink-0 gap-1 rounded-[8px] border border-[#17181A]/14 bg-[#E6E5E0] p-1'
                  role='tablist'
                  aria-label='Calculator mode'
                >
                  <AnimatedBackground
                    defaultValue={calcMode}
                    className='rounded-[6px] bg-[#17181A]'
                    transition={UI_TRANSITION}
                    onValueChange={(val) => {
                      if (val === 'qty' || val === 'wall') setCalcMode(val);
                    }}
                  >
                    {[
                      { id: 'qty', label: t.modeQtyTab },
                      { id: 'wall', label: t.modeWallTab },
                    ].map((modeOpt) => (
                      <button
                        key={modeOpt.id}
                        type='button'
                        role='tab'
                        data-id={modeOpt.id}
                        aria-selected={calcMode === modeOpt.id}
                        className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] px-4 text-sm font-semibold whitespace-nowrap surface-transition sm:text-base ${
                          calcMode === modeOpt.id
                            ? 'text-[#F4F5F6]'
                            : 'text-[#383B40] hover:text-[#17181A]'
                        }`}
                      >
                        {modeOpt.label}
                      </button>
                    ))}
                  </AnimatedBackground>
                </div>
              </div>

              <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10'>
                <div className='space-y-5'>
                  {calcMode === 'qty' ? (
                    <>
                      <div>
                        <label
                          htmlFor='brickType'
                          className='mb-2 block text-base font-semibold text-[#17181A]'
                        >
                          {t.lblBrickType}
                        </label>
                        <select
                          id='brickType'
                          value={selectedProductKey}
                          onChange={(e) => handleSelectProductInCalc(e.target.value as ProductKey)}
                          className='min-h-14 w-full rounded-[8px] border border-[#17181A]/22 bg-[#F2F2EF] px-4 py-3 text-base font-semibold text-[#17181A] surface-transition focus:border-[#B91C1C] focus:outline-none sm:text-lg'
                        >
                          <optgroup label={t.optGroupBricks}>
                            {liveProducts
                              .filter((p) => p.categoryGroup === 'bricks')
                              .map((p) => (
                                <option key={p.key} value={p.key}>
                                  {p.copy[lang].shortName} (₹{p.rateDisplay})
                                </option>
                              ))}
                          </optgroup>
                          <optgroup label={t.optGroupCement}>
                            {liveProducts
                              .filter((p) => p.categoryGroup === 'cement')
                              .map((p) => (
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
                              className='text-base font-semibold text-[#17181A]'
                            >
                              {qtyFieldLabel}
                            </motion.label>
                          </AnimatePresence>
                          <span
                            className='font-heading text-xl font-bold text-[#B91C1C] tabular-nums lg:hidden'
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
                          aria-invalid={qtyError}
                          aria-describedby={qtyError ? 'qtyErrorMsg' : undefined}
                          onChange={(e) => handleQtyChange(e.target.value)}
                          onKeyDown={(e) => {
                            if (['-', 'e', 'E', '+'].includes(e.key)) e.preventDefault();
                          }}
                          className={`min-h-14 w-full rounded-[8px] border bg-[#F2F2EF] px-4 py-3 font-mono text-lg font-semibold text-[#17181A] tabular-nums surface-transition focus:outline-none ${
                            qtyError
                              ? 'border-[#B91C1C] ring-1 ring-[#B91C1C]'
                              : 'border-[#17181A]/22 focus:border-[#B91C1C]'
                          }`}
                        />

                        {qtyError && (
                          <p
                            id='qtyErrorMsg'
                            role='alert'
                            className='mt-2 text-sm font-semibold text-[#B91C1C]'
                          >
                            {t.invalidQtyMsg}
                          </p>
                        )}

                        {/* Preset Chips */}
                        <div className='mt-3 grid grid-cols-2 gap-1 rounded-[8px] border border-[#17181A]/14 bg-[#E6E5E0] p-1 sm:grid-cols-4'>
                          <AnimatedBackground
                            defaultValue={matchedPresetId}
                            className='rounded-[6px] bg-[#17181A]'
                            transition={UI_TRANSITION}
                            onValueChange={(val) => {
                              if (val) {
                                setQtyInput(val);
                                setQtyError(false);
                              }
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
                                  className={`inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-[6px] font-mono text-sm font-semibold tabular-nums surface-transition sm:text-base ${
                                    active
                                      ? 'text-[#F4F5F6]'
                                      : 'text-[#383B40] hover:text-[#17181A]'
                                  }`}
                                >
                                  {presetVal.toLocaleString('en-IN')}
                                </button>
                              );
                            })}
                          </AnimatedBackground>
                        </div>

                        <motion.button
                          whileTap={{ scale: 0.98 }}
                          transition={TAP_TRANSITION}
                          type='button'
                          onClick={handleAddToSlip}
                          className='mt-3 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-[#17181A]/20 bg-[#E6E5E0] px-4 text-sm font-semibold text-[#17181A] surface-transition hover:bg-[#DAD8D1] sm:text-base'
                        >
                          <Plus className='h-4 w-4 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
                          <span>{t.addToLoadBtn}</span>
                        </motion.button>
                      </div>
                    </>
                  ) : (
                    /* Wall Dimension Estimator */
                    <div className='space-y-4 rounded-[12px] border border-[#17181A]/14 bg-[#F2F2EF] p-5'>
                      <div>
                        <label
                          htmlFor='wallUnitType'
                          className='mb-2 block text-base font-semibold text-[#17181A]'
                        >
                          {t.optGroupBricks}
                        </label>
                        <select
                          id='wallUnitType'
                          value={wallMasonryKey}
                          onChange={(e) => setWallMasonryKey(e.target.value as MasonryKey)}
                          className='min-h-12 w-full rounded-[8px] border border-[#17181A]/22 bg-[#FCFCFB] px-4 py-2.5 text-base font-semibold text-[#17181A] surface-transition focus:border-[#B91C1C] focus:outline-none'
                        >
                          {liveProducts
                            .filter((p) => p.categoryGroup === 'bricks')
                            .map((p) => (
                              <option key={p.key} value={p.key}>
                                {p.copy[lang].shortName} (₹{p.rateDisplay})
                              </option>
                            ))}
                        </select>
                      </div>

                      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                        <div>
                          <label
                            htmlFor='wallLengthFt'
                            className='mb-1.5 block text-sm font-semibold text-[#17181A]'
                          >
                            {t.wallLengthLabel}
                          </label>
                          <input
                            id='wallLengthFt'
                            type='number'
                            min={1}
                            inputMode='numeric'
                            value={wallLengthInput}
                            onChange={(e) => setWallLengthInput(e.target.value)}
                            className='min-h-12 w-full rounded-[8px] border border-[#17181A]/22 bg-[#FCFCFB] px-4 font-mono text-base font-semibold text-[#17181A] tabular-nums focus:border-[#B91C1C] focus:outline-none'
                          />
                        </div>

                        <div>
                          <label
                            htmlFor='wallHeightFt'
                            className='mb-1.5 block text-sm font-semibold text-[#17181A]'
                          >
                            {t.wallHeightLabel}
                          </label>
                          <input
                            id='wallHeightFt'
                            type='number'
                            min={1}
                            inputMode='numeric'
                            value={wallHeightInput}
                            onChange={(e) => setWallHeightInput(e.target.value)}
                            className='min-h-12 w-full rounded-[8px] border border-[#17181A]/22 bg-[#FCFCFB] px-4 font-mono text-base font-semibold text-[#17181A] tabular-nums focus:border-[#B91C1C] focus:outline-none'
                          />
                        </div>
                      </div>

                      {(wallMasonryKey === 'std_brick' || wallMasonryKey === 'heavy_brick') && (
                        <div>
                          <span className='mb-1.5 block text-sm font-semibold text-[#17181A]'>
                            {t.wallThickLabel}
                          </span>
                          <div className='grid grid-cols-1 gap-2 sm:grid-cols-2'>
                            {(
                              [
                                { id: 'single', label: t.wallSingleOpt },
                                { id: 'double', label: t.wallDoubleOpt },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type='button'
                                onClick={() => setWallThickness(opt.id)}
                                aria-pressed={wallThickness === opt.id}
                                className={`min-h-11 cursor-pointer rounded-[8px] border px-3 text-sm font-semibold surface-transition ${
                                  wallThickness === opt.id
                                    ? 'border-[#17181A] bg-[#17181A] text-[#F4F5F6]'
                                    : 'border-[#17181A]/18 bg-[#FCFCFB] text-[#383B40] hover:bg-[#E6E5E0]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className='border-t border-[#17181A]/14 pt-4'>
                        <div className='text-sm font-medium text-[#383B40]'>{t.wallEstOutLabel}</div>
                        <div className='mt-1 flex flex-wrap items-baseline justify-between gap-2'>
                          <span className='font-heading text-2xl font-bold text-[#17181A] tabular-nums sm:text-3xl'>
                            {wallEstimate.units.toLocaleString('en-IN')}{' '}
                            {wallMasonryProduct.fleetType === 'block' ? t.unitBlock : t.unitBrick}
                          </span>
                          <span className='font-mono text-sm font-semibold text-[#B91C1C] tabular-nums'>
                            ₹{wallEstCost.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className='mt-1 font-mono text-xs text-[#555961] sm:text-sm'>
                          {t.wallCementHint}: ~{wallEstimate.mortarBags} {t.unitCement} (
                          {wallEstimate.sqFt.toLocaleString('en-IN')} sq.ft)
                        </p>

                        <motion.button
                          whileTap={{ scale: 0.98 }}
                          transition={TAP_TRANSITION}
                          type='button'
                          onClick={handleApplyWallEstimate}
                          className='mt-4 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#17181A] px-5 text-base font-semibold text-[#F4F5F6] surface-transition hover:bg-[#262A2E]'
                        >
                          <Calculator className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                          <span>{t.wallApplyBtn}</span>
                        </motion.button>
                      </div>
                    </div>
                  )}

                  {/* Site / Village Location + Taluka Delivery Presets */}
                  <div>
                    <label
                      htmlFor='siteLocation'
                      className='mb-2 block text-base font-semibold text-[#17181A]'
                    >
                      {t.lblLoc}
                    </label>
                    <input
                      id='siteLocation'
                      type='text'
                      value={siteLocation}
                      onChange={(e) => {
                        setSiteLocation(e.target.value);
                        setSelectedPresetId(null);
                      }}
                      placeholder={t.locPlaceholder}
                      className='min-h-14 w-full rounded-[8px] border border-[#17181A]/22 bg-[#F2F2EF] px-4 py-3 text-base font-medium text-[#17181A] placeholder:text-[#555961] surface-transition focus:border-[#B91C1C] focus:outline-none sm:text-lg'
                    />

                    <div className='mt-2.5 flex flex-wrap gap-2'>
                      {DELIVERY_PRESETS.map((preset) => {
                        const active = selectedPresetId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type='button'
                            onClick={() =>
                              handleSelectDeliveryPreset(preset.id, preset.label[lang])
                            }
                            aria-pressed={active}
                            className={`inline-flex min-h-11 cursor-pointer items-center rounded-[6px] border px-3 text-sm font-medium surface-transition ${
                              active
                                ? 'border-[#B91C1C] bg-[#E6E5E0] font-semibold text-[#17181A]'
                                : 'border-[#17181A]/14 bg-[#F2F2EF] text-[#383B40] hover:bg-[#E6E5E0]'
                            }`}
                          >
                            {preset.label[lang]}
                          </button>
                        );
                      })}
                    </div>

                    {activeDeliveryPreset && (
                      <p className='mt-2 font-mono text-xs font-medium text-[#383B40]'>
                        {activeDeliveryPreset.dispatchWindow[lang]}
                      </p>
                    )}
                  </div>
                </div>

                {/* Dark Slate Estimate Slip */}
                <div className='rounded-[16px] border border-[#17181A]/14 bg-[#151719] p-6 text-[#F4F5F6] sm:p-8'>
                  <div className='text-sm font-semibold text-[#D4D7DC] sm:text-base'>
                    {t.calcEst}
                  </div>
                  <div
                    id='totalAmount'
                    className='font-heading mt-2 flex items-baseline text-5xl font-bold text-[#F4F5F6] tabular-nums sm:text-6xl'
                  >
                    ₹
                    <AnimatedNumber value={estimatedTotal} springOptions={NUMBER_SPRING} />
                  </div>

                  {!hasCombinedSlip ? (
                    <div className='mt-3 flex items-center gap-2 font-mono text-base font-semibold text-[#D4D7DC] tabular-nums sm:text-lg'>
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
                  ) : (
                    <div className='mt-4 border-t border-[#F4F5F6]/14 pt-4'>
                      <div className='mb-2 flex items-center justify-between gap-2'>
                        <span className='font-mono text-xs font-semibold text-[#D4D7DC]'>
                          {t.loadSlipTitle} ({dispatchLoad.length}) ·{' '}
                          {totalCombinedQty.toLocaleString('en-IN')}
                        </span>
                        <button
                          type='button'
                          onClick={() => setDispatchLoad([])}
                          className='cursor-pointer font-mono text-xs font-semibold text-[#B0B5BE] underline underline-offset-4 hover:text-[#F4F5F6]'
                        >
                          {t.clearLoadBtn}
                        </button>
                      </div>

                      <ul className='divide-y divide-[#F4F5F6]/10'>
                        {slipItems.map(({ product, qty }) => {
                          const unitWord =
                            product.fleetType === 'cement'
                              ? t.unitCement
                              : product.fleetType === 'block'
                                ? t.unitBlock
                                : t.unitBrick;
                          const lineTotal = Math.round(product.rate * qty).toLocaleString('en-IN');
                          return (
                            <li
                              key={product.key}
                              className='flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center sm:justify-between'
                            >
                              <div className='min-w-0'>
                                <span className='block truncate text-sm font-semibold text-[#F4F5F6]'>
                                  {product.copy[lang].shortName}
                                </span>
                                <span className='font-mono text-xs text-[#B0B5BE] tabular-nums'>
                                  {qty.toLocaleString('en-IN')} {unitWord} · ₹{lineTotal}
                                </span>
                              </div>
                              <div className='flex items-center gap-1'>
                                <button
                                  type='button'
                                  onClick={() => handleAdjustLineQty(product.key, -1)}
                                  aria-label={`Decrease ${product.copy[lang].shortName}`}
                                  className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[#F4F5F6]/16 bg-[#262A2E] text-[#F4F5F6] hover:bg-[#32373C]'
                                >
                                  <Minus className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                                </button>
                                <button
                                  type='button'
                                  onClick={() => handleAdjustLineQty(product.key, 1)}
                                  aria-label={`Increase ${product.copy[lang].shortName}`}
                                  className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[#F4F5F6]/16 bg-[#262A2E] text-[#F4F5F6] hover:bg-[#32373C]'
                                >
                                  <Plus className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                                </button>
                                <button
                                  type='button'
                                  onClick={() => handleRemoveLine(product.key)}
                                  aria-label={`Remove ${product.copy[lang].shortName}`}
                                  className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[#F4F5F6]/16 bg-[#262A2E] text-[#B0B5BE] hover:bg-[#32373C] hover:text-[#F4F5F6]'
                                >
                                  <Trash2 className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  <p className='mt-3 mb-6 text-sm text-[#B0B5BE]'>{t.calcNote}</p>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    transition={TAP_TRANSITION}
                    type='button'
                    onClick={handleSendOrder}
                    className='inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#B91C1C] px-6 text-base font-semibold text-[#FCFCFB] surface-transition hover:bg-[#991B1B] sm:text-lg'
                  >
                    <WhatsAppIcon />
                    <span>{t.calcSendBtn}</span>
                  </motion.button>
                </div>
              </div>

              {/* Fleet Logistics Split */}
              <div className='mt-10 border-t border-[#17181A]/14 pt-8'>
                <div className='mb-4 flex items-center gap-2 text-lg font-bold text-[#17181A]'>
                  <Truck className='h-4 w-4 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
                  <span>{t.fleetHeader}</span>
                </div>

                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  {/* Tractor / Pickup Card */}
                  <div
                    className={`rounded-[12px] border p-5 sm:p-6 surface-transition ${
                      !useTruck
                        ? 'border-[#B91C1C]/45 bg-[#F2F2EF]'
                        : 'border-[#17181A]/14 bg-[#FCFCFB]'
                    }`}
                  >
                    <div className='mb-2 flex items-center justify-between gap-2'>
                      <span className='inline-flex items-center gap-2 text-base font-bold text-[#17181A] sm:text-lg'>
                        <Tractor className='h-4 w-4 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
                        <span>
                          {!hasCombinedSlip && selectedProduct.fleetType === 'cement'
                            ? t.fleetTractorCement
                            : t.fleetTractorBrick}
                        </span>
                      </span>
                      <span
                        data-testid='tractor-badge'
                        className={`inline-flex items-center gap-2 rounded-[6px] px-2.5 py-1 font-mono text-xs font-semibold sm:text-sm ${
                          !useTruck
                            ? 'bg-[#B91C1C]/12 text-[#B91C1C]'
                            : 'bg-[#E6E5E0] text-[#555961]'
                        }`}
                      >
                        {!useTruck && <span className='h-2 w-2 rounded-full bg-[#B91C1C]' aria-hidden='true' />}
                        <span>{!useTruck ? t.badgeRecommended : t.badgeAlternate}</span>
                      </span>
                    </div>
                    <div className='font-heading flex items-baseline gap-2 text-3xl font-bold text-[#17181A] tabular-nums sm:text-4xl'>
                      <SlidingNumber value={trolleyTrips} />
                      <span className='font-sans text-base font-medium text-[#383B40]'>
                        {trolleyTrips === 1 ? t.tripWord : t.tripsWord}
                      </span>
                    </div>
                    <p className='mt-2 text-sm leading-relaxed text-[#383B40] sm:text-base'>
                      {tractorNoteText}
                    </p>
                  </div>

                  {/* Heavy Truck Card */}
                  <div
                    className={`rounded-[12px] border p-5 sm:p-6 surface-transition ${
                      useTruck
                        ? 'border-[#B91C1C]/45 bg-[#F2F2EF]'
                        : 'border-[#17181A]/14 bg-[#FCFCFB]'
                    }`}
                  >
                    <div className='mb-2 flex items-center justify-between gap-2'>
                      <span className='inline-flex items-center gap-2 text-base font-bold text-[#17181A] sm:text-lg'>
                        <Truck className='h-4 w-4 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
                        <span>{t.fleetTruck}</span>
                      </span>
                      <span
                        data-testid='truck-badge'
                        className={`inline-flex items-center gap-2 rounded-[6px] px-2.5 py-1 font-mono text-xs font-semibold sm:text-sm ${
                          useTruck
                            ? 'bg-[#B91C1C]/12 text-[#B91C1C]'
                            : 'bg-[#E6E5E0] text-[#555961]'
                        }`}
                      >
                        {useTruck && <span className='h-2 w-2 rounded-full bg-[#B91C1C]' aria-hidden='true' />}
                        <span>{useTruck ? t.badgeRecommended : t.badgeAlternate}</span>
                      </span>
                    </div>
                    <div className='font-heading flex items-baseline gap-2 text-3xl font-bold text-[#17181A] tabular-nums sm:text-4xl'>
                      <SlidingNumber value={truckTrips} />
                      <span className='font-sans text-base font-medium text-[#383B40]'>
                        {truckTrips === 1 ? t.tripWord : t.tripsWord}
                      </span>
                    </div>
                    <p className='mt-2 text-sm leading-relaxed text-[#383B40] sm:text-base'>
                      {truckNoteText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <section id='gallery' className='py-12 sm:py-16 lg:py-20'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
              <div className='mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end'>
                <div className='max-w-2xl'>
                  <h2 className='section-display-type text-[#17181A]'>{t.galTitle}</h2>
                  <p className='mt-2 text-base font-medium text-[#383B40] sm:text-lg'>{t.galSub}</p>
                </div>

                {/* Mobile Swipe Rail Controls */}
                <div className='flex items-center justify-between gap-3 sm:hidden'>
                  <span className='font-mono text-sm font-semibold text-[#555961] tabular-nums'>
                    {formatTwoDigits(galleryIdx + 1)} / {formatTwoDigits(GALLERY_ITEMS.length)}
                  </span>
                  <div className='flex items-center gap-2'>
                    <button
                      type='button'
                      onClick={() =>
                        scrollRailTo(
                          galleryRailRef.current,
                          galleryIdx - 1,
                          GALLERY_ITEMS.length,
                          setGalleryIdx
                        )
                      }
                      disabled={galleryIdx === 0}
                      aria-label='Previous gallery card'
                      className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[8px] border border-[#17181A]/18 bg-[#FCFCFB] text-[#17181A] surface-transition disabled:opacity-40'
                    >
                      <ChevronLeft className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                    </button>
                    <button
                      type='button'
                      onClick={() =>
                        scrollRailTo(
                          galleryRailRef.current,
                          galleryIdx + 1,
                          GALLERY_ITEMS.length,
                          setGalleryIdx
                        )
                      }
                      disabled={galleryIdx >= GALLERY_ITEMS.length - 1}
                      aria-label='Next gallery card'
                      className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[8px] border border-[#17181A]/18 bg-[#FCFCFB] text-[#17181A] surface-transition disabled:opacity-40'
                    >
                      <ChevronRight className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                    </button>
                  </div>
                </div>
              </div>

              <div
                ref={galleryRailRef}
                onScroll={() =>
                  handleRailScroll(galleryRailRef.current, GALLERY_ITEMS.length, setGalleryIdx)
                }
                className='no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3'
              >
                {GALLERY_ITEMS.map((item) => {
                  const gCopy = item.copy[lang];
                  return (
                    <MorphingDialog
                      key={item.id}
                      transition={{ type: 'tween', duration: 0.28, ease: EASE_OUT }}
                    >
                      <MorphingDialogTrigger
                        ariaLabel={`${gCopy.title} - ${t.zoomLabel}`}
                        className='flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[12px] border border-[#17181A]/14 bg-[#FCFCFB] text-left surface-transition hover:border-[#17181A]/30 sm:w-auto'
                      >
                        <div className='relative aspect-[4/3] w-full overflow-hidden border-b border-[#17181A]/12 bg-[#E6E5E0]'>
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
                          <span className='absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-[6px] bg-[#151719]/90 px-3 py-1.5 text-xs font-semibold text-[#F4F5F6] sm:text-sm'>
                            <ZoomIn className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                            <span>{t.zoomLabel}</span>
                          </span>
                        </div>
                        <div className='p-5 sm:p-6'>
                          <MorphingDialogTitle>
                            <h3 className='text-lg font-bold text-[#17181A] sm:text-xl'>
                              {gCopy.title}
                            </h3>
                          </MorphingDialogTitle>
                          <p className='mt-2 text-base leading-relaxed text-[#383B40]'>
                            {gCopy.desc}
                          </p>
                        </div>
                      </MorphingDialogTrigger>

                      <MorphingDialogContainer>
                        <MorphingDialogContent className='relative w-full max-w-2xl overflow-hidden rounded-[16px] border border-[#17181A]/16 bg-[#FCFCFB]'>
                          <div className='aspect-[16/10] w-full border-b border-[#17181A]/12 bg-[#E6E5E0]'>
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
                                <h3 className='text-xl font-bold text-[#17181A] sm:text-2xl'>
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
                                <p className='mt-1.5 text-base text-[#383B40]'>{gCopy.desc}</p>
                              </MorphingDialogDescription>
                            </div>
                            <motion.a
                              whileTap={{ scale: 0.98 }}
                              transition={TAP_TRANSITION}
                              href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.lightboxWaMsg)}`}
                              target='_blank'
                              rel='noopener noreferrer'
                              className='inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#B91C1C] px-5 text-base font-semibold text-[#FCFCFB] surface-transition hover:bg-[#991B1B]'
                            >
                              <WhatsAppIcon />
                              <span>{t.lightboxWaText}</span>
                            </motion.a>
                          </div>
                          <MorphingDialogClose className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[8px] border border-[#F4F5F6]/25 bg-[#151719]/90 text-[#F4F5F6] surface-transition hover:bg-[#151719]' />
                        </MorphingDialogContent>
                      </MorphingDialogContainer>
                    </MorphingDialog>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Local Builders & Contractors Testimonials */}
          <section id='reviews' className='border-t border-[#17181A]/14 bg-[#FCFCFB] py-12 sm:py-16 lg:py-20'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
              <div className='mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end'>
                <div className='max-w-2xl'>
                  <h2 className='section-display-type text-[#17181A]'>{t.testiTitle}</h2>
                  <p className='mt-2 text-base font-medium text-[#383B40] sm:text-lg'>{t.testiSub}</p>
                </div>

                {/* Mobile Swipe Rail Controls */}
                <div className='flex items-center justify-between gap-3 sm:hidden'>
                  <span className='font-mono text-sm font-semibold text-[#555961] tabular-nums'>
                    {formatTwoDigits(reviewsIdx + 1)} / {formatTwoDigits(reviewItems.length)}
                  </span>
                  <div className='flex items-center gap-2'>
                    <button
                      type='button'
                      onClick={() =>
                        scrollRailTo(
                          reviewsRailRef.current,
                          reviewsIdx - 1,
                          reviewItems.length,
                          setReviewsIdx
                        )
                      }
                      disabled={reviewsIdx === 0}
                      aria-label='Previous builder review'
                      className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[8px] border border-[#17181A]/18 bg-[#F2F2EF] text-[#17181A] surface-transition disabled:opacity-40'
                    >
                      <ChevronLeft className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                    </button>
                    <button
                      type='button'
                      onClick={() =>
                        scrollRailTo(
                          reviewsRailRef.current,
                          reviewsIdx + 1,
                          reviewItems.length,
                          setReviewsIdx
                        )
                      }
                      disabled={reviewsIdx >= reviewItems.length - 1}
                      aria-label='Next builder review'
                      className='inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[8px] border border-[#17181A]/18 bg-[#F2F2EF] text-[#17181A] surface-transition disabled:opacity-40'
                    >
                      <ChevronRight className='h-4 w-4' strokeWidth={1.5} aria-hidden='true' />
                    </button>
                  </div>
                </div>
              </div>

              <div
                ref={reviewsRailRef}
                onScroll={() =>
                  handleRailScroll(reviewsRailRef.current, reviewItems.length, setReviewsIdx)
                }
                className='no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3'
              >
                {reviewItems.map((rev) => (
                  <article
                    key={rev.author}
                    className='flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-[12px] border border-[#17181A]/14 bg-[#F2F2EF] p-6 sm:w-auto'
                  >
                    <p className='mb-6 text-base leading-relaxed font-medium text-[#17181A]'>
                      {rev.text}
                    </p>

                    <div className='flex items-center gap-3 border-t border-[#17181A]/10 pt-4'>
                      <div
                        className='flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#17181A]/16 bg-[#E6E5E0] font-mono text-sm font-semibold text-[#17181A]'
                        aria-hidden='true'
                      >
                        {rev.initials}
                      </div>
                      <div>
                        <h3 className='text-lg font-bold text-[#17181A]'>{rev.author}</h3>
                        <p className='text-sm font-medium text-[#383B40]'>{rev.role}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer
          lang={lang}
          onSelectProduct={(k) => handleSelectProductInCalc(k, true)}
          isPlantOpen={isPlantOpen}
        />

        {/* Mobile Bottom Bar */}
        <div
          className='fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[#17181A]/14 bg-[#FCFCFB] px-4 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] lg:hidden'
          role='region'
          aria-label='Quick actions'
        >
          <motion.a
            whileTap={{ scale: 0.98 }}
            transition={TAP_TRANSITION}
            href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
            className='inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[8px] border border-[#17181A]/20 bg-[#E6E5E0] px-2 text-sm font-semibold whitespace-nowrap text-[#17181A]'
          >
            <Phone className='h-4 w-4 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
            <span>{t.mobileCall}</span>
          </motion.a>
          <motion.a
            whileTap={{ scale: 0.98 }}
            transition={TAP_TRANSITION}
            href='#calculator'
            className='inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[8px] border border-[#17181A]/20 bg-[#E6E5E0] px-2 text-sm font-semibold whitespace-nowrap text-[#17181A]'
          >
            <Calculator className='h-4 w-4 text-[#383B40]' strokeWidth={1.5} aria-hidden='true' />
            <span>{t.mobileCalc}</span>
          </motion.a>
          <motion.a
            whileTap={{ scale: 0.98 }}
            transition={TAP_TRANSITION}
            href={`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(t.mobileWaMsg)}`}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#B91C1C] px-2 text-sm font-semibold whitespace-nowrap text-[#FCFCFB]'
          >
            <WhatsAppIcon />
            <span>{t.mobileWa}</span>
          </motion.a>
        </div>
      </div>
    </MotionConfig>
  );
}
