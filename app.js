const OFFICE_PHONE = "919274484130";

    const galleryData = [
      {
        img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
        gu: { title: "હાઇડ્રોલિક મશીન પ્રેસિંગ વર્ક", desc: "સિમેન્ટ, રેતી અને કપચીનું ભારે હાઇડ્રોલિક દબાણ આપીને ઉચ્ચ મજબૂતીની ઈંટો તૈયાર કરવામાં આવે છે." },
        hi: { title: "हाइड्रोलिक मशीन प्रेसिंग कार्य", desc: "सीमेंट, रेत और कपची को भारी हाइड्रोलिक दबाव देकर उच्च गुणवत्ता की मजबूत ईंटें बनाई जाती हैं।" },
        en: { title: "Hydraulic Machine Pressing", desc: "Heavy hydraulic vibration pressing compacts cement, washed sand, and gravel for maximum strength." }
      },
      {
        img: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=85",
        gu: { title: "સિમેન્ટ ઈંટોનો વિશાળ સ્ટોકયાર્ડ", desc: "ચોક્કસ 90° ખૂણા અને સુંવાળી સપાટી ધરાવતી ઈંટો જે ચણતરમાં પ્લાસ્ટરનો ખર્ચ ૨૫% ઘટાડે છે." },
        hi: { title: "सीमेंट ईंटों का विशाल स्टॉकयार्ड", desc: "सटीक 90° किनारों वाली ईंटें जो चिनाई के समय सीमेंट-मसाले और प्लास्टर का खर्च 25% तक बचाती हैं।" },
        en: { title: "Finished Stockyard Ready For Dispatch", desc: "Uniform 90-degree edges and smooth texture that saves up to 25% on wall plaster mortar." }
      },
      {
        img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=85",
        gu: { title: "વોટર ક્યોરિંગ અને પ્રાકૃતિક પાકવણી", desc: "ઈંટની મહત્તમ લોડ સહન ક્ષમતા હાંસલ કરવા માટે નિયમિત ૭ થી ૧૦ દિવસ પાણી છંટકાવ કરવામાં આવે છે." },
        hi: { title: "वॉटर क्योरिंग और प्राकृतिक तराई", desc: "अधिकतम भार क्षमता और टिकाऊपन के लिए ईंटों को 7 से 10 दिनों तक नियमित पानी से पकाया जाता है।" },
        en: { title: "Water Curing & Sun Hydration Yard", desc: "Dedicated 7 to 10 days of continuous water curing to achieve complete structural compressive hardness." }
      },
      {
        img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
        gu: { title: "સિમેન્ટ બેગ્સ સ્ટોક અને સપ્લાય ગોડાઉન", desc: "બાંધકામ માટે તમામ અગ્રણી બ્રાન્ડની અસલ, તાજી સીલબંધ સિમેન્ટ બેગ્સનું મોટું હોલસેલ ગોડાઉન." },
        hi: { title: "सीमेंट बैग्स स्टॉक और थोक सप्लायर", desc: "निर्माण कार्य के लिए सभी प्रमुख ब्रांड्स की 100% ओरिजिनल 50kg सीमेंट बैग्स का थोक स्टॉक।" },
        en: { title: "Cement Bags Warehouse & Bulk Supply", desc: "Factory-direct warehouse holding sealed 50kg cement bags from premier brands for immediate site supply." }
      },
      {
        img: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=85",
        gu: { title: "કોંક્રિટ બ્લોક્સ અને ઈંટ ક્વોલિટી ટેસ્ટિંગ", desc: "હાઇડ્રોલિક કોમ્પેક્શન અને લોડ સહન ક્ષમતાનું કડક લેબ પરીક્ષણ જેથી ઈંટ ક્યારેય તૂટે નહીં." },
        hi: { title: "कंक्रीट ब्लॉक्स व ईंट मजबूती टेस्टिंग", desc: "हाइड्रोलिक कॉम्पेक्शन और वजन क्षमता की सटीक जांच ताकि हर दीवार दशकों तक अभेद्य रहे।" },
        en: { title: "Compressive Load & Density Testing", desc: "Rigorous quality and compressive stress testing ensuring consistent M20-M30 structural concrete integrity." }
      },
      {
        img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
        gu: { title: "ટ્રેક્ટર-ટ્રોલી અને ટ્રક ડિલિવરી", desc: "બનાસકાંઠા, થરાદ, ધાનેરા અને વાવ પંથકમાં સાઈટ પર ઓછામાં ઓછી તૂટફૂટ સાથે સમયસર ડિલિવરી." },
        hi: { title: "ट्रैक्टर-ट्रॉली और ट्रक द्वारा डिलीवरी", desc: "बनासकांठा, थराद, धानेरा और वाव क्षेत्र में न्यूनतम टूट-फूट के साथ समय पर सुरक्षित डिलीवरी।" },
        en: { title: "Fleet Dispatch to Construction Sites", desc: "Fast tractor-trolley and heavy truck transport directly to your foundation site with low breakage." }
      }
    ];

    const translations = {
      gu: {
        topAddress: "રાહ - ધાનેરા હાઈવે, હનુમાન ડેરીની બાજુમાં, મુ.પો. રાહ, તા. થરાદ, જી. બનાસકાંઠા",
        topOffice: "ઓફીસ: 92744 84130",
        brandTitle: "શિવશક્તિ બ્રિક્સ & બ્લોક",
        brandSub: "SHIVSHAKTI BRICKS & BLOCK • RAH (THARAD)",
        navProducts: "અમારી બનાવટો",
        navGallery: "ફોટો ગેલેરી",
        navCalc: "ભાવ ગણતરી",
        navReviews: "ગ્રાહક પ્રતિસાદ",
        navContacts: "સંપર્ક",
        navLocation: "સરનામું",
        navOrderBtn: "ઓર્ડર કરો",
        plantLabel: "કારખાનું:",
        plantAddress: "રાહ - ધાનેરા હાઈવે, હનુમાન ડેરીની બાજુમાં, મું.પો.રાહ, તા.થરાદ, જી.બનાસકાંઠા - ૩૮૫૩૧૦",
        heroBadge: "સિમેન્ટ કોંક્રિટ ઈંટો ઉત્પાદક & સિમેન્ટ સપ્લાયર",
        heroHeading: "હાઇડ્રોલિક સિમેન્ટ કોંક્રિટ ઈંટો (બ્લોક્સ) અને સિમેન્ટ સપ્લાય માટે પસંદ કરો <span class='highlight'>શિવશક્તિ બ્રિક્સ & બ્લોક</span>",
        heroQuote: '"અમારા કારખાને હાઇડ્રોલિક પ્રેશરથી તૈયાર થતી વિવિધ સાઈઝની સિમેન્ટ કોંક્રિટ ઈંટો તથા સોલિડ બ્લોક્સ ઉત્પાદિત થાય છે અને અસલ સિમેન્ટ બેગ્સ પણ વ્યાજબી હોલસેલ ભાવે મળે છે."',
        heroLead: "હાઇડ્રોલિક પ્રેશરથી તૈયાર થયેલ સચોટ માપ, M20-M30 ગ્રેડ મજબૂતી અને વ્યાજબી હોલસેલ રેટ સીધા કારખાનેથી. સાથોસાથ બાંધકામ માટે તમામ બ્રાન્ડ્સની સિમેન્ટ બેગ્સ ઉપલબ્ધ. થરાદ, ધાનેરા, વાવ અને સમગ્ર બનાસકાંઠામાં વાહન ડિલિવરી ઉપલબ્ધ.",
        heroWhatsApp: "WhatsApp પર ઓર્ડર કરો",
        heroCall: "ઓફીસ: 92744 84130",
        cardTitle: "ઓર્ડર માટે સીધો સંપર્ક કરો",
        cardSub: "કોઈપણ નંબર પર કોલ કરીને ઓર્ડર બુક કરાવો",
        p1Name: "ગૌતમભાઈ પી. પ્રજાપતિ",
        p1Tag: "ઓફીસ નંબર",
        p2Name: "અશોકભાઈ બી. ઓડ",
        p2Tag: "પાર્ટનર",
        p3Name: "પોપટભાઈ એ. પ્રજાપતિ",
        p3Tag: "પાર્ટનર",
        prodBadgeHeader: "સ્પેશિયાલાઇઝ્ડ ઉત્પાદન & સપ્લાય",
        prodTitle: "અમારી બનાવટો અને સિમેન્ટ સપ્લાય",
        prodSub: "હાઇડ્રોલિક સિમેન્ટ કોંક્રિટ ઈંટો (વિવિધ સાઈઝ) તથા અસલ બિલ્ડિંગ સિમેન્ટ બેગ્સ - હોલસેલ ફેક્ટરી રેટ",
        cat1Title: "૧. સિમેન્ટ કોંક્રિટ ઈંટો અને બ્લોક્સ (વિવિધ સાઈઝ)",
        cat1Desc: "અમારા પોતાના પ્લાન્ટ પર હાઇડ્રોલિક પ્રેશરથી ઉત્પાદિત M20-M30 ગ્રેડ મજબૂત ઈંટો અને સોલિડ બ્લોક્સ",
        cat1Tag: "સ્વ-ઉત્પાદન (Factory Manufactured)",
        cat2Title: "૨. સિમેન્ટ બેગ્સ સપ્લાય (૫૦ કિલો બેગ્સ)",
        cat2Desc: "બાંધકામ માટે તમામ અગ્રણી બ્રાન્ડની અસલ, તાજી સીલબંધ સિમેન્ટ બેગ્સનું મોટું હોલસેલ સપ્લાય",
        cat2Tag: "ડાયરેક્ટ સપ્લાયર (Direct Supplier)",
        badgeP1: "હાઇડ્રોલિક સિમેન્ટ ઈંટ",
        p1Title: 'સ્ટાન્ડર્ડ સિમેન્ટ ઈંટ (9" x 4" x 3")',
        p1Desc: "સિમેન્ટ, રેતી, કપચીનું સપ્રમાણ મિશ્રણ અને હાઇ-પ્રેશર મશીનથી બનેલ. એકસમાન 90° ધાર અને ૨૫% પ્લાસ્ટર બચાવે.",
        badgeP2: "હેવી લોડ-બેરિંગ",
        p2Title: 'હેવી સિમેન્ટ કોંક્રિટ ઈંટ (9" x 4.5" x 3")',
        p2Desc: "વધારાની પહોળાઈ અને વધુ કોમ્પેક્શન સાથે પાયા, ભારે લોડ-બેરિંગ દીવાલો અને બાઉન્ડ્રી માટે શ્રેષ્ઠ.",
        badgeP3: "૬ ઇંચ સોલિડ બ્લોક",
        p3Title: '૬ ઇંચ સિમેન્ટ સોલિડ બ્લોક (12" x 6" x 8")',
        p3Desc: "૪ સામાન્ય ઈંટો બરાબર એક બ્લોક. ઝડપી ચણતર, ઓછી મજૂરી અને અત્યંત મજબૂત કમ્પાઉન્ડ દીવાલ.",
        badgeP4: "૮ ઇંચ હેવી બ્લોક",
        p4Title: '૮ ઇંચ હેવી સોલિડ બ્લોક (12" x 8" x 8")',
        p4Desc: "કોમર્શિયલ બિલ્ડિંગ, વેરહાઉસ, ગોડાઉન અને ફેક્ટરી બાઉન્ડ્રી વોલ માટે હેવી-ડ્યુટી મજબૂતી.",
        badgeP5: "૫૩ ગ્રેડ સિમેન્ટ",
        p5Title: "ઓ.પી.સી. ૫૩ ગ્રેડ સિમેન્ટ (50 kg બેગ)",
        p5Desc: "અગ્રણી બ્રાન્ડ્સની ઓરિજિનલ સીલબંધ ૫૩ ગ્રેડ સિમેન્ટ. RCC સ્લેબ, કોલમ, પાયા અને હાઇ-સ્ટ્રેન્થ બાંધકામ માટે શ્રેષ્ઠ.",
        badgeP6: "પી.પી.સી. સિમેન્ટ",
        p6Title: "પી.પી.સી. વેધર-પ્રૂફ સિમેન્ટ (50 kg બેગ)",
        p6Desc: "ઈંટોના ચણતર અને પ્લાસ્ટર માટે સ્પેશિયલ પોર્ટલેન્ડ પોઝોલાના સિમેન્ટ. તિરાડ-મુક્ત, ડેમ્પ-પ્રૂફ અને સુંવાળું ફિનિશિંગ.",
        orderBtn: "મંગાવો / ઓર્ડર",
        galSubTag: "લાઈવ સ્ટોક & કારખાનું",
        galTitle: "અમારું કારખાનું અને ક્વોલિટી પ્રોસેસ",
        galSub: "રાહ (થરાદ) પ્લાન્ટ પર હાઇડ્રોલિક મશીન, ક્યોરિંગ યાર્ડ અને વાહન ડિલિવરીની લાઈવ તસવીરો",
        calcSubTag: "ભાવ અને ઓર્ડર ગણતરી",
        calcTitle: "તમારા ઓર્ડરનો અંદાજ મેળવો (Price & Order Calculator)",
        calcSub: "જરૂરી ઈંટોના નંગ લખીને વાહન ટ્રાન્સપોર્ટ અને કુલ રકમનો અંદાજ મેળવો",
        lblBrickType: "ઈંટનો પ્રકાર પસંદ કરો",
        lblQty: "કેટલી ઈંટો જોઈએ છે? (નંગ)",
        summaryBrickLabel: "જથ્થો:",
        summaryUnit: "નંગ",
        lblLoc: "તમારું ગામ / સાઈટનું સ્થળ",
        calcEst: "અંદાજિત રકમ",
        calcNote: "*ટ્રાન્સપોર્ટ અંતર મુજબ ગણાશે.",
        calcSendBtn: "WhatsApp પર ઓર્ડર મેસેજ મોકલો",
        fleetHeader: "વાહન ટ્રાન્સપોર્ટ અને ફેરાનો અંદાજ (Vehicle Trip Planner)",
        fleetTractor: "ટ્રેક્ટર - ટ્રોલી",
        badgeTractorRec: "ભલામણ કરેલ",
        badgeTruckRec: "મોટા જથ્થા માટે",
        trolleyNote: "ક્ષમતા: ૨,૫૦૦ - ૩,૦૦૦ ઈંટો પ્રતિ ફેરો. ખેતર, સાંકડા રસ્તા અને રહેણાંક પાયા માટે અનુકૂળ.",
        fleetTruck: "મોટો ડમ્પર / ટ્રક",
        truckNote: "ક્ષમતા: ૬,૦૦૦ - ૮,૦૦૦ ઈંટો પ્રતિ ફેરો. મોટી બાઉન્ડ્રી વોલ, વેરહાઉસ અને ઝડપી અનલોડિંગ માટે.",
        tripWord: "ફેરો",
        tripsWord: "ફેરા",
        testiSubTag: "ગ્રાહક પ્રતિસાદ & ભરોસો",
        testiTitle: "સ્થાનિક બિલ્ડરો અને કોન્ટ્રાક્ટરોનો વિશ્વાસ",
        testiSub: "બનાસકાંઠા, થરાદ, ધાનેરા અને વાવ પંથકમાં મકાન બનાવતા અનુભવી કારીગરોના અભિપ્રાય",
        testiVer: "વેરિફાઇડ ખરીદદાર",
        testiText1: '"શિવશક્તિની હાઇડ્રોલિક સિમેન્ટ ઈંટોની કિનારીઓ અને માપ એકદમ ચોરસ હોય છે. ચણતરમાં પ્લાસ્ટરનો ૨૫% સિમેન્ટ બચી જાય છે અને દીવાલ એકદમ સીધી બને છે."',
        testiAuthor1: "પ્રવીણભાઈ પટેલ",
        testiRole1: "બિલ્ડિંગ કોન્ટ્રાક્ટર, થરાદ",
        testiText2: '"શિવશક્તિની તમામ સાઈઝની સિમેન્ટ કોંક્રિટ ઈંટો અને સાથે સિમેન્ટ બેગ્સનું એક જ જગ્યાએથી સપ્લાય મળવાથી અમારું સાઈટ વર્ક ખૂબ સરળ થઈ ગયું. સમયસર ટ્રેક્ટર ડિલિવરી અને વ્યાજબી ભાવ."',
        testiAuthor2: "દિનેશભાઈ ચૌધરી",
        testiRole2: "બંગલો & ફાર્મહાઉસ ડેવલપર, ધાનેરા",
        testiText3: '"મોટી બાઉન્ડ્રી વોલ અને કમ્પાઉન્ડ માટે અમે ફક્ત શિવશક્તિના સોલિડ બ્લોક્સ પસંદ કરીએ છીએ. કામ ૩ ગણું ઝડપી પૂરું થાય છે અને મજૂરી ખર્ચમાં મોટો ફાયદો થાય છે."',
        testiAuthor3: "જગદીશભાઈ પ્રજાપતિ",
        testiRole3: "સિવિલ કન્સ્ટ્રક્શન, વાવ / રાહ",
        locTitle: "અમારું સરનામું અને સંપર્ક",
        locSub: "તમે રૂબરૂ આવીને ઈંટોની ગુણવત્તા જોઈ શકો છો અથવા ફોન પર સીધો ઓર્ડર આપી શકો છો.",
        locPlantTitle: "સ્થળ:",
        locOfficeTitle: "ઓફીસ:",
        locPartnersTitle: "પાર્ટનર:",
        mapText: "રાહ - ધાનેરા હાઈવે, હનુમાન ડેરી પાસે, મુ.પો. રાહ, થરાદ",
        mapBtn: "ગૂગલ મેપ પર રસ્તો જુઓ",
        footerBrand: "શિવશક્તિ બ્રિક્સ & બ્લોક",
        footerText: "રાહ - ધાનેરા હાઈવે, તા. થરાદ (જી. બનાસકાંઠા) • સંપર્ક: +91 92744 84130",
        mobileCall: "કોલ: 92744 84130",
        mobileWa: "WhatsApp"
      },
      hi: {
        topAddress: "राह - धानेरा हाईवे, हनुमान डेयरी के पास, मु.पो. राह, ता. थराद, जि. बनासकांठा",
        topOffice: "ऑफिस: 92744 84130",
        brandTitle: "शिवशक्ति ब्रिक्स & ब्लॉक",
        brandSub: "SHIVSHAKTI BRICKS & BLOCK • RAH (THARAD)",
        navProducts: "हमारे उत्पाद",
        navGallery: "फोटो गैलरी",
        navCalc: "कीमत अनुमान",
        navReviews: "ग्राहक समीक्षा",
        navContacts: "संपर्क",
        navLocation: "पता",
        navOrderBtn: "ऑर्डर करें",
        plantLabel: "कारखाना:",
        plantAddress: "राह - धानेरा हाईवे, हनुमान डेयरी के पास, मु.पो. राह, ता. थराद, जि. बनासकांठा - 385310",
        heroBadge: "सीमेंट कंक्रीट ईंट निर्माता एवं थोक सीमेंट सप्लायर",
        heroHeading: "मजबूत निर्माण हेतु चुनें <span class='highlight'>शिवशक्ति ब्रिक्स & ब्लॉक</span> - ईंट फैक्ट्री व सीमेंट सप्लाई",
        heroQuote: '"हमारे प्लांट में हाइड्रोलिक प्रेशर से निर्मित सभी साइज की सीमेंट कंक्रीट ईंटें (ब्लॉक्स) बनती हैं तथा निर्माण कार्य हेतु असली सीमेंट बैग्स भी थोक भाव में उपलब्ध हैं।"',
        heroLead: "हाइड्रोलिक प्रेशर से निर्मित सटीक माप, M20-M30 ग्रेड उच्च भार क्षमता और किफायती थोक दरों पर ईंटें सीधे कारखाने से प्राप्त करें। साथ ही निर्माण हेतु सभी ब्रांड्स की सीमेंट बैग्स उपलब्ध। थराद, धानेरा, वाव और पूरे बनासकांठा में वाहन डिलीवरी उपलब्ध।",
        heroWhatsApp: "WhatsApp पर ऑर्डर करें",
        heroCall: "ऑफिस: 92744 84130",
        cardTitle: "ऑर्डर के लिए सीधा संपर्क करें",
        cardSub: "किसी भी नंबर पर कॉल करके अपना ऑर्डर बुक कराएं",
        p1Name: "गौतमभाई पी. प्रजापति",
        p1Tag: "ऑफिस नंबर",
        p2Name: "अशोकभाई बी. ओड",
        p2Tag: "पार्टनर",
        p3Name: "पोपटभाई ए. प्रजापति",
        p3Tag: "पार्टनर",
        prodBadgeHeader: "विशेषज्ञ उत्पादन व सप्लाई",
        prodTitle: "हमारे उत्पाद एवं सीमेंट सप्लाई",
        prodSub: "हाइड्रोलिक सीमेंट कंक्रीट ईंटें (विभिन्न साइज) एवं असली बिल्डिंग सीमेंट बैग्स - थोक फैक्ट्री रेट",
        cat1Title: "१. सीमेंट कंक्रीट ईंटें और ब्लॉक्स (विभिन्न साइज)",
        cat1Desc: "हमारे प्लांट में हाइड्रोलिक प्रेशर से निर्मित उच्च मजबूती वाली ईंटें एवं सॉलिड ब्लॉक्स",
        cat1Tag: "फैक्ट्री उत्पादन",
        cat2Title: "२. सीमेंट सप्लाई (५० किलोग्राम बैग्स)",
        cat2Desc: "निर्माण कार्य हेतु ओरिजिनल ओपीसी 53 ग्रेड और पीपीसी सीमेंट बैग्स का थोक स्टॉक",
        cat2Tag: "थोक सप्लायर",
        badgeP1: "हाइड्रोलिक सीमेंट ईंट",
        p1Title: 'स्टैंडर्ड सीमेंट ईंट (9" x 4" x 3")',
        p1Desc: "सीमेंट, रेत, कपची का संतुलित मिश्रण व उच्च दबाव। सटीक 90° किनारे और 25% प्लास्टर बचत।",
        badgeP2: "हैवी लोड-बेयरिंग",
        p2Title: 'हैवी कंक्रीट ईंट (9" x 4.5" x 3")',
        p2Desc: "अतिरिक्त चौड़ाई व अधिक मजबूती के साथ नींव, भार वहन करने वाली दीवारों हेतु सर्वोत्तम।",
        badgeP3: "६ इंच सॉलिड ब्लॉक",
        p3Title: '६ इंच सीमेंट सॉलिड ब्लॉक (12" x 6" x 8")',
        p3Desc: "4 सामान्य ईंटों के बराबर एक ब्लॉक। तीव्र चिनाई, कम मजदूरी और बेहद मजबूत बाउंड्री।",
        badgeP4: "८ इंच हैवी ब्लॉक",
        p4Title: '८ इंच हैवी सॉलिड ब्लॉक (12" x 8" x 8")',
        p4Desc: "कमर्शियल बिल्डिंग, वेयरहाउस और फैक्ट्री बाउंड्री वॉल के लिए अत्यधिक टिकाऊ ब्लॉक।",
        badgeP5: "५३ ग्रेड सीमेंट",
        p5Title: "ओ.पी.सी. ५३ ग्रेड सीमेंट (50 kg बैग)",
        p5Desc: "प्रमुख ब्रांड्स की सीलबंद 53 ग्रेड सीमेंट। RCC स्लैब, कॉलम, नींव व भारी कंक्रीट कार्य हेतु।",
        badgeP6: "पी.पी.सी. सीमेंट",
        p6Title: "पी.पी.सी. वेदर-प्रूफ सीमेंट (50 kg बैग)",
        p6Desc: "ईंट चिनाई और प्लास्टर के लिए विशेष सीमेंट। दरार-मुक्त, नमी-रोधी और चिकनी फिनिश।",
        orderBtn: "ऑर्डर करें",
        galSubTag: "लाइव स्टॉक और कारखाना",
        galTitle: "हमारा कारखाना और निर्माण प्रक्रिया",
        galSub: "राह (थराद) प्लांट से हाइड्रोलिक मशीन, क्योरिंग यार्ड और वाहन डिलीवरी की सजीव तस्वीरें",
        calcSubTag: "कीमत और ऑर्डर अनुमान",
        calcTitle: "अपने ऑर्डर और वाहन खर्च का त्वरित अनुमान लगाएं",
        calcSub: "आवश्यक ईंटों की संख्या दर्ज करके कुल राशि और वाहन ट्रिप का त्वरित अनुमान पाएं",
        lblBrickType: "ईंट का प्रकार चुनें",
        lblQty: "कितनी ईंटें चाहिए? (संख्या)",
        summaryBrickLabel: "मात्रा:",
        summaryUnit: "नग",
        lblLoc: "आपका गांव / साइट का पता",
        calcEst: "अनुमानित कुल राशि",
        calcNote: "*परिवहन खर्च दूरी के अनुसार रहेगा।",
        calcSendBtn: "WhatsApp पर ऑर्डर भेजें",
        fleetHeader: "वाहन परिवहन और ट्रिप अनुमान (Vehicle Trip Planner)",
        fleetTractor: "ट्रैक्टर - ट्रॉली",
        badgeTractorRec: "अनुशंसित",
        badgeTruckRec: "थोक मात्रा के लिए",
        trolleyNote: "क्षमता: २,५०० - ३,००० ईंटें प्रति चक्कर। खेत, संकरे रास्ते और आवासीय नींव के लिए उत्तम।",
        fleetTruck: "बड़ा डंपर / ट्रक",
        truckNote: "क्षमता: ६,००० - ८,००० ईंटें प्रति चक्कर। बड़ी बाउंड्री वॉल, गोदाम और तेज अनलोडिंग के लिए।",
        tripWord: "चक्कर",
        tripsWord: "चक्कर",
        testiSubTag: "ग्राहक प्रतिक्रिया और विश्वास",
        testiTitle: "स्थानीय बिल्डरों और ठेकेदारों का भरोसा",
        testiSub: "बनासकांठा, थराद, धानेरा और वाव क्षेत्र में अनुभवी निर्माणकर्ताओं के विचार",
        testiVer: "सत्यापित ग्राहक",
        testiText1: '"शिवशक्ति की हाइड्रोलिक सीमेंट ईंटों के किनारे और माप एकदम सटीक होते हैं। चिनाई में प्लास्टर का 25% सीमेंट बचता है और दीवार बिल्कुल सीधी बनती है।"',
        testiAuthor1: "प्रवीणभाई पटेल",
        testiRole1: "बिल्डिंग ठेकेदार, थराद",
        testiText2: '"शिवशक्ति की सभी साइज की सीमेंट कंक्रीट ईंटों और साथ में सीमेंट बैग्स की एक ही स्थान से आपूर्ति मिलने से हमारा काम बहुत आसान हो गया। समय पर सुरक्षित डिलीवरी और वाजिब थोક दरें।"',
        testiAuthor2: "दिनेशभाई चौधरी",
        testiRole2: "बंगला और फार्महाउस डेवलपर, धानेरा",
        testiText3: '"लंबी बाउंड्री वॉल और परिसर के लिए हम केवल शिवशक्ति के सॉलिड ब्लॉक उपयोग करते हैं। काम ३ गुना तेजी से होता है और लेबर खर्च बहुत कम आता है।"',
        testiAuthor3: "जगदीशभाई प्रजापति",
        testiRole3: "सिविल निर्माण, वाव / राह",
        locTitle: "हमारा पता और संपर्क",
        locSub: "आप सीधे कारखाने आकर ईंटों की गुणवत्ता देख सकते हैं या फोन पर ऑर्डर दे सकते हैं।",
        locPlantTitle: "स्थान:",
        locOfficeTitle: "ऑफिस:",
        locPartnersTitle: "पार्टनर:",
        mapText: "राह - धानेरा हाईवे, हनुमान डेयरी के पास, मु.पो. राह, थराद",
        mapBtn: "गूगल मैप पर रास्ता देखें",
        footerBrand: "शिवशक्ति ब्रिक्स & ब्लॉक",
        footerText: "राह - धानेरा हाईवे, ता. थराद (जि. बनासकांठा) • संपर्क: +91 92744 84130",
        mobileCall: "कॉल: 92744 84130",
        mobileWa: "WhatsApp"
      },
      en: {
        topAddress: "Rah - Dhanera Highway, Beside Hanuman Dairy, Rah, Taluka Tharad, Dist. Banaskantha - 385310",
        topOffice: "Office: +91 92744 84130",
        brandTitle: "Shivshakti Bricks & Block",
        brandSub: "SHIVSHAKTI BRICKS & BLOCK • RAH (THARAD)",
        navProducts: "Our Products",
        navGallery: "Photo Gallery",
        navCalc: "Price Calculator",
        navReviews: "Reviews",
        navContacts: "Contact",
        navLocation: "Location",
        navOrderBtn: "Order Now",
        plantLabel: "Plant:",
        plantAddress: "Rah - Dhanera Highway, Beside Hanuman Dairy, Rah, Taluka Tharad, Dist. Banaskantha - 385310",
        heroBadge: "Concrete Bricks Manufacturer & Bulk Cement Supplier",
        heroHeading: "Cement Concrete Bricks & Cement Supply <span class='highlight'>Shivshakti Bricks & Block</span>",
        heroQuote: '"We manufacture high-strength cement concrete bricks (blocks) in various sizes and also supply premier cement bags at factory-direct wholesale rates."',
        heroLead: "High compressive strength, exact dimensions, and wholesale rates direct from the manufacturing plant. Plus original sealed cement bags for all masonry and concrete work. Fast fleet vehicle delivery across Tharad, Dhanera, Vav, and all of Banaskantha.",
        heroWhatsApp: "Order on WhatsApp",
        heroCall: "Office: +91 92744 84130",
        cardTitle: "Direct Order Inquiries",
        cardSub: "Call any partner directly to confirm delivery and rates",
        p1Name: "Gautambhai P. Prajapati",
        p1Tag: "Office No.",
        p2Name: "Ashokbhai B. Od",
        p2Tag: "Partner",
        p3Name: "Popatbhai A. Prajapati",
        p3Tag: "Partner",
        prodBadgeHeader: "Factory Manufacturing & Supply",
        prodTitle: "Our Products & Cement Supply",
        prodSub: "Hydraulic cement concrete bricks (different sizes) and building cement bags at wholesale factory rates",
        cat1Title: "1. Cement Concrete Bricks & Blocks (Different Sizes)",
        cat1Desc: "Factory manufactured high-compression hydraulic concrete bricks and solid blocks in multiple sizes",
        cat1Tag: "Factory Manufactured",
        cat2Title: "2. Cement Supply (50 kg Cement Bags)",
        cat2Desc: "Direct wholesale supply of sealed 50 kg OPC 53 Grade & PPC cement bags for structural construction",
        cat2Tag: "Direct Supplier",
        badgeP1: "Hydraulic Concrete Brick",
        p1Title: 'Standard Concrete Brick (9" x 4" x 3")',
        p1Desc: "Engineered mix of cement, washed sand, and stone chips. Razor-sharp 90° edges save up to 25% mortar.",
        badgeP2: "Heavy Load-Bearing",
        p2Title: 'Heavy Concrete Brick (9" x 4.5" x 3")',
        p2Desc: "Wider width and higher compaction ideal for foundational masonry, load-bearing walls, and perimeters.",
        badgeP3: "6-Inch Solid Block",
        p3Title: '6-Inch Solid Concrete Block (12" x 6" x 8")',
        p3Desc: "Equivalent to 4 standard bricks. Delivers 3x faster wall construction and massive labor savings.",
        badgeP4: "8-Inch Heavy Block",
        p4Title: '8-Inch Heavy Solid Block (12" x 8" x 8")',
        p4Desc: "High-density concrete block designed for heavy-duty commercial warehouses, factory walls, and basements.",
        badgeP5: "53 Grade Cement",
        p5Title: "OPC 53 Grade Cement (50 kg Bag)",
        p5Desc: "Fresh sealed 53 Grade cement from premier manufacturers. Best for RCC slabs, columns, and structural footing.",
        badgeP6: "PPC Cement",
        p6Title: "PPC Weather-Shield Cement (50 kg Bag)",
        p6Desc: "Special Portland Pozzolana Cement formulated for durable brick masonry, crack-free plastering, and waterproofing.",
        orderBtn: "Order Now",
        galSubTag: "Live Stock & Plant",
        galTitle: "Factory & Manufacturing Gallery",
        galSub: "Photos of our hydraulic press machinery, curing yard, and fleet dispatch in Rah (Tharad)",
        calcSubTag: "Price & Order Estimator",
        calcTitle: "Calculate Your Brick Order & Price Estimate",
        calcSub: "Enter required brick quantity to estimate total cost and vehicle fleet transport",
        lblBrickType: "Select Brick Type",
        lblQty: "Quantity Needed (Pieces)",
        summaryBrickLabel: "Quantity:",
        summaryUnit: "pcs",
        lblLoc: "Delivery Location / Site",
        calcEst: "Estimated Total",
        calcNote: "*Freight charges depend on delivery distance.",
        calcSendBtn: "Send Order Inquiry via WhatsApp",
        fleetHeader: "Fleet Logistics & Vehicle Trip Planner",
        fleetTractor: "Tractor - Trolley",
        badgeTractorRec: "Recommended",
        badgeTruckRec: "For Bulk Loads",
        trolleyNote: "Capacity: 2,500 - 3,000 bricks per trip. Best for rural farms, narrow roads, and home sites.",
        fleetTruck: "Heavy Truck / Dumper",
        truckNote: "Capacity: 6,000 - 8,000 bricks per trip. Ideal for boundary walls, commercial builds, and quick unloading.",
        tripWord: "Trip",
        tripsWord: "Trips",
        testiSubTag: "Builder Trust & Reviews",
        testiTitle: "Trusted by Local Builders & Contractors",
        testiSub: "What contractors across Banaskantha, Tharad, Dhanera, and Vav say about our quality",
        testiVer: "Verified Buyer",
        testiText1: '"Shivshakti hydraulic cement bricks have razor-sharp 90° edges and uniform size. We save up to 25% plaster cement on every wall with zero curvature."',
        testiAuthor1: "Pravinbhai Patel",
        testiRole1: "Building Contractor, Tharad",
        testiText2: '"Getting both precision-sized cement concrete bricks and bulk cement bags from one reliable manufacturer in Rah made our project logistics completely seamless. Zero breakage and prompt dispatch."',
        testiAuthor2: "Dineshbhai Chaudhary",
        testiRole2: "Bungalow & Farmhouse Developer, Dhanera",
        testiText3: '"For long perimeter boundary walls and industrial yards, we exclusively use Shivshakti solid concrete blocks. Work speeds up 3x and masonry labor drops substantially."',
        testiAuthor3: "Jagdishbhai Prajapati",
        testiRole3: "Civil Construction, Vav / Rah",
        locTitle: "Factory Location & Contact",
        locSub: "You are welcome to inspect brick quality at our plant in Rah or order directly over the phone.",
        locPlantTitle: "Location:",
        locOfficeTitle: "Office:",
        locPartnersTitle: "Partners:",
        mapText: "Rah - Dhanera Highway, Near Hanuman Dairy, Rah, Tharad",
        mapBtn: "Open on Google Maps",
        footerBrand: "Shivshakti Bricks & Block",
        footerText: "Rah - Dhanera Highway, Taluka Tharad (Dist. Banaskantha) • Contact: +91 92744 84130",
        mobileCall: "Call: 92744 84130",
        mobileWa: "WhatsApp"
      }
    };

    let currentLang = localStorage.getItem('shiv_shakti_lang') || 'gu';
    function onDirectQtyInput() {
      const input = document.getElementById('brickQty');
      let val = parseInt(input.value, 10);
      if (isNaN(val) || val < 0) {
        val = 0;
        input.value = 0;
      }
      document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.innerText.replace(/,/g, ''), 10) === val);
      });
      calcTotal();
    }

    function setPresetQty(qty) {
      qty = Math.max(0, parseInt(qty, 10) || 0);
      document.getElementById('brickQty').value = qty;
      document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.innerText.replace(/,/g, ''), 10) === qty);
      });
      calcTotal();
    }

    function copyAddress(btn) {
      const addr = document.getElementById('locPlantFull').innerText;
      function showSuccess() {
        const span = btn.querySelector('.copy-text');
        if (!span) return;
        const orig = span.innerText;
        span.innerText = currentLang === 'gu' ? 'કોપી થઈ ગયું!' : (currentLang === 'hi' ? 'कॉपी हो गया!' : 'Copied!');
        setTimeout(() => { span.innerText = orig; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(showSuccess).catch(fallback);
      } else {
        fallback();
      }
      function fallback() {
        const ta = document.createElement('textarea');
        ta.value = addr;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showSuccess();
      }
    }



    function updateFleetLogistics(qty) {
      const validQty = Math.max(0, parseInt(qty, 10) || 0);
      const trolleyCap = 2800;
      const truckCap = 7000;

      const trolleyTrips = validQty === 0 ? 0 : Math.max(1, Math.ceil(validQty / trolleyCap));
      const truckTrips = validQty === 0 ? 0 : Math.max(1, Math.ceil(validQty / truckCap));

      const t = translations[currentLang];
      const trolleyWord = trolleyTrips === 1 ? t.tripWord : t.tripsWord;
      const truckWord = truckTrips === 1 ? t.tripWord : t.tripsWord;

      document.getElementById('trolleyTripsText').innerText = `${trolleyTrips} ${trolleyWord}`;
      document.getElementById('truckTripsText').innerText = `${truckTrips} ${truckWord}`;

      const trolleyCard = document.getElementById('fleetTractorCard');
      const truckCard = document.getElementById('fleetTruckCard');

      if (qty <= 4000) {
        trolleyCard.classList.add('recommended');
        truckCard.classList.remove('recommended');
      } else {
        trolleyCard.classList.remove('recommended');
        truckCard.classList.add('recommended');
      }
    }

    function setLanguage(lang) {
      currentLang = lang;
      localStorage.setItem('shiv_shakti_lang', lang);

      // Button active states
      document.getElementById('btnLangGu').classList.toggle('active', lang === 'gu');
      document.getElementById('btnLangHi').classList.toggle('active', lang === 'hi');
      document.getElementById('btnLangEn').classList.toggle('active', lang === 'en');
      document.getElementById('btnLangGu').setAttribute('aria-pressed', lang === 'gu' ? 'true' : 'false');
      document.getElementById('btnLangHi').setAttribute('aria-pressed', lang === 'hi' ? 'true' : 'false');
      document.getElementById('btnLangEn').setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');

      const t = translations[lang];

      // Header & top
      document.getElementById('topAddressText').innerText = t.topAddress;
      document.getElementById('topOfficeCall').innerText = t.topOffice;
      document.getElementById('brandTitle').innerText = t.brandTitle;
      document.getElementById('brandSub').innerText = t.brandSub;
      document.getElementById('navProducts').innerText = t.navProducts;
      document.getElementById('navGallery').innerText = t.navGallery;
      document.getElementById('navCalc').innerText = t.navCalc;
      document.getElementById('navReviews').innerText = t.navReviews;
      document.getElementById('navContacts').innerText = t.navContacts;
      document.getElementById('navLocation').innerText = t.navLocation;
      document.getElementById('navOrderBtn').innerText = t.navOrderBtn;

      document.getElementById('plantLabel').innerText = t.plantLabel;
      document.getElementById('plantAddress').innerText = t.plantAddress;

      // Hero
      document.getElementById('heroBadge').innerText = t.heroBadge;
      document.getElementById('heroHeading').innerHTML = t.heroHeading;
      document.getElementById('heroQuote').innerText = t.heroQuote;
      document.getElementById('heroLead').innerText = t.heroLead;
      document.getElementById('heroWhatsAppBtn').innerText = t.heroWhatsApp;
      document.getElementById('heroCallBtn').innerText = t.heroCall;

      // Partners
      document.getElementById('cardHeaderTitle').innerText = t.cardTitle;
      document.getElementById('cardHeaderSub').innerText = t.cardSub;
      document.getElementById('p1Name').innerText = t.p1Name;
      document.getElementById('p1Tag').innerText = t.p1Tag;
      document.getElementById('p2Name').innerText = t.p2Name;
      document.getElementById('p2Tag').innerText = t.p2Tag;
      document.getElementById('p3Name').innerText = t.p3Name;
      document.getElementById('p3Tag').innerText = t.p3Tag;

      // Products & Categories
      document.getElementById('prodSectionTitle').innerText = t.prodTitle;
      document.getElementById('prodSectionSub').innerText = t.prodSub;
      if (document.getElementById('prodBadgeHeader')) document.getElementById('prodBadgeHeader').querySelector('span').innerText = t.prodBadgeHeader;

      if (document.getElementById('cat1Title')) document.getElementById('cat1Title').innerText = t.cat1Title;
      if (document.getElementById('cat1Desc')) document.getElementById('cat1Desc').innerText = t.cat1Desc;
      if (document.getElementById('cat1Tag')) document.getElementById('cat1Tag').innerText = t.cat1Tag;

      if (document.getElementById('cat2Title')) document.getElementById('cat2Title').innerText = t.cat2Title;
      if (document.getElementById('cat2Desc')) document.getElementById('cat2Desc').innerText = t.cat2Desc;
      if (document.getElementById('cat2Tag')) document.getElementById('cat2Tag').innerText = t.cat2Tag;

      document.getElementById('badgeP1').innerText = t.badgeP1;
      document.getElementById('p1Title').innerText = t.p1Title;
      document.getElementById('p1Desc').innerText = t.p1Desc;

      document.getElementById('badgeP2').innerText = t.badgeP2;
      document.getElementById('p2Title').innerText = t.p2Title;
      document.getElementById('p2Desc').innerText = t.p2Desc;

      document.getElementById('badgeP3').innerText = t.badgeP3;
      document.getElementById('p3Title').innerText = t.p3Title;
      document.getElementById('p3Desc').innerText = t.p3Desc;

      document.getElementById('badgeP4').innerText = t.badgeP4;
      document.getElementById('p4Title').innerText = t.p4Title;
      document.getElementById('p4Desc').innerText = t.p4Desc;

      if (document.getElementById('badgeP5')) document.getElementById('badgeP5').innerText = t.badgeP5;
      if (document.getElementById('p5Title')) document.getElementById('p5Title').innerText = t.p5Title;
      if (document.getElementById('p5Desc')) document.getElementById('p5Desc').innerText = t.p5Desc;

      if (document.getElementById('badgeP6')) document.getElementById('badgeP6').innerText = t.badgeP6;
      if (document.getElementById('p6Title')) document.getElementById('p6Title').innerText = t.p6Title;
      if (document.getElementById('p6Desc')) document.getElementById('p6Desc').innerText = t.p6Desc;

      document.querySelectorAll('.orderBtnText').forEach(el => el.innerText = t.orderBtn);

      // Gallery section
      document.getElementById('galSectionTitle').innerText = t.galTitle;
      document.getElementById('galSectionSub').innerText = t.galSub;
      document.querySelectorAll('.txtClickZoom').forEach(el => {
        el.innerText = lang === 'gu' ? 'ક્લિક કરીને જુઓ' : (lang === 'hi' ? 'क्लिक करके देखें' : 'Click to zoom');
      });

      // Gallery items
      document.getElementById('g1Title').innerText = galleryData[0][lang].title;
      document.getElementById('g1Desc').innerText = galleryData[0][lang].desc;
      document.getElementById('g2Title').innerText = galleryData[1][lang].title;
      document.getElementById('g2Desc').innerText = galleryData[1][lang].desc;
      document.getElementById('g3Title').innerText = galleryData[2][lang].title;
      document.getElementById('g3Desc').innerText = galleryData[2][lang].desc;
      document.getElementById('g4Title').innerText = galleryData[3][lang].title;
      document.getElementById('g4Desc').innerText = galleryData[3][lang].desc;
      document.getElementById('g5Title').innerText = galleryData[4][lang].title;
      document.getElementById('g5Desc').innerText = galleryData[4][lang].desc;
      document.getElementById('g6Title').innerText = galleryData[5][lang].title;
      document.getElementById('g6Desc').innerText = galleryData[5][lang].desc;

      // Calculator Inputs
      document.getElementById('calcSectionTitle').innerText = t.calcTitle;
      document.getElementById('calcSectionSub').innerText = t.calcSub;
      document.getElementById('lblBrickType').innerText = t.lblBrickType;
      document.getElementById('lblQuantity').innerText = t.lblQty;
      document.getElementById('lblLocation').innerText = t.lblLoc;
      document.getElementById('calcEstimatedLabel').innerText = t.calcEst;
      document.getElementById('summaryBrickCountLabel').innerText = t.summaryBrickLabel;
      document.getElementById('summaryUnitLabel').innerText = t.summaryUnit;
      document.getElementById('calcNote').innerText = t.calcNote;
      document.getElementById('calcSendBtnText').innerText = t.calcSendBtn;

      // Fleet Logistics Section
      document.getElementById('fleetHeaderTitle').innerText = t.fleetHeader;
      document.getElementById('fleetTractorName').innerText = t.fleetTractor;
      document.getElementById('badgeTractorRec').innerText = t.badgeTractorRec;
      document.getElementById('trolleyNote').innerText = t.trolleyNote;
      document.getElementById('fleetTruckName').innerText = t.fleetTruck;
      document.getElementById('badgeTruckRec').innerText = t.badgeTruckRec;
      document.getElementById('truckNote').innerText = t.truckNote;

      // Testimonials Section
      document.getElementById('testiSectionTitle').innerText = t.testiTitle;
      document.getElementById('testiSectionSub').innerText = t.testiSub;
      document.getElementById('testiText1').innerText = t.testiText1;
      document.getElementById('testiAuthor1').innerText = t.testiAuthor1;
      document.getElementById('testiRole1').innerText = t.testiRole1;
      document.getElementById('testiVer1').innerText = t.testiVer;
      document.getElementById('testiText2').innerText = t.testiText2;
      document.getElementById('testiAuthor2').innerText = t.testiAuthor2;
      document.getElementById('testiRole2').innerText = t.testiRole2;
      document.getElementById('testiVer2').innerText = t.testiVer;
      document.getElementById('testiText3').innerText = t.testiText3;
      document.getElementById('testiAuthor3').innerText = t.testiAuthor3;
      document.getElementById('testiRole3').innerText = t.testiRole3;
      document.getElementById('testiVer3').innerText = t.testiVer;

      // Location & Footer
      document.getElementById('locSectionTitle').innerText = t.locTitle;
      document.getElementById('locSectionSub').innerText = t.locSub;
      document.getElementById('locPlantTitle').innerText = t.locPlantTitle;
      document.getElementById('locOfficeTitle').innerText = t.locOfficeTitle;
      document.getElementById('locPartnersTitle').innerText = t.locPartnersTitle;
      document.getElementById('mapText').innerText = t.mapText;
      document.getElementById('btnGoogleMap').innerText = t.mapBtn;

      document.getElementById('footerBrand').innerText = t.footerBrand;
      document.getElementById('footerText').innerText = t.footerText;
      document.getElementById('mobileCallBtn').innerText = t.mobileCall;
      document.getElementById('mobileWaBtn').innerText = t.mobileWa;

      // Dropdown option updates
      const sel = document.getElementById('brickType');
      for (let opt of sel.options) {
        const rate = opt.value;
        const nameKey = 'data-name-' + lang;
        const name = opt.getAttribute(nameKey) || opt.getAttribute('data-name-gu');
        opt.text = `${name} (₹${rate})`;
      }

      // Re-trigger fleet calculation for updated trip words
      const qty = parseInt(document.getElementById('brickQty').value) || 0;
      updateFleetLogistics(qty);
    }

    // Lightbox Modal functions
    function openLightbox(index) {
      const item = galleryData[index];
      document.getElementById('lightboxImg').src = item.img;
      document.getElementById('lightboxTitle').innerText = item[currentLang].title;
      document.getElementById('lightboxDesc').innerText = item[currentLang].desc;
      document.getElementById('lightboxModal').classList.add('active');
    }

    function closeLightbox(e) {
      document.getElementById('lightboxModal').classList.remove('active');
    }

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeLightbox();
    });

    // Dynamic Price Calculator
    function calcTotal() {
      const rate = parseFloat(document.getElementById('brickType').value) || 0;
      const qtyInput = document.getElementById('brickQty');
      let qty = parseInt(qtyInput.value, 10);
      if (isNaN(qty) || qty < 0) {
        qty = 0;
        qtyInput.value = 0;
      }
      const total = Math.max(0, rate * qty);
      document.getElementById('totalAmount').innerText = '₹' + total.toLocaleString('en-IN');
      document.getElementById('summaryBrickCount').innerText = qty.toLocaleString('en-IN');
      updateFleetLogistics(qty);
    }

    // Enhanced WhatsApp Order Sender
    function sendWhatsAppOrder() {
      const select = document.getElementById('brickType');
      const nameKey = 'data-name-' + currentLang;
      const brickName = select.options[select.selectedIndex].getAttribute(nameKey) || select.options[select.selectedIndex].getAttribute('data-name-gu');
      let qty = parseInt(document.getElementById('brickQty').value, 10);
      if (isNaN(qty) || qty <= 0) {
        alert(currentLang === 'gu' ? 'કૃપા કરીને ૦ થી વધુ માન્ય સંખ્યા દાખલ કરો.' : (currentLang === 'hi' ? 'कृपया ० से अधिक मान्य संख्या दर्ज करें।' : 'Please enter a valid quantity greater than 0.'));
        document.getElementById('brickQty').focus();
        return;
      }
      const site = document.getElementById('siteLocation').value.trim() || "Rah / Tharad Area";
      const total = document.getElementById('totalAmount').innerText;

      // Transport details
      const trolleyTrips = Math.max(1, Math.ceil(qty / 2800));
      const truckTrips = Math.max(1, Math.ceil(qty / 7000));
      let vehicleRec = (qty <= 4000) ? `${trolleyTrips} ટ્રેક્ટર-ટ્રોલી ફેરા` : `${truckTrips} ટ્રક ફેરો`;
      if (currentLang === 'hi') {
        vehicleRec = (qty <= 4000) ? `${trolleyTrips} ट्रैक्टर-ट्रॉली चक्कर` : `${truckTrips} ट्रक चक्कर`;
      } else if (currentLang === 'en') {
        vehicleRec = (qty <= 4000) ? `${trolleyTrips} Tractor-Trolley trip(s)` : `${truckTrips} Heavy Truck trip(s)`;
      }

      let message = "";
      if (currentLang === 'gu') {
        message = `*નવો ઈંટોનો ઓર્ડર / પૂછપરછ (શિવશક્તિ બ્રિક્સ & બ્લોક)*\n\n- ઈંટનો પ્રકાર: ${brickName}\n- જરૂરિયાત: ${qty} નંગ\n- વાહન ભલામણ: ${vehicleRec}\n- ડિલિવરી સ્થળ: ${site}\n- અંદાજિત રકમ: ${total}\n\nકૃપા કરીને ડિલિવરી સમય અને ચોક્કસ ભાવ જણાવશો.`;
      } else if (currentLang === 'hi') {
        message = `*नया ईंट ऑर्डर / पूछताछ (शिवशक्ति ब्रिक्स & ब्लॉक)*\n\n- ईंट का प्रकार: ${brickName}\n- आवश्यकता: ${qty} नग\n- वाहन अनुशंसा: ${vehicleRec}\n- डिलीवरी स्थान: ${site}\n- अनुमानित राशि: ${total}\n\nकृपया डिलीवरी समय और अंतिम थोक भाव बताएं।`;
      } else {
        message = `*New Brick Order Inquiry (Shivshakti Bricks & Block)*\n\n- Brick Type: ${brickName}\n- Quantity: ${qty} pcs\n- Transport Fleet: ${vehicleRec}\n- Delivery Location: ${site}\n- Estimated Cost: ${total}\n\nPlease confirm availability and freight schedule.`;
      }

      window.open(`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(message)}`, '_blank');
    }

    // Specific Product Card Order
    function orderSpecificProduct(name) {
      let msg = "";
      if (currentLang === 'gu') {
        msg = `નમસ્તે શિવશક્તિ બ્રિક્સ, મારે *${name}* નો ભાવ અને ડિલિવરી વિશે પૂછવું છે.`;
      } else if (currentLang === 'hi') {
        msg = `नमस्ते शिवशक्ति ब्रिक्स, मुझे *${name}* का भाव और डिलीवरी की जानकारी चाहिए।`;
      } else {
        msg = `Hello Shivshakti Bricks, I would like to inquire about current rates and delivery for *${name}*.`;
      }
      window.open(`https://wa.me/${OFFICE_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
    }

    // Initialize with saved or default language
    setLanguage(currentLang);
    calcTotal();

    // Global listener to forbid negative numbers or negative keys on any number input
    document.querySelectorAll('input[type="number"]').forEach(input => {
      input.addEventListener('keydown', function(e) {
        if (e.key === '-' || e.key === 'e' || e.key === 'E' || e.key === '+') {
          e.preventDefault();
        }
      });
      input.addEventListener('input', function() {
        const val = parseFloat(this.value);
        if (val < 0) {
          this.value = Math.max(0, Math.abs(val) || 0);
        }
      });
    });
