import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Palette, Film, Check, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

const graphicDesignRates = [
  {
    category: 'Social Media Designs',
    popular: false,
    items: [
      { name: 'Posters (Static)', price: '₹200 to ₹500' },
      { name: 'Carousels', price: '₹100/Slide' },
      { name: 'Business Card Design', price: '₹300 to ₹700' },
    ]
  },
  {
    category: 'Print Designs',
    popular: true,
    items: [
      { name: 'Pamphlets / Flyers', price: '₹300 to ₹700' },
      { name: 'Brochures', price: '₹700 to ₹1,800' },
      { name: 'Menu Card Design', price: '₹1,000 to ₹3,000' },
      { name: 'Flex & Banners', price: '₹500 to ₹1,500' },
    ]
  },
  {
    category: 'Special Designs',
    popular: false,
    items: [
      { name: 'Thumbnails (YouTube)', price: '₹150 to ₹300' },
      { name: 'Invitation Designs', price: '₹500 to ₹1,200' },
      { name: 'Festival Posts (10)', price: '₹1,500 to ₹3,000' },
    ]
  }
];

const videoEditingRates = [
  {
    category: 'Instagram Reels / Shorts',
    popular: false,
    items: [
      { name: 'Basic Reels (Up to 30s)', price: '₹300 to ₹600' },
      { name: 'Advanced Reels', price: '₹700 to ₹1,200' },
      { name: 'Reels + Thumb + Caption', price: '₹1,200 to ₹1,800' },
    ]
  },
  {
    category: 'YouTube Video Editing',
    popular: true,
    items: [
      { name: '0-5 Minutes', price: '₹800 to ₹1,500' },
      { name: '5-10 Minutes', price: '₹1,500 to ₹2,500' },
      { name: '10-20 Minutes', price: '₹2,500 to ₹4,500' },
      { name: '20+ Minutes', price: '₹4,500 to ₹8,000' },
    ]
  },
  {
    category: 'Wedding Video Editing',
    popular: false,
    items: [
      { name: 'Candid Highlight', price: '₹4,000 to ₹8,000' },
      { name: 'Save the Date/Teaser', price: '₹1,500 to ₹3,500' },
      { name: 'Engagement/Reception', price: '₹2,000 to ₹5,000' },
    ]
  },
  {
    category: 'Motion Graphics / VFX',
    popular: false,
    items: [
      { name: 'Logo Animation', price: '₹1,000 to ₹3,000' },
      { name: 'Title / Lower Thirds', price: '₹500 to ₹1,500' },
      { name: 'Cinematic Text', price: '₹1,000 to ₹2,000' },
    ]
  }
];

const contentPlans = [
  {
    name: 'Starter Plan',
    price: '₹12,000',
    period: '/ Month',
    popular: false,
    features: ['8 Reels Editing', 'Subtitles', 'Basic content ideas', 'Consistency strategy'],
    cta: 'Start Now',
    message: 'Hello%20I%20want%20to%20start%20with%20the%20Starter%20Plan%20-%20%E2%82%B912%2C000%2FMonth',
  },
  {
    name: 'Growth Plan',
    price: '₹20,000',
    period: '/ Month',
    popular: true,
    features: ['12 Reels Editing', 'Advanced hooks', 'Content planning', 'Engagement strategy'],
    cta: 'Scale My Content',
    message: 'Hello%20I%20want%20the%20Growth%20Plan%20-%20%E2%82%B920%2C000%2FMonth',
  },
  {
    name: 'Premium Plan',
    price: '₹30,000',
    period: '/ Month',
    popular: false,
    features: ['16 Reels Editing', 'High-end storytelling', 'Full strategy', 'Lead generation focus'],
    cta: 'Get Premium Results',
    message: 'Hello%20I%20want%20the%20Premium%20Plan%20-%20%E2%82%B930%2C000%2FMonth',
  },
];

const shoots = [
  {
    name: 'Basic Shoot',
    price: '₹12,000',
    period: '',
    features: ['4–5 hour shoot', 'Basic setup', 'Single location'],
    cta: 'Book Shoot',
    message: 'Hello%20I%20want%20to%20book%20the%20Basic%20Shoot%20-%20%E2%82%B912%2C000',
  },
  {
    name: 'Standard Shoot',
    price: '₹18,000',
    period: '/ Day',
    popular: true,
    features: ['6–8 hour shoot', 'Multiple camera angles', '1–2 locations'],
    cta: 'Schedule Shoot',
    message: 'Hello%20I%20want%20to%20book%20the%20Standard%20Shoot%20-%20%E2%82%B918%2C000%2FDay',
  },
  {
    name: 'Premium Shoot',
    price: '₹25,000',
    period: '/ Day',
    features: ['Full day shoot', 'Cinematic visuals', 'Story driven shooting'],
    cta: 'Book Premium Shoot',
    message: 'Hello%20I%20want%20to%20book%20the%20Premium%20Shoot%20-%20%E2%82%B925%2C000%2FDay',
  },
];

const shootAddons = [
  { label: 'Extra Hour', price: '₹1,500' },
  { label: 'Travel Charges', price: 'As applicable' },
  { label: 'Drone Footage', price: '₹7,000 – ₹10,000' },
];

const renderCard = (cat: any) => (
  <div
    key={cat.category}
    className={`rate-card ${cat.popular ? 'popular' : ''} flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-xl transition-all duration-300 h-full w-full`}
  >
    {/* Header Section */}
    <div className={`p-8 pb-10 ${cat.popular ? 'bg-[#DDE6F5]' : 'bg-[#F2F2F2]'} rounded-[2rem] m-2`}>
      <div className="flex justify-start mb-6">
        <span className="bg-white text-black text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
          {cat.popular ? 'Professional' : cat.category.split(' ')[0]}
        </span>
      </div>

      <div className="mb-4">
        <div className="flex items-baseline gap-1">
          <span className={`text-2xl md:text-3xl font-bold ${cat.popular ? 'text-blue-900' : 'text-black'}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
            {cat.items[0]?.price?.includes('₹') ? cat.items[0]?.price : 'Custom'}
          </span>
        </div>
        <p className={`text-xs mt-2 font-medium ${cat.popular ? 'text-blue-700/70' : 'text-gray-500'}`}>
          {cat.popular ? 'Perfect For Growing Teams' : 'Perfect For Small Projects'}
        </p>
      </div>
    </div>

    {/* Button Section */}
    <div className="px-8 -mt-8 mb-8">
      <a
        href={`https://wa.me/919361181809?text=Hello%20I%20want%20to%20discuss%20${encodeURIComponent(cat.category)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full text-center bg-[#1A1A1A] text-white font-bold py-4 rounded-2xl transition-all duration-300 text-sm shadow-lg hover:bg-black"
      >
        Inquire Now
      </a>
    </div>

    {/* Features Section */}
    <div className="px-8 pb-10 flex-1">
      <ul className="space-y-4">
        {cat.items.map((item: any) => (
          <li key={item.name} className="flex items-start gap-3">
            <Check size={14} className={`${cat.popular ? 'text-blue-500' : 'text-gray-400'} mt-0.5 flex-shrink-0`} />
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold text-gray-800" style={{ fontFamily: "'Inter', sans-serif" }}>
                {item.name}
              </span>
              <span className="text-[11px] text-gray-400 font-medium">
                {item.price}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const PricingCarousel = ({ rates }: { rates: any[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % rates.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + rates.length) % rates.length);

  return (
    <div className="relative w-full max-w-6xl mx-auto py-12">
      {/* Desktop Carousel */}
      <div className="hidden md:block">
        <div
          className="relative h-[650px] flex items-center justify-center overflow-visible"
          style={{ perspective: '1200px' }}
        >
          <AnimatePresence mode="popLayout">
            {rates.map((cat, index) => {
              const diff = index - activeIndex;
              const total = rates.length;

              // Handle circular diff
              let normalizedDiff = diff;
              if (diff > 1) normalizedDiff = diff - total;
              if (diff < -1) normalizedDiff = diff + total;

              const isCenter = normalizedDiff === 0;
              const isLeft = normalizedDiff === -1;
              const isRight = normalizedDiff === 1;

              let x = 0;
              let rotateY = 0;
              let scale = 0.8;
              let zIndex = 10;
              let opacity = 0;

              if (isCenter) {
                x = 0;
                rotateY = 0;
                scale = 1;
                zIndex = 30;
                opacity = 1;
              } else if (isLeft) {
                x = -320;
                rotateY = 12;
                scale = 0.9;
                zIndex = 20;
                opacity = 0.8;
              } else if (isRight) {
                x = 320;
                rotateY = -12;
                scale = 0.9;
                zIndex = 20;
                opacity = 0.8;
              }

              return (
                <motion.div
                  key={cat.category}
                  initial={false}
                  animate={{
                    x,
                    rotateY,
                    scale,
                    zIndex,
                    opacity,
                    filter: isCenter ? 'blur(0px)' : 'blur(2px)'
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  onClick={() => {
                    if (isLeft) prev();
                    if (isRight) next();
                  }}
                  className={`absolute w-[380px] cursor-pointer`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {renderCard(cat)}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center gap-6 mt-16">
          <button
            onClick={prev}
            className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 shadow-sm"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={next}
            className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 shadow-sm"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Stacked View */}
      <div className="md:hidden flex flex-col gap-8 px-4">
        {rates.map(renderCard)}
      </div>
    </div>
  );
};

export default function ServicesPricingPage() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // Rate cards animation
      const rateCards = containerRef.current?.querySelectorAll('.rate-card') ?? [];
      gsap.fromTo(
        rateCards,
        { opacity: 0, y: 80, rotateX: 15 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 0.75, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 90%' },
        }
      );

      // Content plans animation
      const planCards = containerRef.current?.querySelectorAll('.plan-card') ?? [];
      gsap.fromTo(
        planCards,
        { opacity: 0, y: 80, rotateX: 15 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 0.75, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '#content-plans-grid', start: 'top 85%' },
        }
      );

      // Video production animation
      const shootCards = containerRef.current?.querySelectorAll('.shoot-card') ?? [];
      gsap.fromTo(
        shootCards,
        { opacity: 0, y: 80, rotateX: 15 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 0.75, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '#video-production-grid', start: 'top 85%' },
        }
      );

      const addons = containerRef.current?.querySelector('.addons-panel');
      if (addons) {
        gsap.fromTo(
          addons,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0,
            duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: addons, start: 'top 90%' },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden w-full" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      <main ref={containerRef} className="pt-32 pb-24 px-6 max-w-7xl mx-auto overflow-hidden">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-12 transition-colors font-medium">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="text-center mb-20">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-gray-400 mb-4">Rate Cards</span>
          <h1 className="text-4xl md:text-6xl font-black text-black mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Individual Services Pricing
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Transparent pricing for our premium design and video editing services. Values vary slightly depending on project complexity.
          </p>
        </div>

        {/* Graphic Design Section */}
        <div className="mb-32">
          <div className="flex items-center justify-center gap-4 mb-4 pb-6">
            <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center text-white">
              <Palette size={28} />
            </div>
            <h2 className="text-4xl font-black" style={{ fontFamily: "'Poppins', sans-serif" }}>Graphic Design Rates</h2>
          </div>

          <PricingCarousel rates={graphicDesignRates} />
        </div>

        {/* Video Editing Section */}
        <div className="mb-16">
          <div className="flex items-center justify-center gap-4 mb-4 pb-6">
            <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center text-white">
              <Film size={28} />
            </div>
            <h2 className="text-4xl font-black" style={{ fontFamily: "'Poppins', sans-serif" }}>Video Editing Rates</h2>
          </div>

          <PricingCarousel rates={videoEditingRates} />
        </div>

        {/* Content Plans Section */}
        <div id="content-plans" className="mb-32 mt-32">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-gray-400 mb-4">Bundled Plans</span>
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Content Plans
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Strategic monthly packages designed to grow your social presence.
            </p>
          </div>

          <div id="content-plans-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {contentPlans.map((plan) => (
              <div
                key={plan.name}
                className={`plan-card ${plan.popular ? 'popular' : ''} relative flex flex-col p-8 rounded-[2.5rem] ${
                  plan.popular
                    ? 'bg-black text-white shadow-2xl scale-105'
                    : 'bg-white border border-gray-100 shadow-xl'
                }`}
                style={{ opacity: 0 }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-white text-black text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className={`text-lg font-bold mb-4 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
                    {plan.name}
                  </h3>
                  <div className="flex items-end gap-1">
                    <span className={`text-4xl font-black ${plan.popular ? 'text-white' : 'text-black'}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
                      {plan.price}
                    </span>
                    <span className="text-sm mb-1 text-gray-400">{plan.period}</span>
                  </div>
                </div>
                <ul className="flex flex-col gap-4 mb-8 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.popular ? 'bg-white/20' : 'bg-black'}`}>
                        <Check size={11} className="text-white" />
                      </span>
                      <span className={`text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/919361181809?text=${plan.message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center font-bold py-4 rounded-2xl transition-all duration-300 text-sm ${
                    plan.popular ? 'bg-white text-black hover:bg-gray-100' : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Video Production Section */}
        <div id="video-production" className="mb-32 mt-32">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-gray-400 mb-4">On-Site Production</span>
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Video Production
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Professional cinematic shoots to capture high-quality raw footage for your brand.
            </p>
          </div>

          <div id="video-production-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
            {shoots.map((shoot) => (
              <div
                key={shoot.name}
                className={`shoot-card relative flex flex-col p-8 rounded-[2.5rem] ${
                  shoot.popular
                    ? 'bg-black text-white shadow-2xl scale-105'
                    : 'bg-white border border-gray-100 shadow-xl'
                }`}
                style={{ opacity: 0 }}
              >
                {shoot.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-white text-black text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                      Popular Choice
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className={`text-lg font-bold mb-4 ${shoot.popular ? 'text-gray-400' : 'text-gray-500'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
                    {shoot.name}
                  </h3>
                  <div className="flex items-end gap-1">
                    <span className={`text-4xl font-black ${shoot.popular ? 'text-white' : 'text-black'}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
                      {shoot.price}
                    </span>
                    {shoot.period && <span className="text-sm mb-1 text-gray-400">{shoot.period}</span>}
                  </div>
                </div>
                <ul className="flex flex-col gap-4 mb-8 flex-1">
                  {shoot.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${shoot.popular ? 'bg-white/20' : 'bg-black'}`}>
                        <Check size={11} className="text-white" />
                      </span>
                      <span className={`text-sm ${shoot.popular ? 'text-gray-300' : 'text-gray-600'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/919361181809?text=${shoot.message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center font-bold py-4 rounded-2xl transition-all duration-300 text-sm ${
                    shoot.popular ? 'bg-white text-black hover:bg-gray-100' : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  {shoot.cta}
                </a>
              </div>
            ))}
          </div>

          <div className="addons-panel rounded-[2.5rem] p-8 border border-gray-100 bg-white shadow-xl max-w-5xl mx-auto" style={{ opacity: 0 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white">
                <Plus size={20} />
              </div>
              <h3 className="text-xl font-bold text-black" style={{ fontFamily: "'Poppins', sans-serif" }}>Optional Add-ons</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {shootAddons.map((addon) => (
                <div key={addon.label} className="flex flex-col gap-1 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{addon.label}</span>
                  <span className="text-lg font-black text-black" style={{ fontFamily: "'Poppins', sans-serif" }}>{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 max-w-4xl mx-auto mt-20">
          <p className="text-sm text-gray-500 font-medium uppercase tracking-widest mb-2">Please Note</p>
          <p className="text-lg font-semibold text-black">
            The above prices are basic prices. It will vary depending on the complexity of the work.
          </p>
          <div className="mt-6">
            <a href="https://wa.me/919361181809?text=Hello%20I%20want%20to%20discuss%20a%20project" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-black text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors">
              Contact Us for a Custom Quote
            </a>
          </div>
        </div>



      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
