import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import hero from "@/assets/hero.jpg";
import momos from "@/assets/momos.jpg";
import chilliPaneer from "@/assets/chilli-paneer.jpg";
import chilliPotato from "@/assets/chilli-potato.jpg";
import burger from "@/assets/burger.jpg";
import pasta from "@/assets/pasta.jpg";
import roll from "@/assets/roll.jpg";
import interior from "@/assets/interior.jpg";
import chef from "@/assets/chef.jpg";
import logoAsset from "@/assets/desi-chatkare-logo.png.asset.json";

export const Route = createFileRoute("/")({
  component: Home,
});

const LOGO = logoAsset.url;
const INSTAGRAM = "https://www.instagram.com/desee_chatkare/";
const INSTAGRAM_HANDLE = "@desee_chatkare";
const ADDRESS = "Shop 16, Panchsheel Greens Mart, Sector 16B, Greater Noida West (near Ek Murti)";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;


const NAV = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Menu", "#menu"],
  ["Gallery", "#gallery"],
  ["Reserve", "#reserve"],
  ["Contact", "#contact"],
];

const SIGNATURE = [
  { img: momos, tag: "Most Loved", name: "Veg Steam Momos", price: 139, desc: "Hand-folded, steamed to perfection with fiery red chutney." },
  { img: chilliPotato, tag: "Signature", name: "Honey Chilli Potato", price: 149, desc: "Crispy potatoes tossed in sweet-spicy honey chilli glaze." },
  { img: chilliPaneer, tag: "Premium", name: "Chilli Paneer Gravy", price: 189, desc: "Soft paneer cubes simmered in a bold Indo-Chinese gravy." },
  { img: burger, tag: "Fusion", name: "Whopper Burger", price: 129, desc: "Loaded desi patty burger with crunch in every bite." },
  { img: pasta, tag: "Veg", name: "White Sauce Pasta", price: 120, desc: "Creamy, herby, comforting — a family favourite." },
  { img: roll, tag: "Signature", name: "Paneer Kathi Roll", price: 129, desc: "Flaky paratha wrapped around spiced paneer & onions." },
];

const MENU = {
  "Chilli Potato": [
    ["Veg Chilli Potato", 129], ["Honey Chilli Potato", 149],
    ["Chilli Potato (Half)", 99], ["Honey Chilli Potato (Half)", 109],
  ],
  "Chilli Paneer": [
    ["Chilli Paneer Dry (Full)", 169], ["Chilli Paneer Gravy", 189],
    ["Chilli Paneer Dry (Half)", 129], ["Chilli Paneer Gravy (Half)", 149],
  ],
  "Momos": [
    ["Veg Steam Momos", 139], ["Paneer Steam Momos", 149],
    ["Veg Fry Momos", 139], ["Paneer Fry Momos", 149],
    ["Veg Kurkure Momos", 159], ["Paneer Kurkure Momos", 169],
    ["Veg Tandoori Momos", 159], ["Paneer Tandoori Momos", 169],
  ],
  "Gravy Momos": [
    ["Veg Gravy Momos (Full)", 149], ["Veg Gravy Momos (Half)", 109],
    ["Paneer Gravy Momos (Full)", 169], ["Paneer Gravy Momos (Half)", 129],
  ],
  "Rolls": [
    ["Paneer Kathi Roll", 129], ["Soya Kathi Roll", 119],
    ["Noodle Frankie", 139], ["Vegetable Frankie", 119],
  ],
  "Pasta": [
    ["White Sauce Pasta", 120], ["Red Sauce Pasta", 129], ["Mix Sauce Pasta", 129],
  ],
  "Burger": [
    ["Veg Burger", 79], ["Cheese Burger", 89], ["Italian Burger", 99],
    ["Paneer Burger", 109], ["Whopper Burger", 129],
  ],
} as const;

const WHY = [
  ["🥟", "Freshly Prepared", "Every plate cooked-to-order, never pre-made."],
  ["👨‍👩‍👧", "Family Friendly", "Cozy, safe & welcoming for all ages."],
  ["💸", "Reasonable Prices", "Big flavours that don't break the bank."],
  ["✨", "Warm Ambience", "Bright, festive interiors that feel like home."],
  ["⚡", "Fast Service", "Hot food at your table in minutes."],
  ["😊", "Friendly Staff", "Warm smiles with every order."],
  ["🌿", "Quality Ingredients", "Handpicked veggies, real paneer, pure ghee."],
  ["❤️", "Made With Love", "The Desi Chatkare promise — every single day."],
];


const TESTIMONIALS = [
  { q: "The Paneer Tandoori Momos are next-level. My kids beg to come here every weekend!", n: "Anjali S.", src: "Google Review" },
  { q: "Great taste, quick service, and prices that make you smile. My go-to Indo-Chinese spot in Noida West.", n: "Rohit K.", src: "Regular Guest" },
  { q: "Warm ambience, fresh food and a staff that treats you like family. Highly recommended!", n: "Meera P.", src: "Google Review" },
];

function Home() {
  const [loading, setLoading] = useState(true);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const onReserve = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBooked(true);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-secondary">
        <div className="text-6xl animate-float mb-4">🥟</div>
        <p className="font-display text-2xl text-ink">Preparing your table…</p>
        <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-primary/20">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
        </div>
      </div>
    );
  }

  return (
    <div id="home" className="min-h-screen bg-background text-ink">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <a href="#home" className="flex items-center gap-2">
            <img src={LOGO} alt="Desi Chatkare logo" className="h-12 w-12 rounded-full object-cover shadow-[var(--shadow-fun)]" />
            <span className="font-display text-xl font-extrabold tracking-tight">Desi Chatkare</span>
          </a>
          <nav className="hidden gap-7 md:flex">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-medium text-ink/70 transition hover:text-primary">{label}</a>
            ))}
          </nav>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-[var(--shadow-fun)] transition hover:scale-105 md:text-sm">
            📸 Follow on Instagram
          </a>
        </div>
      </header>


      {/* HERO */}
      <section className="relative overflow-hidden">
        <img src={hero} alt="Desi Chatkare signature platter" width={1024} height={1024} className="absolute inset-0 h-full w-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/70 via-secondary/40 to-background" />
        <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-32 md:px-8 md:pt-28 md:pb-40">
          <div className="max-w-2xl rounded-3xl bg-background/70 p-6 backdrop-blur-md md:p-10">
            <img src={LOGO} alt="Desi Chatkare" className="mb-5 h-28 w-28 rounded-2xl object-cover shadow-[var(--shadow-fun)] md:h-36 md:w-36" />
            <span className="eyebrow">Greater Noida West · A Taste Journey</span>
            <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] md:text-7xl">
              Desi <span className="text-primary">Chatkare</span>
            </h1>
            <p className="mt-3 text-lg font-medium text-ink/80 md:text-xl">Where every bite feels like a festival.</p>

            <p className="mt-4 text-base text-ink/70">
              Hand-folded momos, sizzling chilli paneer, kathi rolls and desi burgers — freshly prepared with love in the heart of Sector 16B. Come for the food, stay for the warmth.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#reserve" className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-fun)] transition hover:scale-105">Reserve a Table</a>
              <a href="#menu" className="rounded-full border-2 border-ink bg-background px-6 py-3 text-sm font-bold text-ink transition hover:bg-ink hover:text-background">Explore Menu →</a>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="relative -mt-16 px-4 pb-8 md:px-8">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2 rounded-2xl bg-ink p-4 text-background shadow-[var(--shadow-card)] md:grid-cols-4 md:gap-6 md:p-6">
            {[
              ["4.7★", "Google Rating"],
              ["2,300+", "Happy Reviews"],
              ["₹₹ · Budget", "Family Priced"],
              ["Open till 11 PM", "Every Day"],
            ].map(([a, b]) => (
              <div key={b} className="text-center">
                <div className="font-display text-xl font-extrabold text-secondary md:text-2xl">{a}</div>
                <div className="text-xs opacity-80 md:text-sm">{b}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center text-xs uppercase tracking-widest text-ink/50">↓ scroll to explore</div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-pad bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-2 md:px-8">
          <div className="relative">
            <img src={interior} alt="Desi Chatkare interior" width={1024} height={1024} loading="lazy" className="w-full rounded-3xl object-cover shadow-[var(--shadow-card)]" />
            <div className="absolute -bottom-6 -right-2 rounded-2xl bg-primary px-5 py-3 text-primary-foreground shadow-[var(--shadow-fun)] md:-right-6">
              <div className="text-xs uppercase tracking-widest opacity-80">Owner</div>
              <div className="font-display text-2xl font-extrabold">15+ Years</div>
            </div>
          </div>
          <div>
            <span className="eyebrow">About Us</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl">
              A neighbourhood favourite for <span className="text-primary">chatpata cravings.</span>
            </h2>
            <p className="mt-5 text-lg text-ink/70">
              Desi Chatkare started as a small family kitchen with one belief — great food should feel like home. Today, we serve steaming momos, sizzling Indo-Chinese classics and street-style rolls to hundreds of happy families every week.

            </p>
            <p className="mt-3 text-lg text-ink/70">
              Every dish is cooked fresh to order in our open kitchen, using real paneer, farm-fresh veggies and our signature masalas — never anything pre-made.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["2,300+", "Glowing Reviews"],
                ["4.7★", "Google Rating"],
                ["100%", "Family Friendly"],
                ["11 hrs", "Open Daily"],
              ].map(([a, b]) => (
                <div key={b} className="rounded-2xl border-2 border-border bg-card p-4">
                  <div className="font-display text-2xl font-extrabold text-primary">{a}</div>
                  <div className="text-sm text-muted-foreground">{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="section-pad" style={{ background: "var(--gradient-warm)" }}>
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <span className="eyebrow">Signature Dishes</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold md:text-5xl">The favourites that keep guests <span className="text-primary">coming back.</span></h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SIGNATURE.map((d) => (
              <article key={d.name} className="group overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={d.img} alt={d.name} width={1024} height={768} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                  <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">{d.tag}</span>
                  <span className="absolute right-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-background">₹{d.price}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold">{d.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d.desc}</p>
                  <div className="mt-3 text-xs font-semibold text-primary">Freshly Prepared ★★★★★</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FULL MENU */}
      <section id="menu" className="section-pad bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <span className="eyebrow">The Complete Card</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold md:text-5xl">Our Full Menu</h2>
            <p className="mx-auto mt-3 max-w-xl text-ink/70">All prices in ₹. Half plates available on select items. Ask our staff for daily specials.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {Object.entries(MENU).map(([cat, items]) => (
              <div key={cat} className="rounded-3xl border-2 border-border bg-secondary/40 p-6 shadow-[var(--shadow-card)]">
                <h3 className="inline-block rounded-full bg-background px-4 py-1 font-display text-2xl font-extrabold text-primary">{cat}</h3>
                <ul className="mt-4 divide-y divide-border/60">
                  {items.map(([name, price]) => (
                    <li key={name as string} className="flex items-baseline justify-between gap-3 py-2.5">
                      <span className="font-medium text-ink">{name}</span>
                      <span className="flex-1 border-b border-dotted border-ink/25" />
                      <span className="font-display font-bold text-ink">{price as number}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-pad" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <span className="eyebrow" style={{ background: "rgba(255,255,255,0.7)" }}>Why Choose Us</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold text-ink md:text-5xl">Reasons our guests keep returning.</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(([icon, title, desc]) => (
              <div key={title} className="rounded-3xl bg-background/90 p-6 shadow-[var(--shadow-card)]">
                <div className="text-4xl">{icon}</div>
                <h3 className="mt-3 font-display text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHEF */}
      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
          <div>
            <span className="eyebrow">Meet The Chef</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold md:text-5xl">The hands behind <span className="text-primary">every plate.</span></h2>
            <p className="mt-5 text-lg text-ink/70">
              Chef Rajeev learned his craft in the bustling kitchens of 5-star hotels across Delhi NCR before bringing his passion for Indo-Chinese street food to Desi Chatkare. His obsession with fresh ingredients and bold flavours shows up on every plate.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-2xl bg-secondary px-5 py-3">
                <div className="font-display text-2xl font-extrabold">12+</div>
                <div className="text-xs uppercase tracking-widest text-ink/70">Years of Experience</div>
              </div>
              <div className="rounded-2xl bg-primary px-5 py-3 text-primary-foreground">
                <div className="font-display text-2xl font-extrabold">5★</div>
                <div className="text-xs uppercase tracking-widest opacity-80">Hotel Trained</div>
              </div>
            </div>
          </div>
          <img src={chef} alt="Chef Rajeev" width={1024} height={1024} loading="lazy" className="w-full rounded-3xl object-cover shadow-[var(--shadow-card)]" />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <span className="eyebrow">Loved By Families</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold md:text-5xl">What our guests are saying</h2>
            <p className="mt-3 text-ink/70">4.7★ · Based on 2,300+ Google reviews</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.n} className="rounded-3xl bg-background p-6 shadow-[var(--shadow-card)]">
                <div className="text-3xl text-primary">“</div>
                <p className="text-ink/80">{t.q}</p>
                <footer className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <span className="font-bold">{t.n}</span>
                  <span className="text-xs uppercase tracking-widest text-primary">{t.src}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section-pad bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <span className="eyebrow">Gallery</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold md:text-5xl">A little taste of the magic.</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              [hero, "Signature platter"],
              [momos, "Steam momos"],
              [chilliPaneer, "Chilli paneer"],
              [interior, "Our dining space"],
              [chilliPotato, "Honey chilli potato"],
              [burger, "Whopper burger"],
              [roll, "Kathi rolls"],
              [pasta, "White sauce pasta"],
            ].map(([src, cap]) => (
              <figure key={cap as string} className="group relative overflow-hidden rounded-2xl">
                <img src={src as string} alt={cap as string} width={512} height={512} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 text-xs font-semibold text-background">{cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVE */}
      <section id="reserve" className="section-pad" style={{ background: "var(--gradient-warm)" }}>
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <div className="text-center">
            <span className="eyebrow">Reserve</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold md:text-5xl">Book Your Table</h2>
            <p className="mt-3 text-ink/70">Tell us when and we'll keep it warm for you.</p>
          </div>

          {booked ? (
            <div className="mt-10 rounded-3xl border-2 border-primary bg-background p-8 text-center shadow-[var(--shadow-fun)]">
              <div className="text-5xl">🎉</div>
              <h3 className="mt-3 font-display text-3xl font-extrabold">Table Requested!</h3>
              <p className="mt-2 text-ink/70">We've received your reservation. To confirm instantly, please reach us on Instagram:</p>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-xl font-extrabold text-primary-foreground shadow-[var(--shadow-fun)]">
                <img src={LOGO} alt="Desi Chatkare" className="h-10 w-10 rounded-full object-cover" />
                📸 {INSTAGRAM_HANDLE}
              </a>
              <p className="mt-4 text-sm text-muted-foreground">We reply in minutes on Instagram DMs.</p>
            </div>
          ) : (
            <form onSubmit={onReserve} className="mt-10 grid gap-4 rounded-3xl bg-background p-6 shadow-[var(--shadow-card)] md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-sm font-semibold">Name</span>
                  <input required className="rounded-xl border-2 border-border bg-card px-4 py-3 outline-none focus:border-primary" placeholder="Your name" />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-sm font-semibold">Phone Number</span>
                  <input required type="tel" className="rounded-xl border-2 border-border bg-card px-4 py-3 outline-none focus:border-primary" placeholder="+91 ..." />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-sm font-semibold">Date</span>
                  <input required type="date" className="rounded-xl border-2 border-border bg-card px-4 py-3 outline-none focus:border-primary" />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-sm font-semibold">Time</span>
                  <input required type="time" className="rounded-xl border-2 border-border bg-card px-4 py-3 outline-none focus:border-primary" />
                </label>
                <label className="grid gap-1.5 md:col-span-2">
                  <span className="text-sm font-semibold">Number of Guests</span>
                  <select required className="rounded-xl border-2 border-border bg-card px-4 py-3 outline-none focus:border-primary">
                    {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n===1?"guest":"guests"}</option>)}
                    <option value="10+">10+ guests</option>
                  </select>
                </label>
              </div>
              <button type="submit" className="mt-2 rounded-full bg-primary px-6 py-4 font-display text-lg font-bold text-primary-foreground shadow-[var(--shadow-fun)] transition hover:scale-[1.02]">
                Reserve Your Table
              </button>
              <p className="text-center text-sm text-muted-foreground">
                Prefer to DM? Reach us on <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="font-bold text-primary">{INSTAGRAM_HANDLE}</a>
              </p>
            </form>
          )}

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-pad bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <span className="eyebrow">Visit Us</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold md:text-5xl">Come say hello.</h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl bg-secondary/40 p-8">
              <h3 className="font-display text-2xl font-bold">📍 Address</h3>
              <p className="mt-2 text-ink/80">{ADDRESS}</p>

              <h3 className="mt-6 font-display text-2xl font-bold">📸 Instagram</h3>
              <p className="mt-2 text-ink/80"><a href={INSTAGRAM} target="_blank" rel="noreferrer" className="font-bold text-primary hover:underline">{INSTAGRAM_HANDLE}</a></p>

              <h3 className="mt-6 font-display text-2xl font-bold">🕚 Opening Hours</h3>
              <p className="mt-2 text-ink/80">Monday – Sunday · 12:00 PM to 11:00 PM</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-fun)]">📸 Follow on Instagram</a>
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="rounded-full border-2 border-ink px-5 py-3 text-sm font-bold text-ink transition hover:bg-ink hover:text-background">🧭 Directions</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-[var(--shadow-card)]">
              <iframe
                title="Desi Chatkare location"

                src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-full min-h-[380px] w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FIND US ON MAPS */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="rounded-3xl bg-ink p-8 text-background md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <span className="eyebrow" style={{ background: "rgba(255,255,255,0.1)", color: "var(--secondary)" }}>Find Us On Maps</span>
                <h2 className="mt-4 font-display text-3xl font-extrabold md:text-4xl">Near Ek Murti, Sector 16B.</h2>
                <p className="mt-3 opacity-80">Easy to spot — bright yellow shopfront in Panchsheel Greens Mart. Ample parking, kid-friendly seating and takeaway counter.</p>
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-secondary px-6 py-3 text-sm font-bold text-ink shadow-[var(--shadow-fun)]">Open in Google Maps →</a>
              </div>
              <div className="overflow-hidden rounded-2xl">
                <iframe
                  title="Desi Chatkare map"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  className="h-[300px] w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-4 md:px-8">
          <div>
            <div className="flex items-center gap-2">
              <img src={LOGO} alt="Desi Chatkare" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-display text-xl font-extrabold">Desi Chatkare</span>
            </div>
            <p className="mt-3 text-sm opacity-80">Where every bite feels like a festival.</p>
            <div className="mt-4 flex gap-2 text-lg">
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/15 hover:bg-white/25">📸</a>
            </div>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold opacity-90 hover:opacity-100 hover:underline">{INSTAGRAM_HANDLE}</a>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold">Quick Links</h4>
            <ul className="mt-3 space-y-1.5 text-sm opacity-90">
              {NAV.slice(1).map(([l, h]) => <li key={h}><a href={h} className="hover:underline">{l}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold">Opening Hours</h4>
            <p className="mt-3 text-sm opacity-90">Mon – Sun<br/>12:00 PM – 11:00 PM</p>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold">Contact</h4>
            <p className="mt-3 text-sm opacity-90">{ADDRESS}</p>
            <p className="mt-2 text-sm opacity-90">📸 <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="hover:underline">{INSTAGRAM_HANDLE}</a></p>
          </div>
        </div>
        <div className="border-t border-white/20 py-4 text-center text-xs opacity-80">
          © {new Date().getFullYear()} Desi Chatkare. All rights reserved.
        </div>
      </footer>

      {/* Persistent mobile Instagram button */}
      <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-2xl text-primary-foreground shadow-[var(--shadow-fun)] md:hidden">📸</a>

    </div>
  );
}
