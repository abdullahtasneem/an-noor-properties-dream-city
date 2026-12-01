/**
 * An Noor Properties - Dream City
 * Master Bilingual Data Store (English & Bengali)
 * Verbatim Project Data, Structural Safety, Flat Specifications,
 * Pricing & Installment Schedule, Land Documents & Legal Records,
 * and 8-Page Prospectus Asset Registry.
 */

const SITE_DATA = {
  en: {
    meta: {
      siteTitle: "DREAM CITY | An Noor Properties — Modern Living. Islamic Values. Better Life.",
      siteDescription: "Dedicated single-project showcase for Dream City by An Noor Properties. 1,305 Sq. Ft. flat shares in Dakshin Sanarpar, Demra, Dhaka with verified land records, reinforced shear walls, base isolation, and step-by-step construction installments.",
      tagline: "Where Dreams Find an Address — Modern Living. Islamic Values. Better Life."
    },
    nav: {
      brand: "AN NOOR",
      subBrand: "PROPERTIES",
      tagline: "Building Better Tomorrow",
      hotline: "01752 522 322",
      hotlineSecondary: "01716 489 156 / 01920 931 539",
      location: "Dakshin Sanarpar, Demra, Dhaka",
      rateNotice: "Save ৳25,00,000 • 2027 – 2029",
      home: "Home",
      overview: "Project Overview",
      safety: "Earthquake Safety",
      specs: "1305 Sq. Ft. Flat",
      floorplan: "3D Floor Plan",
      pricing: "Pricing & Installments",
      documents: "Land & Legal Records",
      prospectus: "Prospectus Viewer",
      contact: "Inquiry & Booking",
      bookShare: "Book Land Share",
      viewProspectus: "View Prospectus",
      calcNavLabel: "Installment Calc"
    },
    topbar: {
      address: "Markajus Sunnah, North Side of Matuail Medical Bus Stand, Demra, Dhaka",
      timeline: "Handover: 2029 (Work Starts 2027)",
      savingsBadge: "Direct Savings: ৳25,00,000",
      cta: "Schedule Site Visit"
    },
    hero: {
      badge: "✦ EXCLUSIVE WELFARE HOUSING PROJECT • DAKSHIN SANARPAR, DEMRA",
      titleLine1: "Where Dreams Find an Address.",
      titleLine2: "Modern Living. Islamic Values.",
      subtitle: "A collaborative welfare-oriented housing initiative led by honest, principled, and conscious young scholars and like-minded individuals—built to foster peace, trust, ethics, and an Islamic community environment. More than just four walls, it is a lasting sanctuary of security, tranquility, and moral upbringing for future generations.",
      trustBadges: [
        "100% Verified Land Records",
        "Reinforced Shear Wall & Base Isolation",
        "Save ৳25,00,000 Direct via Land Share"
      ],
      quickSpecs: {
        unitSizeLabel: "Flat Unit Size",
        unitSizeVal: "1,305 Sq. Ft.",
        layoutLabel: "Layout Configuration",
        layoutVal: "3 Bed • 3 Bath • 2 Balcony",
        landShareLabel: "Land Share Price",
        landShareVal: "৳17,50,000",
        estConstructionLabel: "Est. Construction Cost",
        estConstructionVal: "৳20,00,000 (Installments)",
        totalLabel: "Total Est. Cost",
        totalVal: "৳37,50,000",
        savingsLabel: "Direct Savings",
        savingsVal: "৳25,00,000"
      },
      ctaPrimary: "Explore 3D Floor Plan",
      ctaSecondary: "View Land Documents",
      ctaProspectus: "8-Page Prospectus",
      bgLabels: {
        bg1: "Exterior Facade",
        bg2: "Aerial Panorama",
        bg3: "3D Floor Plan",
        bg4: "Basement Parking B1"
      }
    },
    overview: {
      tag: "Vision & Philosophy",
      title: "Building Peace, Trust & Islamic Community",
      subtitle: "Dakshin Sanarpar, Demra, Dhaka — Only 5 minutes from Sanarpar / Signboard Bus Station",
      p1: "A collaborative welfare-oriented housing initiative led by honest, principled, and conscious young scholars and like-minded individuals—built to foster peace, trust, ethics, and an Islamic community environment.",
      p2: "More than just four walls, it is a lasting sanctuary of security, tranquility, and moral upbringing for future generations. Built on clean freehold land with clear titles and transparent progress-based installments.",
      quote: "“Housing is not merely an address; it is a lasting sanctuary of family security, peace of mind, and moral guidance for the generations to come.”",
      badgeTitle: "Proposed Architectural Design",
      locationHighlight: "Dakshin Sanarpar, Demra, Dhaka (5 min from Sanarpar / Signboard Bus Station)",
      counters: [
        { value: 1305, suffix: " Sq.Ft", prefix: "", label: "Spacious Flat Unit", bnLabel: "১৩০৫ স্কয়ার ফিট ফ্ল্যাট" },
        { value: 37.5, suffix: " Lakh", prefix: "৳", label: "Total Estimated Cost", bnLabel: "মোট সম্ভাব্য খরচ" },
        { value: 25, suffix: " Lakh", prefix: "৳", label: "Direct Savings Highlight", bnLabel: "বর্তমানে সেভ" },
        { value: 2029, suffix: "", prefix: "", label: "Expected Completion", bnLabel: "সম্পন্নের সম্ভাব্য সময়" }
      ]
    },
    safety: {
      tag: "Structural Integrity & Safety",
      title: "Modern Earthquake Protection Systems",
      subtitle: "State-of-the-art structural engineering engineered to withstand seismic shocks and lateral earth forces.",
      items: [
        {
          id: "shear-wall",
          icon: "fa-solid fa-shield-halved",
          title: "Reinforced Shear Wall",
          titleBn: "রিইনফোর্সড শিয়ার ওয়াল",
          desc: "Specialized shear walls and structural design help the building resist lateral seismic forces during earthquakes, ensuring long-term durability and safety.",
          descBn: "বিশেষ শিয়ার ওয়াল ও স্ট্রাকচারাল ডিজাইন বিল্ডিংকে ভূমিকম্পের সময় পার্শ্বীয় চাপ প্রতিরোধ করতে সাহায্য করে, ফলে স্থায়িত্ব ও নিরাপত্তা নিশ্চিত হয়।",
          shortEn: "Engineered shear walls to resist heavy lateral earthquake forces.",
          shortBn: "ভূমিকম্পের তীব্র পার্শ্বীয় চাপ সফলভাবে প্রতিরোধ করে ভবনের সর্বোচ্চ স্থায়িত্ব নিশ্চিত করে।",
          tagEn: "9.0+ Richter Resistant",
          tagBn: "৯.০+ রিখটার সহনশীল",
          rating: "100%"
        },
        {
          id: "base-isolation",
          icon: "fa-solid fa-water-ladder",
          title: "Base Isolation Technology",
          titleBn: "বেস আইসোলেশন প্রযুক্তি",
          desc: "Advanced base isolator technology absorbs seismic vibrations and shocks to minimize impact on the structure, providing maximum safety for residents.",
          descBn: "উন্নত বেস আইসোলেটর সিস্টেম ভূমিকম্পের কম্পন ও ধাক্কাকে শোষণ করে ভবনের উপর প্রভাব কমিয়ে আনে, বাসিন্দাদের সর্বোচ্চ নিরাপত্তা প্রদান করে।",
          shortEn: "Absorbs seismic vibrations and shocks for structural safety.",
          shortBn: "ভূমিকম্পের তীব্র কম্পন ও ধাক্কা শোষণ করে ভবনের অক্ষত নিরাপত্তা নিশ্চিতকরণ।",
          tagEn: "Shock Absorbing",
          tagBn: "শক-অ্যাবজরবিং প্রযুক্তি",
          rating: "100%"
        },
        {
          id: "lift",
          icon: "fa-solid fa-elevator",
          title: "24-Hour Lift Facility",
          titleBn: "২৪ ঘণ্টা লিফট সুবিধা",
          desc: "Continuous round-the-clock modern high-speed elevator service ensuring seamless access to all residential levels.",
          descBn: "সার্বক্ষণিক আধুনিক লিফট সুবিধা, যা ভবনের প্রতিটি তলায় নিরবচ্ছিন্ন যাতায়াত নিশ্চিত করে।",
          shortEn: "Uninterrupted modern elevator service to all residential floors.",
          shortBn: "প্রতিটি তলায় নিরবচ্ছিন্ন ও দ্রুততম ভার্টিক্যাল যাতায়াত নিশ্চিতকরণ।",
          tagEn: "24/7 Standby",
          tagBn: "২৪/৭ স্ট্যান্ডবাই",
          rating: "100%"
        },
        {
          id: "generator",
          icon: "fa-solid fa-bolt",
          title: "Full Generator Backup",
          titleBn: "ফুল জেনারেটর ব্যাকআপ",
          desc: "Uninterrupted standby power generator for lifts, water pumps, common areas, and designated emergency flat loads.",
          descBn: "লোডশেডিং মুক্ত আধুনিক জীবনযাত্রার জন্য সার্বক্ষণিক হেভি-ডিউটি স্ট্যান্ডবাই জেনারেটর ব্যাকআপ।",
          shortEn: "Standby heavy-duty generator for uninterrupted electricity.",
          shortBn: "লোডশেডিং মুক্ত আধুনিক জীবনযাত্রায় সার্বক্ষণিক পাওয়ার ব্যাকআপ।",
          tagEn: "Auto Switch Backup",
          tagBn: "অটো-সুইচ ব্যাকআপ",
          rating: "100%"
        },
        {
          id: "solar",
          icon: "fa-solid fa-solar-panel",
          title: "Solar Power System",
          titleBn: "সৌরবিদ্যুৎ ব্যবস্থা",
          desc: "Eco-friendly rooftop solar panel grid reducing common electricity expenses and promoting clean sustainable living.",
          descBn: "পরিবেশবান্ধব রুফটপ সোলার প্যানেল গ্রিড, যা কমন বিদ্যুৎ খরচ কমিয়ে টেকসই পরিবেশ গড়ে তোলে।",
          shortEn: "Eco-friendly rooftop solar grid cutting common energy costs.",
          shortBn: "পরিবেশবান্ধব গ্রিন এনার্জি ও কমন বিদ্যুৎ খরচ সাশ্রয়।",
          tagEn: "Green Energy",
          tagBn: "ইকো-ফ্রেন্ডলি রুফটপ",
          rating: "100%"
        },
        {
          id: "security",
          icon: "fa-solid fa-user-shield",
          title: "24-Hour Security Guard",
          titleBn: "২৪ ঘণ্টা দারোয়ান ও গার্ড",
          desc: "Dedicated professional security personnel guarding entrance gates and monitoring property 24 hours a day.",
          descBn: "প্রশিক্ষিত সার্বক্ষণিক দারোয়ান ও সার্বিক নিরাপত্তা ব্যবস্থা, পরিবারকে রাখে সুরক্ষিত ও নিরাপদ।",
          shortEn: "Dedicated on-site security guard and gated protection 24/7.",
          shortBn: "সার্বক্ষণিক প্রহরা ও প্রশিক্ষিত দারোয়ান সম্বলিত গেটেড নিরাপত্তা।",
          tagEn: "Gated Safety",
          tagBn: "১০০% নিরাপদ পরিবার",
          rating: "100%"
        },
        {
          id: "basement",
          icon: "fa-solid fa-square-parking",
          title: "B1 Basement Parking",
          titleBn: "বেজমেন্ট কার পার্কিং (B1)",
          desc: "Dedicated underground basement parking with reinforced ramps, wide turning radius, and designated vehicle bays.",
          descBn: "সুপ্রশস্ত আন্ডারগ্রাউন্ড বেজমেন্ট কার পার্কিং, ড্রাইভওয়ে এবং সার্বক্ষণিক আলো ও বায়ু চলাচলের ব্যবস্থা।",
          shortEn: "Spacious underground basement parking with wide driveways.",
          shortBn: "প্রশস্ত ড্রাইভওয়ে ও পার্কিং বে সম্বলিত ভূগর্ভস্থ কার পার্কিং।",
          tagEn: "Underground B1",
          tagBn: "নিরাপদ আন্ডারগ্রাউন্ড",
          rating: "100%"
        },
        {
          id: "roads",
          icon: "fa-solid fa-road",
          title: "Wide Dual Roads & Canal",
          titleBn: "প্রশস্ত রাস্তা ও ৩০' খাল",
          desc: "Wide roads on two sides of the plot (20'-0\" wide road on one side and 12'-0\" wide road on the other), plus a 30-ft wide government canal along another side.",
          descBn: "প্লটের দুই পাশে প্রশস্ত রাস্তা — এক পাশে ২০ ফুট এবং অপর পাশে ১২ ফুট প্রশস্ত রাস্তা; এছাড়া প্লটের আরেক পাশে রয়েছে ৩০ ফুট প্রশস্ত সরকারি খাল।",
          shortEn: "20' and 12' access roads plus 30-ft canal ensuring cross airflow.",
          shortBn: "প্লটের দুই পাশে ২০' ও ১২' চওড়া রাস্তা এবং অপর পাশে ৩০ ফুট সরকারি খাল।",
          tagEn: "Open Air & Light",
          tagBn: "উন্মুক্ত আলো-বাতাস",
          rating: "100%"
        }
      ]
    },
    specs: {
      tag: "Unit Configuration",
      title: "1,305 Sq. Ft. Flat Share Specifications",
      subtitle: "Thoughtfully planned architectural floor plan optimizing natural light, airflow, family privacy, and Islamic values.",
      sizeHighlight: "1,305 Sq. Ft. Modern Flat",
      featuresList: [
        { icon: "fa-solid fa-bed", title: "3 Spacious Bedrooms", desc: "Designed with large exterior windows, scenic open views, and attached baths." },
        { icon: "fa-solid fa-couch", title: "Drawing & Dining", desc: "Spacious combined family entertaining zone with elegant chandelier & TV console space." },
        { icon: "fa-solid fa-kitchen-set", title: "Spacious Modern Kitchen", desc: "Large L-shaped modular kitchen layout with chimney provision, pantry space, and window ventilation." },
        { icon: "fa-solid fa-bath", title: "3 Toilets / Bathrooms", desc: "Fully planned modern sanitary fittings with separate wet and dry zones." },
        { icon: "fa-solid fa-door-open", title: "2 Open Balconies", desc: "Breezy private balconies bringing natural daylight and morning breeze into the home." },
        { icon: "fa-solid fa-sun", title: "Natural Light & Ventilation", desc: "Large energy-efficient windows providing cross-ventilation and all-day natural daylight." }
      ],
      roadsInfo: {
        title: "Plot Accessibility & Natural Surroundings",
        desc: "Wide roads on two sides of the plot (20'-0\" wide road on one side and 12'-0\" wide road on the other), plus a 30-ft wide government canal along another side ensuring permanent open air and unobstructed breezes.",
        stationDistance: "Only 5 minutes from Sanarpar / Signboard Bus Station."
      }
    },
    floorplan: {
      tag: "Architectural Layout",
      title: "Interactive 3D Isometric Floor Plan",
      subtitle: "Inspect the master floor plan of Dream City. Two adjacent road frontages (20' and 12') and dual central corridors.",
      road1: "20'-0\" WIDE ROAD",
      road2: "12'-0\" WIDE ROAD",
      quote: "“More than just four walls, it is a lasting sanctuary of security, tranquility, and moral upbringing for future generations.”",
      clickToZoom: "Click to View Full 3D Floor Plan in High-Res",
      downloadPdf: "Download Floor Plan Specs (PDF)"
    },
    gallery: {
      tag: "Visual Showcase",
      title: "Dream City Architectural Visuals",
      subtitle: "Explore high-resolution exterior renders, luxury interiors, basement parking, and aerial perspectives.",
      tabs: {
        all: "All Visuals",
        exterior: "Building Exterior",
        interiors: "Interiors & Rooms",
        parking: "Basement B1",
        floorplan: "3D Floor Plan",
        documents: "Land Deed Graphic"
      },
      categories: {
        all: "All Visuals",
        exterior: "Building Exterior",
        interiors: "Interiors & Rooms",
        parking: "Basement B1",
        floorplan: "3D Floor Plan",
        documents: "Land Deed Graphic"
      },
      items: [
        {
          id: "vis-1",
          category: "exterior",
          title: "Grand Islamic Architectural Villa Elevation",
          titleBn: "ড্রিম সিটি গ্র্যান্ড ইসলামিক আর্কিটেকচারাল ফ্যাসাড",
          desc: "Luxury modern Islamic residential architecture featuring intricate geometric screens, archways, and warm ambient evening lighting.",
          descBn: "ইসলামিক আর্চ প্রবেশদ্বার, নান্দনিক মাশরাবিয়া এবং রুফটপ সম্বলিত ড্রিম সিটির মূল বহিরঙ্গন দৃশ্য।",
          image: "public/images/dream-city/islamic_villa_night.jpg",
          prospectusRef: ""
        },
        {
          id: "vis-2",
          category: "interiors",
          title: "Master Bedroom Suite & Balcony",
          titleBn: "মাস্টার বেডরুম স্যুইট ও ব্যালকনি",
          desc: "Spacious master bedroom with floor-to-ceiling glass windows opening directly to the private balcony.",
          descBn: "প্রাইভেট বারান্দা ও শহরের মনোরম দৃশ্য সম্বলিত সুপ্রশস্ত আধুনিক মাস্টার বেডরুম।",
          image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=85",
          prospectusRef: "Page 05"
        },
        {
          id: "vis-3",
          category: "interiors",
          title: "Spacious Modern L-Shaped Kitchen",
          titleBn: "সুপ্রশস্ত আধুনিক এল-আকৃতির কিচেন",
          desc: "Fitted kitchen with custom cabinetry, marble counters, chimney cooktop, and large window for ventilation.",
          descBn: "উন্নত ক্যাবিনেট, মার্বেল কাউন্টারটপ, চিমনি এবং পর্যাপ্ত আলো-বাতাস চলাচলের বড় জানালাসহ কিচেন।",
          image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1800&q=85",
          prospectusRef: "Page 05"
        },
        {
          id: "vis-4",
          category: "interiors",
          title: "Grand Drawing & Dining Living Hall",
          titleBn: "সুসজ্জিত ড্রয়িং ও ডাইনিং হল",
          desc: "Family living space featuring modern false ceiling lighting, luxury seating, and sliding balcony glass.",
          descBn: "আধুনিক ফলস সিলিং, রুচিশীল ইন্টেরিয়র ও বারান্দার মনোরম ভিউ সমৃদ্ধ ড্রয়িং ও লিভিং স্পেস।",
          image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
          prospectusRef: "Page 05"
        },
        {
          id: "vis-5",
          category: "floorplan",
          title: "3D Isometric Master Floor Plan",
          titleBn: "থ্রিডি আইসোমেট্রিক মাস্টার ফ্লোর প্ল্যান",
          desc: "Complete 3D layout showing 1,305 Sq. Ft. unit orientations, central staircase, lift core, and 20' & 12' access roads.",
          descBn: "২০ ও ১২ ফুট প্রশস্ত রাস্তা, সেন্ট্রাল লিফট ও সিঁড়িসহ সম্পূর্ণ ফ্লোরের ত্রিমাত্রিক নকশা।",
          image: "public/images/dream-city/floor_plan_3d.jpg",
          prospectusRef: "Page 04"
        },
        {
          id: "vis-6",
          category: "parking",
          title: "B1 Basement Parking Garage",
          titleBn: "বেজমেন্ট কার পার্কিং (B1)",
          desc: "Secure underground parking bays for residents' vehicles with wide driving aisles and safety pillars.",
          descBn: "নিরাপদ আন্ডারগ্রাউন্ড পার্কিং বে, প্রশস্ত ড্রাইভওয়ে ও সার্বক্ষণিক সিকিউরিটিযুক্ত বেজমেন্ট।",
          image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=1800&q=85",
          prospectusRef: "Page 01"
        },
        {
          id: "vis-7",
          category: "exterior",
          title: "Islamic Residential Villa at Golden Sunset",
          titleBn: "সূর্যাস্তের আলোয় ইসলামিক স্থাপত্যশৈলীর নান্দনিক ভিলা",
          desc: "Warm terracotta and carved Islamic geometric lattice architecture illuminated by the golden rays of sunset.",
          descBn: "সূর্যাস্তের মিষ্টি সোনালি আলো ও খোদাইকৃত ইসলামিক জ্যামিতিক নকশায় সজ্জিত বহিরঙ্গন রূপ।",
          image: "public/images/dream-city/islamic_villa_sunset.jpg",
          prospectusRef: ""
        },
        {
          id: "vis-8",
          category: "documents",
          title: "Verified Land Deed & Official Registered Seal",
          titleBn: "জমির দলিল ও সরকারি স্ট্যাম্পের দৃশ্য",
          desc: "Legal record visual depicting registered deed on Bangladesh non-judicial stamp with authentic gold seal.",
          descBn: "বাংলাদেশ সরকারি স্ট্যাম্পে নিবন্ধিত দলিলের ভিজ্যুয়াল ও অথেনটিক গোল্ড সিল।",
          image: "public/images/dream-city/legal_deed_document.svg",
          prospectusRef: ""
        },
        {
          id: "vis-9",
          category: "exterior",
          title: "Geometric Mashrabiya Palace Facade",
          titleBn: "জ্যামিতিক মাশরাবিয়া ও ইসলামিক খিলান প্যাভিলিয়ন",
          desc: "High-ceiling mashrabiya patterned archway embodying privacy, serenity, and contemporary Islamic architecture.",
          descBn: "শান্তিময় ও দ্বীনি পরিবেশের প্রতিচ্ছবি হিসেবে নান্দনিক ইসলামিক জ্যামিতিক মাশরাবিয়া ও খিলান তোরণ।",
          image: "public/images/dream-city/islamic_villa_mashrabiya.webp",
          prospectusRef: ""
        },
        {
          id: "vis-10",
          category: "exterior",
          title: "Illuminated Residential Pavilion & Garden Drive",
          titleBn: "প্রবেশ তোরণ ও সবুজ বাগান চত্বর",
          desc: "Warm ambient ground lighting, palm trees, and secure perimeter enhancing the peaceful community environment.",
          descBn: "গাছগাছালি ঘেরা প্রশস্ত ড্রাইভওয়ে ও আধুনিক ইসলামিক স্থাপত্যের মনোরম পরিবেশ।",
          image: "public/images/dream-city/islamic_villa_night.jpg",
          prospectusRef: ""
        }
      ]
    },
    pricing: {
      tag: "Transparent Investment",
      title: "Pricing & Installment Breakdown",
      subtitle: "Unmatched value in Dakshin Sanarpar, Demra. Pay for land share upfront with 100% legal registry, then pay construction costs in easy stages.",
      landShareTitle: "Land Share Price (জমির শেয়ারের মূল্য)",
      landShareAmount: "৳17,50,000",
      landShareNote: "One-time payment for 100% undisputed registered land ownership share.",
      constructionTitle: "Estimated Construction Cost (আনুমানিক নির্মাণ খরচ)",
      constructionAmount: "৳20,00,000",
      constructionNote: "Payable in installments based on construction progress, not a one-time payment (এককালীন নয়, কাজের অগ্রগতি অনুযায়ী ধাপে ধাপে কিস্তিতে পরিশোধযোগ্য).",
      totalCostTitle: "Total Estimated Cost (জমির শেয়ার ও নির্মাণসহ মোট সম্ভাব্য খরচ)",
      totalCostAmount: "৳37,50,000",
      savingsBadge: "Direct Savings: ৳25,00,000",
      savingsNote: "Current market value of comparable ready flats in Demra/Sanarpar is ৳62,50,000+. By joining the share project, you save approximately ৳25 Lakhs directly!",
      timeline: {
        title: "Project Development Milestones",
        startYear: "2027",
        startLabel: "Construction Start (নির্মাণ কাজ শুরু)",
        endYear: "2029",
        endLabel: "Expected Completion (নির্মাণ কাজ সম্পন্নের সম্ভাব্য সময়)",
        duration: "Approx. 24–30 Months Execution Timeline"
      },
      calculatorBadge: "Installment Simulator",
      calcTitle: "Dream City Flat Share Installment Simulator",
      calcDesc: "Model your initial land share equity and custom monthly or milestone-based construction installments.",
      landShareFixed: "Land Share Equity (Upfront):",
      constructionBalance: "Construction Installments (2027–2029):",
      tenureMonths: "Installment Duration:",
      monthlyEstimated: "Estimated Monthly Contribution:"
    },
    documents: {
      tag: "Forensic Legal Verification",
      title: "Land Documents & Legal Records",
      subtitle: "All records are 100% clean, verified, undisputed, and open for legal inspection.",
      tableHeaders: {
        field: "Document / Legal Record",
        details: "Official Registered Record Details",
        status: "Verification Status"
      },
      verifiedBadge: "100% Verified Clean Title",
      records: [
        {
          key: "Location (লোকেশন)",
          keyBn: "লোকেশন",
          valEn: "Dakshin Sanarpar, Demra, Dhaka (Only 5 minutes from Sanarpar / Signboard Bus Station)",
          valBn: "দক্ষিণ সানারপাড়, ডেমরা, ঢাকা (সানারপাড়/সাইনবোর্ড বাস স্টেশন থেকে মাত্র ৫ মিনিটের দূরত্ব)"
        },
        {
          key: "J.L. No. (জে.এল নম্বর)",
          keyBn: "জে.এল নম্বর",
          valEn: "C.S 330, S.A 164, R.S 27, and City Survey 32",
          valBn: "সি.এস ৩৩০ নং, এস.এ ১৬৪ নং, আর.এস ২৭ নং এবং সিটি জরিপে ৩২ নং"
        },
        {
          key: "Khatian No. (খতিয়ান নম্বর)",
          keyBn: "খতিয়ান নম্বর",
          valEn: "C.S 217, S.A 292, R.S 281, Dhaka City Survey Nos. 3376, 3454, 1287, 2620, 94",
          valBn: "সি.এস ২১৭ নং, এস.এ ২৯২ নং, আর.এস ২৮১ নং, ঢাকা সিটি জরিপে ৩৩৭৬, ৩৪৫৪, ১২৮৭, ২৬২০, ৯৪ নং"
        },
        {
          key: "Mutation / Namjari (নামজারি)",
          keyBn: "নামজারি",
          valEn: "Mutation Nos. 16337, 17234 & 19605 under Jote Nos. 88/85, 30/90, 123/102",
          valBn: "১৬৩৩৭, ১৭২৩৪ ও ১৯৬০৫ নং যাহা ৮৮/৮৫, ৩০/৯০, ১২৩/১০২ নং জোত ভুক্ত"
        },
        {
          key: "Dag / Plot No. (দাগ নম্বর)",
          keyBn: "দাগ নম্বর",
          valEn: "C.S & S.A 1696 (One Thousand Six Hundred Ninety-Six), R.S 2967 (Two Thousand Nine Hundred Sixty-Seven), Dhaka City Survey Plot Nos. 13237, 13235, 13236, 13232, 13233",
          valBn: "সি.এস ও এস.এ ১৬৯৬ (এক হাজার ছয়শত ছিয়ানব্বই) নং, আর.এস ২৯৬৭ (দুই হাজার নয়শত সাতষট্টি) নং, ঢাকা সিটি জরিপের ১৩২৩৭, ১৩২৩৫, ১৩২৩৬, ১৩২৩২, ১৩২৩৩ নং"
        }
      ],
      notice: "Every land share purchaser gets official sub-registry registration with full proportionate land ownership deed and mutation entitlement."
    },
    contact: {
      tag: "Direct Booking & Consultation",
      title: "Secure Your Dream City Land Share",
      subtitle: "Limited shares available in Dakshin Sanarpar, Demra. Contact our authorized project representatives directly or submit your booking inquiry below.",
      form: {
        interestLabel: "Inquiry / Booking Interest",
        interestOptions: [
          "Book 1,305 Sq. Ft. Flat Share (৳17,50,000 Land Share)",
          "Schedule On-Site Land & Location Visit",
          "Review Original Land Deeds & Legal Documents",
          "Consult On Milestone Installment Schedule"
        ],
        fullName: "Full Name",
        fullNamePlaceholder: "e.g. Mohammad Abdur Rahim",
        phone: "Phone / WhatsApp Number",
        phonePlaceholder: "e.g. 01700 000 000",
        email: "Email Address (Optional)",
        emailPlaceholder: "name@example.com",
        paymentPlan: "Preferred Payment Mode",
        paymentOptions: [
          "Upfront Land Share + Milestone Installments (Standard)",
          "Installment Consultation Required",
          "Expatriate / Overseas Bangladeshi Protocol"
        ],
        message: "Message / Specific Queries",
        messagePlaceholder: "Write any specific questions about flat orientation, floor preference, legal verification, or visit schedule...",
        submitBtn: "Submit Share Booking Inquiry",
        submitting: "Submitting Your Inquiry...",
        successMsg: "Alhamdulillah! Your booking inquiry has been received. Our project coordinator will contact you shortly."
      },
      office: {
        company: "An Noor Properties",
        tagline: "Building Better Tomorrow",
        addressLabel: "Corporate Office Address:",
        addressLine1: "Markajus Sunnah [Madrasa] Dhaka",
        addressLine2: "North Side of Matuail Medical Bus Stand, Demra, Dhaka",
        phoneLabel: "Direct Contact Numbers:",
        phones: ["01752 522 322", "01716 489 156", "01920 931 539"],
        hoursLabel: "Office Hours:",
        hours: "Saturday – Thursday: 09:00 AM – 08:00 PM (Visitors Welcome)",
        locationTip: "Project Site: Dakshin Sanarpar, Demra, Dhaka (Only 5 minutes from Sanarpar / Signboard Bus Station)."
      }
    },
    office: {
      company: "An Noor Properties",
      tagline: "Building Better Tomorrow",
      addressLabel: "Corporate Office Address:",
      addressLine1: "Markajus Sunnah [Madrasa] Dhaka",
      addressLine2: "North Side of Matuail Medical Bus Stand, Demra, Dhaka",
      phoneLabel: "Direct Contact Numbers:",
      phones: ["01752 522 322", "01716 489 156", "01920 931 539"],
      hoursLabel: "Office Hours:",
      hours: "Saturday – Thursday: 09:00 AM – 08:00 PM (Visitors Welcome)",
      locationTip: "Project Site: Dakshin Sanarpar, Demra, Dhaka (Only 5 minutes from Sanarpar / Signboard Bus Station)."
    },
    offer: {
      badge: "🌟 Limited-Time Special Offer",
      title: "Dream City — Exclusive Flat Share Booking Privileges!",
      subtitle: "Limited shares remaining in Dakshin Sanarpar, Demra.",
      point1Title: "Land Share at ৳17,50,000 Only",
      point1Desc: "100% proportionate ownership secured with registered sub-registry deed.",
      point2Title: "Priority Unit & Parking Selection",
      point2Desc: "First 5 bookings receive exclusive floor and basement parking bay selection privileges!",
      point3Title: "Easy Progress-Linked Installments",
      point3Desc: "Estimated construction cost of ৳20,00,000 payable step-by-step, not upfront.",
      callBtn: "Call: 01752 522 322",
      whatsappBtn: "WhatsApp Chat",
      dismiss: "Review Details Later"
    },
    footer: {
      companyName: "An Noor Properties",
      tagline: "Building Better Tomorrow",
      bio: "An Noor Properties is dedicated to welfare-oriented, ethical, and Islamic value-based residential developments. Dream City offers 1,305 Sq. Ft. flat shares with verified titles, seismic protection, and transparent construction installment schedules in Demra, Dhaka.",
      quickLinks: "Quick Navigation",
      legalNoticeTitle: "Verified Land Registry",
      legalNoticeText: "Land shares registered with verified CS 330, SA 164, RS 27 & City Survey 32 JL records. Clear mutation under Jote Nos. 88/85, 30/90, 123/102.",
      hotlines: "Hotlines: 01752 522 322 • 01716 489 156 • 01920 931 539",
      copyright: "© 2026 An Noor Properties. All rights reserved. Dream City Housing Project.",
      address: "Markajus Sunnah [Madrasa] Dhaka, North Side of Matuail Medical Bus Stand, Demra, Dhaka"
    }
  },

  bn: {
    meta: {
      siteTitle: "ড্রিম সিটি | আন নূর প্রপার্টিজ — স্বপ্নের আবাসন • শান্তি, আস্থা ও দ্বীনি পরিবেশ",
      siteDescription: "আন নূর প্রপার্টিজের ড্রিম সিটি আবাসন প্রকল্পের ডেডিকেটেড ওয়েবসাইট। দক্ষিণ সানারপাড়, ডেমরা, ঢাকায় ১৩০৫ স্কয়ার ফিটের আধুনিক ফ্ল্যাট শেয়ার, ভূমিকম্প প্রতিরোধী প্রযুক্তি এবং সহজ কিস্তিতে নির্মাণ সুবিধা।",
      tagline: "স্বপ্নের আবাসন — শান্তি, আস্থা, নৈতিকতা ও দ্বীনি পরিবেশ গড়ার এক সম্মিলিত প্রয়াস।"
    },
    nav: {
      brand: "আন নূর",
      subBrand: "প্রপার্টিজ",
      tagline: "Building Better Tomorrow",
      hotline: "০১৭৫২ ৫২২ ৩২২",
      hotlineSecondary: "০১৭১৬ ৪৮৯ ১৫৬ / ০১৯২০ ৯৩১ ৫৩৯",
      location: "দক্ষিণ সানারপাড়, ডেমরা, ঢাকা",
      rateNotice: "বর্তমানে সেভ ২৫,০০,০০০/- • ২০২৭–২০২৯",
      home: "হোম",
      overview: "প্রকল্প পরিচিতি",
      safety: "ভূমিকম্প সুরক্ষা",
      specs: "১৩০৫ স্কয়ার ফিট ফ্ল্যাট",
      floorplan: "থ্রিডি ফ্লোর প্ল্যান",
      pricing: "মূল্য ও কিস্তি",
      documents: "জমির দলিল ও রেকর্ড",
      prospectus: "প্রসপেক্টাস ভিউয়ার",
      contact: "যোগাযোগ ও বুকিং",
      bookShare: "জমি শেয়ার বুকিং",
      viewProspectus: "প্রসপেক্টাস দেখুন",
      calcNavLabel: "কিস্তি ক্যালকুলেটর"
    },
    topbar: {
      address: "মারকাযুস সুন্নাহ [মাদ্রাসা] ঢাকা, মাতুয়াইল মেডিকেল বাস স্ট্যান্ডের উত্তর পাশে, ডেমরা, ঢাকা",
      timeline: "হস্তান্তর: ২০২৯ সাল (কাজ শুরু ২০২৭)",
      savingsBadge: "বর্তমানে সেভ: ২৫,০০,০০০/- টাকা",
      cta: "সাইট ভিজিট বুক করুন"
    },
    hero: {
      badge: "✦ দ্বীনি ও কল্যাণময় আবাসন প্রকল্প • দক্ষিণ সানারপাড়, ডেমরা",
      titleLine1: "স্বপ্নের আবাসন।",
      titleLine2: "শান্তি, আস্থা ও দ্বীনি পরিবেশ।",
      subtitle: "শান্তি, আস্থা, নৈতিকতা ও দ্বীনি পরিবেশ গড়ার লক্ষ্যে কিছু সমমনা, সৎ, নীতিবান ও দ্বীনি মূল্যবোধসম্পন্ন মানুষ এবং উদীয়মান ও সচেতন আলেমদের নেতৃত্বে গড়ে ওঠা একটি কল্যাণময় আবাসন প্রকল্প। এটি শুধু চার দেয়ালের কাঠামো নয়—এটি পরিবারের নিরাপত্তা, প্রশান্তি, নৈতিকতার শিক্ষা ও ভবিষ্যৎ প্রজন্মের জন্য একটি স্থায়ী আশ্রয়।",
      trustBadges: [
        "১০০% যাচাইকৃত ও নির্ভেজাল দলিল",
        "রিইনফোর্সড শিয়ার ওয়াল ও বেস আইসোলেশন",
        "জমির শেয়ার পদ্ধতিতে ২৫ লাখ টাকা সাশ্রয়"
      ],
      quickSpecs: {
        unitSizeLabel: "ফ্ল্যাটের সাইজ",
        unitSizeVal: "১৩০৫ স্কয়ার ফিট",
        layoutLabel: "রুমের বিন্যাস",
        layoutVal: "৩ বেড • ৩ বাথ • ২ বারান্দা",
        landShareLabel: "জমির শেয়ারের মূল্য",
        landShareVal: "১৭,৫০,০০০/- টাকা",
        estConstructionLabel: "আনুমানিক নির্মাণ খরচ",
        estConstructionVal: "২০,০০,০০০/- (ধাপে ধাপে কিস্তি)",
        totalLabel: "মোট সম্ভাব্য খরচ",
        totalVal: "৩৭,৫০,০০০/- টাকা",
        savingsLabel: "বর্তমানে সেভ",
        savingsVal: "২৫,০০,০০০/- টাকা"
      },
      ctaPrimary: "থ্রিডি ফ্লোর প্ল্যান দেখুন",
      ctaSecondary: "জমির দলিল ও রেকর্ড",
      ctaProspectus: "৮ পৃষ্ঠার প্রসপেক্টাস",
      bgLabels: {
        bg1: "বহিরাঙ্গন ভিউ",
        bg2: "পাখির চোখে এরিয়াল",
        bg3: "থ্রিডি ফ্লোর প্ল্যান",
        bg4: "বেজমেন্ট পার্কিং B1"
      }
    },
    overview: {
      tag: "প্রকল্পের দর্শন ও ভিশন",
      title: "শান্তি, আস্থা ও দ্বীনি মূল্যবোধের নিরাপদ আবাসন",
      subtitle: "দক্ষিণ সানারপাড়, ডেমরা, ঢাকা (সানারপাড়/সাইনবোর্ড বাস স্টেশন থেকে মাত্র ৫ মিনিটের দূরত্ব)",
      p1: "শান্তি, আস্থা, নৈতিকতা ও দ্বীনি পরিবেশ গড়ার লক্ষ্যে কিছু সমমনা, সৎ, নীতিবান ও দ্বীনি মূল্যবোধসম্পন্ন মানুষ এবং উদীয়মান ও সচেতন আলেমদের নেতৃত্বে গড়ে ওঠা একটি কল্যাণময় আবাসন প্রকল্প।",
      p2: "এটি শুধু চার দেয়ালের কাঠামো নয়—এটি পরিবারের নিরাপত্তা, প্রশান্তি, নৈতিকতার শিক্ষা ও ভবিষ্যৎ প্রজন্মের জন্য একটি স্থায়ী আশ্রয়। ১০০% নিরঙ্কুশ জমিতে স্বচ্ছ প্রক্রিয়ায় কাজের অগ্রগতি অনুযায়ী ধাপে ধাপে কিস্তিতে গড়ে উঠছে এই অনন্য প্রকল্প।",
      quote: "“নিজস্ব আবাসন শুধু একটি ঠিকানা নয় এটি পরিবারের নিরাপত্তা, প্রশান্তি ও ভবিষ্যৎ প্রজন্মের জন্য একটি স্থায়ী আশ্রয়।”",
      badgeTitle: "প্রস্তাবিত স্থাপত্য নকশা",
      locationHighlight: "দক্ষিণ সানারপাড়, ডেমরা, ঢাকা (সানারপাড়/সাইনবোর্ড বাস স্টেশন থেকে মাত্র ৫ মিনিট)",
      counters: [
        { value: 1305, suffix: " স্কয়ার ফিট", prefix: "", label: "Spacious Flat Unit", bnLabel: "১৩০৫ স্কয়ার ফিট ফ্ল্যাট" },
        { value: 37.5, suffix: " লাখ", prefix: "৳", label: "Total Estimated Cost", bnLabel: "মোট সম্ভাব্য খরচ" },
        { value: 25, suffix: " লাখ", prefix: "৳", label: "Direct Savings Highlight", bnLabel: "বর্তমানে সেভ" },
        { value: 2029, suffix: " সাল", prefix: "", label: "Expected Completion", bnLabel: "সম্পন্নের সম্ভাব্য সময়" }
      ]
    },
    safety: {
      tag: "কাঠামোগত স্থায়িত্ব ও নিরাপত্তা",
      title: "ভূমিকম্প প্রতিরোধে আধুনিক সুরক্ষা ব্যবস্থা",
      subtitle: "উন্নত প্রকৌশলবিদ্যা ও বিশ্বমানের নির্মাণ প্রযুক্তির সমন্বয়ে সর্বোচ্চ ভূমিকম্প সহনশীলতা ও নিরাপত্তা নিশ্চিতকরণ।",
      items: [
        {
          id: "shear-wall",
          icon: "fa-solid fa-shield-halved",
          title: "রিইনফোর্সড শিয়ার ওয়াল",
          titleBn: "রিইনফোর্সড শিয়ার ওয়াল",
          desc: "বিশেষ শিয়ার ওয়াল ও স্ট্রাকচারাল ডিজাইন বিল্ডিংকে ভূমিকম্পের সময় পার্শ্বীয় চাপ প্রতিরোধ করতে সাহায্য করে, ফলে স্থায়িত্ব ও নিরাপত্তা নিশ্চিত হয়।",
          descBn: "বিশেষ শিয়ার ওয়াল ও স্ট্রাকচারাল ডিজাইন বিল্ডিংকে ভূমিকম্পের সময় পার্শ্বীয় চাপ প্রতিরোধ করতে সাহায্য করে, ফলে স্থায়িত্ব ও নিরাপত্তা নিশ্চিত হয়।",
          shortBn: "ভূমিকম্পের তীব্র পার্শ্বীয় চাপ সফলভাবে প্রতিরোধ করে ভবনের সর্বোচ্চ স্থায়িত্ব নিশ্চিত করে।",
          shortEn: "Engineered shear walls to resist heavy lateral earthquake forces.",
          tagBn: "৯.০+ রিখটার সহনশীল",
          tagEn: "9.0+ Richter Resistant",
          rating: "100%"
        },
        {
          id: "base-isolation",
          icon: "fa-solid fa-water-ladder",
          title: "বেস আইসোলেশন প্রযুক্তি",
          titleBn: "বেস আইসোলেশন প্রযুক্তি",
          desc: "উন্নত বেস আইসোলেটর সিস্টেম ভূমিকম্পের কম্পন ও ধাক্কাকে শোষণ করে ভবনের উপর প্রভাব কমিয়ে আনে, বাসিন্দাদের সর্বোচ্চ নিরাপত্তা প্রদান করে।",
          descBn: "উন্নত বেস আইসোলেটর সিস্টেম ভূমিকম্পের কম্পন ও ধাক্কাকে শোষণ করে ভবনের উপর প্রভাব কমিয়ে আনে, বাসিন্দাদের সর্বোচ্চ নিরাপত্তা প্রদান করে।",
          shortBn: "ভূমিকম্পের তীব্র কম্পন ও ধাক্কা শোষণ করে ভবনের অক্ষত নিরাপত্তা নিশ্চিতকরণ।",
          shortEn: "Absorbs seismic vibrations and shocks for structural safety.",
          tagBn: "শক-অ্যাবজরবিং সুরক্ষা",
          tagEn: "Shock Absorbing",
          rating: "100%"
        },
        {
          id: "lift",
          icon: "fa-solid fa-elevator",
          title: "২৪ ঘণ্টা লিফট সুবিধা",
          titleBn: "২৪ ঘণ্টা লিফট সুবিধা",
          desc: "আধুনিক দ্রুতগতির লিফটের মাধ্যমে দিন-রাত যেকোনো সময় নিরবচ্ছিন্ন ও সহজ চলাচলের সুবিধা।",
          descBn: "২৪ ঘণ্টা নিরবচ্ছিন্ন লিফট সুবিধা, যা ভবনের প্রতিটি তলায় সহজ ও দ্রুত যাতায়াত নিশ্চিত করে।",
          shortBn: "প্রতিটি তলায় নিরবচ্ছিন্ন ও দ্রুততম ভার্টিক্যাল যাতায়াত নিশ্চিতকরণ।",
          shortEn: "Uninterrupted modern elevator service to all residential floors.",
          tagBn: "২৪/৭ স্ট্যান্ডবাই",
          tagEn: "24/7 Available",
          rating: "100%"
        },
        {
          id: "generator",
          icon: "fa-solid fa-bolt",
          title: "ফুল জেনারেটর ব্যাকআপ",
          titleBn: "ফুল জেনারেটর ব্যাকআপ",
          desc: "জরুরি বিদ্যুৎ সরবরাহের জন্য হেভি-ডিউটি স্ট্যান্ডবাই জেনারেটর ব্যাকআপ ব্যবস্থা।",
          descBn: "লোডশেডিং এর সময়েও লিফট, পানির পাম্প ও সার্বিক বিদ্যুৎ সরবরাহের জন্য শক্তিশালী জেনারেটর ব্যাকআপ।",
          shortBn: "লোডশেডিং মুক্ত আধুনিক জীবনযাত্রায় সার্বক্ষণিক পাওয়ার ব্যাকআপ।",
          shortEn: "Standby heavy-duty generator for uninterrupted electricity.",
          tagBn: "অটো-পাওয়ার ব্যাকআপ",
          tagEn: "Auto Switch Backup",
          rating: "100%"
        },
        {
          id: "solar",
          icon: "fa-solid fa-solar-panel",
          title: "সৌরবিদ্যুৎ ব্যবস্থা",
          titleBn: "সৌরবিদ্যুৎ ব্যবস্থা",
          desc: "পরিবেশবান্ধব ও সাশ্রয়ী রুফটপ সোলার পাওয়ার সিস্টেম।",
          descBn: "রুফটপে আধুনিক সৌরবিদ্যুৎ ব্যবস্থা, যা কমন এলাকার বিদ্যুৎ খরচ সাশ্রয় করে পরিবেশবান্ধব জীবন নিশ্চিত করে।",
          shortBn: "পরিবেশবান্ধব গ্রিন এনার্জি ও কমন বিদ্যুৎ খরচ সাশ্রয়।",
          shortEn: "Eco-friendly rooftop solar grid cutting common energy costs.",
          tagBn: "গ্রিন এনার্জি সেভিং",
          tagEn: "Green Energy",
          rating: "100%"
        },
        {
          id: "security",
          icon: "fa-solid fa-user-shield",
          title: "২৪ ঘণ্টা দারোয়ান ও গার্ড",
          titleBn: "২৪ ঘণ্টা দারোয়ান ও গার্ড",
          desc: "নিরাপদ পারিবারিক আবাসন নিশ্চিত করতে সার্বক্ষণিক দায়িত্বপ্রাপ্ত দারোয়ান ও নজরদারি।",
          descBn: "ভবনের মূল ফটকে সার্বক্ষণিক দারোয়ান ও সার্বিক নিরাপত্তা ব্যবস্থা, পরিবারের নিশ্চিন্ত জীবনযাপন নিশ্চিত করে।",
          shortBn: "সার্বক্ষণিক প্রহরা ও প্রশিক্ষিত দারোয়ান সম্বলিত গেটেড নিরাপত্তা।",
          shortEn: "Dedicated on-site security guard and gated protection 24/7.",
          tagBn: "১০০% নিরাপদ পরিবার",
          tagEn: "Gated Safety",
          rating: "100%"
        },
        {
          id: "basement",
          icon: "fa-solid fa-square-parking",
          title: "বেজমেন্ট কার পার্কিং (B1)",
          titleBn: "বেজমেন্ট কার পার্কিং (B1)",
          desc: "প্রশস্ত ড্রাইভওয়ে এবং পর্যাপ্ত আলো-বাতাসসমৃদ্ধ সুসজ্জিত আন্ডারগ্রাউন্ড বেজমেন্ট কার পার্কিং।",
          descBn: "গাড়ির নিরাপদ পার্কিং নিশ্চিত করতে সুপ্রশস্ত বেজমেন্ট (B1) কার পার্কিং ব্যবস্থা।",
          shortBn: "প্রশস্ত ড্রাইভওয়ে ও পার্কিং বে সম্বলিত ভূগর্ভস্থ কার পার্কিং।",
          shortEn: "Spacious underground basement parking with wide driveways.",
          tagBn: "আন্ডারগ্রাউন্ড পার্কিং",
          tagEn: "Underground B1",
          rating: "100%"
        },
        {
          id: "roads",
          icon: "fa-solid fa-road",
          title: "প্রশস্ত রাস্তা ও ৩০' খাল",
          titleBn: "প্রশস্ত রাস্তা ও ৩০' খাল",
          desc: "প্লটের দুই পাশে প্রশস্ত রাস্তা — এক পাশে ২০ ফুট এবং অপর পাশে ১২ ফুট প্রশস্ত রাস্তা; এছাড়া প্লটের আরেক পাশে রয়েছে ৩০ ফুট প্রশস্ত সরকারি খাল।",
          descBn: "প্লটের দুই পাশে প্রশস্ত রাস্তা — এক পাশে ২০ ফুট এবং অপর পাশে ১২ ফুট প্রশস্ত রাস্তা; এছাড়া প্লটের আরেক পাশে রয়েছে ৩০ ফুট প্রশস্ত সরকারি খাল।",
          shortBn: "প্লটের দুই পাশে ২০' ও ১২' চওড়া রাস্তা এবং অপর পাশে ৩০ ফুট সরকারি খাল।",
          shortEn: "20' and 12' access roads plus 30-ft canal ensuring cross airflow.",
          tagBn: "উন্মুক্ত আলো-বাতাস",
          tagEn: "Open Air & Light",
          rating: "100%"
        }
      ]
    },
    specs: {
      tag: "ফ্ল্যাটের বিবরণ",
      title: "১৩০৫ স্কয়ার ফিটের আধুনিক ফ্ল্যাট শেয়ার",
      subtitle: "পর্যাপ্ত প্রাকৃতিক আলো, খোলামেলা বাতাস এবং পারিবারিক গোপনীয়তা ও দ্বীনি মূল্যবোধের পূর্ণাঙ্গ সমন্বয়ে রচিত স্থাপত্যশৈলী।",
      sizeHighlight: "১৩০৫ স্কয়ার ফিটের আধুনিক ফ্ল্যাট",
      featuresList: [
        { icon: "fa-solid fa-bed", title: "৩টি বেডরুম", desc: "সুপ্রশস্ত বেডরুম, বড় জানালা এবং প্রাকৃতিক মনোরম দৃশ্য উপভোগের সুযোগ।" },
        { icon: "fa-solid fa-couch", title: "ড্রয়িং ও ডাইনিং", desc: "পারিবারিক আড্ডা ও মেহমানদের আপ্যায়নের জন্য সুপরিসর ড্রয়িং এবং ডাইনিং স্পেস।" },
        { icon: "fa-solid fa-kitchen-set", title: "বড় কিচেন", desc: "আধুনিক এল-আকৃতির কিচেন, পর্যাপ্ত কেবিনেট স্পেস, চিমনি পয়েন্ট ও বাতাস চলাচলের বড় জানালা।" },
        { icon: "fa-solid fa-bath", title: "৩টি টয়লেট", desc: "আধুনিক সেনিটারি ফিটিংস সমৃদ্ধ ৩টি আরামদায়ক ও পরিচ্ছন্ন বাথরুম।" },
        { icon: "fa-solid fa-door-open", title: "২টি বারান্দা", desc: "মনোরম সকালের রোদ ও খোলা বাতাস উপভোগ করার জন্য প্রশস্ত দুটি বারান্দা।" },
        { icon: "fa-solid fa-sun", title: "পর্যাপ্ত প্রাকৃতিক আলো-বাতাস", desc: "বড় জানালা ও ক্রস ভেন্টিলেশনের মাধ্যমে সারাদিন ঘরে ঘরে আলো ও সতেজ বাতাসের প্রবাহ।" }
      ],
      roadsInfo: {
        title: "প্লটের অবস্থান ও বিশেষ সুবিধা",
        desc: "প্লটের দুই পাশে প্রশস্ত রাস্তা — এক পাশে ২০ ফুট এবং অপর পাশে ১২ ফুট প্রশস্ত রাস্তা; এছাড়া প্লটের আরেক পাশে রয়েছে ৩০ ফুট প্রশস্ত সরকারি খাল, যার ফলে প্রাকৃতিক উন্মুক্ত বাতাস সর্বদা বজায় থাকে।",
        stationDistance: "প্লটটি সানারপাড়/সাইনবোর্ড বাস স্টেশন থেকে মাত্র ৫ মিনিটের দূরত্বে অবস্থিত।"
      }
    },
    floorplan: {
      tag: "স্থাপত্যের পূর্ণাঙ্গ নকশা",
      title: "ত্রিমাত্রিক (3D) ফ্লোর প্ল্যান",
      subtitle: "ড্রিম সিটির ফ্লোর প্ল্যান একনজরে দেখুন। দুই পাশে ২০ ফুট ও ১২ ফুট রাস্তা, সেন্ট্রাল লিফট ও সিঁড়ি এবং চমৎকার রুম বিন্যাস।",
      road1: "২০'-০\" প্রশস্ত রাস্তা",
      road2: "১২'-০\" প্রশস্ত রাস্তা",
      quote: "“নিজস্ব আবাসন শুধু একটি ঠিকানা নয় এটি পরিবারের নিরাপত্তা, প্রশান্তি ও ভবিষ্যৎ প্রজন্মের জন্য একটি স্থায়ী আশ্রয়।”",
      clickToZoom: "সম্পূর্ণ থ্রিডি ফ্লোর প্ল্যান হাই-রেজোলিউশনে দেখতে ক্লিক করুন",
      downloadPdf: "ফ্লোর প্ল্যান বিবরণী (PDF) দেখুন"
    },
    gallery: {
      tag: "বাস্তবসম্মত ভিজ্যুয়াল",
      title: "ড্রিম সিটির স্থাপত্য ও ইন্টেরিয়র গ্যালারি",
      subtitle: "বহিরাঙ্গন এলিভেশন, বিলাসবহুল বেডরুম, আধুনিক কিচেন, ড্রয়িং রুম এবং বেজমেন্ট পার্কিং এর জীবন্ত দৃশ্যসমূহ।",
      tabs: {
        all: "সবগুলো ছবি",
        exterior: "বহিরাঙ্গন ভিউ",
        interiors: "ইন্টেরিয়র ও রুম",
        parking: "বেজমেন্ট B1",
        floorplan: "থ্রিডি ফ্লোর প্ল্যান",
        documents: "জমির দলিলের ছবি"
      },
      categories: {
        all: "সবগুলো ছবি",
        exterior: "বহিরাঙ্গন ভিউ",
        interiors: "ইন্টেরিয়র ও রুম",
        parking: "বেজমেন্ট B1",
        floorplan: "থ্রিডি ফ্লোর প্ল্যান",
        documents: "জমির দলিলের ছবি"
      },
      items: [
        {
          id: "vis-1",
          category: "exterior",
          title: "ড্রিম সিটি আর্কিটেকচারাল ফ্যাসাড",
          titleBn: "ড্রিম সিটি গ্র্যান্ড ইসলামিক আর্কিটেকচারাল ফ্যাসাড",
          desc: "ইসলামিক আর্চ প্রবেশদ্বার, নান্দনিক বারান্দা এবং রুফটপ সম্বলিত ড্রিম সিটির মূল বহিরঙ্গন দৃশ্য।",
          descBn: "ইসলামিক আর্চ প্রবেশদ্বার, নান্দনিক বারান্দা এবং রুফটপ সম্বলিত ড্রিম সিটির মূল বহিরঙ্গন দৃশ্য।",
          image: "public/images/dream-city/islamic_villa_night.jpg",
          prospectusRef: ""
        },
        {
          id: "vis-2",
          category: "interiors",
          title: "মাস্টার বেডরুম স্যুইট",
          titleBn: "মাস্টার বেডরুম স্যুইট ও ব্যালকনি",
          desc: "প্রাইভেট বারান্দা ও শহরের মনোরম দৃশ্য সম্বলিত সুপ্রশস্ত আধুনিক মাস্টার বেডরুম।",
          descBn: "প্রাইভেট বারান্দা ও শহরের মনোরম দৃশ্য সম্বলিত সুপ্রশস্ত আধুনিক মাস্টার বেডরুম।",
          image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=85",
          prospectusRef: ""
        },
        {
          id: "vis-3",
          category: "interiors",
          title: "সুপ্রশস্ত আধুনিক কিচেন",
          titleBn: "সুপ্রশস্ত আধুনিক এল-আকৃতির কিচেন",
          desc: "উন্নত ক্যাবিনেট, রেফ্রিজারেটর স্পেস, চিমনি এবং পর্যাপ্ত আলো-বাতাস চলাচলের বড় জানালাসহ কিচেন।",
          descBn: "উন্নত ক্যাবিনেট, রেফ্রিজারেটর স্পেস, চিমনি এবং পর্যাপ্ত আলো-বাতাস চলাচলের বড় জানালাসহ কিচেন।",
          image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1800&q=85",
          prospectusRef: ""
        },
        {
          id: "vis-4",
          category: "interiors",
          title: "সুসজ্জিত ড্রয়িং ও লিভিং স্পেস",
          titleBn: "সুসজ্জিত ড্রয়িং ও ডাইনিং হল",
          desc: "আধুনিক ফলস সিলিং, টিভি ওয়াল প্যানেল ও বারান্দার মনোরম ভিউ সমৃদ্ধ ড্রয়িং স্পেস।",
          descBn: "আধুনিক ফলস সিলিং, টিভি ওয়াল প্যানেল ও বারান্দার মনোরম ভিউ সমৃদ্ধ ড্রয়িং স্পেস।",
          image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
          prospectusRef: ""
        },
        {
          id: "vis-5",
          category: "floorplan",
          title: "থ্রিডি আইসোমেট্রিক ফ্লোর প্ল্যান",
          titleBn: "থ্রিডি আইসোমেট্রিক মাস্টার ফ্লোর প্ল্যান",
          desc: "২০ ও ১২ ফুট প্রশস্ত রাস্তা, সেন্ট্রাল লিফট ও সিঁড়িসহ সম্পূর্ণ ফ্লোরের ত্রিমাত্রিক নকশা।",
          descBn: "২০ ও ১২ ফুট প্রশস্ত রাস্তা, সেন্ট্রাল লিফট ও সিঁড়িসহ সম্পূর্ণ ফ্লোরের ত্রিমাত্রিক নকশা।",
          image: "public/images/dream-city/floor_plan_3d.jpg",
          prospectusRef: ""
        },
        {
          id: "vis-6",
          category: "parking",
          title: "বেজমেন্ট কার পার্কিং (B1)",
          titleBn: "বেজমেন্ট কার পার্কিং (B1)",
          desc: "নিরাপদ আন্ডারগ্রাউন্ড পার্কিং বে, প্রশস্ত ড্রাইভওয়ে ও সার্বক্ষণিক সিকিউরিটিযুক্ত বেজমেন্ট।",
          descBn: "নিরাপদ আন্ডারগ্রাউন্ড পার্কিং বে, প্রশস্ত ড্রাইভওয়ে ও সার্বক্ষণিক সিকিউরিটিযুক্ত বেজমেন্ট।",
          image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=1800&q=85",
          prospectusRef: ""
        },
        {
          id: "vis-7",
          category: "exterior",
          title: "সূর্যাস্তের আলোয় ইসলামিক স্থাপত্যশৈলীর নান্দনিক ভিলা",
          titleBn: "সূর্যাস্তের আলোয় ইসলামিক স্থাপত্যশৈলীর নান্দনিক ভিলা",
          desc: "সূর্যাস্তের মিষ্টি সোনালি আলো ও খোদাইকৃত ইসলামিক জ্যামিতিক নকশায় সজ্জিত বহিরঙ্গন রূপ।",
          descBn: "সূর্যাস্তের মিষ্টি সোনালি আলো ও খোদাইকৃত ইসলামিক জ্যামিতিক নকশায় সজ্জিত বহিরঙ্গন রূপ।",
          image: "public/images/dream-city/islamic_villa_sunset.jpg",
          prospectusRef: ""
        },
        {
          id: "vis-8",
          category: "documents",
          title: "জমির দলিল ও সরকারি স্ট্যাম্পের দৃশ্য",
          titleBn: "জমির দলিল ও সরকারি স্ট্যাম্পের দৃশ্য",
          desc: "বাংলাদেশ সরকারি স্ট্যাম্পে নিবন্ধিত দলিলের ভিজ্যুয়াল ও অথেনটিক গোল্ড সিল।",
          descBn: "বাংলাদেশ সরকারি স্ট্যাম্পে নিবন্ধিত দলিলের ভিজ্যুয়াল ও অথেনটিক গোল্ড সিল।",
          image: "public/images/dream-city/legal_deed_document.svg",
          prospectusRef: ""
        },
        {
          id: "vis-9",
          category: "exterior",
          title: "জ্যামিতিক মাশরাবিয়া ও ইসলামিক খিলান প্যাভিলিয়ন",
          titleBn: "জ্যামিতিক মাশরাবিয়া ও ইসলামিক খিলান প্যাভিলিয়ন",
          desc: "শান্তিময় ও দ্বীনি পরিবেশের প্রতিচ্ছবি হিসেবে নান্দনিক ইসলামিক জ্যামিতিক মাশরাবিয়া ও খিলান তোরণ।",
          descBn: "শান্তিময় ও দ্বীনি পরিবেশের প্রতিচ্ছবি হিসেবে নান্দনিক ইসলামিক জ্যামিতিক মাশরাবিয়া ও খিলান তোরণ।",
          image: "public/images/dream-city/islamic_villa_mashrabiya.webp",
          prospectusRef: ""
        },
        {
          id: "vis-10",
          category: "exterior",
          title: "প্রবেশ তোরণ ও সবুজ বাগান চত্বর",
          titleBn: "প্রবেশ তোরণ ও সবুজ বাগান চত্বর",
          desc: "গাছগাছালি ঘেরা প্রশস্ত ড্রাইভওয়ে ও আধুনিক ইসলামিক স্থাপত্যের মনোরম পরিবেশ।",
          descBn: "গাছগাছালি ঘেরা প্রশস্ত ড্রাইভওয়ে ও আধুনিক ইসলামিক স্থাপত্যের মনোরম পরিবেশ।",
          image: "public/images/dream-city/islamic_villa_night.jpg",
          prospectusRef: ""
        }
      ]
    },
    pricing: {
      tag: "স্বচ্ছ আর্থিক পরিকল্পনা",
      title: "মূল্য ও সহজ কিস্তির বিবরণ",
      subtitle: "দক্ষিণ সানারপাড়, ডেমরায় সবচেয়ে সাশ্রয়ী ও নিরাপদ আবাসন। প্রথমে শতভাগ রেজিস্ট্রি দলিলের মাধ্যমে জমির শেয়ার ক্রয়, এরপর কাজের অগ্রগতি অনুযায়ী সহজ কিস্তিতে নির্মাণ খরচ।",
      landShareTitle: "জমির শেয়ারের মূল্য",
      landShareAmount: "১৭,৫০,০০০/- টাকা",
      landShareNote: "জমির একক নিরঙ্কুশ ও আনুপাতিক মালিকানার সম্পূর্ণ সাফ-কবলা রেজিস্ট্রির এককালীন মূল্য।",
      constructionTitle: "আনুমানিক নির্মাণ খরচ",
      constructionAmount: "২০,০০,০০০/- টাকা",
      constructionNote: "নির্মাণ খরচ ভবন নির্মাণের সময় প্রয়োজন অনুযায়ী নির্ধারণ করা এককালীন নয়, বরং কাজের অগ্রগতি অনুযায়ী অল্প অল্প করে ধাপে ধাপে কিস্তিতে পরিশোধ করতে হবে।",
      totalCostTitle: "জমির শেয়ার ও নির্মাণসহ মোট সম্ভাব্য খরচ",
      totalCostAmount: "৩৭,৫০,০০০/- টাকা (সম্ভাব্য)",
      savingsBadge: "বর্তমানে সেভ: ২৫,০০,০০০/- টাকা",
      savingsNote: "বর্তমানে সানারপাড়/ডেমরা এলাকায় এই মানের রেডি ফ্ল্যাটের বাজারমূল্য প্রায় ৬২,৫০,০০০+ টাকা। জমি শেয়ার প্রকল্পে অংশ নিয়ে আপনি সরাসরি প্রায় ২৫ লাখ টাকা সেভ করতে পারছেন!",
      timeline: {
        title: "প্রকল্পের নির্মাণ সময়সূচী",
        startYear: "২০২৭",
        startLabel: "নির্মাণ কাজ শুরু",
        endYear: "২০২৯",
        endLabel: "নির্মাণ কাজ সম্পন্নের সম্ভাব্য সময়",
        duration: "আনুমানিক ২৪ থেকে ৩০ মাসের সময়কাল"
      },
      calculatorBadge: "কিস্তি সিমুলেটর",
      calcTitle: "ড্রিম সিটি ফ্ল্যাট শেয়ার কিস্তি সিমুলেটর",
      calcDesc: "আপনার প্রাথমিক জমির শেয়ার বিনিয়োগ ও ২০২৭-২০২৯ সালের সম্ভাব্য নির্মাণ কিস্তির হিসাব নিজে নিজেই যাচাই করুন।",
      landShareFixed: "জমির শেয়ার মূল্য (রেজিস্ট্রির সময়):",
      constructionBalance: "নির্মাণ খরচ (২০২৭–২০২৯ সালের মধ্যে কিস্তিতে):",
      tenureMonths: "কিস্তির সময়কাল:",
      monthlyEstimated: "সম্ভাব্য মাসিক কিস্তি:"
    },
    documents: {
      tag: "আইনি সুরক্ষা ও স্বচ্ছতা",
      title: "জমির দলিল ও রেকর্ড তথ্য",
      subtitle: "ড্রিম সিটির জমি ১০০% নির্ভেজাল, নিরঙ্কুশ, খতিয়ানভুক্ত ও নিষ্কণ্টক। যেকোনো আইনি নিরীক্ষার জন্য উন্মুক্ত।",
      tableHeaders: {
        field: "দলিল ও রেকর্ডের বিবরণ",
        details: "অফিসিয়াল নিবন্ধিত তথ্যাদি",
        status: "যাচাইকরণ স্ট্যাটাস"
      },
      verifiedBadge: "১০০% যাচাইকৃত ও নির্ভেজাল দলিল",
      records: [
        {
          key: "লোকেশন",
          keyBn: "লোকেশন",
          valEn: "Dakshin Sanarpar, Demra, Dhaka (Only 5 minutes from Sanarpar / Signboard Bus Station)",
          valBn: "দক্ষিণ সানারপাড়, ডেমরা, ঢাকা (সানারপাড়/সাইনবোর্ড বাস স্টেশন থেকে মাত্র ৫ মিনিটের দূরত্ব)"
        },
        {
          key: "জে.এল নম্বর",
          keyBn: "জে.এল নম্বর",
          valEn: "C.S 330, S.A 164, R.S 27, and City Survey 32",
          valBn: "সি.এস ৩৩০ নং, এস.এ ১৬৪ নং, আর.এস ২৭ নং এবং সিটি জরিপে ৩২ নং"
        },
        {
          key: "খতিয়ান নম্বর",
          keyBn: "খতিয়ান নম্বর",
          valEn: "C.S 217, S.A 292, R.S 281, Dhaka City Survey Nos. 3376, 3454, 1287, 2620, 94",
          valBn: "সি.এস ২১৭ নং, এস.এ ২৯২ নং, আর.এস ২৮১ নং, ঢাকা সিটি জরিপে ৩৩৭৬, ৩৪৫৪, ১২৮৭, ২৬২০, ৯৪ নং"
        },
        {
          key: "নামজারি",
          keyBn: "নামজারি",
          valEn: "Mutation Nos. 16337, 17234 & 19605 under Jote Nos. 88/85, 30/90, 123/102",
          valBn: "১৬৩৩৭, ১৭২৩৪ ও ১৯৬০৫ নং যাহা ৮৮/৮৫, ৩০/৯০, ১২৩/১০২ নং জোত ভুক্ত"
        },
        {
          key: "দাগ নম্বর",
          keyBn: "দাগ নম্বর",
          valEn: "C.S & S.A 1696 (One Thousand Six Hundred Ninety-Six), R.S 2967 (Two Thousand Nine Hundred Sixty-Seven), Dhaka City Survey Plot Nos. 13237, 13235, 13236, 13232, 13233",
          valBn: "সি.এস ও এস.এ ১৬৯৬ (এক হাজার ছয়শত ছিয়ানব্বই) নং, আর.এস ২৯৬৭ (দুই হাজার নয়শত সাতষট্টি) নং, ঢাকা সিটি জরিপের ১৩২৩৭ (তের হাজার দুইশত সাঁইত্রিশ) নং, ১৩২৩৫ (তের হাজার দুইশত পঁয়ত্রিশ) নং, ১৩২৩৬ (তের হাজার দুইশত ছত্রিশ) নং, ১৩২৩২ (তের হাজার দুইশত বত্রিশ) নং, ১৩২৩৩ (তের হাজার দুইশত তেত্রিশ) নং"
        }
      ],
      notice: "প্রত্যেক শেয়ার গ্রহীতাকে জমির আনুপাতিক মালিকানার সাফ-কবলা সাব-রেজিস্ট্রি দলিল ও খারিজ/নামজারি নিশ্চিত করা হবে।"
    },
    contact: {
      tag: "সরাসরি বুকিং ও পরামর্শ",
      title: "ড্রিম সিটির ফ্ল্যাট শেয়ার বুকিং করুন",
      subtitle: "দক্ষিণ সানারপাড়, ডেমরায় সীমিত সংখ্যক ফ্ল্যাট শেয়ার অবশিষ্ট রয়েছে। বিস্তারিত জানতে সরাসরি আমাদের সাথে যোগাযোগ করুন অথবা নিচের ফর্মটি পূরণ করুন।",
      form: {
        interestLabel: "আবেদনের বিষয়",
        interestOptions: [
          "১৩০৫ স্কয়ার ফিট ফ্ল্যাট শেয়ার বুকিং (১৭,৫০,০০০/- জমি শেয়ার)",
          "সরাসরি সাইট পরিদর্শন ও লোকেশন ভিজিট",
          "জমির মূল দলিল ও আইনি রেকর্ড পর্যালোচনা",
          "ধাপে ধাপে কিস্তির শিডিউল সম্পর্কে পরামর্শ"
        ],
        fullName: "আপনার পূর্ণ নাম",
        fullNamePlaceholder: "যেমন: মোহাম্মদ আব্দুর রহিম",
        phone: "ফোন / হোয়াটসঅ্যাপ নম্বর",
        phonePlaceholder: "যেমন: ০১৭১২ ০০০০০০",
        email: "ইমেইল অ্যাড্রেস (ঐচ্ছিক)",
        emailPlaceholder: "name@example.com",
        paymentPlan: "পছন্দের পেমেন্ট পরিকল্পনা",
        paymentOptions: [
          "জমির শেয়ার এককালীন + কাজের অগ্রগতিনির্ভর কিস্তি (স্ট্যান্ডার্ড)",
          "বিশেষ কিস্তি শিডিউল বিষয়ে আলোচনা প্রয়োজন",
          "প্রবাসী ভাইদের জন্য বিশেষ প্রটোকল"
        ],
        message: "আপনার বার্তা / প্রশ্ন",
        messagePlaceholder: "ফ্লোর পছন্দ, বুকিং প্রক্রিয়া বা সাইট ভিজিটের উপযুক্ত সময় সম্পর্কে লিখুন...",
        submitBtn: "শেয়ার বুকিং এর আবেদন জমা দিন",
        submitting: "আবেদন জমা হচ্ছে...",
        successMsg: "আলহামদুলিল্লাহ! আপনার আবেদনটি সফলভাবে গৃহীত হয়েছে। আমাদের প্রজেক্ট সমন্বয়ক দ্রুতই আপনার সাথে যোগাযোগ করবেন।"
      },
      office: {
        company: "আন নূর প্রপার্টিজ",
        tagline: "Building Better Tomorrow",
        addressLabel: "কর্পোরেট অফিসের ঠিকানা:",
        addressLine1: "মারকাযুস সুন্নাহ [মাদ্রাসা] ঢাকা",
        addressLine2: "মাতুয়াইল মেডিকেল বাস স্ট্যান্ডের উত্তর পাশে, ডেমরা, ঢাকা",
        phoneLabel: "সরাসরি যোগাযোগের নম্বর:",
        phones: ["০১৭৫২ ৫২২ ৩২২", "০১৭১৬ ৪৮৯ ১৫৬", "০১৯২০ ৯৩১ ৫৩৯"],
        hoursLabel: "অফিস সময়:",
        hours: "শনিবার – বৃহস্পতিবার: সকাল ৯:০০ – রাত ৮:০০ (ভিজিটরদের স্বাগতম)",
        locationTip: "প্রকল্পের অবস্থান: দক্ষিণ সানারপাড়, ডেমরা, ঢাকা (সানারপাড়/সাইনবোর্ড বাস স্টেশন থেকে মাত্র ৫ মিনিট)।"
      }
    },
    office: {
      company: "আন নূর প্রপার্টিজ",
      tagline: "Building Better Tomorrow",
      addressLabel: "কর্পোরেট অফিসের ঠিকানা:",
      addressLine1: "মারকাযুস সুন্নাহ [মাদ্রাসা] ঢাকা",
      addressLine2: "মাতুয়াইল মেডিকেল বাস স্ট্যান্ডের উত্তর পাশে, ডেমরা, ঢাকা",
      phoneLabel: "সরাসরি যোগাযোগের নম্বর:",
      phones: ["০১৭৫২ ৫২২ ৩২২", "০১৭১৬ ৪৮৯ ১৫৬", "০১৯২০ ৯৩১ ৫৩৯"],
      hoursLabel: "অফিস সময়:",
      hours: "শনিবার – বৃহস্পতিবার: সকাল ৯:০০ – রাত ৮:০০ (ভিজিটরদের স্বাগতম)",
      locationTip: "প্রকল্পের অবস্থান: দক্ষিণ সানারপাড়, ডেমরা, ঢাকা (সানারপাড়/সাইনবোর্ড বাস স্টেশন থেকে মাত্র ৫ মিনিট)।"
    },
    offer: {
      badge: "🌟 সীমিত সময়ের বিশেষ বুকিং অফার",
      title: "ড্রিম সিটি — স্বপ্নের ফ্ল্যাট শেয়ার বুকিং সুবিধা!",
      subtitle: "দক্ষিণ সানারপাড়, ডেমরায় সীমিত সংখ্যক শেয়ার অবশিষ্ট রয়েছে।",
      point1Title: "জমির শেয়ার মাত্র ১৭,৫০,০০০/- টাকা",
      point1Desc: "সাফ-কবলা সাব-রেজিস্ট্রি দলিলের মাধ্যমে শতভাগ নিরঙ্কুশ ও আনুপাতিক মালিকানা।",
      point2Title: "অগ্রাধিকারমূলক ফ্ল্যাট ও পার্কিং নির্বাচন",
      point2Desc: "প্রথম ৫ জন বুকিংদাতার জন্য পছন্দমতো ফ্লোর ও বেজমেন্ট কার পার্কিং বে নির্বাচনের সুবর্ণ সুযোগ!",
      point3Title: "কাজের অগ্রগতি অনুযায়ী সহজ কিস্তি",
      point3Desc: "নির্মাণ খরচ ২০,০০,০০০/- টাকা এককালীন নয়, কাজের অগ্রগতি অনুযায়ী ধাপে ধাপে পরিশোধযোগ্য।",
      callBtn: "০১৭৫২ ৫২২ ৩২২ কল দিন",
      whatsappBtn: "হোয়াটসঅ্যাপে চ্যাট",
      dismiss: "পরবর্তীতে বিস্তারিত দেখব"
    },
    footer: {
      companyName: "আন নূর প্রপার্টিজ",
      tagline: "Building Better Tomorrow",
      bio: "আন নূর প্রপার্টিজ একটি কল্যাণমুখী, সৎ, নীতিবান ও দ্বীনি মূল্যবোধসম্পন্ন আবাসন প্রতিষ্ঠান। ডেমরার দক্ষিণ সানারপাড়ে ড্রিম সিটি আবাসন প্রকল্পের মাধ্যমে আমরা এনে দিচ্ছি ১০০% নির্ভেজাল জমির মালিকানা, আধুনিক ভূমিকম্প সহনশীলতা ও সহজ কিস্তির সুযোগ।",
      quickLinks: "দ্রুত নেভিগেশন",
      legalNoticeTitle: "যাচাইকৃত জমির দলিল",
      legalNoticeText: "সি.এস ৩৩০, এস.এ ১৬৪, আর.এস ২৭ এবং সিটি জরিপে ৩২ নং জে.এল খতিয়ানভুক্ত জমি। নামজারি জোত নং ৮৮/৮৫, ৩০/৯০, ১২৩/১০২।",
      hotlines: "হটলাইন: ০১৭৫২ ৫২২ ৩২২ • ০১৭১৬ ৪৮৯ ১৫৬ • ০১৯২০ ৯৩১ ৫৩৯",
      copyright: "© ২০২৬ আন নূর প্রপার্টিজ। সর্বস্বত্ব সংরক্ষিত। ড্রিম সিটি আবাসন প্রকল্প।",
      address: "মারকাযুস সুন্নাহ [মাদ্রাসা] ঢাকা, মাতুয়াইল মেডিকেল বাস স্ট্যান্ডের উত্তর পাশে, ডেমরা, ঢাকা"
    }
  }
};

window.SITE_DATA = SITE_DATA;
