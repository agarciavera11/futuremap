function TabletMockup() {
  return (
    <div className="relative w-72 mx-auto">

      {/* Tablet frame */}
      <div className="bg-zinc-600 rounded-[2.25rem] p-3.5 shadow-2xl">
        {/* Top notch */}
        <div className="flex justify-center mb-2.5">
          <div className="w-14 h-1 bg-zinc-500 rounded-full" />
        </div>

        {/* Screen */}
        <div className="bg-gray-50 rounded-[1.5rem] overflow-hidden">
          <div className="p-5">
            {/* Header bar */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="h-2 w-24 bg-gray-300 rounded-full mb-1.5" />
                <div className="h-1.5 w-16 bg-gray-200 rounded-full" />
              </div>
              <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-primary/30" />
              </div>
            </div>

            {/* Question text */}
            <div className="mb-4 space-y-1.5">
              <div className="h-2 w-full bg-gray-300 rounded-full" />
              <div className="h-2 w-4/5 bg-gray-200 rounded-full" />
            </div>

            {/* Answer options */}
            {[false, true, false, false].map((selected, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 mb-2 transition-colors ${
                  selected
                    ? 'bg-primary shadow-md shadow-primary/20'
                    : 'bg-white border border-gray-200'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                  selected ? 'border-white' : 'border-gray-300'
                }`}>
                  {selected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
                <div className={`h-1.5 rounded-full flex-1 ${selected ? 'bg-white/40' : 'bg-gray-200'}`} />
              </div>
            ))}

            {/* Submit */}
            <div className="mt-4 w-full bg-primary rounded-xl py-2.5 flex items-center justify-center gap-2">
              <div className="h-1.5 w-20 bg-white/50 rounded-full" />
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>

            {/* Progress */}
            <div className="flex items-center justify-between mt-3.5">
              <div className="h-1.5 w-16 bg-gray-200 rounded-full" />
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className={`h-1 w-5 rounded-full ${i < 4 ? 'bg-primary' : 'bg-gray-200'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Test Verified badge */}
      <div className="absolute top-7 -right-10 bg-white rounded-2xl px-3.5 py-2.5 shadow-xl border border-gray-100 flex items-center gap-2 select-none">
        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="text-xs font-semibold text-primary whitespace-nowrap">Test Verified</span>
      </div>

      {/* Matching career card */}
      <div className="absolute -bottom-12 -left-6 right-0 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-50 border border-amber-200/60 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="2.5" fill="#C4892A"/>
                <circle cx="12" cy="12" r="6" stroke="#C4892A" strokeWidth="1.5" fill="none"/>
                <circle cx="12" cy="12" r="9.5" stroke="#C4892A" strokeWidth="0.75" strokeDasharray="2 2" fill="none"/>
              </svg>
            </div>
            <div>
              <p className="text-primary font-bold text-sm leading-tight">Matching Career</p>
              <p className="text-muted text-xs mt-0.5">Software Engineering</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-accent font-black text-2xl leading-tight">98%</p>
            <p className="text-muted text-xs mt-0.5">Match Score</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="min-h-screen pt-20 pb-20 bg-surface flex items-center">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-20">

          {/* ── Left: text ── */}
          <div className="flex-1 max-w-[540px]">

            {/* Trusted badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-accent/30 rounded-full px-4 py-2 mb-8 shadow-sm">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#C4892A">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span className="text-primary text-sm font-medium">Trusted by 50,000+ Students</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl font-black text-primary leading-[1.08] tracking-tight mb-6">
              Discover your{' '}
              <span className="text-accent">professional path</span>{' '}
              with clarity.
            </h1>

            {/* Body */}
            <p className="text-muted text-lg leading-relaxed mb-10 max-w-[430px]">
              Navigate your academic future with data-driven insights. Our expert-designed
              vocational test bridges the gap between your talents and tomorrow's career
              opportunities.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-9">
              <button className="bg-primary text-white font-bold px-8 py-4 rounded-2xl flex items-center gap-3 hover:bg-primary/90 active:scale-95 transition-all duration-150 shadow-lg shadow-primary/20">
                Start Test
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <button className="bg-white text-primary font-bold px-8 py-4 rounded-2xl border border-gray-200 hover:bg-gray-50 active:scale-95 transition-all duration-150 shadow-sm">
                Learn More
              </button>
            </div>

            {/* Trust signals */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-sm text-muted font-medium">Expertly Endorsed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <rect x="2" y="5" width="8" height="6" rx="1" fill="white"/>
                    <path d="M4 5V3.5a2 2 0 1 1 4 0V5" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  </svg>
                </div>
                <span className="text-sm text-muted font-medium">Total Privacy</span>
              </div>
            </div>
          </div>

          {/* ── Right: device illustration ── */}
          <div className="flex-1 hidden lg:flex justify-center items-center pb-14">
            <TabletMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
