import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  Ticket,
  Calendar,
  MapPin,
  Mail,
  Star,
  Gift,
  Heart,
  Music,
  CheckCircle2,
  Users,
  Building2,
  Camera,
  Sparkles,
  Utensils,
  Brush,
  Disc3,
  Lightbulb,
} from "lucide-react";

function App() {
  const [activeDay, setActiveDay] = useState(1);

  // Refs for animations
  const textRef = useRef(null);
  const fireworksRef = useRef(null);

  // Smooth scroll helper
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    // Animate hero headline letters
    const letters = textRef.current?.querySelectorAll("span") ?? [];
    gsap.fromTo(
      letters,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, stagger: 0.06, duration: 0.9, ease: "back.out(1.7)" }
    );

    // Fireworks loop
    const createFirework = () => {
      const container = fireworksRef.current;
      if (!container) return;

      const burst = document.createElement("div");
      burst.className = "absolute w-2 h-2 bg-transparent";
      burst.style.left = `${Math.random() * 100}%`;
      burst.style.top = `${Math.random() * 100}%`;
      container.appendChild(burst);

      for (let i = 0; i < 12; i++) {
        const particle = document.createElement("span");
        particle.className = "absolute w-2 h-2 rounded-full bg-yellow-400 shadow-md";
        burst.appendChild(particle);

        gsap.fromTo(
          particle,
          { x: 0, y: 0, opacity: 1, scale: 0.5 },
          {
            x: Math.cos((i / 12) * Math.PI * 2) * 100,
            y: Math.sin((i / 12) * Math.PI * 2) * 100,
            opacity: 0,
            scale: 0,
            duration: 1.2,
            ease: "power2.out",
          }
        );
      }

      setTimeout(() => burst.remove(), 1500);
    };

    const interval = setInterval(createFirework, 2000);
    return () => clearInterval(interval);
  }, []);

  // Demo data for Events section
  const events = {
    1: [
      {
        title: "Marriage Ceremony",
        desc: "Celebrate the most special day of your life with elegance and joy.",
        time: "10 AM to 10 PM",
        date: "18 April 2024",
        location: "Le Meridien, Dhaka",
        image: "https://media.istockphoto.com/id/1186214696/photo/hindu-wedding-ritual-wherein-bride-and-groom-hand.jpg?s=612x612&w=0&k=20&c=fTlNejRdY7dkvk742auNgI3j6Ve9UqqWSnb3QJ-D2gw=",
      },
      {
        title: "Birthday Bash",
        desc: "Unique decorations, themes, and unforgettable celebrations.",
        time: "6 PM onwards",
        date: "18 April 2024",
        location: "Banani, Dhaka",
        image: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=800",
      },
    ],
    2: [
      {
        title: "Kerala Dramas & Cultural Night",
        desc: "Experience traditional art and cultural performances.",
        time: "7 PM to 11 PM",
        date: "19 April 2024",
        location: "Dhaka Club, Bangladesh",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
      },
      {
        title: "Sangeet & Mehndi Night",
        desc: "Music, dance and colors—an evening to remember.",
        time: "6 PM to 10 PM",
        date: "19 April 2024",
        location: "Gulshan, Dhaka",
        image: "https://images.unsplash.com/photo-1518972559570-7cc1309f3229?w=800",
      },
    ],
    3: [
      {
        title: "Corporate Event",
        desc: "Engaging and inspiring corporate meet-ups with premium setups.",
        time: "9 AM to 5 PM",
        date: "20 April 2024",
        location: "Radisson Blu, Dhaka",
        image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800",
      },
    ],
  };


  const galleryImages = [
  "https://camouflageclicks.com/assets/uploads/blog/8972747.png",
  "https://i0.wp.com/chintupartyandevents.in/wp-content/uploads/2024/04/Elegant-1st-Birthday-Decorations.jpg?fit=1000%2C1000&ssl=1",
  "https://floridabeachweddings.com/wp-content/uploads/2019/02/tropicalbeachweddingsinflorida-1440x960-1024x683.jpg",
  "https://cheetah.cherishx.com/uploads/1687934998_large.jpg",
  "https://m.media-amazon.com/images/I/71ywOdUzw8L._UF1000,1000_QL80_.jpg",
  "https://media.istockphoto.com/id/841506898/photo/enjoying-great-concert.jpg?s=612x612&w=0&k=20&c=Xp3jzTqDk9XbD5WV26tKNaig_ql2v-tafXGiMnUsJ-o=",
];

  // Services section data
  const services = [
    { title: "Wedding Planning", icon: Heart, desc: "Make your dream wedding a reality with our expert planners." },
    { title: "Birthday Parties", icon: Gift, desc: "Custom themes and decorations to make birthdays unforgettable." },
    { title: "Cultural Events", icon: Music, desc: "Vibrant music, dance, and dramas with elegant production." },
    { title: "Corporate Events", icon: Star, desc: "Professional, on-brand experiences tailored for businesses." },
  ];

  // -----------------------
  // BOOKING SECTION (NEW)
  // -----------------------

  // Static pricing (demo)
  const BASE_FEES = {
    marriage: 50000,
    birthday: 20000,
    cultural: 30000, // Kerala Dramas etc.
    corporate: 40000,
  };

  const PACKAGES = {
    full: { label: "Full Planning", price: 80000, desc: "End-to-end planning & execution." },
    partial: { label: "Partial Planning", price: 40000, desc: "We handle vendors & timelines." },
    dayof: { label: "Day-of Coordination", price: 20000, desc: "On-the-day management only." },
  };

  const ADDONS = [
    { key: "stageDecor", label: "Stage Decorations", price: 15000, icon: Sparkles },
    { key: "catering", label: "Catering", pricePerGuest: 800, icon: Utensils }, // per guest
    { key: "makeup", label: "Makeup Artist", price: 12000, icon: Brush },
    { key: "photography", label: "Photography & Videography", price: 20000, icon: Camera },
    { key: "dj", label: "DJ & Sound", price: 10000, icon: Disc3 },
    { key: "lighting", label: "Lighting", price: 8000, icon: Lightbulb },
  ];

  const [form, setForm] = useState({
    eventType: "marriage",
    date: "",
    venue: "",
    guests: 150,
    package: "full",
    addons: {
      stageDecor: true,
      catering: true,
      makeup: true,
      photography: true,
      dj: false,
      lighting: true,
    },
    notes: "",
    name: "",
    email: "",
    phone: "",
  });

  // Option visibility tweaks (e.g., Makeup more relevant for marriage/birthday)
  const visibleAddons = useMemo(() => {
    const base = [...ADDONS];
    if (form.eventType === "corporate") {
      // makeup usually not needed; keep it optional but present
      return base;
    }
    return base;
  }, [form.eventType]);

  const handleAddonToggle = (key) =>
    setForm((f) => ({ ...f, addons: { ...f.addons, [key]: !f.addons[key] } }));

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  // Compute total price
  const total = useMemo(() => {
    const base = BASE_FEES[form.eventType] ?? 0;
    const pkg = PACKAGES[form.package]?.price ?? 0;

    let addonsTotal = 0;
    for (const a of ADDONS) {
      if (!form.addons[a.key]) continue;
      if (a.pricePerGuest) {
        addonsTotal += (Number(form.guests) || 0) * a.pricePerGuest;
      } else {
        addonsTotal += a.price;
      }
    }

    // Simple discount logic for larger guest counts
    const guests = Number(form.guests) || 0;
    const bulkDiscount =
      guests >= 500 ? 0.1 : guests >= 300 ? 0.07 : guests >= 200 ? 0.05 : 0;

    const subtotal = base + pkg + addonsTotal;
    return Math.round(subtotal * (1 - bulkDiscount));
  }, [form]);

  const onSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, total };
    // No backend: just show a confirmation
    alert(
      `Booking requested!\n\nName: ${payload.name}\nEvent: ${payload.eventType}\nDate: ${payload.date}\nGuests: ${payload.guests}\nTotal: ₹${payload.total.toLocaleString()}`
    );
  };

  // helpers
  const rupee = (n) => `₹${(n || 0).toLocaleString()}`;

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-8 py-4 bg-black border-b border-gray-800 sticky top-0 z-50">
        <button onClick={() => scrollToId("home")} className="text-2xl font-bold text-purple-500">
          EventFlow
        </button>
        <ul className="hidden md:flex gap-6 text-gray-300">
          <li><button onClick={() => scrollToId("home")} className="hover:text-white">Home</button></li>
          {/* <li><button onClick={() => scrollToId("pages")} className="hover:text-white">Pages</button></li> */}
          <li><button onClick={() => scrollToId("services")} className="hover:text-white">Services</button></li>
          <li><button onClick={() => scrollToId("event")} className="hover:text-white">Event</button></li>
          <li><button onClick={() => scrollToId("booking")} className="hover:text-white">Booking</button></li>
          <li><button onClick={() => scrollToId("gallery")} className="hover:text-white">Gallery</button></li>
          <li><button onClick={() => scrollToId("contact")} className="hover:text-white">Contact</button></li>
        </ul>
        <button onClick={() => scrollToId("booking")} className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-sm font-medium">
          Book Now
        </button>
      </nav>

      {/* Hero / Home */}
      <section
        id="home"
        className="relative h-[700px] flex items-center justify-center bg-center bg-cover overflow-hidden"
        style={{ backgroundImage: "url('https://www.eventsindustryforum.co.uk/images/articles/about_the_eif.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div ref={fireworksRef} className="absolute inset-0 pointer-events-none overflow-hidden"></div>

        <motion.div
          className="relative text-center text-white px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 ref={textRef} className="text-5xl md:text-6xl font-bold drop-shadow-lg flex justify-center flex-wrap">
            {"Plan Perfect Celebrations".split("").map((char, i) => (
              <span key={i} className="inline-block mx-0.5">{char}</span>
            ))}
          </h1>

          <motion.div
            className="mt-8 flex justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <button onClick={() => scrollToId("event")} className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 transition font-semibold shadow-lg">
              Explore Events
            </button>
            <button onClick={() => scrollToId("booking")} className="px-6 py-3 rounded-2xl bg-transparent border-2 border-white hover:bg-white hover:text-black transition font-semibold shadow-lg">
              Book Your Event
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Pages (showcase blurb) */}
      {/* <section id="pages" className="py-16 px-6 md:px-20 bg-gray-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Pages</h2>
          <p className="text-gray-400">
            This single-page demo represents multiple pages (Home, Services, Events, Booking, Blog, Contact) as sections.
            Later, split them into routes if needed.
          </p>
        </div>
      </section> */}

      {/* Services */}
      <section id="services" className="py-16 px-6 md:px-20 bg-gray-900 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Services</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-black p-6 rounded-xl shadow-lg hover:scale-105 transition transform">
              <service.icon className="w-12 h-12 mx-auto text-purple-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Event Schedule */}
      <section id="event" className="px-6 md:px-20 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Follow Event Schedule</h2>

        {/* Tabs */}
        <div className="flex gap-4 justify-center">
          {[1, 2, 3].map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                activeDay === day ? "bg-purple-600 text-white" : "bg-gray-800 text-gray-300"
              }`}
            >
              Day 0{day} • {events[day][0].date}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="mt-8 grid gap-6">
          {events[activeDay].map((event, idx) => (
            <div key={idx} className="flex flex-col md:flex-row bg-gray-900 rounded-xl overflow-hidden">
              <img src={event.image} alt={event.title} className="md:w-1/3 h-48 object-cover" />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xl font-semibold">{event.title}</h3>
                  <p className="text-gray-400 mt-2">{event.desc}</p>
                  <div className="flex gap-4 mt-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1"><Calendar size={16} /> {event.time}</span>
                    <span className="flex items-center gap-1"><MapPin size={16} /> {event.location}</span>
                  </div>
                </div>
                <button
                  onClick={() => scrollToId("booking")}
                  className="self-start mt-4 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium"
                >
                  <Ticket size={16} /> Book Similar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING SECTION */}
      <section id="booking" className="px-6 md:px-20 py-16 bg-gray-900">
        <h2 className="text-3xl font-bold text-center mb-2">Book Your Event</h2>
        <p className="text-center text-gray-400 mb-10">
          Choose your event type, package, and add-ons. See live pricing before you confirm.
        </p>

        <form onSubmit={onSubmit} className="grid lg:grid-cols-3 gap-8">
          {/* Column 1: Event details */}
          <div className="bg-black rounded-2xl p-6 border border-gray-800">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Calendar size={18}/> Event Details</h3>

            <label className="block text-sm text-gray-400 mb-2">Event Type</label>
            <select
              className="w-full bg-gray-800 rounded-lg p-2 mb-4"
              value={form.eventType}
              onChange={(e) => setField("eventType", e.target.value)}
            >
              <option value="marriage">Marriage</option>
              <option value="birthday">Birthday</option>
              <option value="cultural">Kerala Dramas / Cultural</option>
              <option value="corporate">Corporate</option>
            </select>

            <label className="block text-sm text-gray-400 mb-2">Date</label>
            <input
              type="date"
              className="w-full bg-gray-800 rounded-lg p-2 mb-4"
              value={form.date}
              onChange={(e) => setField("date", e.target.value)}
              required
            />

            <label className="block text-sm text-gray-400 mb-2">Venue</label>
            <div className="relative mb-4">
              <Building2 className="absolute left-3 top-2.5" size={18} />
              <input
                type="text"
                placeholder="Venue / Address"
                className="w-full bg-gray-800 rounded-lg p-2 pl-10"
                value={form.venue}
                onChange={(e) => setField("venue", e.target.value)}
                required
              />
            </div>

            <label className="block text-sm text-gray-400 mb-2">Guests</label>
            <div className="relative">
              <Users className="absolute left-3 top-2.5" size={18} />
              <input
                type="number"
                min={1}
                className="w-full bg-gray-800 rounded-lg p-2 pl-10"
                value={form.guests}
                onChange={(e) => setField("guests", e.target.value)}
                required
              />
            </div>

            {/* Base fee info */}
            <p className="mt-4 text-xs text-gray-500">
              Base fee for {form.eventType}: <span className="text-gray-300">{rupee(BASE_FEES[form.eventType])}</span>
            </p>
          </div>

          {/* Column 2: Package & Add-ons */}
          <div className="bg-black rounded-2xl p-6 border border-gray-800">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Star size={18}/> Package & Add-ons</h3>

            <div className="grid sm:grid-cols-3 gap-3 mb-6">
              {Object.entries(PACKAGES).map(([key, val]) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => setField("package", key)}
                  className={`text-left rounded-xl p-3 border ${
                    form.package === key ? "border-purple-600 bg-purple-600/10" : "border-gray-700 bg-gray-800"
                  } hover:border-purple-600`}
                >
                  <div className="font-semibold">{val.label}</div>
                  <div className="text-sm text-gray-400">{val.desc}</div>
                  <div className="mt-1 text-sm">{rupee(val.price)}</div>
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {visibleAddons.map((a) => {
                const Icon = a.icon;
                const selected = !!form.addons[a.key];
                return (
                  <label
                    key={a.key}
                    className={`flex items-center justify-between gap-3 rounded-xl p-3 border cursor-pointer ${
                      selected ? "border-purple-600 bg-purple-600/10" : "border-gray-700 bg-gray-800"
                    } hover:border-purple-600`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={20} className="shrink-0" />
                      <div>
                        <div className="font-medium">{a.label}</div>
                        <div className="text-xs text-gray-400">
                          {a.pricePerGuest
                            ? `${rupee(a.pricePerGuest)} per guest`
                            : `${rupee(a.price)}`}
                        </div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => handleAddonToggle(a.key)}
                      className="w-5 h-5 accent-purple-600"
                    />
                  </label>
                );
              })}
            </div>

            <label className="block text-sm text-gray-400 mt-6 mb-2">Notes / Requirements</label>
            <textarea
              rows={4}
              className="w-full bg-gray-800 rounded-lg p-3"
              placeholder="Describe themes, colors, cuisine preferences, cultural rituals, etc."
              value={form.notes}
              onChange={(e) => setField("notes", e.target.value)}
            />
          </div>

          {/* Column 3: Summary & Contact */}
          <div className="bg-black rounded-2xl p-6 border border-gray-800 flex flex-col">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><CheckCircle2 size={18}/> Summary</h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Event Type</span><span className="text-gray-300 capitalize">{form.eventType}</span></div>
              <div className="flex justify-between"><span>Package</span><span className="text-gray-300">{PACKAGES[form.package].label}</span></div>
              <div className="flex justify-between"><span>Guests</span><span className="text-gray-300">{form.guests}</span></div>
              <div className="flex justify-between"><span>Date</span><span className="text-gray-300">{form.date || "—"}</span></div>
              <div className="flex justify-between"><span>Venue</span><span className="text-gray-300 truncate max-w-[55%] text-right">{form.venue || "—"}</span></div>
            </div>

            <div className="mt-4">
              <div className="text-sm text-gray-400">Selected Add-ons</div>
              <ul className="mt-2 space-y-1 text-sm">
                {ADDONS.filter((a) => form.addons[a.key]).map((a) => (
                  <li key={a.key} className="flex justify-between">
                    <span>{a.label}</span>
                    <span className="text-gray-300">
                      {a.pricePerGuest ? `${rupee(a.pricePerGuest)} × ${form.guests}` : rupee(a.price)}
                    </span>
                  </li>
                ))}
                {ADDONS.filter((a) => form.addons[a.key]).length === 0 && (
                  <li className="text-gray-500">No add-ons selected</li>
                )}
              </ul>
            </div>

            <div className="mt-6 border-t border-gray-800 pt-4">
              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span className="text-purple-400">{rupee(total)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                * Automatic bulk discount applied for 200+ guests.
              </p>
            </div>

            <div className="mt-6">
              <h4 className="text-sm text-gray-400 mb-2">Your Details</h4>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-gray-800 rounded-lg p-2 mb-2"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-gray-800 rounded-lg p-2 mb-2"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full bg-gray-800 rounded-lg p-2 mb-4"
                value={form.phone}
                onChange={(e) => setField("phone", e.target.value)}
                required
              />
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 rounded-lg py-3 font-semibold"
              >
                Request Booking
              </button>
              <p className="text-[11px] text-gray-500 mt-2">
                This is a demo—submitting shows an alert with your booking summary (no backend).
              </p>
            </div>
          </div>
        </form>
      </section>

      {/* Blog */}
      <section id="gallery" className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-8">Event Gallery</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {galleryImages.map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt={`Gallery ${i}`}
              className="rounded-xl shadow-lg object-cover w-full h-64"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </section>
      {/* Newsletter */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold">Get Latest Updates — Subscribe To Our Newsletter</h2>
        <div className="mt-6 flex justify-center">
          <input type="email" placeholder="Enter your email" className="px-4 py-2 rounded-l-lg w-64 text-black" />
          <button className="bg-black px-4 py-2 rounded-r-lg">
            <Mail size={18} />
          </button>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-black border-t border-gray-800 py-12 px-6 md:px-20">
        <div className="grid md:grid-cols-4 gap-8 text-gray-400">
          <div>
            <h3 className="text-white font-semibold mb-3">Upcoming Events</h3>
            <p>11 April 2024 at 10 PM, Dhaka</p>
            <p>UI/UX Designer Meetup</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li><button onClick={() => scrollToId("services")} className="hover:text-white">Services</button></li>
              <li><button onClick={() => scrollToId("event")} className="hover:text-white">Events</button></li>
              <li><button onClick={() => scrollToId("booking")} className="hover:text-white">Booking</button></li>
              <li><button onClick={() => scrollToId("blog")} className="hover:text-white">Blog</button></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Our Company</h3>
            <ul className="space-y-2">
              <li>Jubilee Events</li>
              <li>Inspire & Delight</li>
              <li>Eventful Ventures</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Contact</h3>
            <p>Email: eventflow@gmail.com</p>
            <p>Phone: +880 123456789</p>
          </div>
        </div>
        <p className="text-center text-gray-500 mt-10 text-sm">© EventFlow 2024 | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
