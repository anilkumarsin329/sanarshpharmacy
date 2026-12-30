export type Kind =
  | "carton" | "bottle" | "syrup" | "jar" | "pump" | "dropper" | "tube" | "inhaler" | "sachet"
  | "thermometer" | "bpmonitor" | "oximeter" | "glucometer" | "bandage" | "kit";

export type Product = {
  slug: string; name: string; brand: string; category: string; kind: Kind;
  color: string; accent: string; mrp: number; price: number; pack: string; rx: boolean;
  concerns: string[]; desc: string; contains: string; stock: boolean;
};

export type Category = { slug: string; name: string; blurb: string; cover: string; tint: string };
export const categories: Category[] = [
  { slug: "medicines", name: "Medicines", blurb: "Everyday relief and prescription tablets, syrups and inhalers", cover: "paracetamol-500", tint: "#cfeadf" },
  { slug: "vitamins", name: "Vitamins & supplements", blurb: "Daily nutrition for energy, bones and immunity", cover: "daily-multivitamin", tint: "#ffe3a3" },
  { slug: "ayurveda", name: "Ayurveda", blurb: "Classical herbs in modern, measured packs", cover: "ashwagandha-capsules", tint: "#d6ebb4" },
  { slug: "skin-care", name: "Skin & personal care", blurb: "Gentle cleansers, sunscreen and serums", cover: "aloe-body-lotion", tint: "#f9d3c8" },
  { slug: "devices", name: "Health devices", blurb: "Check blood pressure, sugar and fever at home", cover: "bp-monitor", tint: "#c9e2f2" },
  { slug: "baby-care", name: "Baby care", blurb: "Mild washes, lotions and creams for little ones", cover: "baby-lotion", tint: "#fbe0c0" },
  { slug: "first-aid", name: "First aid", blurb: "Dressings, antiseptics and ready kits", cover: "first-aid-kit", tint: "#f6cfcf" },
  { slug: "nutrition", name: "Fitness & nutrition", blurb: "Protein, hydration and healthy fibre", cover: "whey-protein", tint: "#ddd5f0" },
];

export type Concern = { slug: string; name: string; blurb: string; tips: string[]; doctor: string };
export const concerns: Concern[] = [
  { slug: "cold-fever", name: "Cold & fever", blurb: "Relief for fever, blocked nose and sore throat.", tips: ["Rest, and drink water, soup or ORS through the day.", "Measure your temperature and note the time of each reading.", "Check the label of every cold remedy: many already contain paracetamol, so doubling up is easy."], doctor: "See a doctor if fever lasts more than three days, or sooner with breathlessness, a stiff neck, a rash or confusion." },
  { slug: "diabetes", name: "Diabetes care", blurb: "Monitoring supplies and prescribed medicines.", tips: ["Record readings with the time and what you last ate.", "Check your feet daily for cuts or sores.", "Keep a quick sugar source with you in case of low sugar."], doctor: "Speak to your doctor before changing any dose, and seek urgent care for drowsiness, vomiting or very high readings." },
  { slug: "heart", name: "Heart & blood pressure", blurb: "Home monitors and prescribed heart medicines.", tips: ["Measure blood pressure at the same time each day, seated and rested.", "Cut down on salt, including pickles, papad and packaged snacks.", "Take prescribed tablets daily even when you feel well."], doctor: "Chest pain, sudden weakness on one side or trouble speaking is an emergency. Call 112." },
  { slug: "digestion", name: "Digestion", blurb: "Acidity, constipation and upset stomach.", tips: ["Eat smaller meals and leave a few hours between dinner and bed.", "Add fibre slowly and drink more water with it.", "For loose motions, start ORS early."], doctor: "See a doctor for blood in stools, black stools, unexplained weight loss or pain that keeps returning." },
  { slug: "skin", name: "Skin health", blurb: "Daily care for dry, oily and sensitive skin.", tips: ["Use a broad-spectrum sunscreen every morning and reapply outdoors.", "Introduce one new product at a time.", "Patch test on the inner arm first."], doctor: "See a dermatologist for a spreading rash, a changing mole or acne that leaves scars." },
  { slug: "joints", name: "Joints & muscles", blurb: "Support for aches, sprains and stiff joints.", tips: ["Rest a fresh sprain and cool it with a wrapped ice pack.", "Keep moving gently; long rest can make stiffness worse.", "Do not apply pain balm on broken skin."], doctor: "See a doctor if a joint is hot, very swollen, or cannot take your weight." },
  { slug: "immunity", name: "Immunity & energy", blurb: "Vitamins, minerals and everyday nutrition.", tips: ["Food first: pulses, eggs, greens, fruit and nuts cover most needs.", "Avoid taking several supplements with the same vitamin.", "Keep vaccinations up to date."], doctor: "Tiredness that lasts for weeks deserves a blood test, not only a supplement." },
  { slug: "sleep", name: "Sleep & stress", blurb: "Calmer evenings and steadier routines.", tips: ["Keep the same waking time every day, weekends included.", "Avoid tea and coffee from late afternoon.", "Keep screens out of the last half hour before bed."], doctor: "Talk to a doctor if poor sleep lasts beyond a few weeks or low mood comes with it." },
];

const G = "#1f8a5b", T = "#028d7a", D = "#043f3c", L = "#4bac33", S = "#ffb81c", C = "#ef6a4c", B = "#2b7fc0", P = "#7a5bb5", R = "#d2413f", W = "#8a5a33";
type Row = [string, string, string, string, Kind, string, string, number, number, string, string, string, string];
// slug, name, brand, category, kind, colour, accent, mrp, price, pack, concerns, contains, description
const otc: Row[] = [
  ["paracetamol-500", "Paracetamol 500 mg", "Sanarsh Essentials", "medicines", "carton", T, L, 32, 27, "Strip of 15 tablets", "cold-fever joints", "Paracetamol 500 mg", "A widely used tablet for fever and mild to moderate pain."],
  ["antacid-chewable", "Antacid Chewable, Mint", "Sanarsh Essentials", "medicines", "bottle", "#35a7a0", T, 145, 119, "Bottle of 60 tablets", "digestion", "Calcium carbonate, magnesium hydroxide", "Mint-flavoured chewable tablets for occasional acidity and heartburn."],
  ["saline-nasal-spray", "Saline Nasal Spray", "ClearNest", "medicines", "dropper", B, "#8cc8ee", 120, 99, "30 ml bottle", "cold-fever", "Sodium chloride 0.65% w/v", "Drug-free saline that loosens mucus and moistens a dry, blocked nose."],
  ["calamine-lotion", "Calamine Soothing Lotion", "DermaLeaf", "medicines", "pump", "#ee9aa2", C, 160, 136, "100 ml bottle", "skin", "Calamine, zinc oxide", "Cooling lotion for itching from prickly heat, sunburn and insect bites."],
  ["pain-relief-gel", "Pain Relief Gel", "FlexiMove", "medicines", "tube", C, S, 135, 112, "50 g tube", "joints", "Methyl salicylate, menthol", "Warming, non-greasy gel for sore muscles and stiff backs."],
  ["honey-cough-syrup", "Honey & Tulsi Cough Syrup", "VedaRoot", "ayurveda", "syrup", L, S, 130, 109, "100 ml bottle", "cold-fever", "Honey, tulsi, mulethi, ginger", "A soothing herbal syrup for a dry, tickly throat. No added alcohol."],
  ["daily-multivitamin", "Daily Multivitamin", "NutriDawn", "vitamins", "bottle", S, C, 599, 449, "Bottle of 60 tablets", "immunity", "13 vitamins and 9 minerals", "One tablet a day to help fill everyday gaps in your diet."],
  ["vitamin-c-zinc", "Vitamin C + Zinc", "NutriDawn", "vitamins", "bottle", "#f28c28", S, 349, 279, "Bottle of 60 chewables", "immunity cold-fever", "Vitamin C 500 mg, zinc 5 mg", "Orange-flavoured chewables that support normal immune function."],
  ["vitamin-d3", "Vitamin D3 Softgels", "NutriDawn", "vitamins", "jar", "#f3b61f", T, 420, 336, "Jar of 60 softgels", "immunity joints", "Cholecalciferol 1000 IU", "Daily vitamin D3 to support bones and muscles."],
  ["omega-3", "Omega-3 Fish Oil", "NutriDawn", "vitamins", "bottle", B, S, 799, 629, "Bottle of 60 softgels", "heart joints", "Fish oil 1000 mg, EPA and DHA", "Purified fish oil softgels with a lemon finish."],
  ["calcium-magnesium", "Calcium, Magnesium & D3", "Sanarsh Essentials", "vitamins", "bottle", P, T, 380, 304, "Bottle of 60 tablets", "joints", "Calcium 500 mg, magnesium 50 mg, D3 250 IU", "A bone-health combination for adults with low dietary calcium."],
  ["biotin-hair", "Biotin Hair & Nails", "NutriDawn", "vitamins", "jar", "#c85a8e", P, 549, 439, "Jar of 60 tablets", "skin", "Biotin, zinc, selenium", "Nutrients that help maintain normal hair, skin and nails."],
  ["magnesium-glycinate", "Magnesium Glycinate", "NutriDawn", "vitamins", "bottle", "#34508f", "#9ab4ee", 699, 559, "Bottle of 60 capsules", "sleep joints", "Magnesium glycinate", "A gentle form of magnesium for muscle and nerve function."],
  ["ashwagandha-capsules", "Ashwagandha Capsules", "VedaRoot", "ayurveda", "bottle", "#5b8c3a", S, 399, 319, "Bottle of 60 capsules", "sleep immunity", "Ashwagandha root extract 500 mg", "A classical Ayurvedic root, traditionally used for stress and stamina."],
  ["triphala-powder", "Triphala Powder", "VedaRoot", "ayurveda", "jar", W, L, 180, 149, "100 g jar", "digestion", "Amla, haritaki, bibhitaki", "The traditional three-fruit blend for regular digestion."],
  ["chyawanprash", "Chyawanprash", "VedaRoot", "ayurveda", "jar", "#a33d2a", S, 375, 309, "500 g jar", "immunity", "Amla base with classical herbs", "A spoonful of amla-rich tradition for the whole family."],
  ["tulsi-drops", "Tulsi Drops", "VedaRoot", "ayurveda", "dropper", G, L, 199, 165, "30 ml bottle", "immunity cold-fever", "Extract of five types of tulsi", "Concentrated tulsi to add to water or tea."],
  ["herbal-balm", "Herbal Pain Balm", "VedaRoot", "ayurveda", "jar", G, S, 95, 79, "50 g jar", "joints cold-fever", "Menthol, camphor, eucalyptus oil", "A strong, familiar balm for headaches and body aches."],
  ["sunscreen-spf50", "Sunscreen Gel SPF 50", "DermaLeaf", "skin-care", "tube", S, C, 499, 399, "50 g tube", "skin", "Broad-spectrum UVA and UVB filters", "Light gel sunscreen that sets without a white cast."],
  ["aloe-body-lotion", "Aloe Body Lotion", "DermaLeaf", "skin-care", "pump", "#6cbf6b", T, 325, 260, "300 ml pump", "skin", "Aloe vera, glycerin, shea butter", "Everyday moisture that absorbs quickly in humid weather."],
  ["vitamin-c-serum", "Vitamin C Face Serum", "DermaLeaf", "skin-care", "dropper", "#f08a24", D, 599, 479, "30 ml bottle", "skin", "Ethyl ascorbic acid 10%", "Brightening daytime serum. Follow with sunscreen."],
  ["gentle-face-wash", "Gentle Face Wash", "DermaLeaf", "skin-care", "tube", "#43a9b8", L, 249, 205, "100 ml tube", "skin", "Glycerin, niacinamide", "Soap-free cleanser for normal to oily skin."],
  ["hand-sanitizer", "Hand Sanitizer", "Sanarsh Essentials", "skin-care", "pump", B, T, 150, 119, "250 ml pump", "immunity", "Ethyl alcohol 70% v/v", "Quick-drying sanitizer with glycerin for softer hands."],
  ["bp-monitor", "Digital BP Monitor", "PulseWell", "devices", "bpmonitor", D, L, 2499, 1849, "1 unit with arm cuff", "heart", "Automatic upper-arm monitor", "One-button readings with a large display and memory for two users."],
  ["digital-thermometer", "Digital Thermometer", "PulseWell", "devices", "thermometer", T, L, 249, 189, "1 unit", "cold-fever", "Flexible tip, fever beep", "Clear readings with a soft tip and automatic switch-off."],
  ["pulse-oximeter", "Pulse Oximeter", "PulseWell", "devices", "oximeter", B, "#7fe0ff", 1499, 999, "1 unit", "heart cold-fever", "Fingertip SpO₂ and pulse rate", "Compact fingertip monitor with a bright display."],
  ["glucose-monitor", "Blood Glucose Monitor", "PulseWell", "devices", "glucometer", P, S, 1199, 899, "Meter with 25 strips", "diabetes", "Meter, lancing device, 25 strips", "A small-sample meter with clear, large digits."],
  ["baby-lotion", "Baby Moisture Lotion", "LittleNeem", "baby-care", "pump", "#f3a45c", "#7fcfc0", 299, 245, "200 ml pump", "skin", "Oat extract, almond oil", "A mild daily lotion for delicate skin."],
  ["baby-wash", "Tear-free Baby Wash", "LittleNeem", "baby-care", "bottle", "#6fc3d8", S, 275, 225, "200 ml bottle", "skin", "Mild cleansers, chamomile", "Head-to-toe wash that is gentle around the eyes."],
  ["diaper-rash-cream", "Diaper Rash Cream", "LittleNeem", "baby-care", "tube", "#f2887f", "#7fcfc0", 199, 165, "50 g tube", "skin", "Zinc oxide, neem", "A protective barrier cream for each change."],
  ["first-aid-kit", "Family First Aid Kit", "Sanarsh Essentials", "first-aid", "kit", R, "#ffffff", 899, 699, "42-piece kit", "joints", "Dressings, tape, scissors, antiseptic wipes", "The basics for cuts, burns and sprains in one tidy case."],
  ["cotton-bandage", "Cotton Crepe Bandage", "FlexiMove", "first-aid", "bandage", "#e9c9a4", R, 180, 145, "10 cm x 4 m roll", "joints", "Cotton with elastic yarn", "Firm, washable support for sprains and dressings."],
  ["antiseptic-ointment", "Antiseptic Ointment", "Sanarsh Essentials", "first-aid", "tube", R, S, 98, 82, "20 g tube", "skin", "Povidone-iodine 5% w/w", "For minor cuts, grazes and burns."],
  ["whey-protein", "Whey Protein, Cocoa", "CoreFuel", "nutrition", "jar", "#5a3a2a", S, 2799, 2199, "1 kg jar", "immunity", "Whey concentrate and isolate", "Smooth cocoa protein for training days."],
  ["ors-orange", "ORS Orange", "Sanarsh Essentials", "nutrition", "sachet", "#f28c28", T, 24, 21, "21.8 g sachet", "digestion", "Oral rehydration salts", "Replaces fluid and salts lost through loose motions or heat."],
  ["isabgol-husk", "Isabgol Husk", "VedaRoot", "nutrition", "carton", "#7ea54a", W, 210, 175, "100 g pack", "digestion heart", "Psyllium husk", "Natural soluble fibre. Always take with plenty of water."],
  ["electrolyte-powder", "Electrolyte Powder, Lime", "CoreFuel", "nutrition", "sachet", L, D, 299, 239, "Pack of 10 sachets", "immunity", "Sodium, potassium, magnesium", "Sugar-light hydration for workouts and hot days."],
];
const rx: Row[] = [
  ["amoxicillin-500", "Amoxicillin 500 mg", "CuraGen", "medicines", "carton", B, C, 118, 106, "Strip of 10 capsules", "", "Amoxicillin 500 mg", "Penicillin-type antibiotic. Dispensed only against a valid prescription."],
  ["metformin-500", "Metformin SR 500 mg", "CuraGen", "medicines", "carton", P, T, 48, 43, "Strip of 15 tablets", "diabetes", "Metformin hydrochloride 500 mg", "Sustained-release tablet prescribed in type 2 diabetes."],
  ["telmisartan-40", "Telmisartan 40 mg", "CuraGen", "medicines", "carton", R, B, 105, 94, "Strip of 15 tablets", "heart", "Telmisartan 40 mg", "Prescribed for high blood pressure."],
  ["amlodipine-5", "Amlodipine 5 mg", "MediAxis", "medicines", "carton", "#c85a8e", B, 42, 38, "Strip of 15 tablets", "heart", "Amlodipine 5 mg", "Calcium-channel blocker prescribed for blood pressure."],
  ["atorvastatin-10", "Atorvastatin 10 mg", "MediAxis", "medicines", "carton", "#34508f", S, 96, 86, "Strip of 15 tablets", "heart", "Atorvastatin 10 mg", "Statin prescribed to lower cholesterol."],
  ["pantoprazole-40", "Pantoprazole 40 mg", "MediAxis", "medicines", "carton", "#e08a1e", T, 135, 121, "Strip of 15 tablets", "digestion", "Pantoprazole 40 mg", "Prescribed to reduce stomach acid."],
  ["levothyroxine-50", "Levothyroxine 50 mcg", "CuraGen", "medicines", "bottle", "#8a6fc7", C, 178, 160, "Bottle of 100 tablets", "", "Levothyroxine sodium 50 mcg", "Thyroid hormone tablet, taken as prescribed."],
  ["salbutamol-inhaler", "Salbutamol Inhaler", "MediAxis", "medicines", "inhaler", B, "#dff1ff", 165, 149, "200 metered doses", "", "Salbutamol 100 mcg per dose", "Reliever inhaler prescribed for asthma and wheezing."],
];
const make = (isRx: boolean) => (r: Row): Product => ({
  slug: r[0], name: r[1], brand: r[2], category: r[3], kind: r[4], color: r[5], accent: r[6], mrp: r[7], price: r[8], pack: r[9],
  concerns: r[10].split(" ").filter(Boolean), contains: r[11], desc: r[12], rx: isRx, stock: r[0] !== "biotin-hair",
});
export const products: Product[] = [...otc.map(make(false)), ...rx.map(make(true))];
export const bySlug = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<string, Product | undefined>;
export const off = (p: Product) => Math.round((1 - p.price / p.mrp) * 100);
export const img = (slug: string) => `/p/${slug}.webp`;

export type Brand = { slug: string; name: string; about: string; color: string };
export const brands: Brand[] = [
  { slug: "sanarsh-essentials", name: "Sanarsh Essentials", about: "Our own range of everyday basics", color: "#027a6b" },
  { slug: "nutridawn", name: "NutriDawn", about: "Vitamins and minerals", color: "#a35c08" },
  { slug: "vedaroot", name: "VedaRoot", about: "Ayurvedic preparations", color: "#4d7a2f" },
  { slug: "dermaleaf", name: "DermaLeaf", about: "Skin care for Indian weather", color: "#b9432a" },
  { slug: "pulsewell", name: "PulseWell", about: "Home health monitors", color: "#2b6fa8" },
  { slug: "littleneem", name: "LittleNeem", about: "Gentle baby care", color: "#9c5517" },
  { slug: "fleximove", name: "FlexiMove", about: "Muscle and joint support", color: "#b8432f" },
  { slug: "corefuel", name: "CoreFuel", about: "Sports nutrition", color: "#5a3a2a" },
  { slug: "clearnest", name: "ClearNest", about: "Nose and throat care", color: "#23699f" },
  { slug: "curagen", name: "CuraGen", about: "Prescription medicines", color: "#6a4ea6" },
  { slug: "mediaxis", name: "MediAxis", about: "Prescription medicines", color: "#34508f" },
];

export type Coupon = { code: string; title: string; detail: string; min: number };
export const coupons: Coupon[] = [
  { code: "SANARSH10", title: "10% off", detail: "Up to ₹150 off everyday items worth ₹499 or more", min: 499 },
  { code: "FIRST50", title: "Flat ₹50 off", detail: "On everyday items worth ₹299 or more", min: 299 },
  { code: "FREESHIP", title: "Free delivery", detail: "On everyday items worth ₹199 or more", min: 199 },
];

export type Post = { slug: string; title: string; topic: string; cover: string; tint: string; minutes: number; intro: string; body: [string, string][] };
export const posts: Post[] = [
  { slug: "read-a-medicine-label", title: "How to read a medicine label in one minute", topic: "Medicine safety", cover: "paracetamol-500", tint: "#cfeadf", minutes: 3, intro: "The strip in your hand tells you what it is, how strong it is and whether you need a prescription. Here is where to look.", body: [
    ["Find the generic name first", "The brand name is the largest text, but the generic name tells you what the medicine is. Two brands with the same generic name and strength contain the same active ingredient, so taking both can mean a double dose."],
    ["Check strength and form", "500 mg and 650 mg are not interchangeable. Letters such as SR or XR mean the tablet releases slowly, and those tablets should not be crushed or split unless your pharmacist says so."],
    ["Look for the red line and Rx", "In India, a red vertical line on the strip and the Rx symbol mark medicines to be taken only on a doctor's prescription. Antibiotics are the most common example."],
    ["Read expiry and storage", "Check the expiry date before each new strip. Cut strips so the date and batch number stay on the part you keep."]] },
  { slug: "measure-bp-at-home", title: "Measuring blood pressure at home, properly", topic: "Heart health", cover: "bp-monitor", tint: "#c9e2f2", minutes: 4, intro: "Small habits change a reading. Five quiet minutes and the right chair make your numbers far more useful to your doctor.", body: [
    ["Before you start", "Avoid tea, coffee, exercise and smoking for 30 minutes. Empty your bladder, then sit quietly for five minutes."],
    ["Sit the right way", "Rest your back against the chair, keep both feet flat and legs uncrossed, and support your arm so the cuff sits at heart level. Place the cuff on bare skin."],
    ["Take two readings", "Take two readings a minute apart and write both down with the date and time. Do not talk while the cuff inflates."],
    ["What to do with the numbers", "One high reading is not a diagnosis. Share a week of readings with your doctor. If a reading is 180/120 or higher, wait and repeat it; if it stays there, or comes with chest pain, breathlessness or weakness, get emergency help on 112."]] },
  { slug: "ors-done-right", title: "ORS done right: mixing, sipping, storing", topic: "Digestion", cover: "ors-orange", tint: "#ffe3a3", minutes: 3, intro: "ORS works because of its exact balance of salts and glucose. Getting the water right matters more than anything else.", body: [
    ["Use the full sachet and the full water", "Empty the whole sachet into the amount of clean drinking water printed on the pack. Too little water makes it too salty, which is risky for children."],
    ["Add nothing else", "No extra sugar, salt, milk or juice. They change the balance that helps the body absorb water."],
    ["Small sips, often", "Give small sips every few minutes, especially after vomiting. Throw away anything left after 24 hours."],
    ["When to get help", "Sunken eyes, very little urine, unusual sleepiness, or blood in stools need a doctor the same day. For infants, call early."]] },
  { slug: "antibiotics-questions", title: "Four questions to ask before an antibiotic", topic: "Medicine safety", cover: "amoxicillin-500", tint: "#ddd5f0", minutes: 3, intro: "Antibiotics treat bacteria, not the viruses behind most colds. Asking a little more protects you and everyone around you.", body: [
    ["Do I need it?", "Ask whether the infection is likely to be bacterial. For most coughs and colds, rest and fluids are the treatment."],
    ["How exactly should I take it?", "Ask about timing, food and how many days. Take it exactly as prescribed, and call the doctor before stopping early."],
    ["What should I watch for?", "Tell the doctor about past allergies. A rash, swelling or trouble breathing needs urgent care."],
    ["What about leftovers?", "Never save or share them. A half course from last year is the wrong medicine for today's illness."]] },
  { slug: "store-medicines-at-home", title: "Where to keep medicines in an Indian home", topic: "Home care", cover: "first-aid-kit", tint: "#f6cfcf", minutes: 3, intro: "The bathroom cabinet and the kitchen shelf are the two most popular places, and the two worst.", body: [
    ["Cool, dry and dark", "Heat and moisture break medicines down. A bedroom cupboard away from windows is better than a bathroom or a shelf near the stove."],
    ["Only some need the fridge", "Refrigerate only if the label says so. Keep those in the middle of the fridge, not the door and never the freezer."],
    ["High and out of sight", "Children climb. Use a closed box on a high shelf, and avoid calling medicine a sweet."],
    ["Clear out twice a year", "Pick two dates a year to check expiry. Ask your pharmacist how to dispose of old medicines."]] },
  { slug: "better-sleep-routine", title: "A calmer hour before bed", topic: "Sleep", cover: "magnesium-glycinate", tint: "#c9e2f2", minutes: 3, intro: "Most adults need at least seven hours. The hour before bed decides how easily they come.", body: [
    ["Fix the morning first", "A steady waking time sets your body clock better than a strict bedtime. Get daylight soon after you wake."],
    ["Move caffeine earlier", "Caffeine can linger for many hours. Make the last cup of tea or coffee an early-afternoon one."],
    ["Dim, cool and quiet", "Lower the lights an hour before bed, keep the room cool, and charge the phone outside the bedroom."],
    ["If it does not help", "Loud snoring with daytime sleepiness, or poor sleep for more than a few weeks, is worth a doctor's visit. Do not start sleeping tablets on your own."]] },
];

export const faqs: { group: string; items: [string, string][] }[] = [
  { group: "Orders & delivery", items: [
    ["How do I track an order?", "Open Account, then Orders, and choose the order. You will see each stage from placed to delivered."],
    ["What does delivery cost?", "Delivery is ₹49, and free when your items total ₹499 or more."],
    ["Can I cancel an order?", "Yes, from the order page at any time before it is shipped."]] },
  { group: "Prescriptions", items: [
    ["Which items need a prescription?", "Anything marked “Prescription needed”. You can add it to your cart, but checkout asks for a prescription before the order can be placed."],
    ["What makes a prescription valid?", "It should be clear and show the doctor's name, registration number and signature, the patient's name, the date, and the medicine with its strength."],
    ["Which files can I upload?", "JPG, PNG, WebP or PDF, up to 5 MB."]] },
  { group: "Payments & coupons", items: [
    ["Why is my coupon not reducing the full amount?", "Coupons apply only to non-prescription items. Prescription medicines are never discounted through coupons."],
    ["Is online payment live?", "Not yet. This is a demo store, so no money is taken and no card details are asked for."]] },
  { group: "Returns & refunds", items: [
    ["Can I return a medicine?", "If it arrives damaged, expired or different from your order, raise a request from the order page. See the returns page for details."],
    ["How will I get a refund?", "Approved refunds go back to the original payment method."]] },
];
