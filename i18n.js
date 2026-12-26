/* ==========================================================================
   K-Glow Travel — Language dictionary (English / 日本語)
   --------------------------------------------------------------------------
   Loaded before app.js.

   Static markup picks strings by key with:
     data-i18n="key"             → textContent
     data-i18n-html="key"        → innerHTML ({{site}} is replaced with site name)
     data-i18n-placeholder="key" → placeholder attribute
     data-i18n-aria-label="key"  → aria-label attribute
     data-i18n-alt="key"         → alt attribute
   Dynamic content (product cards, routine, trip cards, counters) reads the
   same tables through app.js.

   To add another language, copy the `ja` block, translate, and add a button
   with data-lang-btn="<code>" in index.html.
   ========================================================================== */

window.KGG_I18N = {
  /* ====================================================================== EN */
  en: {
    meta: {
      title: "K-Glow Travel — Curated K-Beauty & Korea Travel",
      description:
        "A curated edit of Korean skincare staples, filtered by skin concern and linked to the partner stores that ship to your region. Honest ingredient notes, no invented prices or reviews.",
      ogTitle: "K-Glow Travel — Curated K-Beauty & Korea Travel",
      ogDescription:
        "Find your glow, wherever you are. Ten K-beauty staples matched to your skin and your region."
    },

    ui: {
      "skip": "Skip to content",
      "disclosure.aria": "Affiliate disclosure",
      "disclosure.top":
        "Affiliate Disclosure: As an affiliate, we earn a commission from qualifying purchases made through links on this site at no extra cost to you.",
      "brand.sub": "K-beauty, curated",
      "brand.homeAria": "K-Glow Travel home",
      "nav.primaryAria": "Primary",
      "nav.edit": "The edit",
      "nav.routine": "Routine builder",
      "nav.trip": "Trip essentials",
      "nav.curate": "How we curate",
      "nav.faq": "FAQ",
      "region.label": "Shopping from",
      "lang.aria": "Language",

      "hero.eyebrow": "K-beauty, curated for real routines",
      "hero.title1": "Find your glow,",
      "hero.title2": "wherever you are.",
      "hero.lede":
        "A tight edit of Korean skincare staples — matched to your skin's needs, with honest ingredient notes and live partner links where they're available for your region. No invented prices. No made-up reviews. Just formulas, explained plainly.",
      "hero.cta1": "Explore the edit",
      "hero.cta2": "Build a 3-step routine",
      "hero.pointsAria": "What to expect",
      "hero.point1": " curated picks",
      "hero.point2": "Region-aware shopping guide",
      "hero.point3": "Ingredient-first notes",
      "hero.imgAlt":
        "A frosted glass serum dropper bottle and an amber ampoule resting on dark slate and midnight silk above still water, lit by moonlight and a thin veil of mist",
      "hero.floatTitle": "Ingredient-first edit",
      "hero.floatDesc": "No fake reviews · No invented prices",
      "hero.stamp": "CURATED K-BEAUTY · REGION-AWARE LINKS ·",

      "edit.eyebrow": "01 — The Edit",
      "edit.title": "Ten staples, one balanced shelf.",
      "edit.lede":
        "Every pick earns its place on formula and texture, not on who pays the highest commission. Ingredient highlights are listed as the brands describe them — always check the full ingredient list on the product page, especially if you have allergies.",
      "edit.filtersAria": "Filter picks by skin concern",
      "edit.searchPlaceholder": "Search product, brand, skin type or ingredient…",
      "edit.emptyTitle": "No picks match those filters.",
      "edit.emptyBody": "Try a different concern, or clear your search and start again.",
      "edit.emptyBtn": "Clear filters",

      "routine.eyebrow": "02 — Routine Builder",
      "routine.title": "Three steps, picked for your skin.",
      "routine.lede":
        "Answer two quick questions and we'll match a simple cleanse–treat–seal routine from the edit above. It's a starting point, not a prescription — patch-test new products and introduce them one at a time.",
      "routine.q1": "How does your skin usually feel?",
      "routine.q1Aria": "Question 1: your skin type",
      "routine.q2": "What would you like to focus on?",
      "routine.q2Aria": "Question 2: your main skin concern",
      "routine.skin.Dry.t": "Dry",
      "routine.skin.Dry.d": "Tight, flaky or rough after washing",
      "routine.skin.Oily.t": "Oily",
      "routine.skin.Oily.d": "Shiny by midday, visible pores",
      "routine.skin.Combination.t": "Combination",
      "routine.skin.Combination.d": "Oily T-zone, drier cheeks",
      "routine.skin.Sensitive.t": "Sensitive",
      "routine.skin.Sensitive.d": "Easily red, stinging or reactive",
      "routine.concern.Hydration.t": "Hydration",
      "routine.concern.Hydration.d": "Plump, dewy moisture",
      "routine.concern.Soothing.t": "Soothing",
      "routine.concern.Soothing.d": "Calm redness and irritation",
      "routine.concern.Brightening.t": "Brightening",
      "routine.concern.Brightening.d": "More even-looking tone",
      "routine.concern.Barrier Care.t": "Barrier Care",
      "routine.concern.Barrier Care.d": "Stronger, less stressed skin",
      "routine.concern.Sun Care.t": "Sun Care",
      "routine.concern.Sun Care.d": "Daily SPF that feels good",
      "routine.reset": "Reset answers",
      "routine.placeholderTitle": "Your 3-step routine will appear here",
      "routine.placeholderBody":
        "Pick your skin type and main focus on the left. We'll choose a cleanser, a treatment and a final step that fits you — and your selected region's stores.",
      "routine.missingSkin": "Pick your skin type to get started.",
      "routine.missingConcern": "Now choose what you'd like to focus on.",
      "routine.oneMore": "One more question",
      "routine.kicker": "Your match",
      "routine.titleResult": "The 3-step routine for {skin} skin",
      "routine.tagSkin": "{skin} skin",
      "routine.tagFocus": "{concern} focus",
      "routine.whyFocus":
        "Chosen for your {concern} focus and {skin} skin — built around {ingredients}.",
      "routine.whyPlain": "Fits {skin} skin — built around {ingredients}.",
      "routine.tipSun":
        "Tip: reapply SPF every two hours in direct sun, and patch-test any new product first.",
      "routine.tipOily":
        "Tip: this routine finishes with a lightweight sun serum. In the evening, swap step 3 for a light moisturizer if your skin feels tight.",
      "routine.tipDefault":
        "Tip: in the morning, follow step 3 with a broad-spectrum sunscreen. Patch-test new products first.",
      "routine.howLabel": "How we matched:",
      "routine.howBody":
        "we scored each pick for your focus ({concern}) and then your skin type ({skin}).",
      "step.1": "Step 1 · Cleanse",
      "step.2": "Step 2 · Treat",
      "step.3seal": "Step 3 · Seal",
      "step.3protect": "Step 3 · Protect",

      "trip.eyebrow": "Korea Trip Essentials",
      "trip.title": "Korea Travel Picks",
      "trip.lede":
        "Beyond the sheet masks — browse stays, spa rituals, day tours and data across Seoul, Busan, Jeju and Gangneung. Filter by category and city, or search for what you need.",
      "trip.tabsAria": "Filter travel picks by category",
      "trip.regionsAria": "Filter travel picks by region",
      "trip.searchPlaceholder": "Search stays, tours, cities or eSIM…",
      "trip.count": "Showing {a} of {b} picks",
      "trip.showMore": "Show more",
      "trip.remaining": "{n} more",
      "trip.emptyTitle": "No travel picks match those filters.",
      "trip.emptyBody": "Try a different category, region or search term.",
      "trip.emptyBtn": "Clear filters",
      "trip.featured": "Featured",
      "trip.adTitle": "Affiliate link — we may earn a commission",
      "trip.category.all": "All",
      "trip.category.stays": "Stays",
      "trip.category.spa": "Spa & Beauty",
      "trip.category.tours": "Tours & Transit",
      "trip.category.esim": "eSIM",
      "trip.region.all": "All Korea",
      "trip.region.seoul": "Seoul",
      "trip.region.busan": "Busan",
      "trip.region.jeju": "Jeju",
      "trip.region.gangneung": "Gangneung",

      "curate.eyebrow": "03 — How We Curate",
      "curate.title": "Honest by default.",
      "curate.c1t": "Formulas first",
      "curate.c1p":
        "Picks are chosen for their ingredient lists and textures — the formulas people actually repurchase. Every card lists the ingredients a formula is known for, without turning them into medical promises.",
      "curate.c2t": "No invented numbers",
      "curate.c2p":
        "We don't quote live prices, star ratings or reviews we didn't experience. Prices, sizes and stock change too quickly to keep honest, so we don't list them. When a partner link is live, its button opens the store page where you can check today's details — and a pick with no live link yet simply carries no button, never a placeholder.",
      "curate.c3t": "Region-aware links",
      "curate.c3p":
        "Where you shop changes which stores can help. Outside the U.S. our partner links cover Olive Young Global, YesStyle and StyleKorean; for the U.S. we focus on Amazon US and YesStyle, because Olive Young Global does not ship to U.S. addresses.",
      "curate.note":
        '<strong>A note on ingredients:</strong> highlights reflect how each formula is commonly described by its brand and retailers. They are not medical claims, and formulas can be reformulated — check the full ingredient list and patch-test before use. Some links on this site are affiliate links; see the <a href="#disclosure">affiliate disclosure</a>.',

      "faq.eyebrow": "04 — FAQ",
      "faq.title": "Good questions, straight answers.",
      "faq.q1": "Can I buy directly from {{site}}?",
      "faq.a1":
        "No. We don't hold stock or process orders. Every store button takes you to a partner store that handles checkout, shipping, returns and customer service.",
      "faq.q2": "Why do U.S. visitors see different stores?",
      "faq.a2":
        'Olive Young Global does not ship to U.S. addresses, so when "United States" is selected the site focuses on Amazon US and YesStyle. Choose another region in the header and the available stores switch to Olive Young Global, YesStyle and StyleKorean.',
      "faq.q3": "Do you show live prices?",
      "faq.a3":
        'No. Prices, discounts and stock change too fast to keep accurate on a curated page, so we don\'t quote them. A live "Check price" button opens the store page showing the current price and availability. A pick marked <span class="inline-ed">Editorial Pick</span> has no partner link yet, so we show no button rather than a broken one — look for the product at an authorized retailer.',
      "faq.q4": "How are the products chosen?",
      "faq.a4":
        'It\'s a small edit of widely used Korean formulas across cleansers, toners, essences, serums, creams and sunscreens. We match by key ingredients and skin type. Nothing is ranked by commission — the order of the edit is fixed, and a pick carries an <span class="inline-ad">#ad</span> label only while an affiliate link is active. Picks without a link are marked <span class="inline-ed">Editorial Pick</span>.',
      "faq.q5": "Are the store links affiliate links?",
      "faq.a5":
        'Some are. When a store button carries an <span class="inline-ad">#ad</span> label — and on the Korea Travel Picks cards — we may earn a commission from qualifying purchases at no extra cost to you. Picks marked <span class="inline-ed">Editorial Pick</span> have no affiliate link attached.',
      "faq.q6": "Is a routine builder enough for my skin concerns?",
      "faq.a6":
        "It's a simple starting point built from the ten products on this page. If you have a persistent skin condition, allergies or you're using prescription treatment, ask a dermatologist or pharmacist before adding new products.",

      "footer.backTop": "Back to top",
      "footer.tagline":
        "A small, honest edit of Korean skincare — matched to your skin and the stores that ship where you live.",
      "footer.disclosure":
        "Affiliate Disclosure: As an affiliate, we earn a commission from qualifying purchases made through links on this site at no extra cost to you.",
      "footer.explore": "Explore",
      "footer.goodToKnow": "Good to know",
      "footer.k1": "We don't quote live prices or invent reviews.",
      "footer.k2": "Orders, shipping & returns are handled by each partner store.",
      "footer.k3":
        'Contains affiliate links · <span class="inline-ad inline-ad-light">#ad</span>',
      "footer.copyrightTail": ". All rights reserved.",
      "footer.madeFor": "Made for curious skin, everywhere.",

      /* dynamic strings rendered by app.js */
      "count.all": "Showing all {n} picks",
      "count.none": "No picks found",
      "count.filtered": "Showing {a} of {b} picks · {scope}",
      "count.scopeAll": "all concerns",
      "region.prefix": "<strong>Shopping from {label}.</strong> ",
      "card.bestFor": "Best for:",
      "card.keyIngredients": "Key ingredients",
      "card.skinTypes": "Skin types",
      "card.shopAt": "Shop at",
      "card.adTag": "#ad · affiliate link",
      "card.priceNoteLive": "Current price, sizes and stock are confirmed on the store page.",
      "card.priceNoteUnlinked": "No affiliate link is attached to this pick yet.",
      "card.adTitle": "Affiliate links — we may earn a commission",
      "editorial.title": "Editorial Pick",
      "editorial.sub": "Partner link coming soon · Find at authorized retailers",
      "store.checkPrice": "Check price",
      "store.aria": "{store} — check current price for {product} (opens in a new tab)"
    },

    filterLabels: {
      All: "All",
      Hydration: "Hydration",
      Soothing: "Soothing",
      Brightening: "Brightening",
      "Sun Care": "Sun Care",
      Cleansing: "Cleansing",
      "Barrier Care": "Barrier Care"
    },

    skinLabels: {
      Dry: "Dry",
      Oily: "Oily",
      Combination: "Combination",
      Sensitive: "Sensitive"
    },
    skinInline: {
      Dry: "dry",
      Oily: "oily",
      Combination: "combination",
      Sensitive: "sensitive"
    },
    concernLabels: {
      Hydration: "Hydration",
      Soothing: "Soothing",
      Brightening: "Brightening",
      "Barrier Care": "Barrier Care",
      "Sun Care": "Sun Care"
    },
    concernInline: {
      Hydration: "hydration",
      Soothing: "soothing",
      Brightening: "brightening",
      "Barrier Care": "barrier care",
      "Sun Care": "sun care"
    },

    regions: {
      us: {
        label: "United States",
        notice:
          "Olive Young Global does not ship to U.S. addresses, so the United States edit focuses on Amazon US and YesStyle. Prices, shipping and duties are confirmed at each store's checkout."
      },
      eu: {
        label: "Europe & UK",
        notice:
          "Where a partner link is live, it opens Olive Young Global, YesStyle or StyleKorean. Prices, shipping and import duties for Europe & UK are confirmed at each store's checkout."
      },
      asia: {
        label: "Asia & Global",
        notice:
          "Where a partner link is live, it opens Olive Young Global, YesStyle or StyleKorean. Prices, shipping and duties for your destination are confirmed at each store's checkout."
      }
    },

    stores: {
      amazon_us: { note: "Ships within the United States" },
      yesstyle: { note: "International shipping" },
      oliveyoung_global: { note: "Ships outside the United States" },
      stylekorean: { note: "International shipping" }
    },

    products: {
      "cosrx-snail-96": {
        category: "Essence",
        artLabel: "ESSENCE",
        ingredients: ["Snail Secretion Filtrate 96%", "Sodium Hyaluronate", "Panthenol", "Allantoin"],
        blurb:
          "A bouncy, lightweight gel-essence built around 96% snail secretion filtrate, with sodium hyaluronate and panthenol to layer watery moisture and help skin feel comfortable.",
        bestFor: "Skin that feels tight or dehydrated even after toner"
      },
      "skin1004-centella-ampoule": {
        category: "Ampoule",
        artLabel: "AMPOULE",
        ingredients: ["Centella Asiatica Extract"],
        blurb:
          "A bare-bones, watery ampoule centred on centella asiatica extract from Madagascar — a simple calming layer for skin that turns red or stings easily.",
        bestFor: "Reactive skin that prefers a very short ingredient list"
      },
      "boj-relief-sun": {
        category: "Sunscreen",
        artLabel: "SPF 50+",
        ingredients: ["Rice Extract", "Probiotics (Lactobacillus Ferment)", "Niacinamide", "Panthenol"],
        blurb:
          "A creamy, lotion-like daily sunscreen rated SPF50+ PA++++, with rice extract, probiotics, niacinamide and panthenol. It spreads like a moisturizer rather than a thick sun cream.",
        bestFor: "Dry or sensitive skin looking for a comfortable daily SPF"
      },
      "anua-heartleaf-77": {
        category: "Toner",
        artLabel: "TONER",
        ingredients: ["Heartleaf (Houttuynia Cordata) Extract 77%", "Panthenol", "Centella Asiatica Extract"],
        blurb:
          "A watery everyday toner built on 77% heartleaf extract, with panthenol and centella. A light first layer for skin that gets flushed or easily irritated.",
        bestFor: "Oily, combination or sensitive skin that flares up easily"
      },
      "torriden-dive-in": {
        category: "Serum",
        artLabel: "SERUM",
        ingredients: ["Low-Molecular Hyaluronic Acid", "Panthenol", "Allantoin"],
        blurb:
          "A clear, watery serum that uses hyaluronic acid in several molecular sizes, plus panthenol and allantoin — a simple drink of moisture that layers well under sunscreen.",
        bestFor: "Dehydrated skin that wants a lightweight hydrating serum"
      },
      "boj-glow-deep": {
        category: "Serum",
        artLabel: "SERUM",
        ingredients: ["Rice Extract", "Alpha-Arbutin"],
        blurb:
          "A light, silky serum combining rice extract with alpha-arbutin — a gentle brightening pick for skin that looks dull or uneven in tone.",
        bestFor: "Dull-looking skin working on a more even tone"
      },
      "cosrx-good-morning": {
        category: "Cleanser",
        artLabel: "CLEANSER",
        ingredients: ["Tea Tree Leaf Oil", "Betaine Salicylate (BHA)", "Allantoin"],
        blurb:
          "A gentle low-pH gel cleanser with tea tree leaf oil and betaine salicylate, a mild BHA. It cleans without the squeaky, stripped feeling — a good morning wash for oilier skin.",
        bestFor: "Oily or combination skin that gets congested by midday"
      },
      "banila-clean-it-zero": {
        category: "Cleansing balm",
        artLabel: "BALM",
        ingredients: ["Papaya Extract", "Acerola", "Vitamin E"],
        blurb:
          "A sherbet balm that melts into an oil to break down sunscreen and makeup, then rinses away without a tight after-feel. A comfortable first cleanse for drier or sensitive skin.",
        bestFor: "Dry or sensitive skin removing makeup and sunscreen"
      },
      "etude-soonjung-2x": {
        category: "Moisturizer",
        artLabel: "CREAM",
        ingredients: ["Panthenol", "Madecassoside", "Sunflower Seed Oil"],
        blurb:
          "A plain, cushiony cream with panthenol, madecassoside and sunflower seed oil. Built for skin that feels tight, stinging or easily stressed, with no fragrance or fuss.",
        bestFor: "Dry or sensitive skin with a stressed moisture barrier"
      },
      "skin1004-hyalu-cica-sun": {
        category: "Sun serum",
        artLabel: "SPF 50+",
        ingredients: ["Hyaluronic Acid", "Centella Asiatica Extract"],
        blurb:
          "A watery, serum-format sunscreen rated SPF50+ PA++++, pairing hyaluronic acid with centella. Light enough for oily or combination skin that dislikes the feel of traditional sunscreen.",
        bestFor: "Oily or combination skin that wants an invisible daily SPF"
      }
    },

    trip: {
      /* Card items now live in data/travel-items.js (EN/JA fields on each item). */
      disclosure:
        "Affiliate disclosure: Some links in this section may earn us a small commission at no extra cost to you."
    }
  },

  /* ====================================================================== JA */
  ja: {
    meta: {
      title: "K-Glow Travel — 韓国コスメ厳選ガイド＆韓国旅行",
      description:
        "肌悩みで絞り込める韓国スキンケアの定番を厳選し、お住まいの地域へ発送できる提携ストアへリンク。成分に正直なメモつきで、でたらめな価格や口コミは載せません。",
      ogTitle: "K-Glow Travel — 韓国コスメ厳選ガイド＆韓国旅行",
      ogDescription:
        "自分らしいつや肌を、どこにいても。肌質と地域に合わせた韓国コスメの定番10品。"
    },

    ui: {
      "skip": "本文へスキップ",
      "disclosure.aria": "アフィリエイト開示",
      "disclosure.top":
        "アフィリエイト開示：当サイトはアフィリエイトとして、サイト内のリンク経由で対象の購入が行われた場合、お客様の追加負担なしで報酬を受け取ることがあります。",
      "brand.sub": "韓国コスメを厳選",
      "brand.homeAria": "K-Glow Travel ホーム",
      "nav.primaryAria": "メインメニュー",
      "nav.edit": "厳選商品",
      "nav.routine": "ルーティン診断",
      "nav.trip": "韓国旅行の準備",
      "nav.curate": "厳選のこだわり",
      "nav.faq": "よくある質問",
      "region.label": "お届け地域",
      "lang.aria": "言語",

      "hero.eyebrow": "毎日のスキンケアのために厳選した韓国コスメ",
      "hero.title1": "自分らしいつや肌を、",
      "hero.title2": "どこにいても。",
      "hero.lede":
        "韓国スキンケアの定番だけをすっきり厳選。肌の悩みに合わせて選び、成分の特徴は正直に解説しています。お住まいの地域で利用できる提携ストアのリンクは、そのままチェックできます。でたらめな価格も、作り話の口コミもありません。処方の特徴を、わかりやすく。",
      "hero.cta1": "厳選商品を見る",
      "hero.cta2": "3ステップのルーティンを作る",
      "hero.pointsAria": "このサイトでできること",
      "hero.point1": "点の厳選ピック",
      "hero.point2": "お住まいの地域に合わせたストア案内",
      "hero.point3": "成分を大切にした解説",
      "hero.imgAlt":
        "暗いスレートと真夜中のシルクの上、静かな水面に置かれたすりガラスの美容液スポイト瓶と琥珀色のアンプル。月明かりと薄い霧に照らされている",
      "hero.floatTitle": "成分重視のセレクト",
      "hero.floatDesc": "偽の口コミなし・でたらめな価格なし",
      "hero.stamp": "厳選Kビューティー・地域別リンク・",

      "edit.eyebrow": "01 — 厳選セレクト",
      "edit.title": "定番10品で、バランスのいい棚を。",
      "edit.lede":
        "どの商品も、処方とテクスチャーで選んだもの。報酬の高さで並べることはしません。主な成分は各ブランドの説明をもとに記載しています。アレルギーがある方は、必ず商品ページで全成分をご確認ください。",
      "edit.filtersAria": "肌悩みで絞り込む",
      "edit.searchPlaceholder": "商品名・ブランド・肌質・成分で検索…",
      "edit.emptyTitle": "条件に合う商品が見つかりませんでした。",
      "edit.emptyBody": "別の悩みで絞り込むか、検索をクリアしてお試しください。",
      "edit.emptyBtn": "絞り込みをクリア",

      "routine.eyebrow": "02 — ルーティン診断",
      "routine.title": "あなたの肌に合わせた、3ステップ。",
      "routine.lede":
        "2つの質問に答えるだけで、上のセレクトから「洗う→整える→守る」のシンプルな3ステップを提案します。あくまで出発点であり、処方ではありません。新しい商品はパッチテストをし、1つずつ試してください。",
      "routine.q1": "普段、お肌はどんな感じですか？",
      "routine.q1Aria": "質問1：あなたの肌質",
      "routine.q2": "どんな悩みをケアしたいですか？",
      "routine.q2Aria": "質問2：気になる肌悩み",
      "routine.skin.Dry.t": "乾燥肌",
      "routine.skin.Dry.d": "洗顔後つっぱる・粉をふく・ざらつく",
      "routine.skin.Oily.t": "脂性肌",
      "routine.skin.Oily.d": "昼にはテカる・毛穴が目立つ",
      "routine.skin.Combination.t": "混合肌",
      "routine.skin.Combination.d": "Tゾーンは脂っぽく、頬は乾燥しがち",
      "routine.skin.Sensitive.t": "敏感肌",
      "routine.skin.Sensitive.d": "赤くなりやすい・ピリつく・ゆらぎやすい",
      "routine.concern.Hydration.t": "保湿",
      "routine.concern.Hydration.d": "もっちり、うるおいに満ちた肌へ",
      "routine.concern.Soothing.t": "鎮静",
      "routine.concern.Soothing.d": "赤みや刺激を穏やかにケア",
      "routine.concern.Brightening.t": "透明感",
      "routine.concern.Brightening.d": "明るく、ムラのない印象へ",
      "routine.concern.Barrier Care.t": "バリアケア",
      "routine.concern.Barrier Care.d": "ゆらぎに負けない、丈夫な肌へ",
      "routine.concern.Sun Care.t": "紫外線対策",
      "routine.concern.Sun Care.d": "使い心地のいい毎日の日焼け止め",
      "routine.reset": "回答をリセット",
      "routine.placeholderTitle": "あなたの3ステップがここに表示されます",
      "routine.placeholderBody":
        "左で肌質と気になる悩みを選んでください。あなたと、選択中の地域のストアに合ったクレンザー・美容液・最後のステップを選びます。",
      "routine.missingSkin": "まずは肌質を選んでください。",
      "routine.missingConcern": "次に、気になる悩みを選んでください。",
      "routine.oneMore": "あと1つ質問です",
      "routine.kicker": "あなたへのおすすめ",
      "routine.titleResult": "{skin}のための3ステップルーティン",
      "routine.tagSkin": "{skin}",
      "routine.tagFocus": "{concern}重視",
      "routine.whyFocus":
        "「{concern}」のケアと{skin}に合わせて選びました。主な成分は{ingredients}。",
      "routine.whyPlain": "{skin}に合うアイテム。主な成分は{ingredients}。",
      "routine.tipSun":
        "ポイント：直射日光の下では2時間ごとに塗り直し、新しい商品は必ずパッチテストしてから使ってください。",
      "routine.tipOily":
        "ポイント：このルーティンは軽い日焼け止めセラムで仕上げます。夜はステップ3を軽めの保湿クリームに替えても。肌がつっぱる場合は、しっとりした保湿を足してください。",
      "routine.tipDefault":
        "ポイント：朝はステップ3のあとに日焼け止めを使ってください。新しい商品はまずパッチテストを。",
      "routine.howLabel": "選び方：",
      "routine.howBody": "あなたの悩み（{concern}）と肌質（{skin}）に合うかを見て、各商品を選びました。",
      "step.1": "STEP 1 · 洗う",
      "step.2": "STEP 2 · 整える",
      "step.3seal": "STEP 3 · 守る",
      "step.3protect": "STEP 3 · 日焼け止め",

      "trip.eyebrow": "韓国旅行の準備",
      "trip.title": "韓国トラベル・ピック",
      "trip.lede":
        "シートマスクだけで終わらせない。ソウル・釜山・済州・江陵のホテル、スパ、日帰りツアー、eSIMまで。カテゴリや地域で絞り込み、キーワードで検索できます。",
      "trip.tabsAria": "カテゴリで絞り込む",
      "trip.regionsAria": "地域で絞り込む",
      "trip.searchPlaceholder": "ホテル・ツアー・都市・eSIMを検索…",
      "trip.count": "{b}件中{a}件を表示",
      "trip.showMore": "もっと見る",
      "trip.remaining": "残り{n}件",
      "trip.emptyTitle": "条件に合う旅行ピックがありません。",
      "trip.emptyBody": "カテゴリ・地域・検索語を変えてみてください。",
      "trip.emptyBtn": "絞り込みを解除",
      "trip.featured": "注目",
      "trip.adTitle": "アフィリエイトリンク — 購入により報酬を受け取ることがあります",
      "trip.category.all": "すべて",
      "trip.category.stays": "ホテル・宿",
      "trip.category.spa": "スパ・美容",
      "trip.category.tours": "ツアー・交通",
      "trip.category.esim": "eSIM",
      "trip.region.all": "韓国全土",
      "trip.region.seoul": "ソウル",
      "trip.region.busan": "釜山",
      "trip.region.jeju": "済州",
      "trip.region.gangneung": "江陵",

      "curate.eyebrow": "03 — 厳選のこだわり",
      "curate.title": "まず、正直であること。",
      "curate.c1t": "処方を第一に",
      "curate.c1p":
        "成分とテクスチャーで選んでいます。実際にリピートされている処方だけを。各カードには、その処方が知られる主な成分を記載していますが、医療的な効果を約束するものではありません。",
      "curate.c2t": "数字をつくらない",
      "curate.c2p":
        "実際の価格や星評価、体験していない口コミは載せません。価格・容量・在庫は変わるのが速く、正直に保てないので記載していません。提携リンクが有効な商品は、ボタンからストアページが開き、最新の情報を確認できます。リンクがまだない商品にはボタンを置かず、代わりの飾りも表示しません。",
      "curate.c3t": "地域に合わせたリンク",
      "curate.c3p":
        "お住まいの地域によって、利用できるストアは変わります。アメリカ以外では Olive Young Global・YesStyle・StyleKorean をご案内し、アメリカでは Amazon US と YesStyle を中心にご案内しています（Olive Young Global はアメリカ国内へ発送しないため）。",
      "curate.note":
        '<strong>成分についての注意：</strong>主な成分は、各ブランドや販売店による一般的な説明をもとにしています。医療的な効能をうたうものではありません。処方が変更されることもあるため、使用前に全成分を確認し、パッチテストを行ってください。当サイトにはアフィリエイトリンクが含まれます。詳しくは<a href="#disclosure">アフィリエイト開示</a>をご覧ください。',

      "faq.eyebrow": "04 — よくある質問",
      "faq.title": "よくある疑問に、まっすぐお答えします。",
      "faq.q1": "{{site}} で直接購入できますか？",
      "faq.a1":
        "いいえ。当サイトでは在庫の保管や注文の受付は行っていません。各ストアのボタンは提携ストアのページを開き、決済・配送・返品・カスタマーサービスはすべて提携ストアが対応します。",
      "faq.q2": "アメリカからの訪問者で表示されるストアが違うのはなぜですか？",
      "faq.a2":
        "Olive Young Global はアメリカ国内の住所へ発送していないため、「アメリカ」を選択すると Amazon US と YesStyle が中心になります。ヘッダーで別の地域を選ぶと、Olive Young Global・YesStyle・StyleKorean に切り替わります。",
      "faq.q3": "実際の価格は表示されますか？",
      "faq.a3":
        'いいえ。価格・割引・在庫は変動が速く、厳選ページで正確に保てないため記載していません。「価格を見る」ボタンからストアページが開き、最新の価格と在庫状況を確認できます。<span class="inline-ed">エディトリアル・ピック</span>と表示された商品はまだ提携リンクがないため、壊れたボタンを置かず何も表示していません。正規販売店でお探しください。',
      "faq.q4": "商品はどのように選ばれていますか？",
      "faq.a4":
        'クレンザー・化粧水・エッセンス・セラム・クリーム・日焼け止めから、広く使われている韓国コスメの処方をすっきり厳選しています。主な成分と肌質で選びました。報酬の高さで順位づけはしていません。掲載順は固定で、<span class="inline-ad">#ad</span>ラベルはアフィリエイトリンクが有効な間だけ表示します。リンクのない商品は<span class="inline-ed">エディトリアル・ピック</span>として表示しています。',
      "faq.q5": "ストアへのリンクはアフィリエイトリンクですか？",
      "faq.a5":
        '一部はそうです。<span class="inline-ad">#ad</span>ラベルの付いたストアボタンや、韓国トラベル・ピックのカードでは、対象の購入に対してお客様の追加負担なしで当サイトが報酬を受け取ることがあります。<span class="inline-ed">エディトリアル・ピック</span>の商品にはアフィリエイトリンクは付いていません。',
      "faq.q6": "ルーティン診断だけで肌悩みは大丈夫ですか？",
      "faq.a6":
        "このページの10商品から組み立てた、シンプルな出発点です。皮膚の症状が続く場合やアレルギーがある場合、治療薬を使用中の場合は、新しい商品を加える前に皮膚科医や薬剤師にご相談ください。",

      "footer.backTop": "ページ上部へ戻る",
      "footer.tagline":
        "韓国スキンケアの、小さくて正直なセレクト。あなたの肌と、お住まいの地域へ発送できるストアに合わせて。",
      "footer.disclosure":
        "アフィリエイト開示：当サイトはアフィリエイトとして、サイト内のリンク経由で対象の購入が行われた場合、お客様の追加負担なしで報酬を受け取ることがあります。",
      "footer.explore": "メニュー",
      "footer.goodToKnow": "知っておきたいこと",
      "footer.k1": "実際の価格の記載や、口コミの創作はしません。",
      "footer.k2": "注文・配送・返品は各提携ストアが対応します。",
      "footer.k3":
        'アフィリエイトリンクを含みます · <span class="inline-ad inline-ad-light">#ad</span>',
      "footer.copyrightTail": "。無断転載・複製を禁じます。",
      "footer.madeFor": "肌の好奇心が、どこにいても満たされますように。",

      /* dynamic strings rendered by app.js */
      "count.all": "全{n}件を表示中",
      "count.none": "該当する商品がありません",
      "count.filtered": "全{b}件中{a}件を表示 · {scope}",
      "count.scopeAll": "すべての悩み",
      "region.prefix": "<strong>お届け先：{label}。</strong>",
      "card.bestFor": "おすすめ：",
      "card.keyIngredients": "主な成分",
      "card.skinTypes": "対応肌質",
      "card.shopAt": "購入先",
      "card.adTag": "#ad・アフィリエイトリンク",
      "card.priceNoteLive": "現在の価格・容量・在庫は各ストアのページでご確認ください。",
      "card.priceNoteUnlinked": "この商品にはまだアフィリエイトリンクがありません。",
      "card.adTitle": "アフィリエイトリンク — 購入により報酬を受け取ることがあります",
      "editorial.title": "エディトリアル・ピック",
      "editorial.sub": "パートナーリンク準備中 · 正規販売店でお求めください",
      "store.checkPrice": "価格を見る",
      "store.aria": "{store} — {product}の現在の価格を見る（新しいタブで開きます）"
    },

    filterLabels: {
      All: "すべて",
      Hydration: "保湿",
      Soothing: "鎮静",
      Brightening: "透明感",
      "Sun Care": "紫外線対策",
      Cleansing: "クレンジング",
      "Barrier Care": "バリアケア"
    },

    skinLabels: {
      Dry: "乾燥肌",
      Oily: "脂性肌",
      Combination: "混合肌",
      Sensitive: "敏感肌"
    },
    skinInline: {
      Dry: "乾燥肌",
      Oily: "脂性肌",
      Combination: "混合肌",
      Sensitive: "敏感肌"
    },
    concernLabels: {
      Hydration: "保湿",
      Soothing: "鎮静",
      Brightening: "透明感",
      "Barrier Care": "バリアケア",
      "Sun Care": "紫外線対策"
    },
    concernInline: {
      Hydration: "保湿",
      Soothing: "鎮静",
      Brightening: "透明感",
      "Barrier Care": "バリアケア",
      "Sun Care": "紫外線対策"
    },

    regions: {
      us: {
        label: "アメリカ",
        notice:
          "Olive Young Global はアメリカ国内の住所へ発送していないため、アメリカ向けのセレクトでは Amazon US と YesStyle を中心にご案内しています。価格・送料・関税は各ストアのチェックアウト画面でご確認ください。"
      },
      eu: {
        label: "ヨーロッパ・イギリス",
        notice:
          "提携リンクが利用できる場合、Olive Young Global・YesStyle・StyleKorean の商品ページが開きます。ヨーロッパ・イギリス向けの価格・送料・輸入関税は各ストアのチェックアウト画面でご確認ください。"
      },
      asia: {
        label: "アジア・その他",
        notice:
          "提携リンクが利用できる場合、Olive Young Global・YesStyle・StyleKorean の商品ページが開きます。お届け先の価格・送料・関税は各ストアのチェックアウト画面でご確認ください。"
      }
    },

    stores: {
      amazon_us: { note: "アメリカ国内へ発送" },
      yesstyle: { note: "海外へ発送" },
      oliveyoung_global: { note: "アメリカ国外へ発送" },
      stylekorean: { note: "海外へ発送" }
    },

    products: {
      "cosrx-snail-96": {
        category: "エッセンス",
        artLabel: "美容液",
        ingredients: ["カタツムリ分泌ろ過液 96%", "ヒアルロン酸Na", "パンテノール", "アラントイン"],
        blurb:
          "96%のカタツムリ分泌ろ過液を主役にした、弾力のある軽いジェル状エッセンス。ヒアルロン酸Naとパンテノールを加え、うるおいを重ねて肌を心地よく保ちます。",
        bestFor: "化粧水のあともつっぱりや乾燥を感じる肌に"
      },
      "skin1004-centella-ampoule": {
        category: "アンプル",
        artLabel: "アンプル",
        ingredients: ["ツボクサエキス"],
        blurb:
          "マダガスカル産のツボクサエキスを中心にした、水のようにシンプルなアンプル。赤みが出やすくピリつきやすい肌を、そっと落ち着かせる一層です。",
        bestFor: "成分表示が短いシンプルな処方を好む、ゆらぎやすい肌に"
      },
      "boj-relief-sun": {
        category: "日焼け止め",
        artLabel: "SPF 50+",
        ingredients: ["米エキス", "乳酸菌発酵エキス（プロバイオティクス）", "ナイアシンアミド", "パンテノール"],
        blurb:
          "SPF50+ PA++++の、クリーム状で毎日使える日焼け止め。米エキス・乳酸菌発酵エキス・ナイアシンアミド・パンテノールを配合し、重い日焼け止めというより保湿クリームのような塗り心地です。",
        bestFor: "乾燥肌・敏感肌で、快適に使える毎日のUVケアを探している方に"
      },
      "anua-heartleaf-77": {
        category: "化粧水",
        artLabel: "化粧水",
        ingredients: ["ドクダミエキス 77%", "パンテノール", "ツボクサエキス"],
        blurb:
          "ドクダミエキス77%をベースに、パンテノールとツボクサを加えた、水のように軽い化粧水。顔がほてりやすい、刺激に敏感な肌のための軽い最初の一層です。",
        bestFor: "脂性肌・混合肌・敏感肌で、肌荒れしやすい方に"
      },
      "torriden-dive-in": {
        category: "セラム",
        artLabel: "セラム",
        ingredients: ["低分子ヒアルロン酸", "パンテノール", "アラントイン"],
        blurb:
          "複数の分子サイズのヒアルロン酸に、パンテノールとアラントインを合わせた、透明で水のように軽いセラム。日焼け止めの下にもなじむ、シンプルなうるおいの一品です。",
        bestFor: "乾燥が気になり、軽いつけ心地の保湿セラムを探している方に"
      },
      "boj-glow-deep": {
        category: "セラム",
        artLabel: "セラム",
        ingredients: ["米エキス", "α-アルブチン"],
        blurb:
          "米エキスとα-アルブチンを合わせた、軽くてシルキーなセラム。くすみがちでトーンが不均一に見える肌に、やさしく透明感を育てる一品です。",
        bestFor: "くすみが気になり、明るく均一な肌印象を目指したい方に"
      },
      "cosrx-good-morning": {
        category: "洗顔料",
        artLabel: "洗顔料",
        ingredients: ["ティーツリー葉油", "ベタインサリチル酸（BHA）", "アラントイン"],
        blurb:
          "ティーツリー葉油と、マイルドなBHA・ベタインサリチル酸を配合した、低pHのやさしいジェル洗顔料。つっぱるほど洗いすぎず、脂っぽい肌の朝洗顔にぴったりです。",
        bestFor: "日中にテカリや毛穴詰まりが気になる脂性肌・混合肌に"
      },
      "banila-clean-it-zero": {
        category: "クレンジングバーム",
        artLabel: "バーム",
        ingredients: ["パパイヤエキス", "アセロラ", "ビタミンE"],
        blurb:
          "シャーベット状のバームがオイルに溶け、日焼け止めやメイクをすっきり落とすクレンジング。洗い上がりはつっぱらず、乾燥肌や敏感肌にも心地よいファーストクレンジングです。",
        bestFor: "乾燥肌・敏感肌で、メイクや日焼け止めを落とす方に"
      },
      "etude-soonjung-2x": {
        category: "保湿クリーム",
        artLabel: "クリーム",
        ingredients: ["パンテノール", "マデカッソシド", "ヒマワリ種子油"],
        blurb:
          "パンテノール・マデカッソシド・ヒマワリ種子油を配合した、やわらかなクリーム。つっぱりやピリつきを感じやすい、デリケートな肌のために。香料を加えず、あれこれ足さないシンプルな処方です。",
        bestFor: "うるおいバリアが乱れがちな乾燥肌・敏感肌に"
      },
      "skin1004-hyalu-cica-sun": {
        category: "日焼け止めセラム",
        artLabel: "SPF 50+",
        ingredients: ["ヒアルロン酸", "ツボクサエキス"],
        blurb:
          "SPF50+ PA++++の、水のように軽いセラムタイプの日焼け止め。ヒアルロン酸とツボクサを組み合わせました。従来の日焼け止めの重さが苦手な脂性肌・混合肌にも心地よい軽さです。",
        bestFor: "塗ったことを感じにくい毎日のUVケアを求める脂性肌・混合肌に"
      }
    },

    trip: {
      /* カード情報は data/travel-items.js に移動しました（各アイテムに EN/JA の項目あり）。 */
      disclosure:
        "アフィリエイト開示：このセクションの一部のリンクから、お客様の追加負担なしで当サイトが少額の報酬を受け取ることがあります。"
    }
  }
};
