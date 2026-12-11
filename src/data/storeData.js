export const STORE_INFO = {
  name: "Care Medical Store",
  category: "Medical Supply Store",
  address:
    "Mehadiya Road, Tamkuhi - Seorahi Road, near BSNL Tower, Azad Nagar, Sewarhi, Uttar Pradesh 274406, India.",
  shortLocation: "Sewarhi, Uttar Pradesh",
  phoneDisplay: "+91 94506 88681",
  phoneHref: "tel:+919450688681",
  whatsappNumber: "919450688681",
  whatsappMessage:
    "Hello Care Medical Store, I would like to enquire about the availability of a medicine.",
  get whatsappHref() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(
      this.whatsappMessage
    )}`;
  },
  googleRating: "4.9/5",
  googleRatingNumeric: "4.9",
  googleReviewsCount: "9",
  listedClosingTime: "11:00 PM",
  mapsDirectionsHref:
    "https://www.google.com/maps/search/?api=1&query=Care+Medical+Store%2C+Mehadiya+Road%2C+Tamkuhi+-+Seorahi+Road%2C+near+BSNL+Tower%2C+Azad+Nagar%2C+Sewarhi%2C+Uttar+Pradesh+274406%2C+India",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Categories", href: "#categories" },
  { label: "Contact", href: "#contact" },
];

export const TRUST_CARDS = [
  {
    id: "rating",
    value: "4.9/5",
    label: "Google Rating",
    detail: "Based on verified Google listing information",
    iconName: "star",
  },
  {
    id: "reviews",
    value: "9",
    label: "Google Reviews",
    detail: "Feedback shared on Google by local visitors",
    iconName: "message-square",
  },
  {
    id: "location",
    value: "Sewarhi, UP",
    label: "Located in Sewarhi, Uttar Pradesh",
    detail: "Azad Nagar, near BSNL Tower, 274406",
    iconName: "map-pin",
  },
];

export const HEALTHCARE_CATEGORIES = [
  {
    id: "general-healthcare",
    title: "General Healthcare",
    description:
      "Everyday health support and general wellness products you can enquire about at the store.",
    iconName: "heart-pulse",
  },
  {
    id: "personal-care",
    title: "Personal Care",
    description:
      "Daily hygiene, skin, and personal care items suited for household routines.",
    iconName: "sparkles",
  },
  {
    id: "vitamins-nutrition",
    title: "Vitamins & Nutrition",
    description:
      "Nutritional supplements and daily vitamin formulations available for store enquiry.",
    iconName: "pill",
  },
  {
    id: "medical-devices",
    title: "Medical Devices",
    description:
      "Home monitoring tools such as thermometers and blood pressure monitors.",
    iconName: "activity",
  },
  {
    id: "first-aid",
    title: "First Aid",
    description:
      "Bandages, dressings, and basic first-aid supplies for home and travel readiness.",
    iconName: "cross",
  },
  {
    id: "healthcare-essentials",
    title: "Healthcare Essentials",
    description:
      "Core medical supply store essentials for routine family healthcare needs.",
    iconName: "shield-plus",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "easy-contact",
    title: "Easy Store Contact",
    description:
      "Reach Care Medical Store directly by phone or WhatsApp before visiting to ask about medicine or product availability.",
    iconName: "phone-call",
  },
  {
    id: "convenient-location",
    title: "Convenient Location",
    description:
      "Situated on Mehadiya Road (Tamkuhi - Seorahi Road) near BSNL Tower in Azad Nagar, Sewarhi, with listed hours until 11:00 PM.",
    iconName: "map-pinned",
  },
  {
    id: "product-enquiries",
    title: "Healthcare Product Enquiries",
    description:
      "Get clear assistance on whether specific healthcare essentials or medical supplies are currently available at the counter.",
    iconName: "clipboard-check",
  },
];
