// ============================================================================
// CoreShift Coaching — Futuristic Scroll Story Content Configuration
// Edit text, numbers, WhatsApp link, and images here.
// ============================================================================

window.SITE_CONTENT = {
  demoBanner: {
    show: true,
    text: "PORTFOLIO DEMO — SAMPLE LAYOUT FOR CORESHIFT COACHING (NO REAL CLIENTS OR GUARANTEES IMPLIED)",
  },

  brand: {
    name: "CORESHIFT",
    subtext: "COACHING",
    locationTag: "HYDERABAD • ONLINE FITNESS COACHING • SYSTEM OVERVIEW",
    footerNote: "CoreShift Coaching — Portfolio Demo Concept",
    disclaimer:
      "Note: Demo website. General fitness coaching only — not medical, clinical, or physiotherapy advice. Results vary by individual.",
  },

  whatsapp: {
    baseUrl: "https://wa.me/919000000000",
    prefilledMessage:
      "Hi CoreShift Coaching, I'd like to enquire about online coaching.",
    heroCta: "ENQUIRE ON WHATSAPP",
    stickyCta: "MESSAGE ON WHATSAPP",
    finalCta: "START ON WHATSAPP",
  },

  // 1. Hero + Interactive Body Hotspots
  hero: {
    headline: "ENGINEERED FOR REAL SCHEDULES.",
    subcopy:
      "Practical online training, everyday Indian nutrition, and steady recovery — built around college timetables and Hyderabad workdays.",
    image: {
      src: "images/hero-body.png",
      alt: "Futuristic 3D translucent body visualization with glowing lime-green muscle groups",
    },
    hotspots: [
      {
        id: "shoulders",
        label: "Shoulders",
        x: 79,
        y: 25,
        title: "Shoulders (Deltoids)",
        detail:
          "Overhead pressing and lateral raises build posture and upper-body balance without needing long marathon sessions.",
      },
      {
        id: "chest",
        label: "Chest",
        x: 74,
        y: 28,
        title: "Chest (Pectorals)",
        detail:
          "Push-ups, dumbbell presses, and controlled tempo reps scaled to whatever gym or home equipment you have.",
      },
      {
        id: "arms",
        label: "Arms",
        x: 67,
        y: 35,
        title: "Arms (Biceps & Triceps)",
        detail:
          "Targeted pulling and pressing accessories paired with compound lifts for steady, trackable progression.",
      },
      {
        id: "core",
        label: "Core",
        x: 72,
        y: 41,
        title: "Core & Midsection",
        detail:
          "Bracing drills, planks, and anti-rotation work that support your main lifts and everyday desk posture.",
      },
      {
        id: "quads",
        label: "Quads",
        x: 76,
        y: 58,
        title: "Lower Body (Quads & Glutes)",
        detail:
          "Squats, lunges, and hinge patterns programmed around knee comfort and weekly recovery capacity.",
      },
    ],
  },

  marquee: {
    phrase:
      "CORESHIFT COACHING • HYDERABAD • PRACTICAL STRUCTURE • NO CRASH DIETS • REAL CONSISTENCY",
  },

  statementSection: {
    words: [
      { text: "Train", key: true },
      { text: "with", key: false },
      { text: "purpose.", key: true },
      { text: "Eat", key: true },
      { text: "to", key: false },
      { text: "fuel", key: true },
      { text: "it.", key: false },
      { text: "Recover", key: true },
      { text: "well.", key: false },
      { text: "Show", key: true },
      { text: "up", key: true },
      { text: "again", key: false },
      { text: "tomorrow.", key: true },
    ],
  },

  trainer: {
    eyebrow: "COACHING",
    title: "Meet your coach",
    badge: "Demo trainer, AI-generated image",
    paragraphs: [
      "CoreShift Coaching was created for people juggling college timetables, Hyderabad commutes, and long workdays.",
      "Instead of rigid rules that fall apart on a busy week, the focus is on practical habits, steady training, and direct communication you can actually maintain.",
    ],
    image: {
      src: "images/coach.jpg",
      alt: "Demo trainer portrait in a dark gym",
    },
  },

  // 2. Train Chapter (Strength + Cardio)
  train: {
    eyebrow: "01 // TRAIN",
    title: "PRECISION OVER EXHAUSTION.",
    lead: "Short, structured sessions you can actually repeat every week — combining progressive strength work with sustainable cardio.",
    strength: {
      tag: "STRENGTH & MUSCLE",
      title: "PROGRESSIVE RESISTANCE",
      copy: "Clear weekly sets, reps, and form cues adapted to a commercial gym, apartment setup, or dumbbells at home.",
      image: {
        src: "images/muscle-fibres.png",
        alt: "Close-up 3D visualization of glowing lime-green muscle fibres",
      },
    },
    cardio: {
      tag: "CARDIO & CONDITIONING",
      title: "HEART & WORK CAPACITY",
      copy: "Steady walks, zone-based cycling, or short conditioning blocks paced around your commute and energy levels.",
      image: {
        src: "images/heart.png",
        alt: "Glowing 3D heart and circulation visualization for cardio conditioning",
      },
    },
  },

  // 3. Fuel Chapter (Nutrition + Calorie Estimator)
  fuel: {
    eyebrow: "02 // FUEL",
    title: "EVERYDAY INDIAN PROTEIN.",
    lead: "No imported meal plans or rigid rules. Build practical protein-forward plates around paneer, dal, eggs, curd, chickpeas, or chicken.",
    image: {
      src: "images/nutrition.png",
      alt: "Floating protein-rich Indian foods with dramatic dark and lime-green lighting",
    },
    calculator: {
      eyebrow: "ESTIMATE ONLY",
      title: "DAILY CALORIE ESTIMATOR",
      disclaimer:
        "This tool provides a rough mathematical estimate (Mifflin-St Jeor equation) for educational purposes only. It is not medical or nutritional advice.",
    },
  },

  // 4. Recover Chapter
  recover: {
    eyebrow: "03 // RECOVER",
    title: "CONSISTENCY NEEDS RECOVERY.",
    lead: "Progress happens when training, daily steps, and sleep work together. Weeks are adjusted when work deadlines or exams hit.",
    points: [
      "Realistic 3–4 day training splits with built-in rest days",
      "Simple sleep & step habits instead of all-or-nothing rules",
      "Weekly WhatsApp check-ins to adjust volume when life gets busy",
    ],
    image: {
      src: "images/recovery.png",
      alt: "Calm sleeping athlete silhouette with a soft lime-green glow",
    },
  },

  // 5. Plans / Programs
  programs: {
    eyebrow: "04 // PLANS",
    title: "CHOOSE YOUR STARTING POINT",
    items: [
      {
        number: "01",
        name: "1-on-1 Online Coaching",
        price: "ENQUIRE",
        description:
          "Custom training split, practical nutrition targets around Indian home-cooked meals, and weekly WhatsApp check-ins.",
        ctaLabel: "ENQUIRE",
      },
      {
        number: "02",
        name: "Habit & Structure Kickstart",
        price: "4 WEEKS",
        description:
          "A focused 4-week reset to build consistent gym attendance, step targets, and simple protein habits.",
        ctaLabel: "ENQUIRE",
      },
      {
        number: "03",
        name: "Schedule & Goal Enquiry",
        price: "CHAT",
        description:
          "Not sure where to begin? Message on WhatsApp to talk through your current routine and equipment access.",
        ctaLabel: "MESSAGE",
      },
    ],
  },

  // 6. Before / After Sliders
  slider: {
    show: true,
    eyebrow: "05 // BEFORE & AFTER",
    title: "See the slider in action",
    note: "AI-generated illustration. Not real clients or results.",
    beforeLabel: "Before",
    afterLabel: "After",
    pairs: [
      {
        label: "Person 1",
        beforeImage: {
          src: "1-fat.png",
          alt: "Person 1 before transformation (AI-generated illustration)",
        },
        afterImage: {
          src: "1-fit.png",
          alt: "Person 1 after transformation (AI-generated illustration)",
        },
      },
      {
        label: "Person 2",
        beforeImage: {
          src: "2-fat.png",
          alt: "Person 2 before transformation (AI-generated illustration)",
        },
        afterImage: {
          src: "2-fit.png",
          alt: "Person 2 after transformation (AI-generated illustration)",
        },
      },
    ],
  },

  // 7. FAQ
  faq: {
    eyebrow: "06 // QUESTIONS",
    title: "BEFORE YOU MESSAGE",
    items: [
      {
        question: "How do I enquire or sign up?",
        answer:
          "Tap any WhatsApp button on this page to send a pre-filled message. We will discuss your goals, schedule, and which option fits best.",
      },
      {
        question: "Do I need access to a commercial gym?",
        answer:
          "No. Plans can be adapted around the equipment you already have access to.",
      },
      {
        question: "Are results or weight-loss numbers guaranteed?",
        answer:
          "No. CoreShift Coaching provides general fitness guidance and does not guarantee specific weight-loss or medical outcomes.",
      },
    ],
  },

  // 8. Final WhatsApp Banner
  finalBanner: {
    eyebrow: "07 // WHATSAPP",
    title: "LET'S BUILD A ROUTINE THAT STICKS.",
    subcopy: "Direct WhatsApp enquiry — no automated funnels or pressure.",
    image: {
      src: "images/banner.jpg",
      alt: "Dark gym floor with barbell and dumbbells",
    },
  },
};
