import heroPlantImg from '@/assets/hero-plant.jpg';
import cementOpcImg from '@/assets/cement-opc.jpg';
import cementPpcImg from '@/assets/cement-ppc.jpg';
import type { BrickBlueprintKey, ProcessSchematicKey } from '@/components/MasonryVisual';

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
export type MasonryKey = 'std_brick' | 'heavy_brick' | 'block_6' | 'block_8';
export type WallThickness = 'single' | 'double';

export const OFFICE_PHONE = '919274484130';
export const DISPLAY_PHONE = '92744 84130';
export const MAPS_URL = 'https://maps.app.goo.gl/SEQ94nwGX8nm4Xui6?g_st=aw';
export const HERO_PLANT_PHOTO = heroPlantImg;

export interface ProductSpecRow {
  labelKey: 'specSize' | 'specStrength' | 'specUse' | 'specGrade' | 'specCoverage' | 'specPack';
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
  photoSrc?: string;
  blueprint?: BrickBlueprintKey;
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
    blueprint: 'std_brick',
    specs: [
      { labelKey: 'specSize', valKey: 'p1SizeVal' },
      { labelKey: 'specStrength', valKey: 'p1StrVal' },
      { labelKey: 'specUse', valKey: 'p1UseVal' },
    ],
    copy: {
      gu: {
        title: 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ (9" × 4" × 3")',
        shortName: 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ (9" × 4" × 3")',
        badge: 'હાઇડ્રોલિક ઈંટ',
        desc: 'સિમેન્ટ, ધોયેલી રેતી અને કપચીમાંથી હાઇડ્રોલિક પ્રેશરથી તૈયાર. એકસમાન 90° ધારને કારણે ચણતરમાં પ્લાસ્ટર અને સિમેન્ટ માલ ઓછો વપરાય છે.',
        alt: 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ 9x4x3 નું માપ અને રચના',
      },
      hi: {
        title: 'स्टैंडर्ड सीमेंट ईंट (9" × 4" × 3")',
        shortName: 'स्टैंडर्ड सीमेंट ईंट (9" × 4" × 3")',
        badge: 'हाइड्रोलिक ईंट',
        desc: 'सीमेंट, धुली रेत और कपची से हाइड्रोलिक दबाव द्वारा निर्मित। सटीक 90° किनारों से चिनाई और प्लास्टर में सीमेंट-मसाले की बचत होती है।',
        alt: 'स्टैंडर्ड सीमेंट ईंट 9x4x3 आकार',
      },
      en: {
        title: 'Standard Concrete Brick (9" × 4" × 3")',
        shortName: 'Standard Concrete Brick (9" × 4" × 3")',
        badge: 'Hydraulic brick',
        desc: 'Pressed from washed river sand, stone dust, and Portland cement. Uniform 90° corners reduce joint mortar and wall plaster thickness.',
        alt: 'Standard 9 by 4 by 3 inch cement concrete brick blueprint',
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
    blueprint: 'heavy_brick',
    specs: [
      { labelKey: 'specSize', valKey: 'p2SizeVal' },
      { labelKey: 'specStrength', valKey: 'p2StrVal' },
      { labelKey: 'specUse', valKey: 'p2UseVal' },
    ],
    copy: {
      gu: {
        title: 'હેવી કોંક્રિટ ઈંટ (9" × 4.5" × 3")',
        shortName: 'હેવી કોંક્રિટ ઈંટ (9" × 4.5" × 3")',
        badge: 'હેવી લોડ-બેરિંગ',
        desc: 'વધારાની 4.5 ઇંચ પહોળાઈ અને વધુ કોમ્પેક્શન સાથે પાયા, લોડ-બેરિંગ દીવાલો અને બાઉન્ડ્રી ચણતર માટે.',
        alt: 'હેવી સિમેન્ટ કોંક્રિટ ઈંટ 9x4.5x3 નું માપ',
      },
      hi: {
        title: 'हैवी कंक्रीट ईंट (9" × 4.5" × 3")',
        shortName: 'हैवी कंक्रीट ईंट (9" × 4.5" × 3")',
        badge: 'हैवी लोड-बेयरिंग',
        desc: 'अतिरिक्त 4.5 इंच चौड़ाई और अधिक कॉम्पेक्शन के साथ नींव, भार वहन करने वाली दीवारों और बाउंड्री कार्य के लिए।',
        alt: 'हैवी कंक्रीट ईंट 9x4.5x3 आकार',
      },
      en: {
        title: 'Heavy Concrete Brick (9" × 4.5" × 3")',
        shortName: 'Heavy Concrete Brick (9" × 4.5" × 3")',
        badge: 'Load-bearing',
        desc: 'Extra 4.5-inch bed width and higher press density engineered for foundation masonry, main load walls, and perimeters.',
        alt: 'Heavy 9 by 4.5 by 3 inch cement concrete brick blueprint',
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
    blueprint: 'block_6',
    specs: [
      { labelKey: 'specSize', valKey: 'p3SizeVal' },
      { labelKey: 'specGrade', valKey: 'p3GradeVal' },
      { labelKey: 'specCoverage', valKey: 'p3SpeedVal' },
    ],
    copy: {
      gu: {
        title: '6 ઇંચ સોલિડ બ્લોક (12" × 6" × 8")',
        shortName: '6 ઇંચ સોલિડ બ્લોક (12" × 6" × 8")',
        badge: '6 ઇંચ સોલિડ બ્લોક',
        desc: 'એક બ્લોક દીવાલની સપાટીમાં અંદાજે 4 સામાન્ય ઈંટો જેટલી જગ્યા રોકે છે. કમ્પાઉન્ડ વોલ અને રૂમ પાર્ટિશનમાં ઝડપી ચણતર થાય છે.',
        alt: '6 ઇંચ સોલિડ કોંક્રિટ બ્લોક 12x6x8 નું માપ',
      },
      hi: {
        title: '6 इंच सॉलिड ब्लॉक (12" × 6" × 8")',
        shortName: '6 इंच सॉलिड ब्लॉक (12" × 6" × 8")',
        badge: '6 इंच सॉलिड ब्लॉक',
        desc: 'एक ब्लॉक लगभग 4 सामान्य ईंटों के बराबर क्षेत्र कवर करता है। बाउंड्री और कमरों की दीवारें कम समय में तैयार होती हैं।',
        alt: '6 इंच सॉलिड ब्लॉक 12x6x8 आकार',
      },
      en: {
        title: '6-Inch Solid Concrete Block (12" × 6" × 8")',
        shortName: '6-Inch Solid Block (12" × 6" × 8")',
        badge: '6-inch solid',
        desc: 'One solid block covers the wall face of 4 standard bricks, reducing mortar joints and labor time on perimeter walls.',
        alt: '6-inch solid concrete block 12 by 6 by 8 inch blueprint',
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
    blueprint: 'block_8',
    specs: [
      { labelKey: 'specSize', valKey: 'p4SizeVal' },
      { labelKey: 'specGrade', valKey: 'p4GradeVal' },
      { labelKey: 'specUse', valKey: 'p4UseVal' },
    ],
    copy: {
      gu: {
        title: '8 ઇંચ હેવી સોલિડ બ્લોક (12" × 8" × 8")',
        shortName: '8 ઇંચ હેવી બ્લોક (12" × 8" × 8")',
        badge: '8 ઇંચ હેવી બ્લોક',
        desc: 'કોમર્શિયલ ગોડાઉન, વેરહાઉસ, ફેક્ટરી અને ઊંચી બાઉન્ડ્રી વોલ માટે ભારે 8 ઇંચ જાડાઈ ધરાવતો સોલિડ બ્લોક.',
        alt: '8 ઇંચ હેવી સોલિડ બ્લોક 12x8x8 નું માપ',
      },
      hi: {
        title: '8 इंच हैवी सॉलिड ब्लॉक (12" × 8" × 8")',
        shortName: '8 इंच हैवी ब्लॉक (12" × 8" × 8")',
        badge: '8 इंच हैवी ब्लॉक',
        desc: 'कमर्शियल गोदाम, वेयरहाउस, फैक्ट्री और ऊंची बाउंड्री वॉल के लिए भारी 8 इंच मोटाई वाला सॉलिड ब्लॉक।',
        alt: '8 इंच हैवी सॉलिड ब्लॉक 12x8x8 आकार',
      },
      en: {
        title: '8-Inch Heavy Solid Block (12" × 8" × 8")',
        shortName: '8-Inch Heavy Block (12" × 8" × 8")',
        badge: '8-inch heavy',
        desc: 'Dense 8-inch structural concrete block designed for warehouse spans, commercial bays, and high perimeter walls.',
        alt: '8-inch heavy solid concrete block 12 by 8 by 8 inch blueprint',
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
    photoSrc: cementOpcImg,
    specs: [
      { labelKey: 'specPack', valKey: 'p5PackVal' },
      { labelKey: 'specGrade', valKey: 'p5GradeVal' },
      { labelKey: 'specUse', valKey: 'p5UseVal' },
    ],
    copy: {
      gu: {
        title: 'OPC 53 ગ્રેડ સિમેન્ટ (50 kg બેગ)',
        shortName: 'OPC 53 ગ્રેડ સિમેન્ટ (50 kg)',
        badge: '53 ગ્રેડ OPC',
        desc: 'સીલબંધ તાજી OPC 53 ગ્રેડ સિમેન્ટ બેગ્સનો હોલસેલ સપ્લાય. RCC સ્લેબ, કોલમ, બીમ અને પાયાના કોંક્રિટ કામ માટે.',
        alt: 'પેલેટ પર ગોઠવેલી 50 કિલો OPC 53 ગ્રેડ સિમેન્ટ બેગ્સ',
      },
      hi: {
        title: 'OPC 53 ग्रेड सीमेंट (50 kg बैग)',
        shortName: 'OPC 53 ग्रेड सीमेंट (50 kg)',
        badge: '53 ग्रेड OPC',
        desc: 'सीलबंद ताजी OPC 53 ग्रेड सीमेंट बैग्स की थोक सप्लाई। RCC स्लैब, कॉलम, बीम और नींव कंक्रीट कार्य के लिए।',
        alt: 'पैलेट पर रखी 50 किलोग्राम OPC 53 ग्रेड सीमेंट बोरियां',
      },
      en: {
        title: 'OPC 53 Grade Cement (50 kg bag)',
        shortName: 'OPC 53 Grade Cement (50 kg)',
        badge: '53 grade OPC',
        desc: 'Factory-fresh sealed 50 kg OPC 53 Grade sacks stocked in dry covered bays for RCC slabs, columns, beams, and footings.',
        alt: 'Palletized 50 kg bags of OPC 53 grade cement in dry warehouse',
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
    photoSrc: cementPpcImg,
    specs: [
      { labelKey: 'specPack', valKey: 'p6PackVal' },
      { labelKey: 'specGrade', valKey: 'p6GradeVal' },
      { labelKey: 'specUse', valKey: 'p6UseVal' },
    ],
    copy: {
      gu: {
        title: 'PPC વેધર-શિલ્ડ સિમેન્ટ (50 kg બેગ)',
        shortName: 'PPC વેધર-શિલ્ડ સિમેન્ટ (50 kg)',
        badge: 'PPC સિમેન્ટ',
        desc: 'ઈંટોના ચણતર અને સુંવાળા પ્લાસ્ટર માટે પોર્ટલેન્ડ પોઝોલાના સિમેન્ટ. ભેજ પ્રતિકારક અને ટકાઉ ફિનિશિંગ.',
        alt: 'પ્લાસ્ટર કામ અને ટ્રૉવેલ સાથે 50 કિલો PPC સિમેન્ટ બેગ્સ',
      },
      hi: {
        title: 'PPC वेदर-शील्ड सीमेंट (50 kg बैग)',
        shortName: 'PPC वेदर-शील्ड सीमेंट (50 kg)',
        badge: 'PPC सीमेंट',
        desc: 'ईंट चिनाई और चिकने प्लास्टर के लिए पोर्टलैंड पॉजोलाना सीमेंट। नमी-रोधी और टिकाऊ फिनिशिंग।',
        alt: 'प्लास्टर ट्रॉवेल के पास रखी 50 किलोग्राम PPC सीमेंट बोरियां',
      },
      en: {
        title: 'PPC Masonry & Plaster Cement (50 kg bag)',
        shortName: 'PPC Cement (50 kg)',
        badge: 'PPC grade',
        desc: 'Portland Pozzolana Cement suited for brick bedding, exterior plastering, and damp-resistant wall finishing.',
        alt: 'Sealed 50 kg bags of PPC cement alongside steel plastering trowel',
      },
    },
  },
];

export interface GalleryItem {
  id: string;
  photoSrc?: string;
  schematic?: ProcessSchematicKey;
  copy: Record<Lang, { title: string; desc: string }>;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'yard',
    photoSrc: heroPlantImg,
    copy: {
      gu: {
        title: 'રાહ પ્લાન્ટ સ્ટોકયાર્ડ',
        desc: 'રાહ - ધાનેરા હાઈવે પર ખુલ્લા યાર્ડમાં પેલેટ અને હરોળમાં ગોઠવેલ તૈયાર સિમેન્ટ ઈંટો તથા બ્લોક્સનો સ્ટોક.',
      },
      hi: {
        title: 'राह प्लांट स्टॉकयार्ड',
        desc: 'राह - धानेरा हाईवे स्थित खुले यार्ड में पैलेट पर सजी तैयार सीमेंट ईंटों और ब्लॉक्स का स्टॉक।',
      },
      en: {
        title: 'Rah Plant Stockyard',
        desc: 'Palletized rows of cured hydraulic bricks and concrete blocks stocked at our Rah - Dhanera Highway yard.',
      },
    },
  },
  {
    id: 'cement-warehouse',
    photoSrc: cementOpcImg,
    copy: {
      gu: {
        title: '50 kg સિમેન્ટ બેગ્સ ગોડાઉન',
        desc: 'ઈંટો સાથે સાઈટ પર સીધા મોકલવા માટે સૂકા ગોડાઉનમાં સંગ્રહિત સીલબંધ OPC 53 અને PPC સિમેન્ટ બેગ્સ.',
      },
      hi: {
        title: '50 kg सीमेंट बैग्स गोदाम',
        desc: 'ईंटों के साथ साइट पर सीधी सप्लाई के लिए सूखे गोदाम में संग्रहीत सीलबंद OPC 53 और PPC सीमेंट बोरियां।',
      },
      en: {
        title: 'Sealed Cement Dispatch Bay',
        desc: 'Dry covered pallets of fresh 50 kg OPC 53 and PPC bags stocked for combined brick-and-cement dispatch.',
      },
    },
  },
  {
    id: 'press',
    schematic: 'press',
    copy: {
      gu: {
        title: 'હાઇડ્રોલિક પ્રેશર મોલ્ડિંગ',
        desc: 'સ્ટીલ ડાઈમાં ભારે હાઇડ્રોલિક દબાણ વડે દરેક ઈંટનું એકસમાન વજન, કદ અને ઘનતા નક્કી કરવામાં આવે છે.',
      },
      hi: {
        title: 'हाइड्रोलिक प्रेशर मोल्डिंग',
        desc: 'स्टील डाई में भारी हाइड्रोलिक दबाव से हर ईंट का एकसमान वजन, आकार और घनत्व सुनिश्चित किया जाता है।',
      },
      en: {
        title: 'Hydraulic Compaction Press',
        desc: 'Multi-cavity steel molds compress concrete aggregates under hydraulic pressure for uniform edge density.',
      },
    },
  },
  {
    id: 'curing',
    schematic: 'curing',
    copy: {
      gu: {
        title: '7 થી 10 દિવસ વોટર ક્યોરિંગ',
        desc: 'સિમેન્ટનું પૂર્ણ હાઇડ્રેશન અને મજબૂતી મેળવવા માટે ઈંટો પર નિયમિત 7 થી 10 દિવસ પાણી છંટકાવ થાય છે.',
      },
      hi: {
        title: '7 से 10 दिन वाटर क्योरिंग',
        desc: 'सीमेंट की पूर्ण मजबूती के लिए ईंटों पर नियमित 7 से 10 दिनों तक पानी की तराई की जाती है।',
      },
      en: {
        title: '7 to 10-Day Water Curing',
        desc: 'Continuous yard hydration over 7 to 10 days allows Portland cement bonds to reach structural hardness.',
      },
    },
  },
  {
    id: 'testing',
    schematic: 'testing',
    copy: {
      gu: {
        title: '90° માપ અને M20–M30 તપાસ',
        desc: 'દરેક બેચમાંથી નમૂનાની કાટખૂણા ચકાસણી અને લોડ સહન ક્ષમતા તપાસવામાં આવે છે.',
      },
      hi: {
        title: '90° माप और M20–M30 जांच',
        desc: 'हर बैच से नमूने लेकर 90 डिग्री कोण की सटीकता और भार क्षमता की जांच की जाती है।',
      },
      en: {
        title: '90° Squareness & Load Check',
        desc: 'Sample batches are checked with right-angle gauges for square faces and M20 to M30 load rating.',
      },
    },
  },
  {
    id: 'fleet',
    schematic: 'fleet',
    copy: {
      gu: {
        title: 'ટ્રેક્ટર-ટ્રોલી અને ડમ્પર ફેરા',
        desc: 'ખેતર કે સાંકડા રસ્તા માટે ટ્રેક્ટર-ટ્રોલી અને મોટા કોમર્શિયલ કામ માટે ટ્રક દ્વારા સાઈટ પર સીધી પહોંચ.',
      },
      hi: {
        title: 'ट्रैक्टर-ट्रॉली व डंपर परिवहन',
        desc: 'खेत या संकरी सड़कों के लिए ट्रैक्टर-ट्रॉली और बड़े प्रोजेक्ट के लिए ट्रक द्वारा सीधी साइट डिलीवरी।',
      },
      en: {
        title: 'Tractor-Trolley & Dumper Fleet',
        desc: 'Narrow field access via tractor-trolley (up to 2,800 bricks) or bulk highway loads via heavy truck.',
      },
    },
  },
];

export const TESTIMONIALS: Record<
  Lang,
  Array<{ text: string; author: string; role: string; initials: string }>
> = {
  gu: [
    {
      text: 'શિવશક્તિની હાઇડ્રોલિક સિમેન્ટ ઈંટોની કિનારીઓ અને માપ એકદમ ચોરસ હોય છે. ચણતરમાં પ્લાસ્ટર અને માલ ઓછો વપરાય છે અને દીવાલ સીધી રહે છે.',
      author: 'પ્રવીણભાઈ પટેલ',
      role: 'બિલ્ડિંગ કોન્ટ્રાક્ટર, થરાદ',
      initials: 'PP',
    },
    {
      text: 'તમામ સાઈઝની કોંક્રિટ ઈંટો અને સાથે સિમેન્ટ બેગ્સ એક જ સ્થળેથી મળતા અમારા ફાર્મહાઉસ અને મકાનના કામમાં ટ્રાન્સપોર્ટ સરળ રહ્યું.',
      author: 'દિનેશભાઈ ચૌધરી',
      role: 'બંગલો ડેવલપર, ધાનેરા',
      initials: 'DC',
    },
    {
      text: 'લાંબી બાઉન્ડ્રી વોલ માટે અમે શિવશક્તિના 6 અને 8 ઇંચ સોલિડ બ્લોક્સ વાપરીએ છીએ. કામ ઝડપથી પૂર્ણ થાય છે અને મજૂરી સમય બચે છે.',
      author: 'જગદીશભાઈ પ્રજાપતિ',
      role: 'સિવિલ કન્સ્ટ્રક્શન, વાવ / રાહ',
      initials: 'JP',
    },
  ],
  hi: [
    {
      text: 'शिवशक्ति की हाइड्रोलिक सीमेंट ईंटों के किनारे और माप सटीक रहते हैं। चिनाई सीधी बनती है और प्लास्टर में सीमेंट-मसाले की खपत कम आती है।',
      author: 'प्रवीणभाई पटेल',
      role: 'बिल्डिंग ठेकेदार, थराद',
      initials: 'PP',
    },
    {
      text: 'सभी साइज की कंक्रीट ईंटों और सीमेंट बैग्स की एक ही स्थान से आपूर्ति मिलने से हमारे फार्महाउस प्रोजेक्ट का परिवहन आसान हो गया।',
      author: 'दिनेशभाई चौधरी',
      role: 'फार्महाउस डेवलपर, धानेरा',
      initials: 'DC',
    },
    {
      text: 'लंबी बाउंड्री वॉल के लिए हम शिवशक्ति के 6 और 8 इंच सॉलिड ब्लॉक उपयोग करते हैं। कम समय में मजबूत दीवार तैयार होती है।',
      author: 'जगदीशभाई प्रजापति',
      role: 'सिविल निर्माण, वाव / राह',
      initials: 'JP',
    },
  ],
  en: [
    {
      text: 'Every batch arrives with consistent 90-degree edges. Our masons lay straighter courses with thinner bed mortar and less exterior plaster.',
      author: 'Pravinbhai Patel',
      role: 'Building contractor, Tharad',
      initials: 'PP',
    },
    {
      text: 'Coordinating concrete bricks and 50 kg cement bags from the same Rah yard saved extra tractor trips on our Dhanera residential builds.',
      author: 'Dineshbhai Chaudhary',
      role: 'Residential developer, Dhanera',
      initials: 'DC',
    },
    {
      text: 'We rely on their 6-inch and 8-inch solid blocks for warehouse walls and farm boundaries across Vav — sturdy blocks with clean corners.',
      author: 'Jagdishbhai Prajapati',
      role: 'Civil contractor, Vav & Rah',
      initials: 'JP',
    },
  ],
};

export interface DeliveryPreset {
  id: string;
  kmApprox: number;
  label: Record<Lang, string>;
  dispatchWindow: Record<Lang, string>;
}

export const DELIVERY_PRESETS: DeliveryPreset[] = [
  {
    id: 'rah',
    kmApprox: 2,
    label: { gu: 'રાહ (~2 km)', hi: 'राह (~2 km)', en: 'Rah (~2 km)' },
    dispatchWindow: {
      gu: 'રાહ પ્લાન્ટ નજીક · તે જ દિવસે ડિલિવરી',
      hi: 'राह प्लांट के पास · उसी दिन डिलीवरी',
      en: 'Plant gate area · Same-day dispatch',
    },
  },
  {
    id: 'tharad',
    kmApprox: 18,
    label: { gu: 'થરાદ (~18 km)', hi: 'थराद (~18 km)', en: 'Tharad (~18 km)' },
    dispatchWindow: {
      gu: 'રાહ થી ~18 km · તે જ દિવસે કે બીજે દિવસે સવારે',
      hi: 'राह से ~18 km · उसी दिन या अगली सुबह',
      en: '~18 km from Rah · Same-day or next morning',
    },
  },
  {
    id: 'dhanera',
    kmApprox: 28,
    label: { gu: 'ધાનેરા (~28 km)', hi: 'धानेरा (~28 km)', en: 'Dhanera (~28 km)' },
    dispatchWindow: {
      gu: 'રાહ થી ~28 km · તે જ દિવસે કે બીજે દિવસે સવારે',
      hi: 'राह से ~28 km · उसी दिन या अगली सुबह',
      en: '~28 km from Rah · Same-day or next morning',
    },
  },
  {
    id: 'lakhani',
    kmApprox: 26,
    label: { gu: 'લાખણી (~26 km)', hi: 'लाखणी (~26 km)', en: 'Lakhani (~26 km)' },
    dispatchWindow: {
      gu: 'રાહ થી ~26 km · તે જ દિવસે કે બીજે દિવસે સવારે',
      hi: 'राह से ~26 km · उसी दिन या अगली सुबह',
      en: '~26 km from Rah · Same-day or next morning',
    },
  },
  {
    id: 'vav',
    kmApprox: 35,
    label: { gu: 'વાવ (~35 km)', hi: 'वाव (~35 km)', en: 'Vav (~35 km)' },
    dispatchWindow: {
      gu: 'રાહ થી ~35 km · નિયત સમય મુજબ સવારનો ફેરો',
      hi: 'राह से ~35 km · तय समय पर सुबह की ट्रिप',
      en: '~35 km from Rah · Scheduled morning dispatch',
    },
  },
  {
    id: 'sanchor',
    kmApprox: 38,
    label: { gu: 'સાંચોર (~38 km)', hi: 'सांचोर (~38 km)', en: 'Sanchor (~38 km)' },
    dispatchWindow: {
      gu: 'રાહ થી ~38 km · નિયત સમય મુજબ હાઈવે ટ્રક/ટ્રેક્ટર ફેરો',
      hi: 'राह से ~38 km · तय समय पर हाईवे डिलीवरी',
      en: '~38 km from Rah · Scheduled highway dispatch',
    },
  },
];

export const MASONRY_COMPARE_SPECS: Array<{
  key: MasonryKey;
  dimensionsIn: string;
  areaWidthPct: number;
  thicknessIn: number;
  brickEquiv: number;
  strengthLabel: string;
}> = [
  {
    key: 'std_brick',
    dimensionsIn: '9" × 4" × 3"',
    areaWidthPct: 28,
    thicknessIn: 4,
    brickEquiv: 1,
    strengthLabel: '10.5–12 N/mm²',
  },
  {
    key: 'heavy_brick',
    dimensionsIn: '9" × 4.5" × 3"',
    areaWidthPct: 32,
    thicknessIn: 4.5,
    brickEquiv: 1,
    strengthLabel: '12.0+ N/mm²',
  },
  {
    key: 'block_6',
    dimensionsIn: '12" × 6" × 8"',
    areaWidthPct: 76,
    thicknessIn: 6,
    brickEquiv: 4,
    strengthLabel: 'M25–M30',
  },
  {
    key: 'block_8',
    dimensionsIn: '12" × 8" × 8"',
    areaWidthPct: 100,
    thicknessIn: 8,
    brickEquiv: 4,
    strengthLabel: 'M30',
  },
];

export function estimateMasonryFromWall(params: {
  lengthFt: number;
  heightFt: number;
  productKey: MasonryKey;
  thickness: WallThickness;
}) {
  const { lengthFt, heightFt, productKey, thickness } = params;
  const sqFt = Math.max(0, lengthFt * heightFt);
  if (sqFt <= 0) {
    return { sqFt: 0, units: 0, mortarBags: 0 };
  }

  const isBlock = productKey === 'block_6' || productKey === 'block_8';
  let rawUnits = 0;

  if (isBlock) {
    // 12" x 8" face + 3/8" joint ~ 0.72 sq.ft per block face (+4% site cut allowance)
    rawUnits = (sqFt / 0.72) * 1.04;
    const roundedUnits = Math.max(20, Math.ceil(rawUnits / 10) * 10);
    const mortarBags = Math.max(1, Math.ceil(roundedUnits / 350));
    return { sqFt: Math.round(sqFt), units: roundedUnits, mortarBags };
  }

  // Standard 9" x 3" face + 3/8" joint ~ 0.22 sq.ft per brick (+5% site allowance)
  const layers = thickness === 'double' ? 2 : 1;
  rawUnits = (sqFt / 0.22) * layers * 1.05;
  const roundedUnits = Math.max(50, Math.ceil(rawUnits / 50) * 50);
  const mortarBags = Math.max(1, Math.ceil(roundedUnits / 1000));
  return { sqFt: Math.round(sqFt), units: roundedUnits, mortarBags };
}

export function getIstPlantStatus(now = new Date()): { isOpen: boolean } {
  try {
    const hourStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      hour12: false,
    }).format(now);
    const hour = parseInt(hourStr, 10);
    if (!Number.isNaN(hour)) {
      return { isOpen: hour >= 7 && hour < 20 };
    }
  } catch {
    // fallback below
  }
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % 1440;
  const istHour = Math.floor(istMinutes / 60);
  return { isOpen: istHour >= 7 && istHour < 20 };
}

export const UI_COPY = {
  gu: {
    pageTitle: 'શિવશક્તિ બ્રિક્સ & બ્લોક | રાહ, થરાદ (બનાસકાંઠા)',
    brandTitle: 'શિવશક્તિ બ્રિક્સ & બ્લોક',
    brandSub: 'રાહ, થરાદ (બનાસકાંઠા)',
    navProducts: 'બનાવટો',
    navCalc: 'ભાવ ગણતરી',
    navGallery: 'કારખાનું',
    navReviews: 'અભિપ્રાય',
    navLocation: 'સરનામું',
    navOrderBtn: 'ઓર્ડર',
    mNavProducts: 'બનાવટો',
    mNavCalc: 'ભાવ ગણતરી',
    mNavGallery: 'કારખાનું',
    mNavReviews: 'અભિપ્રાય',
    mNavLocation: 'સરનામું',
    heroHeading: 'હાઇડ્રોલિક સિમેન્ટ ઈંટો, સોલિડ બ્લોક્સ અને સિમેન્ટ સપ્લાય',
    heroLocChip: 'રાહ - ધાનેરા હાઈવે, હનુમાન ડેરી પાસે, થરાદ',
    heroLead:
      'રાહ (થરાદ) ખાતે અમારા પ્લાન્ટ પર તૈયાર થતી એકસમાન માપની સિમેન્ટ ઈંટો, બ્લોક્સ અને 50 kg સિમેન્ટ બેગ્સ ફેક્ટરી ભાવે, ટ્રેક્ટર અને ટ્રક દ્વારા સીધી સાઈટ ડિલિવરી સાથે.',
    heroWhatsApp: 'WhatsApp ઓર્ડર',
    heroWaGreeting: 'નમસ્તે શિવશક્તિ બ્રિક્સ, મારે ઈંટો અને સિમેન્ટના ભાવ જાણવા છે.',
    heroCalcBtn: 'ભાવ અને ફેરા ગણો',
    heroPlantCaption: 'રાહ - ધાનેરા હાઈવે સ્ટોકયાર્ડ · રોજ 7:00 થી 8:00 ખુલ્લું',
    liveRateBadge: 'તાજા ફેક્ટરી ભાવ',
    statusOpenNow: 'અત્યારે ખુલ્લું · રાત્રે 8:00 સુધી',
    statusClosedNow: 'ઓફીસ બંધ · સવારે 7:00 વાગ્યે ખુલશે',
    cardTitle: 'સીધો ફોન અને ઓફીસ સંપર્ક',
    cardSub: 'આજના ફેક્ટરી ભાવ અને ડિલિવરી માટે સીધો કોલ કરો',
    callNumberLabel: 'કોલ 92744 84130',
    copyPhoneBtn: 'નંબર કોપી',
    phoneCopiedLabel: 'કોપી થયો',
    partners: [
      { name: 'ગૌતમભાઈ પી. પ્રજાપતિ', tag: 'ઓફીસ' },
      { name: 'અશોકભાઈ બી. ઓડ', tag: 'પાર્ટનર' },
      { name: 'પોપટભાઈ એ. પ્રજાપતિ', tag: 'પાર્ટનર' },
    ],
    prodTitle: 'બનાવટો અને સિમેન્ટ સપ્લાય',
    prodSub: 'દરેક સાઈઝની હાઇડ્રોલિક સિમેન્ટ ઈંટો, સોલિડ બ્લોક્સ તથા 50 kg સિમેન્ટ બેગ્સના વર્તમાન ફેક્ટરી દર',
    tabAll: 'બધા (6)',
    tabBricks: 'ઈંટો & બ્લોક્સ (4)',
    tabCement: 'સિમેન્ટ બેગ્સ (2)',
    cat1Title: 'સિમેન્ટ કોંક્રિટ ઈંટો અને સોલિડ બ્લોક્સ',
    cat1Desc: 'સ્વ-ઉત્પાદિત M20–M30 ગ્રેડ હાઇડ્રોલિક પ્રેશર બનાવટો',
    cat2Title: 'બિલ્ડિંગ સિમેન્ટ સપ્લાય (50 kg)',
    cat2Desc: 'ચણતર, પ્લાસ્ટર અને RCC માટે સીલબંધ OPC 53 અને PPC બેગ્સ',
    compareTitle: 'સાઈઝ અને કદ સરખામણી',
    compareEquivWord: 'ઈંટો બરાબર',
    unitPerText: '/ નંગથી',
    bagPerText: '/ બેગથી',
    orderBtn: 'ગણો & ઓર્ડર',
    specs: {
      specSize: 'સાઈઝ',
      specStrength: 'મજબૂતી',
      specUse: 'ઉપયોગ',
      specGrade: 'ગ્રેડ',
      specCoverage: 'કવરેજ',
      specPack: 'પેકિંગ',
      p1SizeVal: '9" × 4" × 3"',
      p1StrVal: '10.5 – 12.0 N/mm²',
      p1UseVal: 'ઘર, દુકાન અને સામાન્ય ચણતર',
      p2SizeVal: '9" × 4.5" × 3"',
      p2StrVal: '12.0+ N/mm²',
      p2UseVal: 'પાયો અને લોડ-બેરિંગ દીવાલ',
      p3SizeVal: '12" × 6" × 8"',
      p3GradeVal: 'M25 – M30 કોંક્રિટ',
      p3SpeedVal: '4 ઈંટો જેટલું કવરેજ',
      p4SizeVal: '12" × 8" × 8"',
      p4GradeVal: 'M30 હેવી ડ્યુટી',
      p4UseVal: 'ગોડાઉન, વેરહાઉસ, હાઈ-વોલ',
      p5PackVal: '50 kg સીલબંધ બેગ',
      p5GradeVal: 'OPC 53 (IS:12269)',
      p5UseVal: 'RCC સ્લેબ, કોલમ, બીમ, પાયો',
      p6PackVal: '50 kg સીલબંધ બેગ',
      p6GradeVal: 'PPC (IS:1489)',
      p6UseVal: 'ચણતર, પ્લાસ્ટર, ભેજ રક્ષણ',
    } as Record<string, string>,
    calcTitle: 'ઓર્ડર રકમ અને ફેરા ગણતરી',
    calcSub: 'જથ્થો અથવા દીવાલનું માપ નાખીને અંદાજિત ખર્ચ, વાહન ફેરા અને કોમ્બો ઓર્ડર તપાસો',
    modeQtyTab: 'જથ્થા મુજબ (નંગ / બેગ)',
    modeWallTab: 'દીવાલ માપ મુજબ (ફૂટ)',
    wallLengthLabel: 'દીવાલની લંબાઈ (ફૂટ)',
    wallHeightLabel: 'દીવાલની ઊંચાઈ (ફૂટ)',
    wallThickLabel: 'દીવાલની જાડાઈ',
    wallSingleOpt: '4.5" પાતળી દીવાલ',
    wallDoubleOpt: '9" મજબૂત દીવાલ',
    wallEstOutLabel: 'અંદાજિત જરૂરિયાત (મોર્ટાર માપ સાથે)',
    wallCementHint: 'ચણતર માટે અંદાજે',
    wallApplyBtn: 'ગણતરીમાં ઉમેરો',
    lblBrickType: 'બનાવટ અથવા સિમેન્ટ પસંદ કરો',
    optGroupBricks: 'સિમેન્ટ ઈંટો અને સોલિડ બ્લોક્સ',
    optGroupCement: 'સિમેન્ટ બેગ્સ (50 kg)',
    lblQtyBrick: 'કેટલી ઈંટો જોઈએ છે (નંગ)',
    lblQtyBlock: 'કેટલા બ્લોક જોઈએ છે (નંગ)',
    lblQtyCement: 'કેટલી સિમેન્ટ બેગ જોઈએ છે (50 kg)',
    addToLoadBtn: 'કોમ્બો લિસ્ટમાં ઉમેરો',
    loadSlipTitle: 'તમારી ઓર્ડર લિસ્ટ',
    clearLoadBtn: 'ખાલી કરો',
    lblLoc: 'ગામ / સાઈટનું સ્થળ',
    locPlaceholder: 'દા.ત. રાહ, ધાનેરા, થરાદ, વાવ',
    calcEst: 'અંદાજિત મટીરીયલ રકમ',
    summaryBrickLabel: 'જથ્થો',
    unitBrick: 'નંગ',
    unitBlock: 'બ્લોક',
    unitCement: 'બેગ',
    calcNote: 'ટ્રાન્સપોર્ટ ભાડું ગામ અને અંતર મુજબ અલગ રહેશે',
    calcSendBtn: 'WhatsApp પર ઓર્ડર મોકલો',
    fleetHeader: 'વાહન ટ્રાન્સપોર્ટ અંદાજ',
    fleetTractorBrick: 'ટ્રેક્ટર - ટ્રોલી',
    fleetTractorCement: 'ટ્રેક્ટર / પિકઅપ',
    fleetTruck: 'મોટો ડમ્પર / ટ્રક',
    badgeRecommended: 'સુઝાવેલ વાહન',
    badgeAlternate: 'વિકલ્પ',
    fleetNoteBrickTractor: 'ક્ષમતા: 2,500 – 2,800 ઈંટો પ્રતિ ફેરો. ખેતર અને સાંકડા રસ્તા માટે અનુકૂળ.',
    fleetNoteBrickTruck: 'ક્ષમતા: 6,500 – 7,000 ઈંટો પ્રતિ ફેરો. મોટી સાઈટ અને હોલસેલ ડિલિવરી માટે.',
    fleetNoteBlockTractor: 'ક્ષમતા: 380 – 500 બ્લોક પ્રતિ ફેરો. ખેતર અને ગામના રસ્તા માટે અનુકૂળ.',
    fleetNoteBlockTruck: 'ક્ષમતા: 900 – 1,200 બ્લોક પ્રતિ ફેરો. મોટી કમ્પાઉન્ડ વોલ અને ગોડાઉન માટે.',
    fleetNoteCementTractor: 'ક્ષમતા: 50 – 100 બેગ પ્રતિ ફેરો. નજીકની સાઈટ અને સ્લેબ માટે અનુકૂળ.',
    fleetNoteCementTruck: 'ક્ષમતા: 200 – 300 બેગ પ્રતિ ફેરો. મોટા RCC સ્લેબ અને હોલસેલ સપ્લાય માટે.',
    combinedFleetNoteTractor: 'સંયુક્ત લોડમાં ટ્રેક્ટર/પિકઅપ ક્ષમતા મુજબ ફેરા ગણવામાં આવ્યા છે',
    combinedFleetNoteTruck: 'વધુ જથ્થા માટે ડમ્પર/ટ્રક દ્વારા એકસાથે સપ્લાય અનુકૂળ રહેશે',
    tripWord: 'ફેરો',
    tripsWord: 'ફેરા',
    galTitle: 'કારખાનું, પ્રક્રિયા અને ડિલિવરી',
    galSub: 'રાહ પ્લાન્ટની ઉત્પાદન પ્રક્રિયા, ક્યોરિંગ યાર્ડ અને ગુણવત્તા તપાસ',
    zoomLabel: 'મોટું જુઓ',
    lightboxWaText: 'પ્લાન્ટ વિઝિટ માટે મેસેજ કરો',
    lightboxWaMsg: 'નમસ્તે શિવશક્તિ બ્રિક્સ, મારે કારખાને રૂબરૂ મુલાકાત લેવી છે.',
    testiTitle: 'સ્થાનિક બિલ્ડરો અને કોન્ટ્રાક્ટરોના અનુભવ',
    testiSub: 'થરાદ, ધાનેરા, વાવ અને રાહ વિસ્તારમાં કામ કરતા કોન્ટ્રાક્ટરોના પ્રતિસાદ',
    locTitle: 'કારખાનાનું સરનામું અને રૂબરૂ મુલાકાત',
    locPlantTitle: 'સ્થળ',
    locPlantFull: 'રાહ - ધાનેરા હાઈવે, હનુમાન ડેરીની બાજુમાં, રાહ, તા. થરાદ, જી. બનાસકાંઠા - 385310',
    locOfficeTitle: 'ઓફીસ',
    locOfficeVal: '92744 84130 (ગૌતમભાઈ)',
    locPartnersTitle: 'પાર્ટનર',
    locPartnersVal: 'અશોકભાઈ બી. ઓડ / પોપટભાઈ એ. પ્રજાપતિ',
    copyBtnText: 'સરનામું કોપી કરો',
    copiedText: 'સરનામું કોપી થયું',
    mapBtn: 'ગૂગલ મેપ ખોલો',
    bulkCtaSub: 'ઈંટો, બ્લોક્સ અને સિમેન્ટ બેગ્સના બલ્ક ભાવ તથા થરાદ, ધાનેરા, વાવ સાઈટ ડિલિવરી માટે સીધો સંપર્ક કરો',
    bulkCtaBtn: 'કોલ +91 92744 84130',
    footerTagline: 'સિમેન્ટ ઈંટો ઉત્પાદક અને સિમેન્ટ સપ્લાયર',
    footerAbout: 'રાહ (થરાદ) ખાતે હાઇડ્રોલિક સિમેન્ટ કોંક્રિટ ઈંટો અને સોલિડ બ્લોક્સનું ઉત્પાદન તથા બાંધકામ માટે OPC/PPC સિમેન્ટ બેગ્સનો જથ્થાબંધ સપ્લાય.',
    footerColProducts: 'ઈંટો & બ્લોક્સ',
    footerColCement: 'સિમેન્ટ & વાહન',
    footerColLinks: 'વિભાગો',
    footerHoursTitle: 'સમય',
    footerHoursVal: 'રોજ સવારે 7:00 થી રાત્રે 8:00',
    footerDeliveryTitle: 'ડિલિવરી વિસ્તારો',
    footerBackToTop: 'ઉપર જાઓ',
    footerBrand: 'શિવશક્તિ બ્રિક્સ & બ્લોક',
    footerRights: 'તમામ હક્કો અનામત',
    shareLabel: 'લિંક શેર કરો',
    shareCopied: 'લિંક કોપી થઈ',
    hydCompactionBadge: 'M20 – M30 હાઇડ્રોલિક પ્રેસ',
    mobileCall: 'કોલ',
    mobileCalc: 'ભાવ ગણો',
    mobileWa: 'WhatsApp',
    mobileWaMsg: 'નમસ્તે શિવશક્તિ બ્રિક્સ, મારે ઈંટો અને સિમેન્ટની પૂછપરછ કરવી છે.',
    invalidQtyMsg: 'કૃપા કરીને 0 થી વધુ માન્ય સંખ્યા દાખલ કરો',
  },
  hi: {
    pageTitle: 'शिवशक्ति ब्रिक्स & ब्लॉक | राह, थराद (बनासकांठा)',
    brandTitle: 'शिवशक्ति ब्रिक्स & ब्लॉक',
    brandSub: 'राह, थराद (बनासकांठा)',
    navProducts: 'उत्पाद',
    navCalc: 'रेट अनुमान',
    navGallery: 'कारखाना',
    navReviews: 'समीक्षा',
    navLocation: 'पता',
    navOrderBtn: 'ऑर्डर',
    mNavProducts: 'उत्पाद',
    mNavCalc: 'रेट अनुमान',
    mNavGallery: 'कारखाना',
    mNavReviews: 'समीक्षा',
    mNavLocation: 'पता',
    heroHeading: 'हाइड्रोलिक सीमेंट ईंटें, सॉलिड ब्लॉक्स व सीमेंट सप्लाई',
    heroLocChip: 'राह - धानेरा हाईवे, हनुमान डेयरी के पास, थराद',
    heroLead:
      'राह (थराद) प्लांट से सटीक माप की सीमेंट कंक्रीट ईंटें, सॉलिड ब्लॉक्स और 50 kg सीमेंट बैग्स कारखाने की दरों पर, ट्रैक्टर व ट्रक डिलीवरी के साथ।',
    heroWhatsApp: 'WhatsApp ऑर्डर',
    heroWaGreeting: 'नमस्ते शिवशक्ति ब्रिक्स, मुझे ईंटों और सीमेंट का ऑर्डर देना है।',
    heroCalcBtn: 'रेट और ट्रिप गिनें',
    heroPlantCaption: 'राह - धानेरा हाईवे यार्ड · प्रतिदिन 7:00 से 8:00 खुला',
    liveRateBadge: 'ताजा फैक्ट्री रेट',
    statusOpenNow: 'अभी खुला · रात 8:00 तक',
    statusClosedNow: 'ऑफिस बंद · सुबह 7:00 खुलेगा',
    cardTitle: 'सीधा फोन और ऑफिस संपर्क',
    cardSub: 'आज के थोक रेट और डिलीवरी के लिए सीधा कॉल करें',
    callNumberLabel: 'कॉल 92744 84130',
    copyPhoneBtn: 'नंबर कॉपी',
    phoneCopiedLabel: 'कॉपी हुआ',
    partners: [
      { name: 'गौतमभाई पी. प्रजापति', tag: 'ऑफिस' },
      { name: 'अशोकभाई बी. ओड', tag: 'पार्टनर' },
      { name: 'पोपटभाई ए. प्रजापति', tag: 'पार्टनर' },
    ],
    prodTitle: 'उत्पाद एवं सीमेंट सप्लाई',
    prodSub: 'सभी साइज की हाइड्रोलिक सीमेंट ईंटें, सॉलिड ब्लॉक्स और 50 kg सीमेंट बैग्स की फैक्ट्री दरें',
    tabAll: 'सभी (6)',
    tabBricks: 'ईंटें & ब्लॉक (4)',
    tabCement: 'सीमेंट बैग्स (2)',
    cat1Title: 'सीमेंट कंक्रीट ईंटें और सॉलिड ब्लॉक्स',
    cat1Desc: 'प्लांट में निर्मित M20–M30 ग्रेड हाइड्रोलिक प्रेशर उत्पाद',
    cat2Title: 'बिल्डिंग सीमेंट सप्लाई (50 kg)',
    cat2Desc: 'चिनाई, प्लास्टर व RCC कार्य के लिए सीलबंद OPC 53 और PPC बैग्स',
    compareTitle: 'साइज और माप तुलना',
    compareEquivWord: 'ईंटों बराबर',
    unitPerText: '/ नग से',
    bagPerText: '/ बैग से',
    orderBtn: 'गिनें & ऑर्डर',
    specs: {
      specSize: 'साइज',
      specStrength: 'मजबूती',
      specUse: 'उपयोग',
      specGrade: 'ग्रेड',
      specCoverage: 'कवरेज',
      specPack: 'पैकिंग',
      p1SizeVal: '9" × 4" × 3"',
      p1StrVal: '10.5 – 12.0 N/mm²',
      p1UseVal: 'घर, दुकान और सामान्य चिनाई',
      p2SizeVal: '9" × 4.5" × 3"',
      p2StrVal: '12.0+ N/mm²',
      p2UseVal: 'नींव और लोड-बेयरिंग दीवार',
      p3SizeVal: '12" × 6" × 8"',
      p3GradeVal: 'M25 – M30 कंक्रीट',
      p3SpeedVal: '4 ईंटों जितना एरिया',
      p4SizeVal: '12" × 8" × 8"',
      p4GradeVal: 'M30 हैवी ड्यूटी',
      p4UseVal: 'गोदाम, वेयरहाउस, ऊंची दीवार',
      p5PackVal: '50 kg सीलबंद बैग',
      p5GradeVal: 'OPC 53 (IS:12269)',
      p5UseVal: 'RCC स्लैब, कॉलम, बीम, नींव',
      p6PackVal: '50 kg सीलबंद बैग',
      p6GradeVal: 'PPC (IS:1489)',
      p6UseVal: 'चिनाई, प्लास्टर, नमी सुरक्षा',
    } as Record<string, string>,
    calcTitle: 'ऑर्डर राशि व वाहन ट्रिप अनुमान',
    calcSub: 'मात्रा या दीवार का माप दर्ज कर अनुमानित मूल्य, वाहन चक्कर और कॉम्बो ऑर्डर देखें',
    modeQtyTab: 'मात्रा से (नग / बैग)',
    modeWallTab: 'दीवार माप से (फीट)',
    wallLengthLabel: 'दीवार की लंबाई (फीट)',
    wallHeightLabel: 'दीवार की ऊंचाई (फीट)',
    wallThickLabel: 'दीवार की मोटाई',
    wallSingleOpt: '4.5" सिंगल ईंट दीवार',
    wallDoubleOpt: '9" मुख्य दीवार',
    wallEstOutLabel: 'अनुमानित आवश्यकता (मोर्टार जोड़ सहित)',
    wallCementHint: 'चिनाई के लिए लगभग',
    wallApplyBtn: 'अनुमान में जोड़ें',
    lblBrickType: 'उत्पाद या सीमेंट चुनें',
    optGroupBricks: 'सीमेंट ईंटें और सॉलिड ब्लॉक्स',
    optGroupCement: 'सीमेंट बैग्स (50 kg)',
    lblQtyBrick: 'कितनी ईंटें चाहिए (नग)',
    lblQtyBlock: 'कितने ब्लॉक चाहिए (नग)',
    lblQtyCement: 'कितने सीमेंट बैग चाहिए (50 kg)',
    addToLoadBtn: 'ऑर्डर सूची में जोड़ें',
    loadSlipTitle: 'आपकी ऑर्डर सूची',
    clearLoadBtn: 'साफ करें',
    lblLoc: 'गांव / साइट का स्थान',
    locPlaceholder: 'जैसे: राह, धानेरा, थराद, वाव',
    calcEst: 'अनुमानित सामग्री राशि',
    summaryBrickLabel: 'मात्रा',
    unitBrick: 'नग',
    unitBlock: 'ब्लॉक',
    unitCement: 'बैग',
    calcNote: 'परिवहन भाड़ा गांव व दूरी के अनुसार अलग रहेगा',
    calcSendBtn: 'WhatsApp पर ऑर्डर भेजें',
    fleetHeader: 'वाहन परिवहन अनुमान',
    fleetTractorBrick: 'ट्रैक्टर - ट्रॉली',
    fleetTractorCement: 'ट्रैक्टर / पिकअप',
    fleetTruck: 'बड़ा डंपर / ट्रक',
    badgeRecommended: 'अनुशंसित वाहन',
    badgeAlternate: 'विकल्प',
    fleetNoteBrickTractor: 'क्षमता: 2,500 – 2,800 ईंटें प्रति चक्कर। खेत और संकरे रास्तों के लिए।',
    fleetNoteBrickTruck: 'क्षमता: 6,500 – 7,000 ईंटें प्रति चक्कर। बड़े प्रोजेक्ट और थोक सप्लाई के लिए।',
    fleetNoteBlockTractor: 'क्षमता: 380 – 500 ब्लॉक प्रति चक्कर। खेत व गांव मार्गों के लिए।',
    fleetNoteBlockTruck: 'क्षमता: 900 – 1,200 ब्लॉक प्रति चक्कर। बड़ी बाउंड्री और गोदाम के लिए।',
    fleetNoteCementTractor: 'क्षमता: 50 – 100 बैग प्रति चक्कर। नजदीकी साइट और छोटे स्लैब के लिए।',
    fleetNoteCementTruck: 'क्षमता: 200 – 300 बैग प्रति चक्कर। बड़े RCC स्लैब और थोक सप्लाई के लिए।',
    combinedFleetNoteTractor: 'संयुक्त लोड के अनुसार ट्रैक्टर/पिकअप ट्रिप का अनुमान',
    combinedFleetNoteTruck: 'अधिक संयुक्त मात्रा के लिए डंपर/ट्रक सप्लाई अनुकूल है',
    tripWord: 'चक्कर',
    tripsWord: 'चक्कर',
    galTitle: 'कारखाना, निर्माण प्रक्रिया व डिलीवरी',
    galSub: 'राह प्लांट से हाइड्रोलिक निर्माण, क्योरिंग यार्ड व गुणवत्ता जांच',
    zoomLabel: 'बड़ा देखें',
    lightboxWaText: 'साइट विजिट के लिए संदेश भेजें',
    lightboxWaMsg: 'नमस्ते शिवशक्ति ब्रिक्स, मुझे कारखाने आकर देखना है।',
    testiTitle: 'स्थानीय बिल्डरों व ठेकेदारों का अनुभव',
    testiSub: 'थराद, धानेरा, वाव व राह क्षेत्र में कार्यरत निर्माणकर्ताओं के विचार',
    locTitle: 'कारखाना पता और संपर्क',
    locPlantTitle: 'स्थान',
    locPlantFull: 'राह - धानेरा हाईवे, हनुमान डेयरी के पास, राह, ता. थराद, जि. बनासकांठा - 385310',
    locOfficeTitle: 'ऑफिस',
    locOfficeVal: '92744 84130 (गौतमभाई)',
    locPartnersTitle: 'पार्टनर',
    locPartnersVal: 'अशोकभाई बी. ओड / पोपटभाई ए. प्रजापति',
    copyBtnText: 'पता कॉपी करें',
    copiedText: 'पता कॉपी हुआ',
    mapBtn: 'गूगल मैप खोलें',
    bulkCtaSub: 'ईंटों, ब्लॉक्स और सीमेंट बैग्स के थोक भाव तथा थराद, धानेरा, वाव साइट डिलीवरी के लिए संपर्क करें',
    bulkCtaBtn: 'कॉल +91 92744 84130',
    footerTagline: 'सीमेंट ईंट निर्माता एवं थोक सीमेंट सप्लायर',
    footerAbout: 'राह (थराद) में आधुनिक हाइड्रोलिक सीमेंट ईंट व सॉलिड ब्लॉक निर्माण तथा बिल्डिंग सीमेंट बैग्स की थोक आपूर्ति।',
    footerColProducts: 'ईंटें & ब्लॉक्स',
    footerColCement: 'सीमेंट & वाहन',
    footerColLinks: 'सेक्शन',
    footerHoursTitle: 'समय',
    footerHoursVal: 'प्रतिदिन सुबह 7:00 से रात 8:00',
    footerDeliveryTitle: 'डिलीवरी क्षेत्र',
    footerBackToTop: 'ऊपर जाएं',
    footerBrand: 'शिवशक्ति ब्रिक्स & ब्लॉक',
    footerRights: 'सर्वाधिकार सुरक्षित',
    shareLabel: 'लिंक शेयर करें',
    shareCopied: 'लिंक कॉपी हुई',
    hydCompactionBadge: 'M20 – M30 हाइड्रोलिक प्रेस',
    mobileCall: 'कॉल',
    mobileCalc: 'रेट गिनें',
    mobileWa: 'WhatsApp',
    mobileWaMsg: 'नमस्ते शिवशक्ति ब्रिक्स, मुझे ईंटों और सीमेंट की जानकारी चाहिए।',
    invalidQtyMsg: 'कृपया 0 से अधिक मान्य संख्या दर्ज करें',
  },
  en: {
    pageTitle: 'Shivshakti Bricks & Block | Rah, Tharad (Banaskantha)',
    brandTitle: 'Shivshakti Bricks & Block',
    brandSub: 'Rah, Tharad (Banaskantha)',
    navProducts: 'Products',
    navCalc: 'Calculator',
    navGallery: 'Plant',
    navReviews: 'Builders',
    navLocation: 'Location',
    navOrderBtn: 'Order',
    mNavProducts: 'Products',
    mNavCalc: 'Calculator',
    mNavGallery: 'Plant',
    mNavReviews: 'Builders',
    mNavLocation: 'Location',
    heroHeading: 'Hydraulic concrete bricks, solid blocks, and 50 kg cement supply',
    heroLocChip: 'Rah - Dhanera Highway, beside Hanuman Dairy, Tharad',
    heroLead:
      'Square-edged cement bricks, solid masonry blocks, and sealed 50 kg cement bags supplied at factory rates from our Rah yard across Tharad, Dhanera, and Vav.',
    heroWhatsApp: 'Order on WhatsApp',
    heroWaGreeting: 'Hello Shivshakti Bricks, I want to request current rates for bricks and cement.',
    heroCalcBtn: 'Estimate cost & trips',
    heroPlantCaption: 'Rah - Dhanera Highway yard · Open 7:00 AM to 8:00 PM daily',
    liveRateBadge: 'Factory rate schedule',
    statusOpenNow: 'Open now · Until 8:00 PM',
    statusClosedNow: 'Closed now · Opens 7:00 AM',
    cardTitle: 'Direct plant & partner desk',
    cardSub: 'Call our office number to confirm day rates and dispatch slots',
    callNumberLabel: 'Call 92744 84130',
    copyPhoneBtn: 'Copy number',
    phoneCopiedLabel: 'Number copied',
    partners: [
      { name: 'Gautambhai P. Prajapati', tag: 'Office' },
      { name: 'Ashokbhai B. Od', tag: 'Partner' },
      { name: 'Popatbhai A. Prajapati', tag: 'Partner' },
    ],
    prodTitle: 'Bricks, blocks & cement rates',
    prodSub: 'Current factory rates for hydraulic concrete masonry units and sealed 50 kg cement sacks',
    tabAll: 'All (6)',
    tabBricks: 'Bricks & blocks (4)',
    tabCement: 'Cement bags (2)',
    cat1Title: 'Cement concrete bricks & solid blocks',
    cat1Desc: 'Plant-pressed M20 to M30 concrete masonry units in four sizes',
    cat2Title: 'Portland cement supply (50 kg)',
    cat2Desc: 'Sealed OPC 53 grade and PPC masonry bags stocked for direct dispatch',
    compareTitle: 'Size & coverage comparison',
    compareEquivWord: 'brick area',
    unitPerText: '/ unit',
    bagPerText: '/ bag',
    orderBtn: 'Estimate',
    specs: {
      specSize: 'Dimensions',
      specStrength: 'Compressive',
      specUse: 'Application',
      specGrade: 'Mix grade',
      specCoverage: 'Coverage',
      specPack: 'Pack weight',
      p1SizeVal: '9" × 4" × 3"',
      p1StrVal: '10.5 – 12.0 N/mm²',
      p1UseVal: 'Homes, shops, partition walls',
      p2SizeVal: '9" × 4.5" × 3"',
      p2StrVal: '12.0+ N/mm²',
      p2UseVal: 'Foundations, load-bearing walls',
      p3SizeVal: '12" × 6" × 8"',
      p3GradeVal: 'M25 – M30 concrete',
      p3SpeedVal: 'Covers 4 bricks face',
      p4SizeVal: '12" × 8" × 8"',
      p4GradeVal: 'M30 heavy duty',
      p4UseVal: 'Warehouses, high perimeter walls',
      p5PackVal: '50 kg sealed bag',
      p5GradeVal: 'OPC 53 (IS:12269)',
      p5UseVal: 'RCC slabs, columns, footings',
      p6PackVal: '50 kg sealed bag',
      p6GradeVal: 'PPC (IS:1489)',
      p6UseVal: 'Masonry bedding & plastering',
    } as Record<string, string>,
    calcTitle: 'Cost & vehicle trip estimator',
    calcSub: 'Enter units directly or size a wall in feet to calculate bricks, cement, and vehicle trips',
    modeQtyTab: 'By quantity',
    modeWallTab: 'By wall size (ft)',
    wallLengthLabel: 'Wall length (ft)',
    wallHeightLabel: 'Wall height (ft)',
    wallThickLabel: 'Wall thickness',
    wallSingleOpt: '4.5" single brick wall',
    wallDoubleOpt: '9" double brick wall',
    wallEstOutLabel: 'Estimated units needed (incl. mortar joints)',
    wallCementHint: 'Estimated mortar cement',
    wallApplyBtn: 'Apply to estimate',
    lblBrickType: 'Brick, block, or cement grade',
    optGroupBricks: 'Cement bricks & solid blocks',
    optGroupCement: 'Cement bags (50 kg)',
    lblQtyBrick: 'Bricks required (pieces)',
    lblQtyBlock: 'Blocks required (pieces)',
    lblQtyCement: 'Cement bags required (50 kg)',
    addToLoadBtn: 'Add to dispatch slip',
    loadSlipTitle: 'Combined order slip',
    clearLoadBtn: 'Clear',
    lblLoc: 'Village or site location',
    locPlaceholder: 'Rah, Dhanera, Tharad, Vav',
    calcEst: 'Estimated material cost',
    summaryBrickLabel: 'Quantity',
    unitBrick: 'pcs',
    unitBlock: 'blocks',
    unitCement: 'bags',
    calcNote: 'Transport freight varies by village and distance',
    calcSendBtn: 'Send order details on WhatsApp',
    fleetHeader: 'Estimated vehicle trips',
    fleetTractorBrick: 'Tractor - Trolley',
    fleetTractorCement: 'Tractor / Pickup',
    fleetTruck: 'Heavy Truck / Dumper',
    badgeRecommended: 'Recommended',
    badgeAlternate: 'Alternative',
    fleetNoteBrickTractor: '2,500 – 2,800 bricks per trip. Fits farm tracks and narrow site lanes.',
    fleetNoteBrickTruck: '6,500 – 7,000 bricks per trip. Suited for bulk sites on highway routes.',
    fleetNoteBlockTractor: '380 – 500 blocks per trip. Fits village lanes and compound sites.',
    fleetNoteBlockTruck: '900 – 1,200 blocks per trip. Suited for commercial yards and halls.',
    fleetNoteCementTractor: '50 – 100 bags per trip. Practical for nearby sites and slab pours.',
    fleetNoteCementTruck: '200 – 300 bags per trip. Suited for large RCC slabs and bulk yards.',
    combinedFleetNoteTractor: 'Estimated tractor trips for the combined material load',
    combinedFleetNoteTruck: 'Heavy dumper recommended for combined bulk volume',
    tripWord: 'trip',
    tripsWord: 'trips',
    galTitle: 'Plant & manufacturing process',
    galSub: 'Hydraulic pressing, 7 to 10-day curing, squareness inspection, and fleet loading at Rah',
    zoomLabel: 'Inspect',
    lightboxWaText: 'Book a yard visit',
    lightboxWaMsg: 'Hello Shivshakti Bricks, I would like to visit the Rah plant.',
    testiTitle: 'Contractors working with our blocks',
    testiSub: 'Feedback from local masons and civil developers across Tharad, Dhanera, and Vav',
    locTitle: 'Plant address & weighbridge gate',
    locPlantTitle: 'Address',
    locPlantFull: 'Rah - Dhanera Highway, beside Hanuman Dairy, Rah, Tharad, Banaskantha - 385310',
    locOfficeTitle: 'Office',
    locOfficeVal: '+91 92744 84130 (Gautambhai)',
    locPartnersTitle: 'Partners',
    locPartnersVal: 'Ashokbhai B. Od / Popatbhai A. Prajapati',
    copyBtnText: 'Copy address',
    copiedText: 'Address copied',
    mapBtn: 'Open Google Maps',
    bulkCtaSub: 'Contact the plant desk directly for bulk masonry schedules and cement dispatch across Banaskantha',
    bulkCtaBtn: 'Call +91 92744 84130',
    footerTagline: 'Concrete brick plant & cement supplier',
    footerAbout: 'Rah (Tharad) plant manufacturing hydraulic cement bricks and solid blocks alongside wholesale 50 kg OPC and PPC cement supply.',
    footerColProducts: 'Bricks & blocks',
    footerColCement: 'Cement & fleet',
    footerColLinks: 'Sections',
    footerHoursTitle: 'Hours',
    footerHoursVal: 'Daily 7:00 AM to 8:00 PM',
    footerDeliveryTitle: 'Delivery areas',
    footerBackToTop: 'Top',
    footerBrand: 'Shivshakti Bricks & Block',
    footerRights: 'All rights reserved',
    shareLabel: 'Share link',
    shareCopied: 'Link copied',
    hydCompactionBadge: 'M20 – M30 Hydraulic Press',
    mobileCall: 'Call',
    mobileCalc: 'Estimate',
    mobileWa: 'WhatsApp',
    mobileWaMsg: 'Hello Shivshakti Bricks, I have an inquiry regarding bricks and cement.',
    invalidQtyMsg: 'Enter a quantity above 0',
  },
};

export function buildProductInquiryUrl(product: ProductItem, lang: Lang): string {
  const name = product.copy[lang].shortName;
  let msg = '';
  if (lang === 'gu') {
    msg = `નમસ્તે શિવશક્તિ બ્રિક્સ, મારે *${name}* (₹${product.rateDisplay}) નો ભાવ અને ડિલિવરી વિશે પૂછવું છે.`;
  } else if (lang === 'hi') {
    msg = `नमस्ते शिवशक्ति ब्रिक्स, मुझे *${name}* (₹${product.rateDisplay}) का भाव और डिलीवरी की जानकारी चाहिए।`;
  } else {
    msg = `Hello Shivshakti Bricks, please share dispatch availability for ${name} (₹${product.rateDisplay}).`;
  }
  return `https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(msg)}`;
}

export function buildMultiOrderInquiryUrl(params: {
  items: Array<{ product: ProductItem; qty: number }>;
  site: string;
  total: number;
  trolleyTrips: number;
  truckTrips: number;
  useTruck: boolean;
  lang: Lang;
}): string {
  const { items, site, total, trolleyTrips, truckTrips, useTruck, lang } = params;
  const t = UI_COPY[lang];
  const formattedTotal = `₹${total.toLocaleString('en-IN')}`;

  const lines = items
    .map(({ product, qty }) => {
      const unitText =
        product.fleetType === 'cement'
          ? t.unitCement
          : product.fleetType === 'block'
            ? t.unitBlock
            : t.unitBrick;
      const subtotal = Math.round(product.rate * qty).toLocaleString('en-IN');
      return `• ${product.copy[lang].shortName}: ${qty.toLocaleString('en-IN')} ${unitText} (₹${subtotal})`;
    })
    .join('\n');

  let vehicleRec = '';
  if (lang === 'gu') {
    vehicleRec = useTruck ? `${truckTrips} ટ્રક / ડમ્પર ફેરા` : `${trolleyTrips} ટ્રેક્ટર - ટ્રોલી ફેરા`;
  } else if (lang === 'hi') {
    vehicleRec = useTruck ? `${truckTrips} ट्रक / डंपर चक्कर` : `${trolleyTrips} ट्रैक्टर - ट्रॉली चक्कर`;
  } else {
    vehicleRec = useTruck
      ? `${truckTrips} Heavy Truck trips`
      : `${trolleyTrips} Tractor-Trolley trips`;
  }

  let message = '';
  if (lang === 'gu') {
    message = `*નવો ઓર્ડર / પૂછપરછ (શિવશક્તિ બ્રિક્સ & બ્લોક)*\n\n${lines}\n\n- વાહન ભલામણ: ${vehicleRec}\n- ડિલિવરી સ્થળ: ${site}\n- કુલ અંદાજિત રકમ: ${formattedTotal}\n\nકૃપા કરીને ડિલિવરી સમય અને ચોક્કસ ભાવ જણાવશો.`;
  } else if (lang === 'hi') {
    message = `*नया ऑर्डर / पूछताछ (शिवशक्ति ब्रिक्स & ब्लॉक)*\n\n${lines}\n\n- वाहन अनुशंसा: ${vehicleRec}\n- डिलीवरी स्थान: ${site}\n- कुल अनुमानित राशि: ${formattedTotal}\n\nकृपया डिलीवरी समय और अंतिम थोक भाव बताएं।`;
  } else {
    message = `Order inquiry (Shivshakti Bricks & Block)\n\n${lines}\n\n- Fleet estimate: ${vehicleRec}\n- Delivery site: ${site}\n- Estimated total: ${formattedTotal}\n\nPlease confirm dispatch schedule and freight.`;
  }

  return `https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(message)}`;
}
