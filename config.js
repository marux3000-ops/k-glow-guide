/* ==========================================================================
   K-Glow Travel — Site Configuration
   --------------------------------------------------------------------------
   이 파일 하나만 수정하면 사이트 전체에 반영됩니다.
   (This is the single place to edit the site.)

   1) 브랜드 이름 변경      → siteName
   2) 제휴 링크 채우기      → affiliateLinks 안의 "YOUR_AFFILIATE_LINK"를
                              실제 제휴 URL로 교체 (상품 ID → 스토어 ID)
   3) 국가별 스토어 순서     → regions[].stores
   4) 상품 추가/수정         → products
   ========================================================================== */

window.KGG_CONFIG = {
  /* ---- 1. Brand -------------------------------------------------------- */
  siteName: "K-Glow Travel",
  siteTagline:
    "A curated edit of Korean skincare, matched to your skin and your region.",
  defaultRegion: "us",

  /* ---- Contact email (optional) --------------------------------------- *
   * 공개할 이메일 주소가 정해지면 아래 문자열에 넣으세요.
   * 비워두면 About > Contact 섹션에는 공식 YouTube 채널과 "coming soon" 문구만 표시됩니다.
   * -------------------------------------------------------------------- */
  contactEmail: "",

  /* ---- 2. Affiliate links --------------------------------------------- *
   * 실제 제휴 링크가 아직 없으면 값은 "YOUR_AFFILIATE_LINK" 그대로 두세요.
   * https:// 링크가 없는 상품은 깨진 버튼 대신 "Editorial Pick" 안내로 표시됩니다.
   * 실제 링크를 채우면 해당 버튼이 자동으로 바로 켜집니다.
   * 스토어 ID: amazon_us | yesstyle | oliveyoung_global | stylekorean
   * -------------------------------------------------------------------- */
  affiliatePlaceholder: "YOUR_AFFILIATE_LINK",

  affiliateLinks: {
    "cosrx-snail-96": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "skin1004-centella-ampoule": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "boj-relief-sun": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "anua-heartleaf-77": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "torriden-dive-in": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "boj-glow-deep": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "cosrx-good-morning": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "banila-clean-it-zero": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "etude-soonjung-2x": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    },
    "skin1004-hyalu-cica-sun": {
      amazon_us: "YOUR_AFFILIATE_LINK",
      yesstyle: "YOUR_AFFILIATE_LINK",
      oliveyoung_global: "YOUR_AFFILIATE_LINK",
      stylekorean: "YOUR_AFFILIATE_LINK"
    }
  },

  /* ---- 3. Stores & regional routing ----------------------------------- *
   * 미국(US)은 Olive Young Global 미국 배송 제외 → Amazon US / YesStyle만 표시.
   * 그 외 지역은 Olive Young Global / YesStyle / StyleKorean을 표시.
   * -------------------------------------------------------------------- */
  stores: {
    amazon_us: {
      name: "Amazon US",
      note: "Ships within the United States"
    },
    yesstyle: {
      name: "YesStyle",
      note: "International shipping"
    },
    oliveyoung_global: {
      name: "Olive Young Global",
      note: "Ships outside the United States"
    },
    stylekorean: {
      name: "StyleKorean",
      note: "International shipping"
    }
  },

  regions: [
    {
      id: "us",
      label: "United States",
      stores: ["amazon_us", "yesstyle"],
      notice:
        "Olive Young Global does not ship to U.S. addresses, so the United States edit focuses on Amazon US and YesStyle. Prices, shipping and duties are confirmed at each store's checkout."
    },
    {
      id: "eu",
      label: "Europe & UK",
      stores: ["oliveyoung_global", "yesstyle", "stylekorean"],
      notice:
        "Where a partner link is live, it opens Olive Young Global, YesStyle or StyleKorean. Prices, shipping and import duties for Europe & UK are confirmed at each store's checkout."
    },
    {
      id: "asia",
      label: "Asia & Global",
      stores: ["oliveyoung_global", "yesstyle", "stylekorean"],
      notice:
        "Where a partner link is live, it opens Olive Young Global, YesStyle or StyleKorean. Prices, shipping and duties for your destination are confirmed at each store's checkout."
    }
  ],

  /* 아마존 어소시에이트(Amazon Associates)에 가입하지 않았다면 아래 값을 ""로 비워 두세요.
     빈 문자열이면 푸터의 해당 문구가 자동으로 숨겨집니다.
     (아직 Amazon Associates 미가입이라 비워 둠 — 가입 후 링크를 켤 때 문구도 함께 채우세요.) */
  amazonAssociateDisclosure: "",

  /* ---- 4. Filters & product catalog ----------------------------------- *
   * tags      : 필터/퀴즈에 쓰이는 고민 카테고리 (filters와 철자 일치)
   * skinTypes : Dry | Oily | Combination | Sensitive
   * slot      : cleanse | treat | seal  (3-step 루틴 조합용)
   * palette   : sage | sky | honey | rose | mist | oat (카드 일러스트 색)
   * pack      : bottle | dropper | tube | pump | jar (카드 일러스트 모양)
   * -------------------------------------------------------------------- */
  filters: [
    "All",
    "Hydration",
    "Soothing",
    "Brightening",
    "Sun Care",
    "Cleansing",
    "Barrier Care"
  ],

  products: [
    {
      id: "cosrx-snail-96",
      brand: "COSRX",
      name: "Advanced Snail 96 Mucin Power Essence",
      category: "Essence",
      artLabel: "ESSENCE",
      tags: ["Hydration", "Barrier Care"],
      skinTypes: ["Dry", "Combination", "Sensitive"],
      ingredients: [
        "Snail Secretion Filtrate 96%",
        "Sodium Hyaluronate",
        "Panthenol",
        "Allantoin"
      ],
      blurb:
        "A bouncy, lightweight gel-essence built around 96% snail secretion filtrate, with sodium hyaluronate and panthenol to layer watery moisture and help skin feel comfortable.",
      bestFor: "Skin that feels tight or dehydrated even after toner",
      slot: "treat",
      pack: "bottle",
      palette: "sky"
    },
    {
      id: "skin1004-centella-ampoule",
      brand: "SKIN1004",
      name: "Madagascar Centella Ampoule",
      category: "Ampoule",
      artLabel: "AMPOULE",
      tags: ["Soothing", "Barrier Care"],
      skinTypes: ["Sensitive", "Dry", "Combination"],
      ingredients: ["Centella Asiatica Extract"],
      blurb:
        "A bare-bones, watery ampoule centred on centella asiatica extract from Madagascar — a simple calming layer for skin that turns red or stings easily.",
      bestFor: "Reactive skin that prefers a very short ingredient list",
      slot: "treat",
      pack: "dropper",
      palette: "sage"
    },
    {
      id: "boj-relief-sun",
      brand: "Beauty of Joseon",
      name: "Relief Sun : Rice + Probiotics (SPF50+ PA++++)",
      category: "Sunscreen",
      artLabel: "SPF 50+",
      tags: ["Sun Care", "Soothing"],
      skinTypes: ["Dry", "Sensitive", "Combination"],
      ingredients: [
        "Rice Extract",
        "Probiotics (Lactobacillus Ferment)",
        "Niacinamide",
        "Panthenol"
      ],
      blurb:
        "A creamy, lotion-like daily sunscreen rated SPF50+ PA++++, with rice extract, probiotics, niacinamide and panthenol. It spreads like a moisturizer rather than a thick sun cream.",
      bestFor: "Dry or sensitive skin looking for a comfortable daily SPF",
      slot: "seal",
      pack: "tube",
      palette: "honey"
    },
    {
      id: "anua-heartleaf-77",
      brand: "Anua",
      name: "Heartleaf 77% Soothing Toner",
      category: "Toner",
      artLabel: "TONER",
      tags: ["Soothing"],
      skinTypes: ["Sensitive", "Oily", "Combination"],
      ingredients: [
        "Heartleaf (Houttuynia Cordata) Extract 77%",
        "Panthenol",
        "Centella Asiatica Extract"
      ],
      blurb:
        "A watery everyday toner built on 77% heartleaf extract, with panthenol and centella. A light first layer for skin that gets flushed or easily irritated.",
      bestFor: "Oily, combination or sensitive skin that flares up easily",
      slot: "treat",
      pack: "bottle",
      palette: "sage"
    },
    {
      id: "torriden-dive-in",
      brand: "Torriden",
      name: "DIVE-IN Low Molecular Hyaluronic Acid Serum",
      category: "Serum",
      artLabel: "SERUM",
      tags: ["Hydration"],
      skinTypes: ["Dry", "Combination", "Sensitive"],
      ingredients: [
        "Low-Molecular Hyaluronic Acid",
        "Panthenol",
        "Allantoin"
      ],
      blurb:
        "A clear, watery serum that uses hyaluronic acid in several molecular sizes, plus panthenol and allantoin — a simple drink of moisture that layers well under sunscreen.",
      bestFor: "Dehydrated skin that wants a lightweight hydrating serum",
      slot: "treat",
      pack: "dropper",
      palette: "sky"
    },
    {
      id: "boj-glow-deep",
      brand: "Beauty of Joseon",
      name: "Glow Deep Serum : Rice + Alpha-Arbutin",
      category: "Serum",
      artLabel: "SERUM",
      tags: ["Brightening", "Hydration"],
      skinTypes: ["Dry", "Combination", "Sensitive"],
      ingredients: ["Rice Extract", "Alpha-Arbutin"],
      blurb:
        "A light, silky serum combining rice extract with alpha-arbutin — a gentle brightening pick for skin that looks dull or uneven in tone.",
      bestFor: "Dull-looking skin working on a more even tone",
      slot: "treat",
      pack: "dropper",
      palette: "oat"
    },
    {
      id: "cosrx-good-morning",
      brand: "COSRX",
      name: "Low pH Good Morning Gel Cleanser",
      category: "Cleanser",
      artLabel: "CLEANSER",
      tags: ["Cleansing"],
      skinTypes: ["Oily", "Combination"],
      ingredients: [
        "Tea Tree Leaf Oil",
        "Betaine Salicylate (BHA)",
        "Allantoin"
      ],
      blurb:
        "A gentle low-pH gel cleanser with tea tree leaf oil and betaine salicylate, a mild BHA. It cleans without the squeaky, stripped feeling — a good morning wash for oilier skin.",
      bestFor: "Oily or combination skin that gets congested by midday",
      slot: "cleanse",
      pack: "pump",
      palette: "mist"
    },
    {
      id: "banila-clean-it-zero",
      brand: "Banila Co",
      name: "Clean It Zero Cleansing Balm Original",
      category: "Cleansing balm",
      artLabel: "BALM",
      tags: ["Cleansing", "Barrier Care"],
      skinTypes: ["Dry", "Sensitive", "Combination"],
      ingredients: ["Papaya Extract", "Acerola", "Vitamin E"],
      blurb:
        "A sherbet balm that melts into an oil to break down sunscreen and makeup, then rinses away without a tight after-feel. A comfortable first cleanse for drier or sensitive skin.",
      bestFor: "Dry or sensitive skin removing makeup and sunscreen",
      slot: "cleanse",
      pack: "jar",
      palette: "rose"
    },
    {
      id: "etude-soonjung-2x",
      brand: "Etude",
      name: "SoonJung 2x Barrier Intensive Cream",
      category: "Moisturizer",
      artLabel: "CREAM",
      tags: ["Barrier Care", "Soothing"],
      skinTypes: ["Dry", "Sensitive"],
      ingredients: [
        "Panthenol",
        "Madecassoside",
        "Sunflower Seed Oil"
      ],
      blurb:
        "A plain, cushiony cream with panthenol, madecassoside and sunflower seed oil. Built for skin that feels tight, stinging or easily stressed, with no fragrance or fuss.",
      bestFor: "Dry or sensitive skin with a stressed moisture barrier",
      slot: "seal",
      pack: "jar",
      palette: "rose"
    },
    {
      id: "skin1004-hyalu-cica-sun",
      brand: "SKIN1004",
      name: "Hyalu-CICA Water-Fit Sun Serum (SPF50+ PA++++)",
      category: "Sun serum",
      artLabel: "SPF 50+",
      tags: ["Sun Care", "Hydration"],
      skinTypes: ["Oily", "Combination", "Dry", "Sensitive"],
      ingredients: ["Hyaluronic Acid", "Centella Asiatica Extract"],
      blurb:
        "A watery, serum-format sunscreen rated SPF50+ PA++++, pairing hyaluronic acid with centella. Light enough for oily or combination skin that dislikes the feel of traditional sunscreen.",
      bestFor: "Oily or combination skin that wants an invisible daily SPF",
      slot: "seal",
      pack: "pump",
      palette: "honey"
    }
  ],

  /* ---- 5. Korea Trip Essentials --------------------------------------- *
   * 여행·eSIM 파트너 링크 (Travelpayouts 추적 링크, 파트너 ID 829623).
   * - Klook: 서울 호텔 / 서울 뷰티·스파 (영문 페이지)
   * - Yesim: 한국 eSIM
   * 링크를 바꿀 때는 각 카드의 url 값만 교체하면 됩니다.
   * -------------------------------------------------------------------- */
  tripEssentials: {
    disclosure:
      "Affiliate disclosure: Some links in this section may earn us a small commission at no extra cost to you.",
    cards: [
      {
        id: "seoul-stays",
        num: "01",
        partner: "Klook",
        tag: "Seoul Hotels & Stays",
        title: "Curated Seoul Stays",
        copy:
          "Stay steps away from Myeongdong, Seongsu, and Gangnam beauty flagships. Compare real availability and guest reviews in English.",
        cta: "Explore Seoul Stays →",
        url: "https://klook.tpx.gr/DFDKtD1z"
      },
      {
        id: "k-spa-experiences",
        num: "02",
        partner: "Klook",
        tag: "K-Spa & Experiences",
        title: "K-Spa & Experiences",
        copy:
          "Book Korean scalp therapy, private beauty tours, and authentic jjimjilbang day passes with instant mobile confirmation.",
        cta: "Browse Experiences →",
        url: "https://klook.tpx.gr/docHFBUo"
      },
      {
        id: "korea-esim",
        num: "03",
        partner: "Yesim",
        tag: "Travel eSIM",
        title: "Instant Korea Data eSIM",
        copy:
          "Activate before you land — navigate Seoul maps, translations, and cafe lines with zero physical SIM swap.",
        cta: "Get Your eSIM →",
        url: "https://yesim.tpx.gr/xkX7JonT"
      }
    ]
  }
};
