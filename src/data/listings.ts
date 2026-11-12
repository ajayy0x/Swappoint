import iphone from "@/assets/phone-iphone.jpg";
import samsung from "@/assets/phone-samsung.jpg";
import pixel from "@/assets/phone-pixel.jpg";
import android from "@/assets/phone-android.jpg";
import toyota from "@/assets/car-toyota.jpg";
import lexus from "@/assets/car-lexus.jpg";
import mercedes from "@/assets/car-mercedes.jpg";
import honda from "@/assets/car-honda.jpg";
import type { Confidence, ValueRange } from "@/lib/valuation";

export type Category = "phones" | "cars";
export type Condition = "Brand New" | "Foreign Used" | "Nigerian Used" | "Refurbished";
export type Preference = "sell" | "swap" | "both";

export const PHONE_BRANDS = ["iPhone", "Samsung", "Pixel", "Tecno", "Infinix", "Xiaomi"] as const;
export const CAR_BRANDS = [
  "Toyota",
  "Lexus",
  "Mercedes",
  "BMW",
  "Honda",
  "Hyundai",
  "Kia",
  "Nissan",
  "Ford",
] as const;
export const CONDITIONS: Condition[] = ["Brand New", "Foreign Used", "Nigerian Used", "Refurbished"];
export const LOCATIONS = [
  "Lagos",
  "Abuja",
  "Port Harcourt",
  "Ibadan",
  "Enugu",
  "Kano",
  "Benin City",
] as const;

export const PREFERENCE_LABEL: Record<Preference, string> = {
  sell: "Sell Only",
  swap: "Swap Only",
  both: "Sell or Swap",
};

export interface Seller {
  name: string;
  initials: string;
  verified: boolean;
  phoneVerified: boolean;
  idVerified: boolean;
  rating: number;
  trades: number;
  joined: string;
}

export interface Listing {
  id: string;
  category: Category;
  brand: string;
  model: string;
  title: string;
  image: string;
  aiValue: ValueRange;
  confidence: Confidence;
  askingPrice: number;
  location: string;
  area: string;
  condition: Condition;
  preference: Preference;
  desiredItem?: string;
  specs: Record<string, string>;
  description: string;
  seller: Seller;
  postedDaysAgo: number;
  views: number;
  featured?: boolean;
}

const sellers: Record<string, Seller> = {
  tolu: { name: "Tolu Adebayo", initials: "TA", verified: true, phoneVerified: true, idVerified: true, rating: 4.9, trades: 32, joined: "Mar 2024" },
  chidi: { name: "Chidi Okafor", initials: "CO", verified: true, phoneVerified: true, idVerified: true, rating: 4.8, trades: 18, joined: "Jan 2025" },
  amina: { name: "Amina Bello", initials: "AB", verified: true, phoneVerified: true, idVerified: false, rating: 4.7, trades: 9, joined: "Aug 2025" },
  emeka: { name: "Emeka Nwosu", initials: "EN", verified: true, phoneVerified: true, idVerified: true, rating: 5.0, trades: 51, joined: "Nov 2023" },
  bisi: { name: "Bisi Martins", initials: "BM", verified: false, phoneVerified: true, idVerified: false, rating: 4.5, trades: 4, joined: "Jun 2026" },
  ibrahim: { name: "Ibrahim Musa", initials: "IM", verified: true, phoneVerified: true, idVerified: true, rating: 4.9, trades: 27, joined: "Feb 2024" },
};

export const listings: Listing[] = [
  // ---------- Phones ----------
  {
    id: "iphone-14-pro-lekki",
    category: "phones",
    brand: "iPhone",
    model: "iPhone 14 Pro",
    title: "iPhone 14 Pro 256GB Deep Purple",
    image: iphone,
    aiValue: { low: 980_000, high: 1_120_000 },
    confidence: "High",
    askingPrice: 1_050_000,
    location: "Lagos",
    area: "Lekki Phase 1",
    condition: "Foreign Used",
    preference: "both",
    desiredItem: "Samsung S23 Ultra or cash",
    specs: { Storage: "256GB", RAM: "6GB", Battery: "89% health", Colour: "Deep Purple", Network: "Factory unlocked", "Face ID": "Working" },
    description: "Clean UK-used unit, no scratches, always in a case. Comes with box and original cable.",
    seller: sellers.tolu,
    postedDaysAgo: 1,
    views: 412,
    featured: true,
  },
  {
    id: "iphone-14-pro-max-abuja",
    category: "phones",
    brand: "iPhone",
    model: "iPhone 14 Pro Max",
    title: "iPhone 14 Pro Max 512GB",
    image: iphone,
    aiValue: { low: 1_250_000, high: 1_400_000 },
    confidence: "High",
    askingPrice: 1_380_000,
    location: "Abuja",
    area: "Wuse 2",
    condition: "Foreign Used",
    preference: "sell",
    specs: { Storage: "512GB", RAM: "6GB", Battery: "92% health", Colour: "Deep Purple", Network: "Factory unlocked", "Face ID": "Working" },
    description: "US-used, mint condition. eSIM + physical SIM. Screen protector since day one.",
    seller: sellers.ibrahim,
    postedDaysAgo: 3,
    views: 288,
  },
  {
    id: "samsung-s23-ultra-ikeja",
    category: "phones",
    brand: "Samsung",
    model: "Galaxy S23 Ultra",
    title: "Samsung Galaxy S23 Ultra 256GB Cream",
    image: samsung,
    aiValue: { low: 1_050_000, high: 1_200_000 },
    confidence: "High",
    askingPrice: 1_150_000,
    location: "Lagos",
    area: "Ikeja GRA",
    condition: "Foreign Used",
    preference: "swap",
    desiredItem: "iPhone 14 Pro Max",
    specs: { Storage: "256GB", RAM: "12GB", Battery: "4,900mAh – excellent", Colour: "Cream", Network: "Dual SIM", "S Pen": "Included" },
    description: "Looking to switch to iPhone. Phone is flawless, S Pen included, 45W charger thrown in.",
    seller: sellers.chidi,
    postedDaysAgo: 0,
    views: 196,
    featured: true,
  },
  {
    id: "pixel-8-pro-yaba",
    category: "phones",
    brand: "Pixel",
    model: "Pixel 8 Pro",
    title: "Google Pixel 8 Pro 128GB Mint",
    image: pixel,
    aiValue: { low: 720_000, high: 840_000 },
    confidence: "Medium",
    askingPrice: 780_000,
    location: "Lagos",
    area: "Yaba",
    condition: "Foreign Used",
    preference: "both",
    desiredItem: "iPhone 13 Pro + cash",
    specs: { Storage: "128GB", RAM: "12GB", Battery: "94% health", Colour: "Mint", Network: "Unlocked", Camera: "50MP triple" },
    description: "Best camera phone I have owned. Minor hairline on frame, screen perfect.",
    seller: sellers.amina,
    postedDaysAgo: 2,
    views: 143,
  },
  {
    id: "tecno-camon-30-ph",
    category: "phones",
    brand: "Tecno",
    model: "Camon 30 Pro",
    title: "Tecno Camon 30 Pro 5G 512GB",
    image: android,
    aiValue: { low: 330_000, high: 390_000 },
    confidence: "High",
    askingPrice: 360_000,
    location: "Port Harcourt",
    area: "GRA Phase 2",
    condition: "Brand New",
    preference: "sell",
    specs: { Storage: "512GB", RAM: "12GB", Battery: "5,000mAh", Colour: "Arctic Glow", Network: "5G Dual SIM", Warranty: "11 months left" },
    description: "Sealed in box, bought as a gift. Full warranty card included.",
    seller: sellers.emeka,
    postedDaysAgo: 0,
    views: 87,
  },
  {
    id: "infinix-zero-30-ibadan",
    category: "phones",
    brand: "Infinix",
    model: "Zero 30 5G",
    title: "Infinix Zero 30 5G 256GB",
    image: android,
    aiValue: { low: 240_000, high: 290_000 },
    confidence: "Medium",
    askingPrice: 275_000,
    location: "Ibadan",
    area: "Bodija",
    condition: "Nigerian Used",
    preference: "both",
    desiredItem: "Samsung A55",
    specs: { Storage: "256GB", RAM: "12GB", Battery: "Good", Colour: "Golden Hour", Network: "5G Dual SIM", Camera: "108MP" },
    description: "Used for 6 months, perfect condition. Selfie camera is amazing for content.",
    seller: sellers.bisi,
    postedDaysAgo: 4,
    views: 64,
  },
  {
    id: "xiaomi-note-13-enugu",
    category: "phones",
    brand: "Xiaomi",
    model: "Redmi Note 13 Pro+",
    title: "Xiaomi Redmi Note 13 Pro+ 256GB",
    image: android,
    aiValue: { low: 380_000, high: 440_000 },
    confidence: "Medium",
    askingPrice: 410_000,
    location: "Enugu",
    area: "Independence Layout",
    condition: "Foreign Used",
    preference: "swap",
    desiredItem: "iPhone 12",
    specs: { Storage: "256GB", RAM: "12GB", Battery: "120W fast charge", Colour: "Aurora", Network: "Dual SIM", Camera: "200MP" },
    description: "Want to swap for an iPhone 12 in good condition. Phone is like new.",
    seller: sellers.chidi,
    postedDaysAgo: 5,
    views: 51,
  },
  {
    id: "tecno-phantom-kano",
    category: "phones",
    brand: "Tecno",
    model: "Phantom X2 Pro",
    title: "Tecno Phantom X2 Pro 5G",
    image: android,
    aiValue: { low: 290_000, high: 350_000 },
    confidence: "Low",
    askingPrice: 340_000,
    location: "Kano",
    area: "Nassarawa",
    condition: "Nigerian Used",
    preference: "both",
    specs: { Storage: "256GB", RAM: "12GB", Battery: "Fair", Colour: "Mars Orange", Network: "5G Dual SIM", Camera: "Retractable portrait lens" },
    description: "Small crack on back glass (does not affect use). Priced to go.",
    seller: sellers.ibrahim,
    postedDaysAgo: 6,
    views: 39,
  },
  // ---------- Cars ----------
  {
    id: "toyota-camry-2019-lekki",
    category: "cars",
    brand: "Toyota",
    model: "Camry",
    title: "2019 Toyota Camry LE",
    image: toyota,
    aiValue: { low: 17_800_000, high: 19_600_000 },
    confidence: "High",
    askingPrice: 18_500_000,
    location: "Lagos",
    area: "Lekki",
    condition: "Foreign Used",
    preference: "both",
    desiredItem: "Lexus RX 350 + cash",
    specs: { Year: "2019", Mileage: "48,000 km", Transmission: "Automatic", Engine: "2.5L 4-cyl", Fuel: "Petrol", Customs: "Duty fully paid" },
    description: "Tokunbo, cleared 2025. Accident-free, full service history, reverse camera.",
    seller: sellers.emeka,
    postedDaysAgo: 1,
    views: 932,
    featured: true,
  },
  {
    id: "toyota-camry-2021-abuja",
    category: "cars",
    brand: "Toyota",
    model: "Camry",
    title: "2021 Toyota Camry SE",
    image: toyota,
    aiValue: { low: 26_000_000, high: 28_500_000 },
    confidence: "High",
    askingPrice: 27_000_000,
    location: "Abuja",
    area: "Maitama",
    condition: "Foreign Used",
    preference: "sell",
    specs: { Year: "2021", Mileage: "31,000 km", Transmission: "Automatic", Engine: "2.5L 4-cyl", Fuel: "Petrol", Customs: "Duty fully paid" },
    description: "Very clean SE trim, sport seats, Apple CarPlay. First body.",
    seller: sellers.ibrahim,
    postedDaysAgo: 2,
    views: 610,
  },
  {
    id: "lexus-rx350-2018-ikoyi",
    category: "cars",
    brand: "Lexus",
    model: "RX 350",
    title: "2018 Lexus RX 350 F Sport",
    image: lexus,
    aiValue: { low: 30_500_000, high: 34_000_000 },
    confidence: "High",
    askingPrice: 32_000_000,
    location: "Lagos",
    area: "Ikoyi",
    condition: "Foreign Used",
    preference: "both",
    desiredItem: "Mercedes GLE or cash",
    specs: { Year: "2018", Mileage: "62,000 km", Transmission: "Automatic", Engine: "3.5L V6", Fuel: "Petrol", Customs: "Duty fully paid" },
    description: "F Sport package, panoramic roof, Mark Levinson sound. Thoroughly inspected.",
    seller: sellers.tolu,
    postedDaysAgo: 0,
    views: 1204,
    featured: true,
  },
  {
    id: "lexus-rx450h-2020-ph",
    category: "cars",
    brand: "Lexus",
    model: "RX 450h",
    title: "2020 Lexus RX 450h Hybrid",
    image: lexus,
    aiValue: { low: 44_000_000, high: 48_500_000 },
    confidence: "Medium",
    askingPrice: 47_000_000,
    location: "Port Harcourt",
    area: "Old GRA",
    condition: "Foreign Used",
    preference: "swap",
    desiredItem: "Toyota Land Cruiser Prado",
    specs: { Year: "2020", Mileage: "40,000 km", Transmission: "CVT", Engine: "3.5L V6 Hybrid", Fuel: "Hybrid", Customs: "Duty fully paid" },
    description: "Very fuel efficient hybrid. Looking to swap for a Prado of similar value.",
    seller: sellers.chidi,
    postedDaysAgo: 3,
    views: 455,
  },
  {
    id: "mercedes-c300-2019-vi",
    category: "cars",
    brand: "Mercedes",
    model: "C300",
    title: "2019 Mercedes-Benz C300 AMG Line",
    image: mercedes,
    aiValue: { low: 26_500_000, high: 29_500_000 },
    confidence: "High",
    askingPrice: 28_000_000,
    location: "Lagos",
    area: "Victoria Island",
    condition: "Foreign Used",
    preference: "both",
    desiredItem: "Lexus ES 350",
    specs: { Year: "2019", Mileage: "39,000 km", Transmission: "Automatic", Engine: "2.0L Turbo", Fuel: "Petrol", Customs: "Duty fully paid" },
    description: "AMG Line kit, ambient lighting, Burmester audio. Serviced at the dealer.",
    seller: sellers.amina,
    postedDaysAgo: 1,
    views: 788,
    featured: true,
  },
  {
    id: "mercedes-c200-2017-ibadan",
    category: "cars",
    brand: "Mercedes",
    model: "C200",
    title: "2017 Mercedes-Benz C200",
    image: mercedes,
    aiValue: { low: 16_000_000, high: 18_200_000 },
    confidence: "Medium",
    askingPrice: 17_500_000,
    location: "Ibadan",
    area: "Jericho",
    condition: "Nigerian Used",
    preference: "sell",
    specs: { Year: "2017", Mileage: "88,000 km", Transmission: "Automatic", Engine: "2.0L Turbo", Fuel: "Petrol", Customs: "Registered" },
    description: "Nigerian used, one owner. AC chilling, new tyres fitted this year.",
    seller: sellers.bisi,
    postedDaysAgo: 4,
    views: 302,
  },
  {
    id: "honda-crv-2018-abuja",
    category: "cars",
    brand: "Honda",
    model: "CR-V",
    title: "2018 Honda CR-V EX",
    image: honda,
    aiValue: { low: 16_500_000, high: 18_500_000 },
    confidence: "High",
    askingPrice: 17_200_000,
    location: "Abuja",
    area: "Garki",
    condition: "Foreign Used",
    preference: "both",
    desiredItem: "Toyota RAV4",
    specs: { Year: "2018", Mileage: "57,000 km", Transmission: "CVT", Engine: "1.5L Turbo", Fuel: "Petrol", Customs: "Duty fully paid" },
    description: "Spacious family SUV, sunroof, lane-keep assist. Very economical.",
    seller: sellers.ibrahim,
    postedDaysAgo: 0,
    views: 377,
  },
  {
    id: "honda-crv-2020-benin",
    category: "cars",
    brand: "Honda",
    model: "CR-V",
    title: "2020 Honda CR-V Touring",
    image: honda,
    aiValue: { low: 23_000_000, high: 26_000_000 },
    confidence: "Low",
    askingPrice: 25_500_000,
    location: "Benin City",
    area: "GRA",
    condition: "Foreign Used",
    preference: "swap",
    desiredItem: "Lexus RX 350",
    specs: { Year: "2020", Mileage: "45,000 km", Transmission: "CVT", Engine: "1.5L Turbo", Fuel: "Petrol", Customs: "Duty fully paid" },
    description: "Top Touring trim, leather, hands-free tailgate. Open to swap + cash.",
    seller: sellers.emeka,
    postedDaysAgo: 5,
    views: 214,
  },
];

export function getListing(id: string): Listing | undefined {
  return listings.find((l) => l.id === id);
}

/** The signed-in user's own listings (placeholder data). */
export const myListingIds = ["iphone-14-pro-lekki", "toyota-camry-2019-lekki", "lexus-rx350-2018-ikoyi"];
export const savedListingIds = ["samsung-s23-ultra-ikeja", "mercedes-c300-2019-vi", "pixel-8-pro-yaba"];
