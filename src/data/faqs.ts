// Shared FAQ content. Home page picks a few by id; the FAQ page shows every group.
export type Faq = { id: string; q: string; a: string };
export type FaqGroup = { id: string; label: string; items: Faq[] };

const f = (id: string, q: string, a: string): Faq => ({ id, q, a });

export const faqGroups: FaqGroup[] = [
  {
    id: 'booking', label: 'Booking',
    items: [
      f('tasting', 'Do you offer pizza tastings?',
        '<p>Yes. Tastings are $150 for a 45-minute session in Pittsboro, NC, with three of our signature pizzas. It’s a great way to pick your menu and meet the team before your wedding or event.</p>'),
      f('advance', 'How far in advance should I book my pizza truck catering?',
        '<p>Most couples book 8–12 months ahead, and spring, summer and fall weekends in Raleigh and across North Carolina fill up first. Parties and corporate events usually book 1–3 months out.</p><p>Reach out anytime, even last minute. We run more than one crew, so if one package is taken on your date, another may still be open. Our Chef package is run by one pizzaiolo, so it’s often the easiest to fit in on short notice, depending on crew availability. Your deposit locks in your date.</p>'),
      f('how-book', 'How do I book Soci Pizza?',
        '<p>Send your date, guest count and venue through our <a href="/book-now">booking form</a>. It takes about 2 minutes. We’ll reply within 24 hours with availability and your exact price.</p><p>When you’re ready, we send an invoice. Paying the 50% deposit locks in your date, and we add you to our calendar with your event itinerary.</p>'),
    ],
  },
  {
    id: 'pricing', label: 'Pricing',
    items: [
      f('minimum', 'What is the minimum to hire you?',
        '<p>Our smallest package is the Chef: <strong>$499 for up to 15 guests</strong> (max 25), with one pizzaiolo, 90 minutes of service and 3 signature pizzas (open dates only).</p><p>For weddings, parties and corporate events, our Truck package starts at $1,950, the Moto at $1,650 and the Tent (our most food-focused setup) at $1,350. Each covers up to 45 guests with 2 hours of service, plus $27 per additional guest. Prices are paid via Square ACH, with cards 3% more. Most events land between $1.4K and $4K.</p><p>See every package side by side on our <a href="/pricing">pricing page</a>.</p>'),
      f('fees', 'Are there any hidden fees?',
        '<p>No. Your price includes our staff, setup and cleanup, plates, napkins and utensils, and tables and tablecloths. Travel within 30 minutes of Pittsboro is free, and longer trips are quoted upfront, before you book.</p><p>Sales tax is added to your invoice. Tips are appreciated but always optional.</p>'),
      f('payment', 'How do the deposit and payment work?',
        '<p>We send your invoice through Square. A 50% deposit locks in your date, and the balance is due on your event day. Paying by bank transfer (ACH) through Square saves you 3% off the listed prices, and cards are welcome at the listed price. Your invoice and confirmation email serve as your booking agreement, and a written contract is available on request.</p>'),
      f('cancel', 'Can I cancel or reschedule my pizza truck booking?',
        '<p>Deposits are non-refundable, since they hold your date and we turn other events away. You can move your date once for free with at least 14 days’ notice, subject to availability. Changes within 14 days carry a late-change fee of 25% of your event total (about $125 for a Chef event, around $500–650 for most Tent and Truck events), since crew and food are already committed.</p><p>We serve in light to moderate rain, and a covered backup spot nearby is always a good idea. If unsafe weather (like high winds or lightning) means we can’t serve, your deposit becomes a credit toward a new date within 12 months.</p>'),
      f('guest-count', 'What if my guest count changes?',
        '<p>Just let us know. Adding guests is $27 each via Square ACH ($28 by card), subject to availability.</p>'),
    ],
  },
  {
    id: 'menu', label: 'Menu',
    items: [
      f('included', 'What’s included in your pizza catering?',
        '<p>Every package includes:</p><ul><li>2 hours of service (Chef: 90 min)</li><li>4 signature pizzas (Chef: 3)</li><li>Plates, napkins &amp; utensils</li><li>Tables &amp; tablecloths</li><li>Our rain-ready tent, when the forecast calls for it</li><li>Free travel within 30 minutes</li></ul><p>Our staff also handles full setup and cleanup. Add-ons include gourmet Caesar salad, caprese skewers, cannoli, gelato, soft drinks, beer &amp; wine bartending, server help and a photo pack of high-quality shots edited in Lightroom. See them all on our <a href="/pricing">pricing page</a>.</p>'),
      f('dietary', 'Can you accommodate vegetarian, vegan or gluten-free guests?',
        '<p>Yes for vegetarians: several of our pizzas are meat-free. We can also prepare vegan Margherita pizzas for a limited number of guests.</p><p>Unfortunately, we are unable to offer gluten-free pizzas due to the high risk of cross-contamination with wheat flour. If you have a few guests who need gluten-free options, we recommend ordering a few pizzas from a local pizzeria that specializes in gluten-free preparation.</p>'),
      f('pizzas', 'Which pizzas can we choose?',
        '<p>Pick 4 from our signature menu: Margherita, Pepperoni with hot honey, Prosciutto &amp; Arugula, Bianca, Mushroom &amp; Truffle, and All Meats. For 150+ guests, we suggest 3 for a smoother flow. See the full <a href="/catering-menu">catering menu</a>.</p>'),
      f('how-much', 'How much pizza do guests get?',
        '<p>As much as they want. Pizza is unlimited during service, and we make sure every guest is fed well. Most guests eat 2–3 slices, though appetites vary, and a few have been known to eat two whole pizzas. Either way, there’s nothing for you to count or worry about. We plan for your guest count and take care of everyone.</p>'),
      f('drinks', 'Do you provide drinks?',
        '<p>Yes, as add-ons: soft drinks (iced tea, lemonade and sodas) for $3.25 per guest ($3 via Square ACH), and beer &amp; wine bartending for $360 ($350 via Square ACH): a professional bartender and full bar setup for 2 hours. You supply the beer and wine, served free to guests 21+.</p>'),
      f('customize', 'Can I customize toppings or menu options?',
        '<p>We do our best! While staying true to Neapolitan methods, we can adjust toppings, offer vegetarian options, and occasionally accommodate special requests.</p>'),
      f('leftovers', 'Can guests take leftovers home?',
        '<p>Yes. We bring 1–3 to-go boxes, so any pizza left on the table when service ends is yours to keep. Leftovers are whatever remains from your event; we don’t bake extra pizzas to take home.</p>'),
    ],
  },
  {
    id: 'event-day', label: 'Event day',
    items: [
      f('setup', 'What’s the setup process for your pizza food truck?',
        '<p>Our crew arrives about 1–2 hours before service (a little earlier for large events) to set up tables, ovens and the tent, and to start baking. Every event is a little different, so once you book, we put together a detailed, step-by-step itinerary with you, so you know exactly what happens on your special day. We do most of the planning; all it takes from you is a quick review.</p><p>Service is buffet-style. Pizzas come out of the oven in small batches and go straight to the serving table, so they’re always hot. Guests help themselves while our staff keeps the table full and fresh. In the last 15 minutes of service we start packing up, and we leave your space clean.</p>'),
      f('power', 'Do you need access to electricity or water?',
        '<p>No. We cook with propane and keep ingredients cold in food-safe insulated carriers. For evening events, we bring our own silent electric generator when needed. All we ask for is access to a restroom.</p>'),
      f('space', 'How much space do you need?',
        '<p>Most packages fit in about one parking space (roughly 9 × 18 ft) on flat, firm ground. Our tent is 10 × 10 ft and the Truck is about 5 × 10 ft, so the tent and vehicle together fit in roughly 10 × 15 ft.</p><ul><li><strong>Tent, Truck or Moto:</strong> about 1 parking space, for up to about 150 guests</li><li><strong>150+ guests:</strong> add room for a second 10 × 10 ft tent</li><li><strong>Chef:</strong> about half a parking space, very compact</li></ul><p>The Truck needs a level spot that a tow truck can reach.</p>'),
      f('rain', 'What if it rains or weather is bad?',
        '<p>We serve in light to moderate rain using our tent, and we’ll work with you on a plan B. It’s always good to have a covered backup spot in mind, like a garage, porch or indoor space.</p><p>If unsafe weather (like high winds or lightning) means we can’t serve, your deposit becomes a credit toward a new date within 12 months.</p>'),
      f('staff', 'Do you provide staff for serving and slicing?',
        '<p>Yes. Our staff handles pizza cooking, slicing, and guest service. Larger events may include additional staff to help manage lines and cleanup.</p>'),
      f('speed', 'How fast do you serve? Will guests wait in line?',
        '<p>The bigger the event, the more ovens, staff and dough we bring. Each oven bakes a Neapolitan pizza in about 90 seconds, and for large events we bake ahead and finish pizzas fresh during service, so guests get hot pizza without long lines. We can serve events of up to 300 guests.</p>'),
      f('indoors', 'Can you serve indoors?',
        '<p>Yes. For safety, our propane ovens and all cooking stay outdoors in a well-ventilated area, but we’re happy to serve your guests indoors. Our service is usually buffet-style, and we’ll work with you to set it up the way you’d like.</p>'),
    ],
  },
  {
    id: 'travel', label: 'Travel & venues',
    items: [
      f('travel', 'Do you travel outside the Raleigh area for pizza catering?',
        '<p>Yes. Soci Pizza is based in Pittsboro and regularly serves Raleigh, Durham, Chapel Hill, Cary, Pittsboro, Apex, Hillsborough, and surrounding areas. We also travel to events anywhere in North Carolina.</p><p>If you’re outside our typical service area, contact <a href="mailto:book@socipizza.com">book@socipizza.com</a> for a custom travel quote.</p>'),
      f('insurance', 'Are you insured? Can you send our venue a COI?',
        '<p>Yes. Soci Pizza carries general liability insurance, and we’re happy to send your venue a certificate of insurance (COI) and work with your planner on load-in times and vendor details.</p>'),
    ],
  },
];

const all = faqGroups.flatMap((g) => g.items);
export const faqById = (id: string) => all.find((x) => x.id === id)!;
export const faqCount = all.length;
// Home page: 6 questions with shorter answers. The full answers live on /faq.
const home: [string, string][] = [
  ['advance', '<p>Weddings book 8–12 months ahead, and spring, summer and fall weekends fill up first. Parties and corporate events book 1–3 months out. Last minute? Ask anyway, we run more than one crew.</p>'],
  ['minimum', '<p>Our Chef package is $499 for up to 15 guests, on open dates. The Truck starts at $1,950, the Moto at $1,650 and the Tent at $1,350, each for up to 45 guests, then $27 per extra guest, paid via Square ACH. Most events land between $1.4K and $4K.</p>'],
  ['how-much', '<p>As much as they want. Pizza is unlimited during service, and most guests eat 2–3 slices. We plan for your guest count, so there’s nothing for you to count.</p>'],
  ['space', '<p>About 9 × 18 ft of flat, firm ground fits most events up to 150 guests. We cook with propane, so we don’t need your electricity or water.</p>'],
  ['travel', '<p>Yes, anywhere in North Carolina. Travel is free within 30 minutes of Pittsboro, and longer trips are quoted upfront, before you book.</p>'],
  ['rain', '<p>We serve in light to moderate rain with our tent, and we’ll work with you on a plan B. If unsafe weather stops service, your deposit becomes a credit toward a new date within 12 months.</p>'],
];
export const homeFaqs: Faq[] = home.map(([id, a]) => ({ ...faqById(id), a }));

const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export const faqLd = (items: Faq[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: strip(x.a) } })),
});
export const allFaqs = all;
