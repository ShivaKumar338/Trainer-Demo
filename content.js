/**
 * CoreShift Coaching — Editable Content, Images & Links
 * -----------------------------------------------------
 * Edit any text, image paths, prices, or links in this single file.
 */

window.SITE_CONTENT = {
  // Portfolio demo banner
  demoBanner: {
    show: true,
    text: "Portfolio demo",
  },

  // Brand & Logo
  brand: {
    name: "CORESHIFT",
    subtext: "COACHING",
    locationTag: "HYDERABAD • ONLINE COACHING",
    footerNote: "CORESHIFT COACHING (DEMO BRAND) — HYDERABAD, INDIA",
    disclaimer:
      "Portfolio demonstration site. No invented client numbers, reviews, or medical/weight-loss guarantees.",
  },

  // WhatsApp CTA (single source of truth for all buttons)
  whatsapp: {
    baseUrl: "https://wa.me/91XXXXXXXXXX",
    prefilledMessage:
      "Hi CoreShift Coaching, I saw your website and would like to enquire about online coaching.",
    heroCta: "ENQUIRE ON WHATSAPP",
    stickyCta: "MESSAGE ON WHATSAPP",
    finalCta: "START ON WHATSAPP",
  },

  // 1. Full-Screen Hero
  hero: {
    headline: "BUILT FOR REAL SCHEDULES.",
    subcopy:
      "Online fitness coaching for Hyderabad students and working professionals who want structure without extremes.",
    image: {
      src: "images/hero.jpg",
      alt: "CoreShift online fitness coach standing in a dark gym",
    },
  },

  // 2. Scrolling Text Strip
  marquee: {
    phrase:
      "CORESHIFT COACHING • HYDERABAD • PRACTICAL STRUCTURE • NO CRASH DIETS • REAL CONSISTENCY",
  },

  // 3. Before / After Drag Slider
  slider: {
    show: true,
    eyebrow: "VISUAL COMPARISON",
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

  // 4. About the Coach
  about: {
    eyebrow: "ABOUT THE COACH",
    title: "CALM STRUCTURE OVER HYPE.",
    paragraphs: [
      "CoreShift Coaching was created for people juggling college timetables, Hyderabad commutes, and long workdays.",
      "Instead of rigid rules that fall apart on a busy week, the focus is on practical habits, steady training, and direct communication you can actually maintain.",
    ],
    image: {
      src: "images/coach.jpg",
      alt: "Portrait of the CoreShift Coaching coach against a dark studio wall",
    },
  },

  // 5. Programs as Large Numbered Rows (01, 02, 03)
  programs: {
    eyebrow: "COACHING PROGRAMS",
    title: "CHOOSE YOUR STARTING POINT",
    items: [
      {
        number: "01",
        name: "4-Week Starter",
        price: "₹5000",
        description:
          "A focused 4-week introduction to build routine consistency around your classes or work hours.",
        ctaLabel: "ENQUIRE",
      },
      {
        number: "02",
        name: "12-Week Coaching",
        price: "₹7000",
        description:
          "Twelve weeks of structured online coaching designed for lasting habits and adaptable progression.",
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

  // 6. Full-Width Training Photo + Huge Slogan
  statement: {
    slogan: "SHOW UP. KEEP IT SIMPLE.",
    subtext: "Consistency beats intensity you cannot sustain.",
    image: {
      src: "images/training.jpg",
      alt: "CoreShift coach in a dark gym training environment",
    },
  },

  // 7. Calorie Estimator (clearly labelled as an estimate)
  calculator: {
    eyebrow: "ESTIMATE ONLY",
    title: "DAILY CALORIE ESTIMATOR",
    disclaimer:
      "This tool provides a rough mathematical estimate (Mifflin-St Jeor equation) for educational purposes only. It is not medical or nutritional advice.",
  },

  // 8. FAQ
  faq: {
    eyebrow: "QUESTIONS",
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

  // 9. Final WhatsApp Banner with Photo
  finalBanner: {
    eyebrow: "READY TO START?",
    title: "LET'S BUILD A ROUTINE THAT STICKS.",
    subcopy: "Direct WhatsApp enquiry — no automated funnels or pressure.",
    image: {
      src: "images/banner.jpg",
      alt: "Dark gym floor with barbell and dumbbells",
    },
  },
};
