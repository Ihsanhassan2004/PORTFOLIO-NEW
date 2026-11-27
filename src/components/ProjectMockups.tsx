import { useState } from 'react';
import {
  BedDouble,
  Compass,
  MapPin,
  Plane,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wallet,
} from 'lucide-react';

interface MockupProps {
  compact?: boolean;
  interactive?: boolean;
}

const TRIP_PRESETS = {
  Nature: {
    cluster: 'Munnar & Alleppey, Kerala',
    budget: '₹24,000',
    day1: 'Tea Museum & Echo Point',
    stay: 'Hillview Stay',
    day2: 'Eravikulam & Backwater Cruise',
    dine: 'Malabar Dine',
    split: [42, 28, 30],
  },
  Culture: {
    cluster: 'Fort Kochi & Thrissur, Kerala',
    budget: '₹19,500',
    day1: 'Jew Town & Heritage Walk',
    stay: 'Boutique Courtyard',
    day2: 'Kathakali Center & Spice Market',
    dine: 'Coastal Kitchen',
    split: [38, 24, 38],
  },
  Food: {
    cluster: 'Kozhikode & Wayanad, Kerala',
    budget: '₹21,000',
    day1: 'SM Street Culinary Trail',
    stay: 'Estate Villa',
    day2: 'Plantation Roastery & Caves',
    dine: 'Malabar Parotta House',
    split: [34, 26, 40],
  },
} as const;

type TripInterest = keyof typeof TRIP_PRESETS;

export function AiTravelPlannerMockup({ compact = false, interactive = false }: MockupProps) {
  const [interest, setInterest] = useState<TripInterest>('Nature');
  const current = TRIP_PRESETS[interest];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090B10] shadow-2xl">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#11141C]/95 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="rounded-md border border-white/10 bg-[#090B10] px-3 py-0.5 font-mono-code text-[10px] text-[#A1A1AA]">
          ai-travel-planner • flask-api
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          200 OK
        </span>
      </div>

      {/* App Dashboard Canvas */}
      <div className={`grid grid-cols-1 gap-3 p-4 sm:grid-cols-12 ${compact ? 'sm:p-4' : 'sm:p-5'}`}>
        {/* Input Config Panel */}
        <div className="rounded-xl border border-white/10 bg-[#11141C]/90 p-3.5 sm:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F5]">
              <Sparkles className="h-3.5 w-3.5 text-[#7C5CFC]" />
              Trip Preferences
            </span>
            <span className="font-mono-code text-[10px] text-[#36BFFA]">
              {interactive ? 'Click interests' : 'AI Engine'}
            </span>
          </div>

          <div className="space-y-2.5 text-[11px]">
            <div className="rounded-lg border border-white/10 bg-[#090B10]/80 p-2">
              <span className="text-[10px] text-[#A1A1AA]">Destination Cluster</span>
              <div className="mt-0.5 flex items-center gap-1.5 font-medium text-[#F5F5F5]">
                <MapPin className="h-3 w-3 text-[#36BFFA]" />
                <span>{current.cluster}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-white/10 bg-[#090B10]/80 p-2">
                <span className="text-[10px] text-[#A1A1AA]">Budget</span>
                <p className="mt-0.5 font-semibold text-[#F5F5F5]">{current.budget}</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#090B10]/80 p-2">
                <span className="text-[10px] text-[#A1A1AA]">Duration</span>
                <p className="mt-0.5 font-semibold text-[#F5F5F5]">4 Days • 3 Guests</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {(Object.keys(TRIP_PRESETS) as TripInterest[]).map((tag) => {
                const active = tag === interest;
                return interactive ? (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setInterest(tag)}
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                      active
                        ? 'border-[#36BFFA]/60 bg-[#7C5CFC]/30 text-white'
                        : 'border-white/15 bg-[#090B10] text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ) : (
                  <span
                    key={tag}
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                      active
                        ? 'border-[#7C5CFC]/40 bg-[#7C5CFC]/15 text-[#E4E4E7]'
                        : 'border-white/10 bg-[#090B10] text-[#A1A1AA]'
                    }`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>

            <div className="rounded-lg bg-gradient-to-r from-[#7C5CFC] to-[#36BFFA] py-1.5 text-center text-[11px] font-semibold text-white">
              Itinerary Generated
            </div>
          </div>
        </div>

        {/* AI Output & Cost Estimation */}
        <div className="flex flex-col justify-between gap-3 sm:col-span-7">
          <div className="rounded-xl border border-white/10 bg-[#11141C]/90 p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F5]">
                <Compass className="h-3.5 w-3.5 text-[#36BFFA]" />
                Personalized Itinerary
              </span>
              <span className="text-[10px] text-[#A1A1AA]">Optimized for Budget</span>
            </div>

            <div className="space-y-2 text-[11px]">
              <div className="flex items-center justify-between rounded-lg border border-white/5 bg-[#090B10]/70 px-2.5 py-2">
                <div>
                  <span className="font-mono-code text-[10px] text-[#7C5CFC]">DAY 01</span>
                  <p className="font-medium text-[#F5F5F5]">{current.day1}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] text-[#A1A1AA]">
                  <BedDouble className="h-3 w-3 text-[#36BFFA]" /> {current.stay}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/5 bg-[#090B10]/70 px-2.5 py-2">
                <div>
                  <span className="font-mono-code text-[10px] text-[#36BFFA]">DAY 02</span>
                  <p className="font-medium text-[#F5F5F5]">{current.day2}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] text-[#A1A1AA]">
                  <Utensils className="h-3 w-3 text-[#7C5CFC]" /> {current.dine}
                </span>
              </div>
            </div>
          </div>

          {/* Cost Breakdown Card */}
          <div className="rounded-xl border border-white/10 bg-[#11141C]/90 p-3.5">
            <div className="mb-2 flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#F5F5F5]">
                <Wallet className="h-3.5 w-3.5 text-[#7C5CFC]" />
                Estimated Cost Breakdown
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-[#36BFFA]">
                <Plane className="h-3 w-3" /> Rail + Cab
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#090B10] p-0.5">
              <div className="flex h-full w-full overflow-hidden rounded-full">
                <div className="h-full bg-[#7C5CFC] transition-all duration-300" style={{ width: `${current.split[0]}%` }} />
                <div className="h-full bg-[#36BFFA] transition-all duration-300" style={{ width: `${current.split[1]}%` }} />
                <div className="h-full bg-emerald-400/80 transition-all duration-300" style={{ width: `${current.split[2]}%` }} />
              </div>
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-[#A1A1AA]">
              <span>Stay {current.split[0]}%</span>
              <span>Transport {current.split[1]}%</span>
              <span>Food &amp; Spots {current.split[2]}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const MUTE_FLAVORS = [
  { name: 'Lavender Mist', note: 'Evening Rest', dot: 'bg-[#7C5CFC]', price: '₹1,199' },
  { name: 'Chamomile Still', note: 'Deep Unwind', dot: 'bg-[#36BFFA]', price: '₹1,249' },
  { name: 'Yuzu Zen', note: 'Zero Caffeine', dot: 'bg-emerald-400', price: '₹1,299' },
];

export function MuteEcommerceMockup({ compact = false, interactive = false }: MockupProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [bagCount, setBagCount] = useState(2);
  const activeFlavor = MUTE_FLAVORS[selectedIdx];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090B10] shadow-2xl">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#11141C]/95 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="rounded-md border border-white/10 bg-[#090B10] px-3 py-0.5 font-mono-code text-[10px] text-[#A1A1AA]">
          mute-calm.store
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] text-[#A1A1AA]">
          <ShoppingBag className="h-3 w-3 text-[#36BFFA]" /> Bag ({bagCount})
        </span>
      </div>

      {/* Storefront Preview */}
      <div className={`space-y-3.5 ${compact ? 'p-4' : 'p-5'}`}>
        {/* Mini Store Nav */}
        <div className="flex items-center justify-between border-b border-white/5 pb-2.5 text-[11px]">
          <span className="font-display text-sm font-bold tracking-[0.2em] text-[#F5F5F5]">
            MUTE
          </span>
          <div className="hidden gap-4 text-[#A1A1AA] sm:flex">
            <span className="text-[#F5F5F5]">Flavors</span>
            <span>Ritual</span>
            <span>Sign In</span>
          </div>
          <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] text-[#F5F5F5]">
            Shop Now
          </span>
        </div>

        {/* Hero Banner + Minimal Can Artwork */}
        <div className="grid grid-cols-12 items-center gap-3 rounded-xl border border-white/10 bg-gradient-to-br from-[#11141C] via-[#121625] to-[#090B10] p-4">
          <div className="col-span-7 space-y-2">
            <span className="inline-block rounded-full border border-[#36BFFA]/30 bg-[#36BFFA]/10 px-2 py-0.5 text-[9px] font-semibold tracking-widest text-[#36BFFA] uppercase">
              {activeFlavor.name} • {activeFlavor.note}
            </span>
            <h4 className="font-display text-base font-bold leading-snug text-[#F5F5F5] sm:text-lg">
              Quiet the Noise.
              <br />
              Sip Calm Focus.
            </h4>
            <p className="text-[10px] leading-relaxed text-[#A1A1AA]">
              Zero caffeine botanical blends crafted for evening flow &amp; deep relaxation.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {interactive ? (
                <button
                  type="button"
                  onClick={() => setBagCount((c) => c + 1)}
                  className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[10px] font-semibold text-[#090B10] transition-transform hover:scale-105 active:scale-95"
                >
                  + Add Pack to Bag
                </button>
              ) : (
                <span className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[10px] font-semibold text-[#090B10]">
                  Explore Packs
                </span>
              )}
              <span className="text-[10px] text-[#A1A1AA]">12-Pack • {activeFlavor.price}</span>
            </div>
          </div>

          {/* Minimalist SVG Beverage Can */}
          <div className="col-span-5 flex justify-center">
            <svg
              viewBox="0 0 110 150"
              className="h-28 w-20 drop-shadow-[0_14px_24px_rgba(124,92,252,0.28)] sm:h-32 sm:w-24"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="muteCanGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#262A3E" />
                  <stop offset="45%" stopColor="#151824" />
                  <stop offset="100%" stopColor="#0C0E16" />
                </linearGradient>
                <linearGradient id="muteRim" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7C5CFC" />
                  <stop offset="100%" stopColor="#36BFFA" />
                </linearGradient>
              </defs>
              <ellipse cx="55" cy="18" rx="30" ry="6" fill="#2A2F42" />
              <path
                d="M25 18 L23 30 L23 130 Q23 142 55 142 Q87 142 87 130 L87 30 L85 18 Z"
                fill="url(#muteCanGrad)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
              />
              <rect x="23" y="45" width="64" height="3" fill="url(#muteRim)" opacity="0.8" />
              <text
                x="55"
                y="84"
                textAnchor="middle"
                fill="#F5F5F5"
                fontSize="15"
                fontWeight="700"
                letterSpacing="4"
                fontFamily="system-ui, sans-serif"
              >
                MUTE
              </text>
              <text
                x="55"
                y="98"
                textAnchor="middle"
                fill="#36BFFA"
                fontSize="6.5"
                letterSpacing="1.6"
                fontFamily="system-ui, sans-serif"
              >
                CALM BLEND
              </text>
            </svg>
          </div>
        </div>

        {/* Product Row */}
        <div className="grid grid-cols-3 gap-2">
          {MUTE_FLAVORS.map((item, idx) => {
            const active = idx === selectedIdx;
            const Wrapper = interactive ? 'button' : 'div';
            return (
              <Wrapper
                key={item.name}
                {...(interactive ? { type: 'button' as const, onClick: () => setSelectedIdx(idx) } : {})}
                className={`rounded-lg border p-2.5 text-left transition-colors ${
                  active && interactive
                    ? 'border-[#36BFFA]/60 bg-[#151927]'
                    : 'border-white/10 bg-[#11141C]/80'
                }`}
              >
                <div className="mb-1 flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                  <span className="truncate text-[10px] font-semibold text-[#F5F5F5]">
                    {item.name}
                  </span>
                </div>
                <p className="text-[9px] text-[#A1A1AA]">{item.note}</p>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
}
