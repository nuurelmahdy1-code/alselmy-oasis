// ============================================================
//  AlSelmy Oasis · واحة السلمي — site content
//  Edit this file to change contact details and the menu.
//  Leave a value as "" to show "coming soon" on the site.
// ============================================================

window.SITE = {
  // WhatsApp number in international format, digits only, e.g. "201001234567"
  whatsapp: "",
  phone: "",                       // shown as text, e.g. "+20 100 123 4567"
  email: "",
  address:   { ar: "", en: "" },   // e.g. { ar: "طريق ...، جنوب سيناء", en: "... Road, South Sinai" }
  mapLink: "",                     // Google Maps share link
  hours:     { ar: "", en: "" },   // e.g. { ar: "يوميًا من ١٢ ظهرًا حتى ١٢ منتصف الليل", en: "Daily, 12 pm – 12 am" }
  instagram: "",                   // full links
  facebook: "",
  tiktok: "",
  currency: { ar: "ج.م", en: "EGP" }
};

// Menu: one block per section. Put a number in price when ready (e.g. price: 180).
// price: null shows "soon".
window.MENU = [
  { ar: "فطور بدوي", en: "Bedouin breakfast", items: [
    { ar: "فطير مشلتت", en: "Traditional Egyptian feteer", dAr: "بالعسل والجبنة والقشطة", dEn: "With honey, cheese and cream", price: null },
    { ar: "عيش بدوي بالجبنة البيضاء", en: "Bedouin bread with white cheese", dAr: "خبز من الصاج مع جبنة بيضاء وزيتون", dEn: "Saj bread with white cheese and olives", price: null },
    { ar: "بيض بالسمن البلدي", en: "Bedouin eggs with ghee", dAr: "", dEn: "", price: null },
    { ar: "طبق عسل وطحينة وعسل أسود", en: "Honey, tahini & molasses platter", dAr: "", dEn: "", price: null }
  ]},
  { ar: "أكلات بدوية", en: "Bedouin dishes", items: [
    { ar: "مندي لحم ضأن", en: "Bedouin lamb mandi", dAr: "لحم مطهو ببطء على أرز مندي مدخن", dEn: "Slow-cooked lamb on smoked mandi rice", price: null },
    { ar: "لحم ضأن بالأرز", en: "Slow-cooked lamb with rice", dAr: "", dEn: "", price: null },
    { ar: "فراخ بدوي بالأرز", en: "Bedouin chicken with rice", dAr: "", dEn: "", price: null }
  ]},
  { ar: "مشويات", en: "Grills", items: [
    { ar: "مشويات مشكلة", en: "Mixed Egyptian grill", dAr: "كفتة وطرب وريش وفراخ", dEn: "Kofta, tarb, lamb chops and chicken", price: null },
    { ar: "ريش ضاني على الفحم", en: "Charcoal-grilled lamb chops", dAr: "", dEn: "", price: null },
    { ar: "كفتة على الفحم", en: "Charcoal-grilled kofta", dAr: "", dEn: "", price: null },
    { ar: "فراخ مشوية بالأعشاب", en: "Herb-grilled chicken", dAr: "", dEn: "", price: null }
  ]},
  { ar: "مقبلات", en: "Starters & sides", items: [
    { ar: "سلطة بلدي", en: "Egyptian baladi salad", dAr: "", dEn: "", price: null },
    { ar: "طحينة وبابا غنوج", en: "Tahini & baba ghanoush", dAr: "", dEn: "", price: null },
    { ar: "عيش بدوي طازة", en: "Freshly baked Bedouin bread", dAr: "يُخبز أمامك على الصاج", dEn: "Baked in front of you on the saj", price: null },
    { ar: "أرز بالمكسرات", en: "Traditional rice with nuts", dAr: "", dEn: "", price: null }
  ]},
  { ar: "حلويات ومشروبات", en: "Desserts & drinks", items: [
    { ar: "أم علي", en: "Om Ali", dAr: "", dEn: "", price: null },
    { ar: "تمر بالطحينة", en: "Dates with tahini", dAr: "", dEn: "", price: null },
    { ar: "شاي بدوي بالنعناع", en: "Bedouin tea with fresh mint", dAr: "على الحطب", dEn: "Brewed over the fire", price: null },
    { ar: "قهوة بدوية", en: "Traditional Bedouin coffee", dAr: "بالهيل", dEn: "With cardamom", price: null }
  ]}
];
