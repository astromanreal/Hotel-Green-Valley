export type PageRoute = '/' | '/menu' | '/services' | '/gallery' | '/about' | '/contact';

export const BUSINESS = {
  name: 'Hotel Green Valley',
  category: 'Family Restaurant & Hotel',
  tagline: 'Swad Aur Sukoon — Perfect Family Dining',
  address: '46WR+54C, Chamarkho, Jarbad, Jharkhand 825108',
  shortAddress: 'Chamarkho, Jarbad, Jharkhand 825108',
  phoneDisplay: '+91 92880 20021',
  phoneLocal: '092880 20021',
  phoneHref: 'tel:+919288020021',
  whatsappHref: 'https://wa.me/919288020021?text=Namaste%20Hotel%20Green%20Valley%2C%20I%20would%20like%20to%20inquire%20about%20a%20table%20or%20booking.',
  rating: 4.8,
  reviewCount: 5,
  coordinates: {
    lat: 24.1454491,
    lng: 86.2402655,
    display: '24.1454491, 86.2402655',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=24.1454491,86.2402655&t=k&z=18&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=24.1454491,86.2402655',
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=24.1454491,86.2402655',
  hours: 'Open Daily · 8:00 AM – 10:30 PM (Sample Hours)',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_green_valley_1798616879944.jpg',
  interior: '/assets/images/interior_dining_1798616881099.jpg',
  biryani: '/src/assets/images/signature_biryani_1798616881266.jpg',
  curryFeast: '/src/assets/images/signature_indian_curry_1798616880829.jpg',
  exterior: '/src/assets/images/exterior_parking_1798616880738.jpg',
  owner: '/src/assets/images/owner_portrait_1798616880886.jpg',
  realFeast: '/assets/aistudio/image_88344691.png',
  realCeiling: '/assets/aistudio/image_9a977b5a.png',
  realInterior: '/assets/aistudio/image_4fb1e79f.png',
  realChilliPaneer: '/assets/aistudio/image_7f711904.png',
};

export type MenuCategory =
  | 'Starters'
  | 'Indian Main Course'
  | 'Tandoor & Breads'
  | 'Rice & Biryani'
  | 'Fast Food & Chinese'
  | 'Beverages & Desserts';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Indian Main Course',
  'Tandoor & Breads',
  'Rice & Biryani',
  'Fast Food & Chinese',
  'Beverages & Desserts',
];

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  isVeg: boolean;
  price: number;
  description: string;
  signature?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    name: 'Paneer Tikka',
    category: 'Starters',
    isVeg: true,
    price: 220,
    description: 'Cottage cheese cubes marinated in hung curd and roasted spices, char-grilled with bell peppers and onion.',
    signature: true,
  },
  {
    id: 'st-2',
    name: 'Crispy Corn Pepper Salt',
    category: 'Starters',
    isVeg: true,
    price: 160,
    description: 'Golden fried sweet corn tossed with crushed black pepper, chopped green chillies, and spring onions.',
  },
  {
    id: 'st-3',
    name: 'Hara Bhara Kebab',
    category: 'Starters',
    isVeg: true,
    price: 170,
    description: 'Crisp spinach, green pea, and spiced potato patties served hot with fresh mint-coriander chutney.',
  },
  {
    id: 'st-4',
    name: 'Chicken Tikka',
    category: 'Starters',
    isVeg: false,
    price: 260,
    description: 'Boneless chicken pieces spiced overnight in mustard oil and Kashmiri chilli, slow-roasted in the clay tandoor.',
    signature: true,
  },
  {
    id: 'st-5',
    name: 'Tandoori Chicken (Half)',
    category: 'Starters',
    isVeg: false,
    price: 290,
    description: 'Classic smoky bone-in chicken roasted over charcoal, finished with lemon juice and chaat masala.',
  },

  // Indian Main Course
  {
    id: 'mc-1',
    name: 'Paneer Butter Masala',
    category: 'Indian Main Course',
    isVeg: true,
    price: 240,
    description: 'Soft paneer simmered in a rich, mildly sweet tomato-cashew gravy finished with butter and cream.',
    signature: true,
  },
  {
    id: 'mc-2',
    name: 'Dal Makhani',
    category: 'Indian Main Course',
    isVeg: true,
    price: 190,
    description: 'Whole black urad lentils slow-cooked overnight with tomatoes, white butter, and gentle whole spices.',
    signature: true,
  },
  {
    id: 'mc-3',
    name: 'Kadhai Paneer',
    category: 'Indian Main Course',
    isVeg: true,
    price: 230,
    description: 'Fresh paneer tossed with crunchy capsicum, onions, and freshly pounded coriander-red chilli masala.',
  },
  {
    id: 'mc-4',
    name: 'Mix Veg Handi',
    category: 'Indian Main Course',
    isVeg: true,
    price: 185,
    description: 'Seasonal farm vegetables cooked gently in an aromatic onion-tomato gravy with roasted cumin.',
  },
  {
    id: 'mc-5',
    name: 'Yellow Dal Tadka',
    category: 'Indian Main Course',
    isVeg: true,
    price: 150,
    description: 'Comforting toor and moong lentils tempered with desi ghee, garlic, cumin seeds, and dry red chilli.',
  },
  {
    id: 'mc-6',
    name: 'Chicken Curry (Home Style)',
    category: 'Indian Main Course',
    isVeg: false,
    price: 260,
    description: 'Traditional Jharkhand-style tender chicken braised in fragrant browned onion, ginger, and garam masala gravy.',
    signature: true,
  },
  {
    id: 'mc-7',
    name: 'Butter Chicken',
    category: 'Indian Main Course',
    isVeg: false,
    price: 290,
    description: 'Smoky tandoori chicken pieces folded into velvety tomato-butter sauce scented with kasuri methi.',
  },
  {
    id: 'mc-8',
    name: 'Egg Curry (2 Eggs)',
    category: 'Indian Main Course',
    isVeg: false,
    price: 160,
    description: 'Boiled eggs lightly pan-seared and simmered in a warm, homestyle spiced tomato-onion gravy.',
  },

  // Tandoor & Breads
  {
    id: 'tb-1',
    name: 'Butter Garlic Naan',
    category: 'Tandoor & Breads',
    isVeg: true,
    price: 60,
    description: 'Soft, blistered clay-oven flatbread brushed with melted butter, minced garlic, and fresh coriander.',
  },
  {
    id: 'tb-2',
    name: 'Plain Tandoori Roti',
    category: 'Tandoor & Breads',
    isVeg: true,
    price: 20,
    description: 'Whole-wheat flatbread baked crisp against the walls of our charcoal tandoor.',
  },
  {
    id: 'tb-3',
    name: 'Butter Tandoori Roti',
    category: 'Tandoor & Breads',
    isVeg: true,
    price: 25,
    description: 'Whole-wheat tandoori roti generously finished with warm butter.',
  },
  {
    id: 'tb-4',
    name: 'Laccha Paratha',
    category: 'Tandoor & Breads',
    isVeg: true,
    price: 50,
    description: 'Flaky, multi-layered whole-wheat flatbread roasted crisp in the tandoor.',
  },
  {
    id: 'tb-5',
    name: 'Stuffed Paneer Kulcha',
    category: 'Tandoor & Breads',
    isVeg: true,
    price: 75,
    description: 'Soft leavened bread filled with spiced grated paneer, chopped herbs, and green chillies.',
  },

  // Rice & Biryani
  {
    id: 'rb-1',
    name: 'Green Valley Handi Chicken Biryani',
    category: 'Rice & Biryani',
    isVeg: false,
    price: 260,
    description: 'Long-grain saffron basmati rice layered with spiced chicken, fried onions, and fresh mint, served with raita.',
    signature: true,
  },
  {
    id: 'rb-2',
    name: 'Subz Dum Biryani',
    category: 'Rice & Biryani',
    isVeg: true,
    price: 210,
    description: 'Fragrant basmati rice slow-steamed with garden vegetables, paneer, whole cardamom, and rose water.',
  },
  {
    id: 'rb-3',
    name: 'Jeera Rice',
    category: 'Rice & Biryani',
    isVeg: true,
    price: 120,
    description: 'Steamed aromatic basmati rice gently tossed in desi ghee with roasted cumin seeds.',
  },
  {
    id: 'rb-4',
    name: 'Matar Pulao',
    category: 'Rice & Biryani',
    isVeg: true,
    price: 140,
    description: 'Delicate basmati rice cooked with sweet green peas, whole spices, and toasted golden onions.',
  },

  // Fast Food & Chinese
  {
    id: 'fc-1',
    name: 'Veg Hakka Noodles',
    category: 'Fast Food & Chinese',
    isVeg: true,
    price: 150,
    description: 'Wok-tossed noodles with crisp shredded cabbage, carrots, capsicum, and savoury soy seasoning.',
  },
  {
    id: 'fc-2',
    name: 'Chilli Paneer (Dry / Gravy)',
    category: 'Fast Food & Chinese',
    isVeg: true,
    price: 210,
    description: 'Golden crisp paneer tossed with diced bell peppers, garlic, green chillies, and tangy chilli-soy glaze.',
  },
  {
    id: 'fc-3',
    name: 'Veg Manchurian',
    category: 'Fast Food & Chinese',
    isVeg: true,
    price: 180,
    description: 'Crisp vegetable dumplings simmered in an aromatic ginger-garlic and spring onion sauce.',
  },
  {
    id: 'fc-4',
    name: 'Chilli Chicken',
    category: 'Fast Food & Chinese',
    isVeg: false,
    price: 240,
    description: 'Tender boneless chicken wok-seared with onions, capsicum, roasted garlic, and spicy house sauce.',
  },
  {
    id: 'fc-5',
    name: 'Chicken Fried Rice',
    category: 'Fast Food & Chinese',
    isVeg: false,
    price: 190,
    description: 'Fluffy wok-fried rice combined with seasoned chicken, scrambled egg, and crisp greens.',
  },

  // Beverages & Desserts
  {
    id: 'bd-1',
    name: 'Masala Chai',
    category: 'Beverages & Desserts',
    isVeg: true,
    price: 35,
    description: 'Freshly brewed Assam tea infused with crushed ginger, green cardamom, and rich milk.',
  },
  {
    id: 'bd-2',
    name: 'Sweet Punjabi Lassi',
    category: 'Beverages & Desserts',
    isVeg: true,
    price: 70,
    description: 'Thick chilled yogurt churned smooth with sugar, cardamom hint, and malai topping.',
  },
  {
    id: 'bd-3',
    name: 'Fresh Lime Soda',
    category: 'Beverages & Desserts',
    isVeg: true,
    price: 60,
    description: 'Refreshing sparkling lime drink served sweet, salted, or mixed with a pinch of roasted cumin.',
  },
  {
    id: 'bd-4',
    name: 'Warm Gulab Jamun (2 Pcs)',
    category: 'Beverages & Desserts',
    isVeg: true,
    price: 75,
    description: 'Soft khoya milk dumplings dipped in delicately scented cardamom sugar syrup.',
  },
  {
    id: 'bd-5',
    name: 'Kesar Kheer',
    category: 'Beverages & Desserts',
    isVeg: true,
    price: 90,
    description: 'Slow-simmered chilled rice pudding enriched with saffron strands, almonds, and pistachios.',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  visitType: string;
}

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Amit Kumar Verma',
    location: 'Giridih, Jharkhand',
    rating: 5,
    date: 'Sample review · Editable',
    visitType: 'Family Dinner',
    text: 'Wonderful stop for a peaceful family dinner near Jarbad. The Paneer Butter Masala and garlic naan tasted genuinely fresh, and the dining hall was spotless.',
  },
  {
    id: 'rev-2',
    author: 'Priya Singh',
    location: 'Chamarkho, Jarbad',
    rating: 5,
    date: 'Sample review · Editable',
    visitType: 'Weekend Lunch',
    text: 'Very polite staff and spacious parking right outside the restaurant. Our grandparents and kids both felt comfortable, and the Handi Biryani was a favourite.',
  },
  {
    id: 'rev-3',
    author: 'Rakesh Mahto',
    location: 'Bagodar, Jharkhand',
    rating: 5,
    date: 'Sample review · Editable',
    visitType: 'Family Celebration',
    text: 'True to its name, the surroundings are green and calm. Service was timely even with our large family group, and pricing is very reasonable for the quality.',
  },
  {
    id: 'rev-4',
    author: 'Sunita Devi',
    location: 'Hazaribagh Road',
    rating: 4,
    date: 'Sample review · Editable',
    visitType: 'Highway Stopover',
    text: 'Clean washrooms, hygienic kitchen, and warm homestyle food. Their masala chai and crispy starters made our evening journey much more pleasant.',
  },
];

export type GalleryCategory =
  | 'Interior & Seating'
  | 'Food & Dishes'
  | 'Exterior & Parking'
  | 'Family Events';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Interior & Seating',
  'Food & Dishes',
  'Exterior & Parking',
  'Family Events',
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  src: string;
  aspect: 'landscape' | 'portrait';
  cropCorner?: boolean;
  isReal?: boolean;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-real-feast',
    title: 'Signature Family Table Spread',
    category: 'Food & Dishes',
    caption: 'A real spread served at Hotel Green Valley: Chilli Paneer, crispy starters, masala chana, rich curry, paratha, veg fried rice, and fresh cucumber salad.',
    src: IMAGES.realFeast,
    aspect: 'landscape',
    cropCorner: true,
    isReal: true,
  },
  {
    id: 'gal-real-paneer',
    title: 'Fresh Chilli Paneer',
    category: 'Food & Dishes',
    caption: 'Golden cottage cheese cubes tossed with crunchy green capsicum and savoury house chilli-garlic seasoning.',
    src: IMAGES.realChilliPaneer,
    aspect: 'landscape',
    isReal: true,
  },
  {
    id: 'gal-real-interior',
    title: 'Air-Conditioned Family Dining Hall',
    category: 'Interior & Seating',
    caption: 'Our clean, air-conditioned indoor dining room with cushioned booth seating and wide tables for families and groups.',
    src: IMAGES.realInterior,
    aspect: 'landscape',
    cropCorner: true,
    isReal: true,
  },
  {
    id: 'gal-real-ceiling',
    title: 'Ambient Lighting & Ceiling Design',
    category: 'Interior & Seating',
    caption: 'Modern curved ceiling design with warm amber cove lighting inside the AC dining hall.',
    src: IMAGES.realCeiling,
    aspect: 'landscape',
    cropCorner: true,
    isReal: true,
  },
  {
    id: 'gal-1',
    title: 'Evening Courtyard & Terrace',
    category: 'Family Events',
    caption: 'Warm lantern-lit outdoor terrace framed by greenery, ideal for relaxed family dinners and small gatherings.',
    src: IMAGES.hero,
    aspect: 'landscape',
  },
  {
    id: 'gal-3',
    title: 'Handi Dum Biryani',
    category: 'Food & Dishes',
    caption: 'Slow-steamed saffron basmati biryani served piping hot in a traditional clay handi with fresh cucumber raita.',
    src: IMAGES.biryani,
    aspect: 'landscape',
  },
  {
    id: 'gal-5',
    title: 'Open Parking & Lush Exterior',
    category: 'Exterior & Parking',
    caption: 'Paved, convenient parking courtyard surrounded by manicured hedges and greenery right off the Jarbad road.',
    src: IMAGES.exterior,
    aspect: 'landscape',
  },
  {
    id: 'gal-6',
    title: 'Hospitality at the Courtyard',
    category: 'Interior & Seating',
    caption: 'A warm welcome from our family team every day in the sunlit veranda garden.',
    src: IMAGES.owner,
    aspect: 'portrait',
  },
];

export const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Menu', route: '/menu' },
  { label: 'Services', route: '/services' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  cropCorner?: boolean;
  ctaLabel: string;
  occasion: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'srv-dining',
    number: '01',
    title: 'Air-Conditioned Family Dining',
    subtitle: 'Dine-In · Lunch & Dinner',
    description:
      'Relax in our spotless, air-conditioned indoor dining hall featuring comfortable booth seating, warm ambient lighting, and freshly prepared North Indian, tandoor, and Chinese meals.',
    highlights: [
      'Dual AC cooling with quiet, spacious booth seating',
      'Separate vegetarian & non-vegetarian kitchen care',
      'Mild, kid-friendly spice adjustments on request',
    ],
    image: IMAGES.realInterior,
    cropCorner: true,
    ctaLabel: 'Book a Family Table',
    occasion: 'Family Dining',
  },
  {
    id: 'srv-events',
    number: '02',
    title: 'Celebrations & Small Gatherings',
    subtitle: 'Birthdays · Anniversaries · Group Meals',
    description:
      'Host intimate family celebrations, birthday dinners, or group get-togethers with customized group platters, attentive table service, and a welcoming setting for elders and children.',
    highlights: [
      'Group seating arrangements for 10 to 40+ guests',
      'Custom vegetarian & non-vegetarian starter spreads',
      'Pre-booked preparation so food arrives piping hot',
    ],
    image: IMAGES.realFeast,
    cropCorner: true,
    ctaLabel: 'Inquire for an Event',
    occasion: 'Birthday / Anniversary',
  },
  {
    id: 'srv-takeaway',
    number: '03',
    title: 'Highway Stopover & Takeaway',
    subtitle: 'Quick Parcels · Spacious Parking',
    description:
      'Travelling through Jarbad or Chamarkho? Pull right into our wide open parking courtyard for hygienic refreshments, freshly packed takeaway parcels, masala chai, and clean facilities.',
    highlights: [
      'Wide open courtyard parking right off the road',
      'Advance phone orders ready when you arrive',
      'Leak-proof parcel packaging for journeys',
    ],
    image: IMAGES.exterior,
    ctaLabel: 'Schedule a Pickup / Stop',
    occasion: 'Quick Highway Stop',
  },
  {
    id: 'srv-stays',
    number: '04',
    title: 'Comfortable Rooms & Stay Inquiries',
    subtitle: 'Clean Lodging · Advance Request',
    description:
      'Need a peaceful overnight stop near Chamarkho, Jarbad? Reach out to our front desk by call or WhatsApp to check room availability, family stay options, and current tariff details.',
    highlights: [
      'Quiet green surroundings away from city noise',
      'Direct on-site parking and fresh in-house dining',
      'Call or message for current availability & rates',
    ],
    image: IMAGES.hero,
    ctaLabel: 'Ask About Room Availability',
    occasion: 'Room / Stay Inquiry',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do you have air-conditioned seating and parking?',
    answer:
      'Yes, Hotel Green Valley offers a clean air-conditioned family dining hall with comfortable booth seating along with a wide open courtyard parking area for cars and two-wheelers.',
  },
  {
    question: 'How do I book a table for a family dinner or birthday?',
    answer:
      'Use our quick Table Booking & Inquiry form on the Contact page. Once you submit, a neatly formatted WhatsApp message is prepared with your details so you can send it straight to +91 92880 20021 for confirmation.',
  },
  {
    question: 'Are both vegetarian and non-vegetarian dishes available?',
    answer:
      'Yes, our menu includes a full range of vegetarian paneer curries, dals, starters, breads, and Chinese dishes alongside home-style chicken curry, tandoori tikka, egg curry, and biryani.',
  },
  {
    question: 'Can I pre-order food for takeaway before arriving?',
    answer:
      'Absolutely. You can shortlist dishes directly on the Menu page and send your order inquiry on WhatsApp, or call us at +91 92880 20021 so your parcel is ready when you reach.',
  },
];

export interface BookingDetails {
  name: string;
  phone: string;
  guests: string;
  date: string;
  timeSlot: string;
  occasion: string;
  message: string;
}

export function buildBookingWhatsAppMessage(data: BookingDetails): string {
  const note = data.message.trim() || 'None';
  return [
    'Namaste *Hotel Green Valley*! 🙏',
    '',
    'I would like to submit a *Table Booking / Inquiry*:',
    '────────────────────────',
    `• *Guest Name:* ${data.name.trim()}`,
    `• *Contact Number:* ${data.phone.trim()}`,
    `• *Guests:* ${data.guests}`,
    `• *Preferred Date:* ${data.date}`,
    `• *Time Slot:* ${data.timeSlot}`,
    `• *Occasion:* ${data.occasion}`,
    `• *Special Request:* ${note}`,
    '────────────────────────',
    'Location: Chamarkho, Jarbad, Jharkhand 825108',
    'Please confirm availability. Thank you! ✨',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/919288020021?text=${encodeURIComponent(message)}`;
}

export function buildOrderWhatsAppMessage(
  items: { name: string; qty: number; price: number }[],
  estimatedTotal: number
): string {
  const lines = items.map(
    (item) => `• ${item.name} × ${item.qty} (₹${item.price * item.qty})`
  );
  return [
    'Namaste *Hotel Green Valley*! 🙏',
    '',
    'I would like to inquire about the following *Menu Items*:',
    '────────────────────────',
    ...lines,
    '────────────────────────',
    `*Estimated Total:* ₹${estimatedTotal} (indicative)`,
    'Please confirm availability & preparation time. Thank you!',
  ].join('\n');
}
