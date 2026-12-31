export type Category = "designer" | "suits" | "linen" | "florals" | "trousers";
export type Cut = "top" | "bottom" | "suit" | "waistcoat";
export type Shot = { src: string; pos?: string };
export type Product = {
  slug: string; name: string; price: number; category: Category; women?: boolean; cut: Cut;
  /** designer pieces are only cut to measure, so they carry no ready sizes */
  commission?: boolean;
  colour: { name: string; hex: string }; group?: string;
  line: string; story: string; cloth: string; details: string[]; care: string; shots: Shot[];
};

export const categories: { id: Category | "women"; name: string; blurb: string }[] = [
  { id: "designer", name: "Designer collection", blurb: "Hand-worked coats for receptions, weddings and the stage. Each one is cut for a single person." },
  { id: "suits", name: "Suits", blurb: "Two-piece suits and waistcoats for the wedding season." },
  { id: "linen", name: "Linen", blurb: "One shirt, many possibilities. Trousers for work, denim for weekends." },
  { id: "florals", name: "Florals", blurb: "Four prints, cut as proper shirts." },
  { id: "trousers", name: "Trousers", blurb: "Easy linen trousers, made to sit at your waist." },
  { id: "women", name: "Women", blurb: "The same linen, cut for women." },
];

const i = (n: string, pos?: string): Shot => ({ src: `/images/${n}.jpg`, pos });
const linen = { cut: "top" as Cut, category: "linen" as Category, group: "linen", cloth: "Washed linen", care: "Machine wash cold on gentle, dry in shade, iron while slightly damp." };
const floral = { cut: "top" as Cut, category: "florals" as Category, group: "florals", cloth: "Printed shirting", care: "Machine wash cold inside out, dry in shade, warm iron." };

export const products: Product[] = [
  { slug: "sher-tuxedo", name: "Sher tuxedo", price: 64000, category: "designer", cut: "suit", commission: true, colour: { name: "Black and gold", hex: "#1b1718" },
    line: "A lion, embroidered by hand down one sleeve.", story: "Every masterpiece begins with a single stitch. The lion's mane runs from shoulder to cuff in gold thread, beadwork and sequins, set against a plain black shawl-lapel coat so nothing competes with it.",
    cloth: "Black suiting, gold hand embroidery", details: ["Shawl lapel, single button", "Hand embroidery on the right sleeve", "Pocket square included", "Cut to your measurements only"], care: "Dry clean only. Store on a broad hanger in the garment cover.",
    shots: [i("sher"), i("sleeve", "50% 30%"), i("lion")] },
  { slug: "midnight-sash-bandhgala", name: "Midnight sash bandhgala", price: 38500, category: "designer", cut: "suit", commission: true, colour: { name: "Midnight blue", hex: "#16233f" },
    line: "Sequin sash, asymmetric hem, gold chain.", story: "It started as a pen sketch in the studio. Bands of midnight sequin cross the left front, repeat on the collar and cuffs, and stop at a slanted hem. Made for receptions, sangeets and anyone about to walk on stage.",
    cloth: "Matte premium suiting, sequin work", details: ["Band collar with sequin inlay", "Asymmetric front hem", "Gold metal buttons and chain brooch", "Flap pockets with sequin trim"], care: "Dry clean only.",
    shots: [i("coat", "50% 45%"), i("coatworn", "50% 30%"), i("sketch", "50% 20%")] },
  { slug: "blush-linen-suit", name: "Blush linen suit", price: 24900, category: "suits", cut: "suit", colour: { name: "Blush", hex: "#eebfc8" },
    line: "For the wedding that starts at noon.", story: "A soft two-button jacket and flat-front trousers in blush linen. Light enough for a garden mandap, and it takes a printed shirt without shouting.",
    cloth: "Mid-weight linen", details: ["Two-button notch lapel", "Patch pockets", "Flat-front trousers", "Shirt sold separately"], care: "Dry clean, steam to refresh.",
    shots: [i("blush", "50% 40%"), i("pinkflat")] },
  { slug: "lagoon-suit", name: "Lagoon suit", price: 26900, category: "suits", cut: "suit", colour: { name: "Lagoon", hex: "#2f97a6" },
    line: "Slim, bright and entirely sure of itself.", story: "A clean two-piece in lagoon blue. Wear it with the Blue poppy shirt and matching bow tie for a reception, or break it up with cream trousers for the beach.",
    cloth: "Stretch suiting", details: ["Two-button notch lapel", "Slim tapered trouser", "Matching bow tie", "Shirt sold separately"], care: "Dry clean only.",
    shots: [i("teal", "50% 25%"), i("bluecafe", "50% 40%")] },
  { slug: "lagoon-waistcoat", name: "Lagoon waistcoat", price: 6490, category: "suits", cut: "waistcoat", colour: { name: "Lagoon", hex: "#2f97a6" },
    line: "The suit's best part, on its own.", story: "Five buttons and a clean V, cut close at the waist. Made from the same cloth as the Lagoon suit so the two can be worn together.",
    cloth: "Stretch suiting", details: ["Five-button front", "Adjustable back strap", "Two welt pockets"], care: "Dry clean only.",
    shots: [i("waistcoat", "50% 12%"), i("teal", "50% 25%")] },
  { ...linen, slug: "chambray-linen-shirt", name: "Chambray linen shirt", price: 3490, colour: { name: "Chambray", hex: "#7f9cc9" },
    line: "Band collar, full sleeve, soft from day one.", story: "The shirt the linen edit was built around. A neat band collar means it never needs a tie and never looks like it forgot one.",
    details: ["Band collar", "Full button placket", "Single-button cuffs", "Curved hem, wears in or out"], shots: [i("chambray-d"), i("chambray"), i("rack")] },
  { ...linen, slug: "graphite-linen-shirt", name: "Graphite linen shirt", price: 3490, colour: { name: "Graphite", hex: "#5d6163" },
    line: "The one that goes with the black jeans.", story: "The same band-collar cut in a cool graphite with a slubby, two-tone weave. Sharp under a blazer, easy without one.",
    details: ["Band collar", "Full button placket", "Single-button cuffs", "Curved hem"], shots: [i("graphite-d"), i("graphite"), i("rack")] },
  { ...linen, slug: "cocoa-linen-shirt", name: "Cocoa linen shirt", price: 3490, colour: { name: "Cocoa", hex: "#4b372b" },
    line: "A classic collar in deep brown.", story: "A regular shirt collar and a deep cocoa that sits well against cream trousers and warm skin. Cut in every size we make, and every size in between.",
    details: ["Classic collar", "Full button placket", "Sleeves roll cleanly", "Curved hem"], shots: [i("cocoa-d"), i("cocoa"), i("family", "50% 40%")] },
  { ...linen, group: undefined, women: true, slug: "cocoa-linen-shirt-women", name: "Cocoa linen shirt, women's", price: 3490, colour: { name: "Cocoa", hex: "#4b372b" },
    line: "Same cloth, cut for women.", story: "Our cocoa linen with a narrower shoulder and a little shape through the waist. Roll the sleeves and leave it untucked.",
    details: ["Classic collar", "Shaped waist", "Roll-up sleeves", "Curved hem"], shots: [i("cocoaw"), i("family", "50% 40%")] },
  { ...floral, slug: "hibiscus-shirt", name: "Hibiscus shirt", price: 3290, colour: { name: "Hibiscus", hex: "#d94a74" },
    line: "Pink blooms on dusty mauve.", story: "Loud in the right way. The print is placed so the flowers run across the button front instead of breaking at it.",
    details: ["Classic collar", "Contrast inner cuff", "Straight hem", "Coconut-tone buttons"], shots: [i("pinkflat"), i("pinkworn", "50% 25%"), i("pinkporch")] },
  { ...floral, slug: "monsoon-garden-shirt", name: "Monsoon garden shirt", price: 3290, colour: { name: "Monsoon green", hex: "#3f8a3c" },
    line: "Palm leaves over navy stripes.", story: "Big green leaves and red hibiscus over a navy stripe. It was made for the beach and does very well at a Friday dinner.",
    details: ["Classic collar", "Contrast inner cuff", "Curved hem", "Dark buttons"], shots: [i("greenflat"), i("greenworn"), i("greenwall"), i("greenbeach")] },
  { ...floral, slug: "blue-poppy-shirt", name: "Blue poppy shirt", price: 3290, colour: { name: "Poppy blue", hex: "#3aa3b8" },
    line: "Watercolour blue on white.", story: "Watercolour poppies on a clean white ground. The easiest of the four to wear, and the one we put under the Lagoon suit.",
    details: ["Classic collar", "Single-button cuffs", "Curved hem", "White buttons"], shots: [i("blueflat"), i("bluecafe", "50% 40%")] },
  { ...floral, slug: "ash-palm-shirt", name: "Ash palm shirt", price: 3290, colour: { name: "Ash", hex: "#8d8b88" },
    line: "A print for people who don't wear prints.", story: "Charcoal palms on warm ivory. From across the room it reads as texture; up close it is a whole forest.",
    details: ["Classic collar", "Single-button cuffs", "Curved hem", "Ivory buttons"], shots: [i("palmflat"), i("palmworn", "50% 25%"), i("palmcafe")] },
  { slug: "ecru-linen-trousers", name: "Ecru linen trousers", price: 3990, category: "trousers", cut: "bottom", colour: { name: "Ecru", hex: "#d8c7a4" },
    line: "Straight leg, soft drape, no fuss.", story: "Full enough to move in, narrow enough to look tailored. Made to pair with every shirt in the linen edit.",
    cloth: "Washed linen", details: ["Flat front", "Side pockets", "Straight leg", "Hem finished to your length"], care: "Machine wash cold on gentle, iron while slightly damp.", shots: [i("trouser"), i("trouser-d"), i("chambray")] },
];

export const bySlug = (s: string) => products.find((p) => p.slug === s);
export const inCategory = (c: string) => (c === "women" ? products.filter((p) => p.women) : products.filter((p) => p.category === c));
export const sizes = ["S", "M", "L", "XL", "2XL", "3XL"];

export type Measure = { id: string; name: string; min: number; max: number; start: number; how: string };
const M: Record<string, Measure> = {
  neck: { id: "neck", name: "Neck", min: 13, max: 20, start: 15.5, how: "Wrap the tape where a collar sits. Keep one finger inside it." },
  shoulder: { id: "shoulder", name: "Shoulder", min: 14, max: 23, start: 18, how: "Across the back, from one shoulder bone to the other." },
  chest: { id: "chest", name: "Chest", min: 32, max: 56, start: 40, how: "Around the fullest part, tape level, arms relaxed." },
  waist: { id: "waist", name: "Waist", min: 26, max: 54, start: 34, how: "Around your middle, just above the navel. Breathe out normally." },
  sleeve: { id: "sleeve", name: "Sleeve", min: 20, max: 29, start: 24.5, how: "Shoulder bone to wrist bone, with the arm slightly bent." },
  length: { id: "length", name: "Length", min: 24, max: 36, start: 29, how: "From the base of the collar to where you want the hem." },
  hip: { id: "hip", name: "Hip", min: 32, max: 56, start: 39, how: "Around the fullest part of the seat, feet together." },
  thigh: { id: "thigh", name: "Thigh", min: 18, max: 34, start: 23, how: "Around the fullest part of one thigh." },
  leg: { id: "leg", name: "Leg length", min: 34, max: 48, start: 40, how: "From the waistband down to where the trouser should end." },
};
export const measuresFor: Record<Cut, Measure[]> = {
  top: [M.neck, M.shoulder, M.chest, M.waist, M.sleeve, M.length],
  waistcoat: [M.shoulder, M.chest, M.waist, M.length],
  bottom: [M.waist, M.hip, M.thigh, M.leg],
  suit: [M.neck, M.shoulder, M.chest, M.waist, M.sleeve, M.length, M.hip, M.leg],
};
