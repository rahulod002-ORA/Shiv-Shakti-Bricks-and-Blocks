export type Lang = 'gu' | 'hi' | 'en';
export type ProductKey =
  | 'std_brick'
  | 'heavy_brick'
  | 'block_6'
  | 'block_8'
  | 'cement_opc'
  | 'cement_ppc';

export type FleetType = 'brick' | 'block' | 'cement';
export type ProductTabKey = 'all' | 'bricks' | 'cement';

export const OFFICE_PHONE = '919274484130';
export const DISPLAY_PHONE = '92744 84130';
export const MAPS_URL = 'https://maps.app.goo.gl/SEQ94nwGX8nm4Xui6?g_st=aw';

export interface ProductSpecRow {
  labelKey: 'specSize' | 'specStrength' | 'specUse' | 'specGrade' | 'specSpeed' | 'specPack';
  valKey: string;
}

export interface ProductItem {
  key: ProductKey;
  categoryGroup: 'bricks' | 'cement';
  fleetType: FleetType;
  rate: number;
  rateDisplay: string;
  defaultQty: number;
  step: number;
  presets: number[];
  tractorCap: number;
  truckCap: number;
  truckThreshold: number;
  imgBase: string;
  badgeColorClass: string;
  priceColorClass: string;
  btnColorClass: string;
  specs: ProductSpecRow[];
  copy: Record<
    Lang,
    {
      title: string;
      shortName: string;
      badge: string;
      desc: string;
      alt: string;
    }
  >;
}

export const PRODUCTS: ProductItem[] = [
  {
    key: 'std_brick',
    categoryGroup: 'bricks',
    fleetType: 'brick',
    rate: 6.5,
    rateDisplay: '6.50',
    defaultQty: 3000,
    step: 500,
    presets: [2000, 3000, 5000, 10000],
    tractorCap: 2800,
    truckCap: 7000,
    truckThreshold: 4000,
    imgBase: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343',
    badgeColorClass: 'bg-red-700/95 text-white',
    priceColorClass: 'text-red-700',
    btnColorClass: 'bg-red-700 hover:bg-red-800 text-white',
    specs: [
      { labelKey: 'specSize', valKey: 'p1SizeVal' },
      { labelKey: 'specStrength', valKey: 'p1StrVal' },
      { labelKey: 'specUse', valKey: 'p1UseVal' },
    ],
    copy: {
      gu: {
        title: 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ (9" x 4" x 3")',
        shortName: 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ (9" x 4" x 3")',
        badge: 'હાઇડ્રોલિક સિમેન્ટ ઈંટ',
        desc: 'સિમેન્ટ, રેતી, કપચીનું સપ્રમાણ મિશ્રણ અને હાઇ-પ્રેશર મશીનથી બનેલ. એકસમાન 90° ધાર અને ૨૫% પ્લાસ્ટર બચાવે.',
        alt: 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ 9x4x3',
      },
      hi: {
        title: 'स्टैंडर्ड सीमेंट ईंट (9" x 4" x 3")',
        shortName: 'स्टैंडर्ड सीमेंट ईंट (9" x 4" x 3")',
        badge: 'हाइड्रोलिक सीमेंट ईंट',
        desc: 'सीमेंट, रेत, कपची का संतुलित मिश्रण व उच्च दबाव। सटीक 90° किनारे और 25% प्लास्टर बचत।',
        alt: 'स्टैंडर्ड सीमेंट ईंट 9x4x3',
      },
      en: {
        title: 'Standard Concrete Brick (9" x 4" x 3")',
        shortName: 'Standard Concrete Brick (9" x 4" x 3")',
        badge: 'Hydraulic Brick',
        desc: 'Engineered mix of cement, washed sand, and stone chips. Razor-sharp 90° edges save up to 25% mortar.',
        alt: 'Standard Cement Concrete Brick 9x4x3',
      },
    },
  },
  {
    key: 'heavy_brick',
    categoryGroup: 'bricks',
    fleetType: 'brick',
    rate: 7.0,
    rateDisplay: '7.00',
    defaultQty: 3000,
    step: 500,
    presets: [2000, 3000, 5000, 10000],
    tractorCap: 2600,
    truckCap: 6500,
    truckThreshold: 4000,
    imgBase: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f',
    badgeColorClass: 'bg-red-700/95 text-white',
    priceColorClass: 'text-red-700',
    btnColorClass: 'bg-red-700 hover:bg-red-800 text-white',
    specs: [
      { labelKey: 'specSize', valKey: 'p2SizeVal' },
      { labelKey: 'specStrength', valKey: 'p2StrVal' },
      { labelKey: 'specUse', valKey: 'p2UseVal' },
    ],
    copy: {
      gu: {
        title: 'હેવી સિમેન્ટ કોંક્રિટ ઈંટ (9" x 4.5" x 3")',
        shortName: 'હેવી કોંક્રિટ ઈંટ (9" x 4.5" x 3")',
        badge: 'હેવી લોડ-બેરિંગ',
        desc: 'વધારાની પહોળાઈ અને વધુ કોમ્પેક્શન સાથે પાયા, ભારે લોડ-બેરિંગ દીવાલો અને બાઉન્ડ્રી માટે શ્રેષ્ઠ.',
        alt: 'હેવી સિમેન્ટ કોંક્રિટ ઈંટ 9x4.5x3',
      },
      hi: {
        title: 'हैवी कंक्रीट ईंट (9" x 4.5" x 3")',
        shortName: 'हैवी कंक्रीट ईंट (9" x 4.5" x 3")',
        badge: 'हैवी लोड-बेयरिंग',
        desc: 'अतिरिक्त चौड़ाई व अधिक मजबूती के साथ नींव, भार वहन करने वाली दीवारों हेतु सर्वोत्तम।',
        alt: 'हैवी सीमेंट ईंट 9x4.5x3',
      },
      en: {
        title: 'Heavy Concrete Brick (9" x 4.5" x 3")',
        shortName: 'Heavy Concrete Brick (9" x 4.5" x 3")',
        badge: 'Heavy Load-Bearing',
        desc: 'Wider width and higher compaction ideal for foundational masonry, load-bearing walls, and perimeters.',
        alt: 'Heavy Cement Concrete Brick 9x4.5x3',
      },
    },
  },
  {
    key: 'block_6',
    categoryGroup: 'bricks',
    fleetType: 'block',
    rate: 32,
    rateDisplay: '32.00',
    defaultQty: 1000,
    step: 100,
    presets: [500, 1000, 2000, 4000],
    tractorCap: 500,
    truckCap: 1200,
    truckThreshold: 700,
    imgBase: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23',
    badgeColorClass: 'bg-red-700/95 text-white',
    priceColorClass: 'text-red-700',
    btnColorClass: 'bg-red-700 hover:bg-red-800 text-white',
    specs: [
      { labelKey: 'specSize', valKey: 'p3SizeVal' },
      { labelKey: 'specGrade', valKey: 'p3GradeVal' },
      { labelKey: 'specSpeed', valKey: 'p3SpeedVal' },
    ],
    copy: {
      gu: {
        title: '૬ ઇંચ સિમેન્ટ સોલિડ બ્લોક (12" x 6" x 8")',
        shortName: '૬ ઇંચ સોલિડ બ્લોક (12" x 6" x 8")',
        badge: '૬ ઇંચ સોલિડ બ્લોક',
        desc: '૪ સામાન્ય ઈંટો બરાબર એક બ્લોક. ઝડપી ચણતર, ઓછી મજૂરી અને અત્યંત મજબૂત કમ્પાઉન્ડ દીવાલ.',
        alt: '૬ ઇંચ સોલિડ કોંક્રિટ બ્લોક',
      },
      hi: {
        title: '६ इंच सीमेंट सॉलिड ब्लॉक (12" x 6" x 8")',
        shortName: '६ इंच सॉलिड ब्लॉक (12" x 6" x 8")',
        badge: '६ इंच सॉलिड ब्लॉक',
        desc: '4 सामान्य ईंटों के बराबर एक ब्लॉक। तीव्र चिनाई, कम मजदूरी और बेहद मजबूत बाउंड्री।',
        alt: '6 इंच सॉलिड ब्लॉक',
      },
      en: {
        title: '6-Inch Solid Concrete Block (12" x 6" x 8")',
        shortName: '6-Inch Solid Block (12" x 6" x 8")',
        badge: '6-Inch Solid Block',
        desc: 'Equivalent to 4 standard bricks. Delivers 3x faster wall construction and massive labor savings.',
        alt: '6-Inch Solid Concrete Block',
      },
    },
  },
  {
    key: 'block_8',
    categoryGroup: 'bricks',
    fleetType: 'block',
    rate: 42,
    rateDisplay: '42.00',
    defaultQty: 1000,
    step: 100,
    presets: [500, 1000, 2000, 4000],
    tractorCap: 380,
    truckCap: 900,
    truckThreshold: 550,
    imgBase: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a',
    badgeColorClass: 'bg-red-700/95 text-white',
    priceColorClass: 'text-red-700',
    btnColorClass: 'bg-red-700 hover:bg-red-800 text-white',
    specs: [
      { labelKey: 'specSize', valKey: 'p4SizeVal' },
      { labelKey: 'specGrade', valKey: 'p4GradeVal' },
      { labelKey: 'specUse', valKey: 'p4UseVal' },
    ],
    copy: {
      gu: {
        title: '૮ ઇંચ હેવી સોલિડ બ્લોક (12" x 8" x 8")',
        shortName: '૮ ઇંચ હેવી સોલિડ બ્લોક (12" x 8" x 8")',
        badge: '૮ ઇંચ હેવી બ્લોક',
        desc: 'કોમર્શિયલ બિલ્ડિંગ, વેરહાઉસ, ગોડાઉન અને ફેક્ટરી બાઉન્ડ્રી વોલ માટે હેવી-ડ્યુટી મજબૂતી.',
        alt: '૮ ઇંચ હેવી સોલિડ બ્લોક',
      },
      hi: {
        title: '८ इंच हैवी सॉलिड ब्लॉक (12" x 8" x 8")',
        shortName: '८ इंच हैवी सॉलिड ब्लॉक (12" x 8" x 8")',
        badge: '८ इंच हैवी ब्लॉक',
        desc: 'कमर्शियल बिल्डिंग, वेयरहाउस और फैक्ट्री बाउंड्री वॉल के लिए अत्यधिक टिकाऊ ब्लॉक।',
        alt: '8 इंच हैवी सॉलिड ब्लॉक',
      },
      en: {
        title: '8-Inch Heavy Solid Block (12" x 8" x 8")',
        shortName: '8-Inch Heavy Solid Block (12" x 8" x 8")',
        badge: '8-Inch Heavy Block',
        desc: 'High-density concrete block designed for commercial warehouses, factory walls, and basements.',
        alt: '8-Inch Heavy Solid Concrete Block',
      },
    },
  },
  {
    key: 'cement_opc',
    categoryGroup: 'cement',
    fleetType: 'cement',
    rate: 370,
    rateDisplay: '370.00',
    defaultQty: 50,
    step: 10,
    presets: [20, 50, 100, 200],
    tractorCap: 100,
    truckCap: 300,
    truckThreshold: 120,
    imgBase: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd',
    badgeColorClass: 'bg-sky-700 text-white',
    priceColorClass: 'text-sky-700',
    btnColorClass: 'bg-sky-700 hover:bg-sky-800 text-white',
    specs: [
      { labelKey: 'specPack', valKey: 'p5PackVal' },
      { labelKey: 'specGrade', valKey: 'p5GradeVal' },
      { labelKey: 'specUse', valKey: 'p5UseVal' },
    ],
    copy: {
      gu: {
        title: 'ઓ.પી.સી. ૫૩ ગ્રેડ સિમેન્ટ (50 kg બેગ)',
        shortName: 'ઓ.પી.સી. ૫૩ ગ્રેડ સિમેન્ટ (50kg બેગ)',
        badge: '૫૩ ગ્રેડ સિમેન્ટ',
        desc: 'અગ્રણી બ્રાન્ડ્સની ઓરિજિનલ સીલબંધ ૫૩ ગ્રેડ સિમેન્ટ. RCC સ્લેબ, કોલમ, પાયા અને હાઇ-સ્ટ્રેન્થ બાંધકામ માટે શ્રેષ્ઠ.',
        alt: 'ઓ.પી.સી. ૫૩ ગ્રેડ સિમેન્ટ બેગ 50kg',
      },
      hi: {
        title: 'ओ.पी.सी. ५३ ग्रेड सीमेंट (50 kg बैग)',
        shortName: 'ओ.पी.सी. ५३ ग्रेड सीमेंट (50kg बैग)',
        badge: '५३ ग्रेड सीमेंट',
        desc: 'प्रमुख ब्रांड्स की सीलबंद 53 ग्रेड सीमेंट। RCC स्लैब, कॉलम, नींव व भारी कंक्रीट कार्य हेतु।',
        alt: 'ओपीसी 53 ग्रेड सीमेंट बैग',
      },
      en: {
        title: 'OPC 53 Grade Cement (50 kg Bag)',
        shortName: 'OPC 53 Grade Cement (50 kg Bag)',
        badge: '53 Grade Cement',
        desc: 'Fresh sealed 53 Grade cement from premier manufacturers. Best for RCC slabs, columns, and structural footing.',
        alt: 'OPC 53 Grade Cement 50kg Bag',
      },
    },
  },
  {
    key: 'cement_ppc',
    categoryGroup: 'cement',
    fleetType: 'cement',
    rate: 350,
    rateDisplay: '350.00',
    defaultQty: 50,
    step: 10,
    presets: [20, 50, 100, 200],
    tractorCap: 100,
    truckCap: 300,
    truckThreshold: 120,
    imgBase: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758',
    badgeColorClass: 'bg-teal-700 text-white',
    priceColorClass: 'text-teal-700',
    btnColorClass: 'bg-teal-700 hover:bg-teal-800 text-white',
    specs: [
      { labelKey: 'specPack', valKey: 'p6PackVal' },
      { labelKey: 'specGrade', valKey: 'p6GradeVal' },
      { labelKey: 'specUse', valKey: 'p6UseVal' },
    ],
    copy: {
      gu: {
        title: 'પી.પી.સી. વેધર-પ્રૂફ સિમેન્ટ (50 kg બેગ)',
        shortName: 'પી.પી.સી. વેધર-પ્રૂફ સિમેન્ટ (50kg બેગ)',
        badge: 'પી.પી.સી. સિમેન્ટ',
        desc: 'ઈંટોના ચણતર અને પ્લાસ્ટર માટે સ્પેશિયલ પોર્ટલેન્ડ પોઝોલાના સિમેન્ટ. તિરાડ-મુક્ત, ડેમ્પ-પ્રૂફ અને સુંવાળું ફિનિશિંગ.',
        alt: 'પી.પી.સી. સિમેન્ટ બેગ 50kg',
      },
      hi: {
        title: 'पी.पी.सी. वेदर-प्रूफ सीमेंट (50 kg बैग)',
        shortName: 'पी.पी.सी. वेदर-प्रूफ सीमेंट (50kg बैग)',
        badge: 'पी.पी.सी. सीमेंट',
        desc: 'ईंट चिनाई और प्लास्टर के लिए विशेष सीमेंट। दरार-मुक्त, नमी-रोधी और चिकनी फिनिश।',
        alt: 'पीपीसी वेदर-प्रूफ सीमेंट बैग',
      },
      en: {
        title: 'PPC Weather-Shield Cement (50 kg Bag)',
        shortName: 'PPC Weather-Shield Cement (50 kg Bag)',
        badge: 'PPC Cement',
        desc: 'Special Portland Pozzolana Cement formulated for durable brick masonry, crack-free plastering, and waterproofing.',
        alt: 'PPC Weather-Shield Cement 50kg Bag',
      },
    },
  },
];

export interface GalleryItem {
  id: string;
  imgBase: string;
  copy: Record<Lang, { title: string; desc: string }>;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'press',
    imgBase: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd',
    copy: {
      gu: {
        title: 'હાઇડ્રોલિક મશીન પ્રેસિંગ વર્ક',
        desc: 'સિમેન્ટ, રેતી અને કપચીનું ભારે હાઇડ્રોલિક દબાણ આપીને ઉચ્ચ મજબૂતીની ઈંટો તૈયાર કરવામાં આવે છે.',
      },
      hi: {
        title: 'हाइड्रोलिक मशीन प्रेसिंग कार्य',
        desc: 'सीमेंट, रेत और कपची को भारी हाइड्रोलिक दबाव देकर उच्च गुणवत्ता की मजबूत ईंटें बनाई जाती हैं।',
      },
      en: {
        title: 'Hydraulic Machine Pressing',
        desc: 'Heavy hydraulic vibration pressing compacts cement, washed sand, and gravel for maximum strength.',
      },
    },
  },
  {
    id: 'yard',
    imgBase: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343',
    copy: {
      gu: {
        title: 'સિમેન્ટ ઈંટોનો વિશાળ સ્ટોકયાર્ડ',
        desc: 'ચોક્કસ 90° ખૂણા અને સુંવાળી સપાટી ધરાવતી ઈંટો જે ચણતરમાં પ્લાસ્ટરનો ખર્ચ ૨૫% ઘટાડે છે.',
      },
      hi: {
        title: 'सीमेंट ईंटों का विशाल स्टॉकयार्ड',
        desc: 'सटीक 90° किनारों वाली ईंटें जो चिनाई के समय सीमेंट-मसाले और प्लास्टर का खर्च 25% तक बचाती हैं।',
      },
      en: {
        title: 'Finished Stockyard Ready For Dispatch',
        desc: 'Uniform 90-degree edges and smooth texture that saves up to 25% on wall plaster mortar.',
      },
    },
  },
  {
    id: 'curing',
    imgBase: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f',
    copy: {
      gu: {
        title: 'વોટર ક્યોરિંગ અને પ્રાકૃતિક પાકવણી',
        desc: 'ઈંટની મહત્તમ લોડ સહન ક્ષમતા હાંસલ કરવા માટે નિયમિત ૭ થી ૧૦ દિવસ પાણી છંટકાવ કરવામાં આવે છે.',
      },
      hi: {
        title: 'वॉटर क्योरिंग और प्राकृतिक तराई',
        desc: 'अधिकतम भार क्षमता और टिकाऊपन के लिए ईंटों को 7 से 10 दिनों तक नियमित पानी से पकाया जाता है।',
      },
      en: {
        title: 'Water Curing & Sun Hydration Yard',
        desc: 'Dedicated 7 to 10 days of continuous water curing to achieve complete structural compressive hardness.',
      },
    },
  },
  {
    id: 'cement-warehouse',
    imgBase: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758',
    copy: {
      gu: {
        title: 'સિમેન્ટ બેગ્સ સ્ટોક અને સપ્લાય ગોડાઉન',
        desc: 'બાંધકામ માટે તમામ અગ્રણી બ્રાન્ડની અસલ, તાજી સીલબંધ સિમેન્ટ બેગ્સનું મોટું હોલસેલ ગોડાઉન.',
      },
      hi: {
        title: 'सीमेंट बैग्स स्टॉक और थोक सप्लायर',
        desc: 'निर्माण कार्य के लिए सभी प्रमुख ब्रांड्स की 100% ओरिजिनल 50kg सीमेंट बैग्स का थोक स्टॉक।',
      },
      en: {
        title: 'Cement Bags Warehouse & Bulk Supply',
        desc: 'Factory-direct warehouse holding sealed 50kg cement bags from premier brands for immediate site supply.',
      },
    },
  },
  {
    id: 'testing',
    imgBase: 'https://images.unsplash.com/photo-1578632767115-351597cf2477',
    copy: {
      gu: {
        title: 'કોંક્રિટ બ્લોક્સ અને ઈંટ ક્વોલિટી ટેસ્ટિંગ',
        desc: 'હાઇડ્રોલિક કોમ્પેક્શન અને લોડ સહન ક્ષમતાનું કડક લેબ પરીક્ષણ જેથી ઈંટ ક્યારેય તૂટે નહીં.',
      },
      hi: {
        title: 'कंक्रीट ब्लॉक्स व ईंट मजबूती टेस्टिंग',
        desc: 'हाइड्रोलिक कॉम्पेक्शन और वजन क्षमता की सटीक जांच ताकि हर दीवार दशकों तक अभेद्य रहे।',
      },
      en: {
        title: 'Compressive Load & Density Testing',
        desc: 'Rigorous quality and compressive stress testing ensuring consistent M20-M30 structural concrete integrity.',
      },
    },
  },
  {
    id: 'fleet',
    imgBase: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d',
    copy: {
      gu: {
        title: 'ટ્રેક્ટર-ટ્રોલી અને ટ્રક ડિલિવરી',
        desc: 'બનાસકાંઠા, થરાદ, ધાનેરા અને વાવ પંથકમાં સાઈટ પર ઓછામાં ઓછી તૂટફૂટ સાથે સમયસર ડિલિવરી.',
      },
      hi: {
        title: 'ट्रैक्टर-ट्रॉली और ट्रक द्वारा डिलीवरी',
        desc: 'बनासकांठा, थराद, धानेरा और वाव क्षेत्र में न्यूनतम टूट-फूट के साथ समय पर सुरक्षित डिलीवरी।',
      },
      en: {
        title: 'Fleet Dispatch to Construction Sites',
        desc: 'Fast tractor-trolley and heavy truck transport directly to your foundation site with low breakage.',
      },
    },
  },
];

export const TESTIMONIALS: Record<
  Lang,
  Array<{ text: string; author: string; role: string; initials: string; avatarClass: string }>
> = {
  gu: [
    {
      text: '"શિવશક્તિની હાઇડ્રોલિક સિમેન્ટ ઈંટોની કિનારીઓ અને માપ એકદમ ચોરસ હોય છે. ચણતરમાં પ્લાસ્ટરનો ૨૫% સિમેન્ટ બચી જાય છે અને દીવાલ એકદમ સીધી બને છે."',
      author: 'પ્રવીણભાઈ પટેલ',
      role: 'બિલ્ડિંગ કોન્ટ્રાક્ટર, થરાદ',
      initials: 'પ્ર',
      avatarClass: 'from-red-700 to-red-900',
    },
    {
      text: '"શિવશક્તિની તમામ સાઈઝની સિમેન્ટ કોંક્રિટ ઈંટો અને સાથે સિમેન્ટ બેગ્સનું એક જ જગ્યાએથી સપ્લાય મળવાથી અમારું સાઈટ વર્ક ખૂબ સરળ થઈ ગયું. સમયસર ટ્રેક્ટર ડિલિવરી અને વ્યાજબી ભાવ."',
      author: 'દિનેશભાઈ ચૌધરી',
      role: 'બંગલો & ફાર્મહાઉસ ડેવલપર, ધાનેરા',
      initials: 'દિ',
      avatarClass: 'from-sky-700 to-sky-900',
    },
    {
      text: '"મોટી બાઉન્ડ્રી વોલ અને કમ્પાઉન્ડ માટે અમે ફક્ત શિવશક્તિના સોલિડ બ્લોક્સ પસંદ કરીએ છીએ. કામ ૩ ગણું ઝડપી પૂરું થાય છે અને મજૂરી ખર્ચમાં મોટો ફાયદો થાય છે."',
      author: 'જગદીશભાઈ પ્રજાપતિ',
      role: 'સિવિલ કન્સ્ટ્રક્શન, વાવ / રાહ',
      initials: 'જ',
      avatarClass: 'from-emerald-700 to-emerald-950',
    },
  ],
  hi: [
    {
      text: '"शिवशक्ति की हाइड्रोलिक सीमेंट ईंटों के किनारे और माप एकदम सटीक होते हैं। चिनाई में प्लास्टर का 25% सीमेंट बचता है और दीवार बिल्कुल सीधी बनती है।"',
      author: 'प्रवीणभाई पटेल',
      role: 'बिल्डिंग ठेकेदार, थराद',
      initials: 'प्र',
      avatarClass: 'from-red-700 to-red-900',
    },
    {
      text: '"शिवशक्ति की सभी साइज की सीमेंट कंक्रीट ईंटों और साथ में सीमेंट बैग्स की एक ही स्थान से आपूर्ति मिलने से हमारा काम बहुत आसान हो गया। समय पर सुरक्षित डिलीवरी और वाजिब थोक दरें।"',
      author: 'दिनेशभाई चौधरी',
      role: 'बंगला और फार्महाउस डेवलपर, धानेरा',
      initials: 'दि',
      avatarClass: 'from-sky-700 to-sky-900',
    },
    {
      text: '"लंबी बाउंड्री वॉल और परिसर के लिए हम केवल शिवशक्ति के सॉलिड ब्लॉक उपयोग करते हैं। काम ३ गुना तेजी से होता है और लेबर खर्च बहुत कम आता है।"',
      author: 'जगदीशभाई प्रजापति',
      role: 'सिविल निर्माण, वाव / राह',
      initials: 'ज',
      avatarClass: 'from-emerald-700 to-emerald-950',
    },
  ],
  en: [
    {
      text: '"Shivshakti hydraulic cement bricks have razor-sharp 90° edges and uniform size. We save up to 25% plaster cement on every wall with zero curvature."',
      author: 'Pravinbhai Patel',
      role: 'Building Contractor, Tharad',
      initials: 'PP',
      avatarClass: 'from-red-700 to-red-900',
    },
    {
      text: '"Getting both precision-sized cement concrete bricks and bulk cement bags from one reliable manufacturer in Rah made our project logistics completely seamless. Zero breakage and prompt dispatch."',
      author: 'Dineshbhai Chaudhary',
      role: 'Bungalow & Farmhouse Developer, Dhanera',
      initials: 'DC',
      avatarClass: 'from-sky-700 to-sky-900',
    },
    {
      text: '"For long perimeter boundary walls and industrial yards, we exclusively use Shivshakti solid concrete blocks. Work speeds up 3x and masonry labor drops substantially."',
      author: 'Jagdishbhai Prajapati',
      role: 'Civil Construction, Vav / Rah',
      initials: 'JP',
      avatarClass: 'from-emerald-700 to-emerald-950',
    },
  ],
};

export const UI_COPY = {
  gu: {
    pageTitle: 'શિવશક્તિ બ્રિક્સ & બ્લોક | Shivshakti Bricks & Block - રાહ, થરાદ (બનાસકાંઠા)',
    brandTitle: 'શિવશક્તિ બ્રિક્સ & બ્લોક',
    brandSub: 'રાહ • થરાદ (બનાસકાંઠા)',
    navProducts: 'બનાવટો & સિમેન્ટ',
    navCalc: 'ભાવ ગણતરી',
    navGallery: 'ફોટો ગેલેરી',
    navReviews: 'ગ્રાહક પ્રતિસાદ',
    navContacts: 'સંપર્ક',
    navLocation: 'સરનામું',
    navOrderBtn: 'ઓર્ડર કરો',
    mNavProducts: 'બનાવટો & ભાવ',
    mNavCalc: 'ભાવ ગણતરી',
    mNavGallery: 'ફોટો ગેલેરી',
    mNavReviews: 'પ્રતિસાદ',
    mNavLocation: 'સરનામું & મેપ',
    heroHeadingLead: 'હાઇડ્રોલિક સિમેન્ટ કોંક્રિટ ઈંટો (બ્લોક્સ) અને સિમેન્ટ સપ્લાય માટે ભરોસાપાત્ર નામ',
    heroLocChip: 'રાહ - ધાનેરા હાઈવે, હનુમાન ડેરી પાસે, થરાદ • નકશો જુઓ',
    heroQuote:
      '"અમારા કારખાને હાઇડ્રોલિક પ્રેશરથી તૈયાર થતી વિવિધ સાઈઝની સિમેન્ટ કોંક્રિટ ઈંટો તથા સોલિડ બ્લોક્સ ઉત્પાદિત થાય છે અને અસલ સિમેન્ટ બેગ્સ પણ વ્યાજબી હોલસેલ ભાવે મળે છે."',
    heroLead:
      'હાઇડ્રોલિક પ્રેશરથી તૈયાર થયેલ સચોટ માપ, M20-M30 ગ્રેડ મજબૂતી અને વ્યાજબી હોલસેલ રેટ સીધા કારખાનેથી. થરાદ, ધાનેરા, વાવ અને સમગ્ર બનાસકાંઠામાં વાહન ડિલિવરી.',
    heroWhatsApp: 'WhatsApp પર ઓર્ડર કરો',
    heroWaGreeting: 'નમસ્તે શિવશક્તિ બ્રિક્સ, મારે ઈંટોનો ઓર્ડર આપવો છે.',
    heroCall: 'ઓફીસ: 92744 84130',
    heroCalcBtn: 'ભાવ & ફેરા ગણો',
    cardTitle: 'ઓર્ડર માટે સીધો સંપર્ક કરો',
    cardSub: 'ઓફીસ અને પાર્ટનર સંપર્ક — સીધો કોલ કરીને ભાવ અને ડિલિવરી નક્કી કરો',
    partners: [
      { name: 'ગૌતમભાઈ પી. પ્રજાપતિ', tag: 'ઓફીસ નંબર', tagClass: 'bg-red-100 text-red-700', btnClass: 'bg-red-700 hover:bg-red-800' },
      { name: 'અશોકભાઈ બી. ઓડ', tag: 'પાર્ટનર', tagClass: 'bg-sky-100 text-sky-700', btnClass: 'bg-sky-700 hover:bg-sky-800' },
      { name: 'પોપટભાઈ એ. પ્રજાપતિ', tag: 'પાર્ટનર', tagClass: 'bg-amber-100 text-amber-800', btnClass: 'bg-amber-700 hover:bg-amber-800' },
    ],
    prodTitle: 'અમારી બનાવટો અને સિમેન્ટ સપ્લાય',
    prodSub: 'હાઇડ્રોલિક સિમેન્ટ કોંક્રિટ ઈંટો (વિવિધ સાઈઝ) તથા અસલ બિલ્ડિંગ સિમેન્ટ બેગ્સ - હોલસેલ ફેક્ટરી રેટ',
    tabAll: 'બધા (6)',
    tabBricks: 'ઈંટો & બ્લોક્સ (4)',
    tabCement: 'સિમેન્ટ બેગ્સ (2)',
    cat1Title: '૧. સિમેન્ટ કોંક્રિટ ઈંટો અને બ્લોક્સ (વિવિધ સાઈઝ)',
    cat1Desc: 'અમારા પોતાના પ્લાન્ટ પર હાઇડ્રોલિક પ્રેશરથી ઉત્પાદિત M20-M30 ગ્રેડ મજબૂત ઈંટો અને સોલિડ બ્લોક્સ',
    cat1Tag: 'સ્વ-ઉત્પાદન (Factory)',
    cat2Title: '૨. સિમેન્ટ બેગ્સ સપ્લાય (૫૦ કિલો બેગ્સ)',
    cat2Desc: 'બાંધકામ માટે તમામ અગ્રણી બ્રાન્ડની અસલ, તાજી સીલબંધ સિમેન્ટ બેગ્સનું મોટું હોલસેલ સપ્લાય',
    cat2Tag: 'ડાયરેક્ટ સપ્લાયર',
    unitPerText: '/ નંગથી',
    bagPerText: '/ બેગથી',
    orderBtn: 'ગણો & ઓર્ડર',
    specs: {
      specSize: 'સાઈઝ:',
      specStrength: 'તાકાત:',
      specUse: 'ઉપયોગ:',
      specGrade: 'ગ્રેડ:',
      specSpeed: 'ઝડપ:',
      specPack: 'પેકિંગ:',
      p1SizeVal: '9" x 4" x 3" (સ્ટાન્ડર્ડ)',
      p1StrVal: '10.5 - 12.0 N/mm²',
      p1UseVal: 'ઘર, દુકાન અને સામાન્ય ચણતર',
      p2SizeVal: '9" x 4.5" x 3" (હેવી)',
      p2StrVal: '12.0+ N/mm² હાઇ-સ્ટ્રેન્થ',
      p2UseVal: 'પાયો, લોડ-બેરિંગ દીવાલ',
      p3SizeVal: '12" x 6" x 8" (૬ ઇંચ)',
      p3GradeVal: 'M25 - M30 હેવી કોંક્રિટ',
      p3SpeedVal: '૩ ગણું ઝડપી ચણતરકામ',
      p4SizeVal: '12" x 8" x 8" (૮ ઇંચ)',
      p4GradeVal: 'M30 હેવી ડ્યુટી',
      p4UseVal: 'ગોડાઉન, વેરહાઉસ, હાઈ-વોલ',
      p5PackVal: '૫૦ કિલો સીલબંધ બેગ',
      p5GradeVal: 'OPC 53 Grade (IS:12269)',
      p5UseVal: 'RCC સ્લેબ, પાયા, બીમ, કોંક્રિટ',
      p6PackVal: '૫૦ કિલો સીલબંધ બેગ',
      p6GradeVal: 'PPC (IS:1489)',
      p6UseVal: 'ઈંટ ચણતર, પ્લાસ્ટર, ડેમ્પ-પ્રૂફ',
    } as Record<string, string>,
    calcTitle: 'તમારા ઓર્ડરનો અંદાજ મેળવો',
    calcSub: 'જરૂરી ઈંટો, બ્લોક કે સિમેન્ટ બેગની સંખ્યા લખીને વાહન ટ્રાન્સપોર્ટ અને કુલ રકમનો અંદાજ મેળવો',
    lblBrickType: 'બનાવટ / સિમેન્ટ પસંદ કરો',
    optGroupBricks: 'સિમેન્ટ કોંક્રિટ ઈંટો / બ્લોક્સ (Bricks & Blocks)',
    optGroupCement: 'સિમેન્ટ બેગ્સ સપ્લાય (Cement Bags)',
    lblQtyBrick: 'કેટલી ઈંટો જોઈએ છે? (નંગ)',
    lblQtyBlock: 'કેટલા બ્લોક જોઈએ છે? (નંગ)',
    lblQtyCement: 'કેટલી સિમેન્ટ બેગ જોઈએ છે? (૫૦ કિલો)',
    lblLoc: 'તમારું ગામ / સાઈટનું સ્થળ',
    locPlaceholder: 'દા.ત. રાહ, ધાનેરા, થરાદ, વાવ',
    calcEst: 'અંદાજિત રકમ',
    summaryBrickLabel: 'જથ્થો:',
    unitBrick: 'નંગ',
    unitBlock: 'બ્લોક',
    unitCement: 'બેગ (50 kg)',
    calcNote: '*ટ્રાન્સપોર્ટ અંતર મુજબ ગણાશે.',
    calcSendBtn: 'WhatsApp પર ઓર્ડર મેસેજ મોકલો',
    fleetHeader: 'વાહન ટ્રાન્સપોર્ટ અને ફેરાનો અંદાજ',
    fleetTractorBrick: 'ટ્રેક્ટર - ટ્રોલી',
    fleetTractorCement: 'ટ્રેક્ટર / પિકઅપ',
    fleetTruck: 'મોટો ડમ્પર / ટ્રક',
    badgeTractorRec: 'ભલામણ કરેલ',
    badgeSmallLoad: 'નાના જથ્થા માટે',
    badgeTruckRec: 'મોટા જથ્થા માટે',
    fleetNoteBrickTractor: 'ક્ષમતા: ૨,૫૦૦ - ૩,૦૦૦ ઈંટો પ્રતિ ફેરો. ખેતર, સાંકડા રસ્તા અને ઘર માટે અનુકૂળ.',
    fleetNoteBrickTruck: 'ક્ષમતા: ૬,૦૦૦ - ૮,૦૦૦ ઈંટો પ્રતિ ફેરો. મોટા બાંધકામ અને ઝડપી ડિલિવરી માટે.',
    fleetNoteBlockTractor: 'ક્ષમતા: ૩૮૦ - ૫૦૦ બ્લોક પ્રતિ ફેરો. ખેતર, બાઉન્ડ્રી અને સાંકડા રસ્તા માટે.',
    fleetNoteBlockTruck: 'ક્ષમતા: ૯૦૦ - ૧,૨૦૦ બ્લોક પ્રતિ ફેરો. મોટી કમ્પાઉન્ડ વોલ અને વેરહાઉસ માટે.',
    fleetNoteCementTractor: 'ક્ષમતા: ૫૦ - ૧૦૦ બેગ પ્રતિ ફેરો. નજીકની સાઈટ અને નાના સ્લેબ માટે અનુકૂળ.',
    fleetNoteCementTruck: 'ક્ષમતા: ૨૦૦ - ૩૫૦ બેગ પ્રતિ ફેરો. મોટા RCC સ્લેબ અને હોલસેલ સપ્લાય માટે.',
    tripWord: 'ફેરો',
    tripsWord: 'ફેરા',
    galTitle: 'અમારું કારખાનું અને ક્વોલિટી પ્રોસેસ',
    galSub: 'રાહ (થરાદ) પ્લાન્ટ પર હાઇડ્રોલિક મશીન, ક્યોરિંગ યાર્ડ અને વાહન ડિલિવરીની તસવીરો',
    galSwipeHint: '← ફોટા જોવા સ્વાઇપ કરો →',
    zoomLabel: 'મોટો ફોટો જુઓ',
    lightboxWaText: 'સાઈટ વિઝિટ માટે મેસેજ કરો',
    lightboxWaMsg: 'નમસ્તે શિવશક્તિ બ્રિક્સ, મારે કારખાને રૂબરૂ આવવું છે.',
    testiTitle: 'સ્થાનિક બિલ્ડરો અને કોન્ટ્રાક્ટરોનો વિશ્વાસ',
    testiSub: 'બનાસકાંઠા, થરાદ, ધાનેરા અને વાવ પંથકમાં મકાન બનાવતા અનુભવી કારીગરોના અભિપ્રાય',
    testiSwipeHint: '← વધુ પ્રતિસાદ જોવા સ્વાઇપ કરો →',
    testiVer: 'વેરિફાઇડ ખરીદદાર',
    locTitle: 'અમારું સરનામું અને સંપર્ક',
    locSub: 'તમે રૂબરૂ આવીને ઈંટોની ગુણવત્તા જોઈ શકો છો અથવા ફોન પર સીધો ઓર્ડર આપી શકો છો.',
    locPlantTitle: 'સ્થળ:',
    locPlantFull: 'રાહ - ધાનેરા હાઈવે, હનુમાન ડેરીની બાજુમાં, મું.પો. રાહ, તા. થરાદ, જી. બનાસકાંઠા - ૩૮૫૩૧૦',
    locOfficeTitle: 'ઓફીસ:',
    locOfficeVal: '92744 84130 (ગૌતમભાઈ)',
    locPartnersTitle: 'પાર્ટનર:',
    locPartnersVal: 'અશોકભાઈ બી. ઓડ / પોપટભાઈ એ. પ્રજાપતિ',
    copyBtnText: 'સરનામું કોપી કરો',
    copiedText: 'કોપી થઈ ગયું!',
    mapBrandTitle: 'શિવશક્તિ બ્રિક્સ & બ્લોક',
    mapText: 'રાહ - ધાનેરા હાઈવે, હનુમાન ડેરી પાસે, મુ.પો. રાહ, થરાદ',
    mapBtn: 'ગૂગલ મેપ પર રસ્તો જુઓ',
    footerBrand: 'શિવશક્તિ બ્રિક્સ & બ્લોક',
    footerText: 'રાહ - ધાનેરા હાઈવે, તા. થરાદ (જી. બનાસકાંઠા) • સંપર્ક: +91 92744 84130',
    bulkCtaTitle: 'મોટા જથ્થામાં ઈંટો કે સિમેન્ટ બેસ્ટ ભાવે જોઈએ છે?',
    bulkCtaSub: 'સિમેન્ટ કોંક્રિટ ઈંટો, સોલિડ બ્લોક્સ અને અસલ સિમેન્ટ બેગ્સના સ્પેશિયલ હોલસેલ ક્વોટેશન તથા થરાદ, ધાનેરા, વાવ અને બનાસકાંઠા સાઈટ ડિલિવરી માટે સીધો સંપર્ક કરો.',
    bulkCtaBtn: 'Call +91 92744 84130',
    footerTagline: 'સિમેન્ટ કોંક્રિટ ઈંટો ઉત્પાદક & સિમેન્ટ સપ્લાયર',
    footerAbout: 'શિવશક્તિ બ્રિક્સ & બ્લોક - રાહ (થરાદ) ખાતે હાઇડ્રોલિક પ્રેશર સિમેન્ટ કોંક્રિટ ઈંટો, સોલિડ બ્લોક્સ ઉત્પાદક અને બાંધકામ માટે તમામ અગ્રણી બ્રાન્ડ્સની અસલ સિમેન્ટ બેગ્સના હોલસેલ સપ્લાયર.',
    footerColProducts: 'મુખ્ય બનાવટો',
    footerColCement: 'સિમેન્ટ & સેવાઓ',
    footerColLinks: 'ઉપયોગી લિંક્સ',
    footerHoursTitle: 'ઓર્ડર & ફેક્ટરી સમય',
    footerHoursVal: 'રોજ સવારે ૭:૦૦ થી રાત્રે ૮:૦૦ (૭ દિવસ)',
    footerDeliveryTitle: 'વાહન ડિલિવરી વિસ્તારો:',
    footerDeliveryAreas: 'રાહ, થરાદ, ધાનેરા, વાવ, લાખણી, સાંચોર અને સમગ્ર બનાસકાંઠા',
    footerBackToTop: 'ઉપર જાઓ',
    footerRights: 'તમામ હક્કો અનામત છે.',
    footerDesignedFor: 'ગુણવત્તા અને ભરોસાનું પ્રતીક',
    mobileCall: 'કોલ કરો',
    mobileCalc: 'ભાવ ગણો',
    mobileWa: 'WhatsApp',
    mobileWaMsg: 'નમસ્તે શિવશક્તિ બ્રિક્સ, મારે ઈંટોની પૂછપરછ કરવી છે.',
    invalidQtyMsg: 'કૃપા કરીને ૦ થી વધુ માન્ય સંખ્યા દાખલ કરો.',
  },
  hi: {
    pageTitle: 'शिवशक्ति ब्रिक्स & ब्लॉक | Shivshakti Bricks & Block - राह, थराद (बनासकांठा)',
    brandTitle: 'शिवशक्ति ब्रिक्स & ब्लॉक',
    brandSub: 'राह • थराद (बनासकांठा)',
    navProducts: 'हमारे उत्पाद',
    navCalc: 'कीमत अनुमान',
    navGallery: 'फोटो गैलरी',
    navReviews: 'ग्राहक समीक्षा',
    navContacts: 'संपर्क',
    navLocation: 'पता',
    navOrderBtn: 'ऑर्डर करें',
    mNavProducts: 'उत्पाद & भाव',
    mNavCalc: 'रेट गिनें',
    mNavGallery: 'फोटो गैलरी',
    mNavReviews: 'समीक्षा',
    mNavLocation: 'पता & मैप',
    heroHeadingLead: 'मजबूत निर्माण हेतु ईंट फैक्ट्री व सीमेंट सप्लाई',
    heroLocChip: 'राह - धानेरा हाईवे, हनुमान डेयरी के पास, थराद • नक्शा देखें',
    heroQuote:
      '"हमारे प्लांट में हाइड्रोलिक प्रेशर से निर्मित सभी साइज की सीमेंट कंक्रीट ईंटें (ब्लॉक्स) बनती हैं तथा निर्माण कार्य हेतु असली सीमेंट बैग्स भी थोक भाव में उपलब्ध हैं।"',
    heroLead:
      'हाइड्रोलिक प्रेशर से निर्मित सटीक माप, M20-M30 ग्रेड उच्च भार क्षमता और किफायती थोक दरें सीधे कारखाने से। थराद, धानेरा, वाव और पूरे बनासकांठा में डिलीवरी।',
    heroWhatsApp: 'WhatsApp पर ऑर्डर करें',
    heroWaGreeting: 'नमस्ते शिवशक्ति ब्रिक्स, मुझे ईंटों का ऑर्डर देना है।',
    heroCall: 'ऑफिस: 92744 84130',
    heroCalcBtn: 'रेट और ट्रिप गिनें',
    cardTitle: 'ऑर्डर के लिए सीधा संपर्क करें',
    cardSub: 'ऑफिस और पार्टनर संपर्क — कॉल करके भाव व डिलीवरी तय करें',
    partners: [
      { name: 'गौतमभाई पी. प्रजापति', tag: 'ऑफिस नंबर', tagClass: 'bg-red-100 text-red-700', btnClass: 'bg-red-700 hover:bg-red-800' },
      { name: 'अशोकभाई बी. ओड', tag: 'पार्टनर', tagClass: 'bg-sky-100 text-sky-700', btnClass: 'bg-sky-700 hover:bg-sky-800' },
      { name: 'पोपटभाई ए. प्रजापति', tag: 'पार्टनर', tagClass: 'bg-amber-100 text-amber-800', btnClass: 'bg-amber-700 hover:bg-amber-800' },
    ],
    prodTitle: 'हमारे उत्पाद एवं सीमेंट सप्लाई',
    prodSub: 'हाइड्रोलिक सीमेंट कंक्रीट ईंटें (विभिन्न साइज) एवं असली बिल्डिंग सीमेंट बैग्स - थोक फैक्ट्री रेट',
    tabAll: 'सभी (6)',
    tabBricks: 'ईंटें & ब्लॉक (4)',
    tabCement: 'सीमेंट बैग्स (2)',
    cat1Title: '१. सीमेंट कंक्रीट ईंटें और ब्लॉक्स (विभिन्न साइज)',
    cat1Desc: 'हमारे प्लांट में हाइड्रोलिक प्रेशर से निर्मित उच्च मजबूती वाली ईंटें एवं सॉलिड ब्लॉक्स',
    cat1Tag: 'फैक्ट्री उत्पादन',
    cat2Title: '२. सीमेंट सप्लाई (५० किलोग्राम बैग्स)',
    cat2Desc: 'निर्माण कार्य हेतु ओरिजिनल ओपीसी 53 ग्रेड और पीपीसी सीमेंट बैग्स का थोक स्टॉक',
    cat2Tag: 'थोक सप्लायर',
    unitPerText: '/ नग से',
    bagPerText: '/ बैग से',
    orderBtn: 'गिनें & ऑर्डर',
    specs: {
      specSize: 'साइज:',
      specStrength: 'मजबूती:',
      specUse: 'उपयोग:',
      specGrade: 'ग्रेड:',
      specSpeed: 'गति:',
      specPack: 'पैकिंग:',
      p1SizeVal: '9" x 4" x 3" (स्टैंडर्ड)',
      p1StrVal: '10.5 - 12.0 N/mm²',
      p1UseVal: 'घर, दुकान और सामान्य चिनाई',
      p2SizeVal: '9" x 4.5" x 3" (हैवी)',
      p2StrVal: '12.0+ N/mm² हाई-स्ट्रेंथ',
      p2UseVal: 'नींव, लोड-बेयरिंग दीवार',
      p3SizeVal: '12" x 6" x 8" (६ इंच)',
      p3GradeVal: 'M25 - M30 हैवी कंक्रीट',
      p3SpeedVal: '३ गुना तेज चिनाई कार्य',
      p4SizeVal: '12" x 8" x 8" (८ इंच)',
      p4GradeVal: 'M30 हैवी ड्यूटी',
      p4UseVal: 'गोदाम, वेयरहाउस, हाई-वॉल',
      p5PackVal: '५० किलो सीलबंद बैग',
      p5GradeVal: 'OPC 53 Grade (IS:12269)',
      p5UseVal: 'RCC स्लैब, नींव, बीम, कंक्रीट',
      p6PackVal: '५० किलो सीलबंद बैग',
      p6GradeVal: 'PPC (IS:1489)',
      p6UseVal: 'ईंट चिनाई, प्लास्टर, नमी-रोधी',
    } as Record<string, string>,
    calcTitle: 'अपने ऑर्डर का त्वरित अनुमान लगाएं',
    calcSub: 'आवश्यक ईंटों, ब्लॉक या सीमेंट बैग की संख्या दर्ज करके वाहन खर्च और कुल राशि देखें',
    lblBrickType: 'उत्पाद / सीमेंट चुनें',
    optGroupBricks: 'सीमेंट कंक्रीट ईंटें / ब्लॉक्स (Bricks & Blocks)',
    optGroupCement: 'सीमेंट बैग्स सप्लाई (Cement Bags)',
    lblQtyBrick: 'कितनी ईंटें चाहिए? (नग)',
    lblQtyBlock: 'कितने ब्लॉक चाहिए? (नग)',
    lblQtyCement: 'कितनी सीमेंट बैग चाहिए? (50 kg)',
    lblLoc: 'आपका गांव / साइट का पता',
    locPlaceholder: 'जैसे: राह, धानेरा, थराद, वाव',
    calcEst: 'अनुमानित कुल राशि',
    summaryBrickLabel: 'मात्रा:',
    unitBrick: 'नग',
    unitBlock: 'ब्लॉक',
    unitCement: 'बैग (50 kg)',
    calcNote: '*परिवहन खर्च दूरी के अनुसार रहेगा।',
    calcSendBtn: 'WhatsApp पर ऑर्डर भेजें',
    fleetHeader: 'वाहन परिवहन और ट्रिप अनुमान',
    fleetTractorBrick: 'ट्रैक्टर - ट्रॉली',
    fleetTractorCement: 'ट्रैक्टर / पिकअप',
    fleetTruck: 'बड़ा डंपर / ट्रक',
    badgeTractorRec: 'अनुशंसित',
    badgeSmallLoad: 'छोटे ऑर्डर के लिए',
    badgeTruckRec: 'थोक मात्रा के लिए',
    fleetNoteBrickTractor: 'क्षमता: २,५०० - ३,००० ईंटें प्रति चक्कर। खेत, संकरे रास्ते और मकान के लिए उत्तम।',
    fleetNoteBrickTruck: 'क्षमता: ६,००० - ८,००० ईंटें प्रति चक्कर। बड़े निर्माण और तेज डिलीवरी के लिए।',
    fleetNoteBlockTractor: 'क्षमता: ३८० - ५०० ब्लॉक प्रति चक्कर। खेत, बाउंड्री और संकरे रास्ते के लिए।',
    fleetNoteBlockTruck: 'क्षमता: ९०० - १,२०० ब्लॉक प्रति चक्कर। बड़ी बाउंड्री वॉल और गोदाम के लिए।',
    fleetNoteCementTractor: 'क्षमता: ५० - १०० बैग प्रति चक्कर। नजदीकी साइट और छोटे स्लैब के लिए उत्तम।',
    fleetNoteCementTruck: 'क्षमता: २०० - ३५० बैग प्रति चक्कर। बड़े RCC स्लैब और थोक सप्लाई के लिए।',
    tripWord: 'चक्कर',
    tripsWord: 'चक्कर',
    galTitle: 'हमारा कारखाना और निर्माण प्रक्रिया',
    galSub: 'राह (थराद) प्लांट से हाइड्रोलिक मशीन, क्योरिंग यार्ड और वाहन डिलीवरी की तस्वीरें',
    galSwipeHint: '← फोटो देखने के लिए स्वाइप करें →',
    zoomLabel: 'बड़ा फोटो देखें',
    lightboxWaText: 'साइट विजिट के लिए संदेश भेजें',
    lightboxWaMsg: 'नमस्ते शिवशक्ति ब्रिक्स, मुझे कारखाने आकर देखना है।',
    testiTitle: 'स्थानीय बिल्डरों और ठेकेदारों का भरोसा',
    testiSub: 'बनासकांठा, थराद, धानेरा और वाव क्षेत्र में अनुभवी निर्माणकर्ताओं के विचार',
    testiSwipeHint: '← और समीक्षा देखने स्वाइप करें →',
    testiVer: 'सत्यापित ग्राहक',
    locTitle: 'हमारा पता और संपर्क',
    locSub: 'आप सीधे कारखाने आकर ईंटों की गुणवत्ता देख सकते हैं या फोन पर ऑर्डर दे सकते हैं।',
    locPlantTitle: 'स्थान:',
    locPlantFull: 'राह - धानेरा हाईवे, हनुमान डेयरी के पास, मु.पो. राह, ता. थराद, जि. बनासकांठा - 385310',
    locOfficeTitle: 'ऑफिस:',
    locOfficeVal: '92744 84130 (गौतमभाई)',
    locPartnersTitle: 'पार्टनर:',
    locPartnersVal: 'अशोकभाई बी. ओड / पोपटभाई ए. प्रजापति',
    copyBtnText: 'पता कॉपी करें',
    copiedText: 'कॉपी हो गया!',
    mapBrandTitle: 'शिवशक्ति ब्रिक्स & ब्लॉक',
    mapText: 'राह - धानेरा हाईवे, हनुमान डेयरी के पास, मु.पो. राह, थराद',
    mapBtn: 'गूगल मैप पर रास्ता देखें',
    footerBrand: 'शिवशक्ति ब्रिक्स & ब्लॉक',
    footerText: 'राह - धानेरा हाईवे, ता. थराद (जि. बनासकांठा) • संपर्क: +91 92744 84130',
    bulkCtaTitle: 'थोक मात्रा में ईंटें या सीमेंट सबसे अच्छे दाम में चाहिए?',
    bulkCtaSub: 'सीमेंट कंक्रीट ईंटों, सॉलिड ब्लॉक्स और ओरिजिनल सीमेंट बैग्स के थोक रेट और थराद, धानेरा, वाव तथा पूरे बनासकांठा में साइट डिलीवरी हेतु सीधे संपर्क करें।',
    bulkCtaBtn: 'Call +91 92744 84130',
    footerTagline: 'सीमेंट कंक्रीट ईंट निर्माता एवं थोक सीमेंट सप्लायर',
    footerAbout: 'शिवशक्ति ब्रिक्स & ब्लॉक - राह (थराद) स्थित आधुनिक हाइड्रोलिक प्रेशर सीमेंट कंक्रीट ईंट, सॉलिड ब्लॉक निर्माता एवं निर्माण कार्य हेतु प्रमुख ब्रांड्स के ओरिजिनल सीमेंट बैग्स के थोक विक्रेता।',
    footerColProducts: 'प्रमुख उत्पाद',
    footerColCement: 'सीमेंट व सेवाएं',
    footerColLinks: 'महत्वपूर्ण लिंक',
    footerHoursTitle: 'ऑर्डर व फैक्ट्री समय',
    footerHoursVal: 'प्रतिदिन सुबह 7:00 से रात 8:00 (7 दिन खुला)',
    footerDeliveryTitle: 'वाहन डिलीवरी क्षेत्र:',
    footerDeliveryAreas: 'राह, थराद, धानेरा, वाव, लाखणी, सांचोर व पूरा बनासकांठा',
    footerBackToTop: 'ऊपर जाएं',
    footerRights: 'सर्वाधिकार सुरक्षित।',
    footerDesignedFor: 'विश्वसनीय गुणवत्ता का प्रतीक',
    mobileCall: 'कॉल करें',
    mobileCalc: 'रेट गिनें',
    mobileWa: 'WhatsApp',
    mobileWaMsg: 'नमस्ते शिवशक्ति ब्रिक्स, मुझे ईंटों के बारे में जानकारी चाहिए।',
    invalidQtyMsg: 'कृपया 0 से अधिक मान्य संख्या दर्ज करें।',
  },
  en: {
    pageTitle: 'Shivshakti Bricks & Block | Rah, Tharad (Banaskantha)',
    brandTitle: 'Shivshakti Bricks & Block',
    brandSub: 'RAH • THARAD (BANASKANTHA)',
    navProducts: 'Products',
    navCalc: 'Calculator',
    navGallery: 'Gallery',
    navReviews: 'Reviews',
    navContacts: 'Contact',
    navLocation: 'Location',
    navOrderBtn: 'Order Now',
    mNavProducts: 'Products',
    mNavCalc: 'Calculator',
    mNavGallery: 'Gallery',
    mNavReviews: 'Reviews',
    mNavLocation: 'Address & Map',
    heroHeadingLead: 'Concrete Bricks & Bulk Cement Supply',
    heroLocChip: 'Rah - Dhanera Hwy, Near Hanuman Dairy, Tharad • View Map',
    heroQuote:
      '"We manufacture high-strength cement concrete bricks and solid blocks in multiple sizes and supply genuine 50 kg cement bags at factory-direct wholesale rates."',
    heroLead:
      'Exact dimensions, M20-M30 compressive strength, and wholesale rates straight from our Rah plant. Fast tractor-trolley & truck delivery across Tharad, Dhanera, Vav & Banaskantha.',
    heroWhatsApp: 'Order on WhatsApp',
    heroWaGreeting: 'Hello Shivshakti Bricks, I want to place an inquiry for bricks.',
    heroCall: 'Office: +91 92744 84130',
    heroCalcBtn: 'Calculate Cost & Trips',
    cardTitle: 'Direct Order Contacts',
    cardSub: 'Office & partner contacts — call directly to confirm rates and dispatch',
    partners: [
      { name: 'Gautambhai P. Prajapati', tag: 'Office No.', tagClass: 'bg-red-100 text-red-700', btnClass: 'bg-red-700 hover:bg-red-800' },
      { name: 'Ashokbhai B. Od', tag: 'Partner', tagClass: 'bg-sky-100 text-sky-700', btnClass: 'bg-sky-700 hover:bg-sky-800' },
      { name: 'Popatbhai A. Prajapati', tag: 'Partner', tagClass: 'bg-amber-100 text-amber-800', btnClass: 'bg-amber-700 hover:bg-amber-800' },
    ],
    prodTitle: 'Our Products & Cement Supply',
    prodSub: 'Hydraulic cement concrete bricks, solid blocks, and sealed cement bags at wholesale factory rates',
    tabAll: 'All (6)',
    tabBricks: 'Bricks & Blocks (4)',
    tabCement: 'Cement Bags (2)',
    cat1Title: '1. Cement Concrete Bricks & Blocks (Multiple Sizes)',
    cat1Desc: 'Factory manufactured high-compression hydraulic concrete bricks and solid blocks',
    cat1Tag: 'Factory Manufactured',
    cat2Title: '2. Cement Supply (50 kg Bags)',
    cat2Desc: 'Wholesale supply of sealed 50 kg OPC 53 Grade & PPC cement bags for construction',
    cat2Tag: 'Direct Supplier',
    unitPerText: '/ pc+',
    bagPerText: '/ bag+',
    orderBtn: 'Calculate & Order',
    specs: {
      specSize: 'Size:',
      specStrength: 'Strength:',
      specUse: 'Use:',
      specGrade: 'Grade:',
      specSpeed: 'Speed:',
      specPack: 'Packing:',
      p1SizeVal: '9" x 4" x 3" (Standard)',
      p1StrVal: '10.5 - 12.0 N/mm²',
      p1UseVal: 'Homes, shops & general walls',
      p2SizeVal: '9" x 4.5" x 3" (Heavy)',
      p2StrVal: '12.0+ N/mm² High-Strength',
      p2UseVal: 'Foundation & load-bearing walls',
      p3SizeVal: '12" x 6" x 8" (6-Inch)',
      p3GradeVal: 'M25 - M30 Heavy Concrete',
      p3SpeedVal: '3x faster masonry work',
      p4SizeVal: '12" x 8" x 8" (8-Inch)',
      p4GradeVal: 'M30 Heavy Duty',
      p4UseVal: 'Warehouses & high boundary walls',
      p5PackVal: '50 kg Sealed Bag',
      p5GradeVal: 'OPC 53 Grade (IS:12269)',
      p5UseVal: 'RCC slabs, beams & columns',
      p6PackVal: '50 kg Sealed Bag',
      p6GradeVal: 'PPC (IS:1489)',
      p6UseVal: 'Masonry, plaster & damp-proofing',
    } as Record<string, string>,
    calcTitle: 'Calculate Your Order & Price Estimate',
    calcSub: 'Choose bricks, blocks, or cement bags and enter quantity for instant rate & vehicle trips',
    lblBrickType: 'Select Brick / Block / Cement',
    optGroupBricks: 'Cement Concrete Bricks & Blocks',
    optGroupCement: 'Cement Supply (50 kg Bags)',
    lblQtyBrick: 'Bricks Needed (Pieces)',
    lblQtyBlock: 'Blocks Needed (Pieces)',
    lblQtyCement: 'Cement Bags Needed (50 kg)',
    lblLoc: 'Delivery Village / Site',
    locPlaceholder: 'e.g. Rah, Dhanera, Tharad, Vav',
    calcEst: 'Estimated Total',
    summaryBrickLabel: 'Quantity:',
    unitBrick: 'pcs',
    unitBlock: 'blocks',
    unitCement: 'bags (50 kg)',
    calcNote: '*Freight charges depend on delivery distance.',
    calcSendBtn: 'Send Order Inquiry via WhatsApp',
    fleetHeader: 'Fleet Logistics & Vehicle Trip Planner',
    fleetTractorBrick: 'Tractor - Trolley',
    fleetTractorCement: 'Tractor / Pickup',
    fleetTruck: 'Heavy Truck / Dumper',
    badgeTractorRec: 'Recommended',
    badgeSmallLoad: 'For Small Loads',
    badgeTruckRec: 'For Bulk Loads',
    fleetNoteBrickTractor: 'Capacity: 2,500 - 3,000 bricks per trip. Best for rural farms, narrow roads, and home sites.',
    fleetNoteBrickTruck: 'Capacity: 6,000 - 8,000 bricks per trip. Ideal for bulk sites and quick unloading.',
    fleetNoteBlockTractor: 'Capacity: 380 - 500 blocks per trip. Best for farms, compound walls, and narrow village roads.',
    fleetNoteBlockTruck: 'Capacity: 900 - 1,200 blocks per trip. Ideal for commercial builds and warehouses.',
    fleetNoteCementTractor: 'Capacity: 50 - 100 bags per trip. Convenient for nearby sites and residential pours.',
    fleetNoteCementTruck: 'Capacity: 200 - 350 bags per trip. Best for major RCC slabs and wholesale deliveries.',
    tripWord: 'Trip',
    tripsWord: 'Trips',
    galTitle: 'Factory & Manufacturing Gallery',
    galSub: 'Photos of our hydraulic press machinery, curing yard, and fleet dispatch in Rah (Tharad)',
    galSwipeHint: '← Swipe to browse photos →',
    zoomLabel: 'Tap to zoom',
    lightboxWaText: 'Message for Plant Visit',
    lightboxWaMsg: 'Hello Shivshakti Bricks, I would like to visit the plant.',
    testiTitle: 'Trusted by Local Builders & Contractors',
    testiSub: 'What contractors across Banaskantha, Tharad, Dhanera, and Vav say about our quality',
    testiSwipeHint: '← Swipe to read more reviews →',
    testiVer: 'Verified Buyer',
    locTitle: 'Factory Location & Contact',
    locSub: 'Visit our plant in Rah to inspect brick strength or order directly by phone.',
    locPlantTitle: 'Location:',
    locPlantFull: 'Rah - Dhanera Highway, Beside Hanuman Dairy, Rah, Taluka Tharad, Dist. Banaskantha - 385310',
    locOfficeTitle: 'Office:',
    locOfficeVal: '+91 92744 84130 (Gautambhai)',
    locPartnersTitle: 'Partners:',
    locPartnersVal: 'Ashokbhai B. Od / Popatbhai A. Prajapati',
    copyBtnText: 'Copy Address',
    copiedText: 'Copied!',
    mapBrandTitle: 'Shivshakti Bricks & Block',
    mapText: 'Rah - Dhanera Highway, Near Hanuman Dairy, Rah, Tharad',
    mapBtn: 'Open on Google Maps',
    footerBrand: 'Shivshakti Bricks & Block',
    footerText: 'Rah - Dhanera Highway, Taluka Tharad (Dist. Banaskantha) • Contact: +91 92744 84130',
    bulkCtaTitle: 'Need bulk materials at the best price?',
    bulkCtaSub: 'Talk to our team for factory quotes on cement concrete bricks, solid blocks & premier cement bags delivered across Banaskantha, Tharad, Dhanera & Vav.',
    bulkCtaBtn: 'Call +91 92744 84130',
    footerTagline: 'Concrete Bricks Manufacturer & Cement Supplier',
    footerAbout: 'Shivshakti Bricks & Block is an established manufacturing plant in Rah (Tharad) producing high-strength hydraulic concrete bricks, solid blocks and supplying genuine building cement bags at wholesale factory rates.',
    footerColProducts: 'POPULAR PRODUCTS',
    footerColCement: 'CEMENT & SERVICES',
    footerColLinks: 'IMPORTANT LINKS',
    footerHoursTitle: 'Factory & Order Hours',
    footerHoursVal: 'Mon - Sun: 7:00 AM - 8:00 PM (All 7 Days)',
    footerDeliveryTitle: 'Fleet Delivery Across:',
    footerDeliveryAreas: 'Rah, Tharad, Dhanera, Vav, Lakhani, Sanchor & Banaskantha',
    footerBackToTop: 'Back to top',
    footerRights: 'All rights reserved.',
    footerDesignedFor: 'Engineered for Structural Durability',
    mobileCall: 'Call',
    mobileCalc: 'Estimate',
    mobileWa: 'WhatsApp',
    mobileWaMsg: 'Hello Shivshakti Bricks, I have an inquiry regarding bricks and cement.',
    invalidQtyMsg: 'Please enter a valid quantity greater than 0.',
  },
};

export function imgSrc(base: string, width: number, quality = 78): string {
  return `${base}?auto=format&fit=crop&w=${width}&fm=webp&q=${quality}`;
}

export function buildProductInquiryUrl(product: ProductItem, lang: Lang): string {
  const name = product.copy[lang].shortName;
  let msg = '';
  if (lang === 'gu') {
    msg = `નમસ્તે શિવશક્તિ બ્રિક્સ, મારે *${name}* નો ભાવ અને ડિલિવરી વિશે પૂછવું છે.`;
  } else if (lang === 'hi') {
    msg = `नमस्ते शिवशक्ति ब्रिक्स, मुझे *${name}* का भाव और डिलीवरी की जानकारी चाहिए।`;
  } else {
    msg = `Hello Shivshakti Bricks, I would like to inquire about current rates and delivery for *${name}*.`;
  }
  return `https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(msg)}`;
}

export function buildOrderInquiryUrl(params: {
  product: ProductItem;
  qty: number;
  site: string;
  total: number;
  lang: Lang;
}): string {
  const { product, qty, site, total, lang } = params;
  const t = UI_COPY[lang];
  const itemName = product.copy[lang].shortName;
  const formattedTotal = `₹${total.toLocaleString('en-IN')}`;
  const unitText =
    product.fleetType === 'cement'
      ? t.unitCement
      : product.fleetType === 'block'
        ? t.unitBlock
        : t.unitBrick;

  const trolleyTrips = Math.max(1, Math.ceil(qty / product.tractorCap));
  const truckTrips = Math.max(1, Math.ceil(qty / product.truckCap));
  const useTruck = qty > product.truckThreshold;
  const tractorLabel =
    product.fleetType === 'cement' ? t.fleetTractorCement : t.fleetTractorBrick;

  let vehicleRec = '';
  if (lang === 'gu') {
    vehicleRec = useTruck ? `${truckTrips} ટ્રક ફેરા` : `${trolleyTrips} ${tractorLabel} ફેરા`;
  } else if (lang === 'hi') {
    vehicleRec = useTruck ? `${truckTrips} ट्रक चक्कर` : `${trolleyTrips} ${tractorLabel} चक्कर`;
  } else {
    vehicleRec = useTruck
      ? `${truckTrips} Heavy Truck trip(s)`
      : `${trolleyTrips} ${tractorLabel} trip(s)`;
  }

  let message = '';
  if (lang === 'gu') {
    message = `*નવો ઓર્ડર / પૂછપરછ (શિવશક્તિ બ્રિક્સ & બ્લોક)*\n\n- બનાવટ: ${itemName}\n- જરૂરિયાત: ${qty.toLocaleString('en-IN')} ${unitText}\n- વાહન ભલામણ: ${vehicleRec}\n- ડિલિવરી સ્થળ: ${site}\n- અંદાજિત રકમ: ${formattedTotal}\n\nકૃપા કરીને ડિલિવરી સમય અને ચોક્કસ ભાવ જણાવશો.`;
  } else if (lang === 'hi') {
    message = `*नया ऑर्डर / पूछताछ (शिवशक्ति ब्रिक्स & ब्लॉक)*\n\n- उत्पाद: ${itemName}\n- मात्रा: ${qty.toLocaleString('en-IN')} ${unitText}\n- वाहन अनुशंसा: ${vehicleRec}\n- डिलीवरी स्थान: ${site}\n- अनुमानित राशि: ${formattedTotal}\n\nकृपया डिलीवरी समय और अंतिम थोक भाव बताएं।`;
  } else {
    message = `*New Order Inquiry (Shivshakti Bricks & Block)*\n\n- Product: ${itemName}\n- Quantity: ${qty.toLocaleString('en-IN')} ${unitText}\n- Transport Fleet: ${vehicleRec}\n- Delivery Location: ${site}\n- Estimated Cost: ${formattedTotal}\n\nPlease confirm availability and freight schedule.`;
  }

  return `https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(message)}`;
}
