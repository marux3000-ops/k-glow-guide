/* ==========================================================================
   K-Glow Travel — Korea Travel Picks (data)
   --------------------------------------------------------------------------
   이 파일은 "Korea Travel Picks" 섹션의 카드 목록입니다. HTML을 고치지 않고
   여기에 항목을 추가/수정하면 사이트에 바로 반영됩니다.

   * 화면에는 배열 순서대로(위 → 아래) 노출됩니다.
   * [전환 동선 운영 규칙 · 2027-01-01 / 2027-01-02 추가] 맨 앞 3개는 고정합니다:
     인기 급상승 쇼츠 편(AREX) → eSIM → 대표 투어(경주).
     새 픽은 4번째 자리에 넣고(직전 4번째는 뒤로 밀림 — 2027-01-02 #14 수원 화성),
     featured: true 는 홈 "Featured Travel Picks"(상위 3개)에 노출되는 3개(AREX · eSIM · 경주)에만 켭니다.
   * 필드
       id        : 고유 ID (영문 소문자·하이픈)
       category  : "stays" | "spa" | "tours" | "esim"
       region    : "seoul" | "busan" | "jeju" | "gangneung" | "all"
       partner   : "klook" | "yesim"
       badge     : 짧은 영문 태그 (영어 화면)
       badge_ja  : 짧은 일본어 태그 (없으면 badge 사용)
       title_en / title_ja : 카드 제목
       desc_en  / desc_ja  : 카드 설명 (가격·할인·가짜 리뷰 금지)
       cta_en   / cta_ja   : 버튼 문구
       url       : Travelpayouts 추적 링크 (klook.tpx.gr / yesim.tpx.gr)
       image     : assets/editorial/ 아래 카드 비주얼 (AI 생성 이미지, 3:2)
       featured  : true | false  ("Featured" 배지 표시)
       addedDate : "YYYY-MM-DD"
   * Travelpayouts 링크는 파트너 ID 829623으로 발급된 링크만 넣으세요.
     발급 후 `curl -sI <link>` → HTTP 302 + pid=829623 확인.
   * JavaScript 파일로 둔 이유: GitHub Pages와 로컬(file://) 어디서든
     CORS·fetch 없이 즉시 로드되기 때문입니다.
   ========================================================================== */

window.KGG_TRAVEL_ITEMS = [

  /* ------------------------------------------------------------------------
     전환 1순위 · 인천공항→서울역 AREX 공항철도 직통열차 — Klook · 파트너 829623 (302+pid 검증)
     (2026-12-31 신규 픽 · JP #11 v2 AREX 쇼츠 유입 시 바로 클릭 · featured)
     ---------------------------------------------------------------------- */

  {
    id: "incheon-arex-guide",
    image: "assets/editorial/trip-incheon-arex.jpg",
    category: "tours",
    region: "seoul",
    partner: "klook",
    badge: "Seoul Airport Express",
    badge_ja: "ソウル・空港鉄道",
    title_en: "AREX Express Train Ticket: Incheon Airport to Seoul Station (43 min, Non-stop)",
    title_ja: "AREX 直通列車チケット：仁川空港〜ソウル駅（ノンストップ・43分）",
    desc_en:
      "The AREX Express runs non-stop between Incheon Airport (Terminals 1 and 2) and Seoul Station — about 43 minutes from Terminal 1 and 51 minutes from Terminal 2, with every seat reserved. Luggage space, free Wi-Fi and restrooms are on board, and Express ticket holders can use the Seoul Station city airport terminal for check-in and immigration (05:20–19:00). Book online and activate your ticket in the Klook app to choose your date and seat. Adult fare ₩13,000 (December 2026; fares and timetable can change).",
    desc_ja:
      "途中の駅に停まらないAREX直通列車で、仁川空港（第1・第2ターミナル）からソウル駅まで約43分（第2ターミナル発は約51分）。全席指定で、荷物置き場・無料Wi-Fi・トイレも完備しています。直通列車のチケットがあれば、ソウル駅の都心空港ターミナルで搭乗手続きと出国審査も利用できます（05:20〜19:00）。オンラインで予約し、Klookアプリでアクティベーションして乗車日と座席を選べます。大人13,000ウォン（2026年12月時点・運賃と時刻は変わる場合があります）。",
    cta_en: "Book AREX Express Ticket →",
    cta_ja: "AREX 直通列車チケットを予約 →",
    url: "https://klook.tpx.gr/hv5lmy7J",
    featured: true,
    addedDate: "2026-12-31"
  },

  /* ------------------------------------------------------------------------
     전환 2순위 · 기존 Korea Trip Essentials — Travel eSIM (Yesim) · 파트너 829623 (302+pid 검증)
     (2026-12-26 등록 · 도착 전 필수 준비물 · featured)
     ---------------------------------------------------------------------- */

  {
    id: "korea-esim",
    image: "assets/editorial/trip-esim.jpg",
    category: "esim",
    region: "all",
    partner: "yesim",
    badge: "Travel eSIM",
    badge_ja: "旅行用eSIM",
    title_en: "Instant Korea Data eSIM",
    title_ja: "韓国旅行eSIM｜空港到着前に設定できるデータSIM",
    desc_en:
      "Activate before you land — navigate Seoul maps, translations, and cafe lines with zero physical SIM swap.",
    desc_ja:
      "出発前にオンラインで設定を済ませておけば、仁川空港に着いた瞬間から地図・翻訳・乗換案内・SNSがそのまま使えます。空港で物理SIMを差し替える手間はありません。旅行前に用意しておきたい、最初の準備です。",
    cta_en: "Get Your eSIM →",
    cta_ja: "eSIMのプランを見る →",
    url: "https://yesim.tpx.gr/xkX7JonT",
    featured: true,
    addedDate: "2026-12-26"
  },

  /* ------------------------------------------------------------------------
     전환 3순위 · 경주 동궁과 월지 겨울 야경·부산 출발 야경 투어 — Klook · 파트너 829623 (302+pid 검증)
     (2026-12-30 신규 픽 · JP #10 경주 쇼츠 유입 · featured)
     ---------------------------------------------------------------------- */

  {
    id: "gyeongju-winter-night",
    image: "assets/editorial/trip-gyeongju-winter-night.jpg",
    category: "tours",
    region: "gyeongju",
    partner: "klook",
    badge: "Gyeongju Winter Night",
    badge_ja: "慶州・冬の夜",
    title_en: "Gyeongju Donggung & Wolji and Woljeonggyo Night Tour (from Busan)",
    title_ja: "慶州 東宮と月池・月精橋 ナイトツアー（釜山発）",
    desc_en:
      "A 9.2-hour day-and-night tour from Busan (12:30–21:40) with a live guide in English, Chinese or Japanese. Admission is included for Daereungwon Tomb Complex, Hwangnidan-gil, Donggung Palace & Wolji Pond, Woljeonggyo Bridge and Gyochon Traditional Village — the illuminated pond is the evening highlight. Free cancellation up to 48 hours before; small-group or private option.",
    desc_ja:
      "釜山発の日帰り＋ナイトツアー（9.2時間・12:30〜21:40）。英語・中国語・日本語のガイドが同行し、大陵苑（テヌンウォン）古墳群、皇理団街（ファンニダンギル）、東宮と月池、月精橋（ウォルチョンギョ）、校村（キョチョン）伝統村の入場料込み。夜のライトアップされた月池がハイライトです。48時間前まで無料キャンセル可、少人数またはプライベートを選択可能。",
    cta_en: "Book Gyeongju Night Tour →",
    cta_ja: "慶州ナイトツアーを予約 →",
    url: "https://klook.tpx.gr/Rx4mj4yh",
    featured: true,
    addedDate: "2026-12-30"
  },

  /* ------------------------------------------------------------------------
     전환 4순위 · 2027-01-02 신규 픽(#14 수원 화성 겨울 하이브리드 편) — Klook 수원 화성 투어 · 파트너 829623 (302+pid 검증)
     (영상 공개 예정: EN 2027-01-04 10:00 / JA 2027-01-04 20:00 KST · 신규 Klook 링크 `npIhoYXt` · sub_id kglow_suwon_hwaseong_tour)
     ---------------------------------------------------------------------- */

  {
    id: "suwon-hwaseong-winter",
    image: "assets/editorial/trip-suwon-hwaseong.jpg",
    category: "tours",
    region: "suwon",
    partner: "klook",
    badge: "Suwon Hwaseong Winter",
    badge_ja: "水原華城・冬",
    title_en: "Suwon Hwaseong Fortress Tour from Seoul: Palace, Walls & Starfield Library",
    title_ja: "水原華城ツアー（ソウル発）｜華城行宮・城壁・スターフィールド図書館",
    desc_en:
      "A 10-hour day tour from Seoul to Suwon Hwaseong Fortress, the UNESCO World Heritage wall built by King Jeongjo in 1794–1796. Walking the fortress wall is free and open around the clock, and Hwaseong Haenggung — the temporary palace inside — is adult ₩2,000, 09:00–18:00 (last entry 17:00). Choose the Gwangmyeong Cave, Korean Folk Village or Waujeongsa Temple option; admission, English/Chinese-speaking guide and round-trip transport are included. Pick-up 08:00 at Hongik Univ. Station Exit 8 or 08:30 at Myeong-dong Station Exit 2, back in Seoul around 18:00–18:30. Free cancellation up to 24 hours before. Schedules and prices vary by date.",
    desc_ja:
      "ソウルから日帰りで世界遺産・水原華城へ。1794〜96年に正祖が築いた城壁は無料・24時間開放で、中の華城行宮は大人2,000ウォン（09:00〜18:00、入場締切17:00）。光明洞窟・韓国民俗村・臥牛精舎（ワウジョンサ）から選べるコースで、入場料・英語／中国語ガイド・往復送迎付き。弘益大学駅8番出口08:00／明洞駅2番出口08:30発、18:00〜18:30頃にソウル市内へ戻ります。24時間前まで無料キャンセル。日程・料金は日付により変わります。",
    cta_en: "Book Suwon Hwaseong Tour →",
    cta_ja: "水原華城ツアーを予約 →",
    url: "https://klook.tpx.gr/npIhoYXt",
    featured: false,
    addedDate: "2027-01-02"
  },

  /* ------------------------------------------------------------------------
     전환 5순위 · 2027-01-02 픽(#13 서울 지하철·T-money 실용 정보 편) — Klook AREX · 파트너 829623 (302+pid 검증)
     (영상 공개 예정: EN 2027-01-03 10:00 / JA 2027-01-03 20:00 KST · Klook 링크는 기존 검증된 AREX `hv5lmy7J` 재사용)
     ---------------------------------------------------------------------- */

  {
    id: "seoul-subway-tmoney",
    image: "assets/editorial/trip-seoul-subway-tmoney.jpg",
    category: "tours",
    region: "seoul",
    partner: "klook",
    badge: "Seoul Subway & T-money",
    badge_ja: "ソウル地下鉄・T-money",
    title_en: "Seoul Subway & T-money Guide + AREX Airport Express Ticket",
    title_ja: "ソウル地下鉄＆T-money 初めてガイド｜AREX 直通列車チケット",
    desc_en:
      "Your first day on the Seoul subway, sorted. A T-money card costs about ₩4,000 at any convenience store (Incheon Airport stores too), and you top it up with Korean won cash. Tap in and tap out at the gate — the base fare is ₩1,550 for 10 km, with free transfers within 30 minutes. Leftover balance is refunded at convenience stores minus a ₩500 fee. T-money doesn't work on the AREX Express, so book that airport train ticket online and ride non-stop to Seoul Station in about 43 minutes. Fares and rules as of January 2027 and can change.",
    desc_ja:
      "ソウル地下鉄デビュー日のための1枚。T-moneyカードはコンビニで約4,000ウォン（仁川空港のコンビニでも購入可）、韓国ウォンの現金でチャージします。改札は入るときも出るときもタッチ、基本運賃は10kmまで1,550ウォンで、30分以内の乗り換えは無料。残った残高はコンビニで手数料500ウォンを引いて返金できます。AREX直通列車ではT-moneyは使えないので、空港からの切符はオンラインで予約してソウル駅まで約43分のノンストップ移動を。運賃・ルールは2027年1月時点のもので、変更される場合があります。",
    cta_en: "Book AREX Express Ticket →",
    cta_ja: "AREX 直通列車チケットを予約 →",
    url: "https://klook.tpx.gr/hv5lmy7J",
    featured: false,
    addedDate: "2027-01-02"
  },

  /* ------------------------------------------------------------------------
     전환 5순위(공개 당일) · 2027-01-01 픽(전주 한옥마을 겨울·서울 출발 한복 당일 투어) — Klook · 파트너 829623 (302+pid 검증)
     (영상 공개: EN 2027-01-02 10:00 / JA 2027-01-02 20:00 KST)
     ---------------------------------------------------------------------- */

  {
    id: "jeonju-hanok-winter",
    image: "assets/editorial/trip-jeonju-hanok.jpg",
    category: "tours",
    region: "jeonju",
    partner: "klook",
    badge: "Jeonju Hanok Village",
    badge_ja: "全州韓屋村・冬",
    title_en: "Jeonju Hanok Village Day Tour from Seoul with Premium Hanbok",
    title_ja: "全州韓屋村 日帰りツアー（ソウル発）｜プレミアム韓服レンタル付き",
    desc_en:
      "A full-day trip from Seoul to Jeonju Hanok Village — Korea's largest traditional hanok village, with around 700 snow-dusted tiled roofs. Premium hanbok rental is included, and you get about five hours of self-guided time in the village with a curated map of local restaurants and photo spots. Round-trip transfers pick up at Hongik Univ. Station (06:15), Myeongdong Station (06:45) or Dongdaemun History & Culture Park Station (07:00), with a Chinese/English-speaking guide; admission to attractions is included and lunch is at your own expense. Instant confirmation; free cancellation up to 24 hours before.",
    desc_ja:
      "ソウルから全州韓屋村へ向かう日帰りツアー。約700軒の瓦屋根が連なる韓国最大の韓屋村を、プレミアム韓服レンタル付きで楽しめます。村内ではおすすめ食堂や撮影スポットを載せたマップを受け取り、約5時間の自由散策（昼食は現地で各自負担）。送迎は弘益大駅（06:15）・明洞駅（06:45）・東大門歴史文化公園駅（07:00）発で、中国語／英語ガイドが同行し、入場料込み。予約は即時確定、24時間前までのキャンセルで全額返金されます。",
    cta_en: "Book Jeonju Day Tour →",
    cta_ja: "全州ツアーを予約 →",
    url: "https://klook.tpx.gr/if54Oopx",
    featured: false,
    addedDate: "2027-01-01"
  },

  /* ------------------------------------------------------------------------
     2026-12-29 · 신규 픽(제주 성산일출봉·동부 UNESCO 투어) — Klook · 파트너 829623 (302+pid 검증)
     ---------------------------------------------------------------------- */
  {
    id: "jeju-seongsan-sunrise",
    image: "assets/editorial/trip-jeju-seongsan-sunrise.jpg",
    category: "tours",
    region: "jeju",
    partner: "klook",
    badge: "Jeju Seongsan Sunrise",
    badge_ja: "済州・城山日出峰",
    title_en: "Jeju Day Tour for First-Time Visitors: UNESCO Sites & No Shopping (East · Seongsan Sunrise Peak)",
    title_ja: "済州 日帰りツアー（初めての方に）｜ユネスコ遺産・買い物なし（東コース：城山日出峰）",
    desc_en:
      "A 9-hour English-guided day tour across Jeju's east coast with no shopping stops. The East course visits Hueree Natural Life Park, Seongeup Folk Village, the Haenyeo women-diver show and Seongsan Ilchulbong (Sunrise Peak) — summit crater entry included, with time for the climb — then Manjanggul Lava Tube (or Micheon Cave). Lunch is at a local restaurant, at your own expense; instant confirmation on booking.",
    desc_ja:
      "済州・東海岸を巡る約9時間の英語ガイド付き日帰りツアー（買い物なし）。東コースはヒュエリ自然生活公園、城邑民俗村、海女（ヘニョ）ショー、城山日出峰（頂上の火口入場込み・登山の時間あり）、万丈窟（または美千窟）を巡ります。昼食は現地のレストランで各自負担、予約後すぐに確認されます。",
    cta_en: "Book Jeju East Tour →",
    cta_ja: "済州・東ツアーを予約 →",
    url: "https://klook.tpx.gr/risE1Kts",
    featured: false,
    addedDate: "2026-12-29"
  },

  /* ------------------------------------------------------------------------
     2026-12-28 · 신규 픽(강릉 일출·새해 일출 투어) — Klook · 파트너 829623 (302+pid 검증)
     ---------------------------------------------------------------------- */
  {
    id: "gangneung-sunrise",
    image: "assets/editorial/trip-gangneung-sunrise.jpg",
    category: "tours",
    region: "gangneung",
    partner: "klook",
    badge: "Gangneung Sunrise",
    badge_ja: "江陵の初日の出",
    title_en: "2027 New Year Countdown & Sunrise Adventure from Seoul / Busan",
    title_ja: "2027 カウントダウン＆初日の出アドベンチャー（ソウル／釜山発）",
    desc_en:
      "An overnight New Year tour that pairs a 2027 countdown (DDP in Seoul or Yongdusan Park in Busan) with the first sunrise over the East Sea. Choose Jeongdongjin Beach in Gangneung, Naksan Beach & Naksansa Temple, or Homigot, then head back after a local lunch — about 15 hours in total.",
    desc_ja:
      "2027年のカウントダウン（ソウルのDDPまたは釜山の龍頭山公園）と、東海から昇る初日の出をセットにした夜通しのツアー。日の出の場所は江陵・正東津（チョンドンジン）ビーチ、洛山（ナクサン）ビーチ＆洛山寺、虎尾岬（ホミゴッ）から選べます。地元での昼食後に戻る約15時間の行程です。",
    cta_en: "Book Sunrise Tour →",
    cta_ja: "初日の出ツアーを予約 →",
    url: "https://klook.tpx.gr/UnYjBiEU",
    featured: false,
    addedDate: "2026-12-28"
  },

  /* ------------------------------------------------------------------------
     2026-12-27 · 신규 픽(창덕궁·후원) — Klook · 파트너 829623 (302+pid 검증)
     ---------------------------------------------------------------------- */
  {
    id: "seoul-changdeokgung",
    image: "assets/editorial/trip-changdeokgung.jpg",
    category: "tours",
    region: "seoul",
    partner: "klook",
    badge: "Changdeokgung & Huwon",
    badge_ja: "昌徳宮と後苑",
    title_en: "Changdeokgung Palace Tour & Huwon Secret Garden Guide",
    title_ja: "昌徳宮 宮殿ツアー＆秘苑（後苑）ガイド",
    desc_en:
      "An English-guided 1.5-hour walk through Changdeokgung, the UNESCO World Heritage palace where Joseon kings lived for over 250 years, built in harmony with its wooded slopes. To enter the Huwon (Secret Garden), book a separate timed ticket on the official palace reservation site — garden entry is guided and capped per session.",
    desc_ja:
      "自然と調和して建てられ、朝鮮王朝の王たちが250年以上暮らした世界文化遺産の宮殿・昌徳宮を、英語ガイドと約1時間半で巡ります。後苑（秘苑）へ入るには、宮殿の公式予約サイトで別途、時間指定チケットの予約が必要です（各回人数制限・ガイド付き）。",
    cta_en: "Book Palace Tour →",
    cta_ja: "宮殿ツアーを予約 →",
    url: "https://klook.tpx.gr/jsf0g9IF",
    featured: false,
    addedDate: "2026-12-27"
  },

  /* ------------------------------------------------------------------------
     2026-12-26 · 신규 픽(부산 스파) — Klook · 파트너 829623 (302+pid 검증)
     ---------------------------------------------------------------------- */
  {
    id: "busan-spa",
    image: "assets/editorial/trip-spa.jpg",
    category: "spa",
    region: "busan",
    partner: "klook",
    badge: "Busan Spa & Hot Springs",
    badge_ja: "釜山スパ・温泉",
    title_en: "SpaLand Centum City Ticket in Busan",
    title_ja: "釜山 スパランド センタムシティ 入場券",
    desc_en:
      "18 hot springs and 13 theme spas fed by warm spring water pulled up from 1,000 metres underground, plus a Korean jjimjilbang sauna in Haeundae's Centum City. Reserve online and show your mobile ticket at the entrance.",
    desc_ja:
      "地下1,000mから汲み上げた温泉を使う18の湯と13のテーマスパ、さらに韓国式サウナ「チムジルバン」も楽しめる海雲台（ヘウンデ）センタムシティのスパ。オンラインで予約し、入口でモバイルチケットを提示するだけ。",
    cta_en: "Book Spa Ticket →",
    cta_ja: "スパ入場券を予約 →",
    url: "https://klook.tpx.gr/rzEcTtoa",
    featured: false,
    addedDate: "2026-12-26"
  },

  /* ------------------------------------------------------------------------
     2026-12-26 · 기존 Korea Trip Essentials 2개 (서울 숙소·K스파 / Klook) — 유지
     ---------------------------------------------------------------------- */
  {
    id: "seoul-stays",
    image: "assets/editorial/trip-stays-seoul.jpg",
    category: "stays",
    region: "seoul",
    partner: "klook",
    badge: "Seoul Hotels & Stays",
    badge_ja: "ソウルのホテル・宿",
    title_en: "Curated Seoul Stays",
    title_ja: "厳選ソウル滞在",
    desc_en:
      "Stay steps away from Myeongdong, Seongsu, and Gangnam beauty flagships. Compare real availability and guest reviews in English.",
    desc_ja:
      "明洞・聖水（ソンス）・江南（カンナム）のビューティーフラッグシップのすぐそばに泊まる。実際の空室状況や宿泊者のレビューは、英語ページで確認・比較できます。",
    cta_en: "Explore Seoul Stays →",
    cta_ja: "ソウルの宿泊先を見る →",
    url: "https://klook.tpx.gr/DFDKtD1z",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "seoul-spa",
    image: "assets/editorial/trip-spa.jpg",
    category: "spa",
    region: "seoul",
    partner: "klook",
    badge: "K-Spa & Experiences",
    badge_ja: "Kスパ・体験",
    title_en: "K-Spa & Experiences",
    title_ja: "Kスパ＆体験",
    desc_en:
      "Book Korean scalp therapy, private beauty tours, and authentic jjimjilbang day passes with instant mobile confirmation.",
    desc_ja:
      "韓国式スキャルプケア、プライベートのビューティーツアー、本格的なチムジルバンの1日券を、モバイルで即時予約・確認できます。",
    cta_en: "Browse Experiences →",
    cta_ja: "体験を見る →",
    url: "https://klook.tpx.gr/docHFBUo",
    featured: false,
    addedDate: "2026-12-26"
  },

  /* ------------------------------------------------------------------------
     2026-12-26 · 신규 발급 (서울 · 부산 · 제주 · 강릉 / Klook)
     ---------------------------------------------------------------------- */
  {
    id: "seoul-arex",
    image: "assets/editorial/trip-stays-seoul.jpg",
    category: "tours",
    region: "seoul",
    partner: "klook",
    badge: "Airport Transit",
    badge_ja: "空港アクセス",
    title_en: "Incheon Airport AREX Express Train",
    title_ja: "仁川空港 AREX 直通列車",
    desc_en:
      "Non-stop airport express between Incheon International Airport and Seoul Station in about 43 minutes. Activate your voucher in the app and scan the QR code at the gate.",
    desc_ja:
      "仁川国際空港とソウル駅を約43分で結ぶノンストップの空港急行。アプリでバウチャーを有効化し、QRコードでそのまま改札を通過できます。",
    cta_en: "Book AREX Ticket →",
    cta_ja: "AREX切符を見る →",
    url: "https://klook.tpx.gr/mGqq6kDk",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "busan-stays",
    image: "assets/editorial/trip-busan.jpg",
    category: "stays",
    region: "busan",
    partner: "klook",
    badge: "Busan Hotels & Stays",
    badge_ja: "釜山のホテル・宿",
    title_en: "Busan Stays: Haeundae & Gwangalli",
    title_ja: "釜山滞在：海雲台・広安里",
    desc_en:
      "Beachfront and city hotels around Haeundae, Gwangalli and Seomyeon. Compare real availability and guest reviews in English, and check the map to match your room to the coast.",
    desc_ja:
      "海雲台（ヘウンデ）・広安里（クァンアンリ）・西面（ソミョン）周辺のビーチ沿いや市内のホテルを。英語の空室状況と宿泊者レビューを確認し、地図で海との距離を比べてみましょう。",
    cta_en: "Explore Busan Stays →",
    cta_ja: "釜山の宿泊先を見る →",
    url: "https://klook.tpx.gr/awUaLvQW",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "jeju-stays",
    image: "assets/editorial/trip-jeju.jpg",
    category: "stays",
    region: "jeju",
    partner: "klook",
    badge: "Jeju Hotels & Resorts",
    badge_ja: "済州のホテル・リゾート",
    title_en: "Jeju Hotels & Resorts",
    title_ja: "済州のホテル＆リゾート",
    desc_en:
      "From Jeju City harbour hotels to Seogwipo resorts and seaside pensions — compare real availability and guest reviews in English.",
    desc_ja:
      "済州市の港近くのホテルから西帰浦（ソギポ）のリゾート、海沿いのペンションまで。英語の空室状況と宿泊者レビューを比較できます。",
    cta_en: "Explore Jeju Stays →",
    cta_ja: "済州の宿泊先を見る →",
    url: "https://klook.tpx.gr/YSMl6ZUG",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "busan-sky-capsule",
    image: "assets/editorial/trip-busan.jpg",
    category: "tours",
    region: "busan",
    partner: "klook",
    badge: "Busan Attraction",
    badge_ja: "釜山の観光",
    title_en: "Haeundae Blueline Park: Sky Capsule & Beach Train",
    title_ja: "海雲台ブルーラインパーク：スカイカプセル＆ビーチトレイン",
    desc_en:
      "Ride the retro Sky Capsule and beach train along a 4.8 km coastal route from Mipo to Songjeong — one of Busan's most popular attractions on Klook.",
    desc_ja:
      "尾浦（ミポ）から松亭（ソンジョン）まで約4.8kmの海岸線を走るレトロなスカイカプセルとビーチトレイン。Klookでも予約数の多い釜山の人気観光です。",
    cta_en: "Book Sky Capsule →",
    cta_ja: "スカイカプセルを予約 →",
    url: "https://klook.tpx.gr/QWFAekUN",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "jeju-day-trips",
    image: "assets/editorial/trip-jeju.jpg",
    category: "tours",
    region: "jeju",
    partner: "klook",
    badge: "Jeju Tours",
    badge_ja: "済州ツアー",
    title_en: "Jeju Day Trips: East, West & South",
    title_ja: "済州日帰りツアー：東部・西部・南部",
    desc_en:
      "UNESCO highlights, tangerine-picking farms and coastal photo spots on guided East, West and South Jeju day tours. Choose a pick-up point and plan around the weather.",
    desc_ja:
      "世界遺産スポット、みかん収穫体験、海岸の絶景フォトスポットを巡る済州の東部・西部・南部日帰りツアー。集合場所を選んで、天気に合わせて予定を組みましょう。",
    cta_en: "Browse Jeju Tours →",
    cta_ja: "済州ツアーを見る →",
    url: "https://klook.tpx.gr/YNNPpbtf",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "seoul-personal-color",
    image: "assets/editorial/card-kbeauty.jpg",
    category: "spa",
    region: "seoul",
    partner: "klook",
    badge: "Beauty Experience",
    badge_ja: "ビューティー体験",
    title_en: "Personal Color Analysis & Makeup in Gangnam",
    title_ja: "江南（カンナム）パーソナルカラー診断＆メイク",
    desc_en:
      "Colour Signal's consultants in Gangnam analyse your skin tone in natural light and match makeup shades, hair colour and styling — English support available.",
    desc_ja:
      "江南のカラーシグナルで、自然光のもと肌の色味を分析し、メイク色・ヘアカラー・スタイリングを提案。英語でのサポートも受けられます。",
    cta_en: "Book Personal Color →",
    cta_ja: "パーソナルカラーを予約 →",
    url: "https://klook.tpx.gr/J1kENf7L",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "gangneung-stays",
    image: "assets/editorial/trip-gangneung.jpg",
    category: "stays",
    region: "gangneung",
    partner: "klook",
    badge: "Gangneung & East Coast",
    badge_ja: "江陵・東海岸",
    title_en: "Gangneung & East Coast Stays",
    title_ja: "江陵（カンヌン）・東海岸の宿",
    desc_en:
      "Gyeongpo Beach, Gangmun and Jeongdongjin hotels and resorts on Korea's east coast — ideal for a sunrise trip or a quiet winter escape.",
    desc_ja:
      "鏡浦（キョンポ）ビーチ、江門（カンムン）、正東津（チョンドンジン）周辺の東海岸のホテル・リゾート。日の出旅や静かな冬の旅行に。",
    cta_en: "Explore Gangwon Stays →",
    cta_ja: "江原・江陵の宿を見る →",
    url: "https://klook.tpx.gr/ccrUp7HK",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "gangneung-tours",
    image: "assets/editorial/trip-gangneung.jpg",
    category: "tours",
    region: "gangneung",
    partner: "klook",
    badge: "Gangneung Tours",
    badge_ja: "江陵ツアー",
    title_en: "Gangneung & Gangwon Day Tours",
    title_ja: "江陵・江原 日帰りツアー",
    desc_en:
      "Gangneung full-day trips from Seoul — K-drama and BTS filming spots, Gyeongpo Beach and Seoraksan — plus local taxi tours around the coast.",
    desc_ja:
      "ソウル発の江陵日帰りツアー。Kドラマ・BTSのロケ地、鏡浦ビーチ、雪岳山（ソラクサン）など。海岸周辺のタクシーツアーもあります。",
    cta_en: "Browse Gangneung Tours →",
    cta_ja: "江陵ツアーを見る →",
    url: "https://klook.tpx.gr/i4hTFA2y",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "seoul-hanbok",
    image: "assets/editorial/trip-hanbok.jpg",
    category: "tours",
    region: "seoul",
    partner: "klook",
    badge: "Seoul Experience",
    badge_ja: "ソウル体験",
    title_en: "Hanbok Photoshoot & Rental at Gyeongbokgung",
    title_ja: "景福宮 韓服フォト撮影＆レンタル",
    desc_en:
      "Premium hanbok rental with Korean hairstyling and a professional photoshoot steps from Gyeongbokgung Palace — then keep the hanbok for the rest of your palace visit.",
    desc_ja:
      "景福宮のすぐそばで、韓国式ヘアセット付きのプレミアム韓服レンタルとプロ撮影。撮影後は韓服のまま宮殿観光を楽しめます。",
    cta_en: "Book Hanbok Experience →",
    cta_ja: "韓服体験を予約 →",
    url: "https://klook.tpx.gr/opG9gFrN",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "seoul-tours",
    image: "assets/editorial/hero-korea.jpg",
    category: "tours",
    region: "seoul",
    partner: "klook",
    badge: "Seoul Day Tours",
    badge_ja: "ソウル日帰り観光",
    title_en: "Seoul Day Tours & Tickets",
    title_ja: "ソウル日帰りツアー＆チケット",
    desc_en:
      "DMZ tours, palace and hanok village walks, night city views and city tour buses — browse all Seoul tours with instant confirmation.",
    desc_ja:
      "DMZツアー、宮殿・北村韓屋村の散策、夜景ツアー、市内観光バスまで。即時確認のソウルツアーをまとめて見られます。",
    cta_en: "Browse Seoul Tours →",
    cta_ja: "ソウルツアーを見る →",
    url: "https://klook.tpx.gr/9vnmDBhl",
    featured: false,
    addedDate: "2026-12-26"
  },
  {
    id: "korea-esim-klook",
    image: "assets/editorial/trip-esim.jpg",
    category: "esim",
    region: "all",
    partner: "klook",
    badge: "Travel eSIM",
    badge_ja: "旅行用eSIM",
    title_en: "Korea 5G eSIM (SKT)",
    title_ja: "韓国5G eSIM（SKT）",
    desc_en:
      "Instant eSIM with South Korea-wide coverage on SKT's network — install before you fly and compare plans at checkout. A good alternative to Yesim for longer, data-heavy trips.",
    desc_ja:
      "SKT回線で韓国全土をカバーする即時発行のeSIM。出国前にインストールでき、プランは決済画面で比較できます。データを多く使う長めの滞在ならYesimと比べてみてください。",
    cta_en: "Compare eSIM Plans →",
    cta_ja: "eSIMプランを見る →",
    url: "https://klook.tpx.gr/IyKkbKa7",
    featured: false,
    addedDate: "2026-12-26"
  }
];
