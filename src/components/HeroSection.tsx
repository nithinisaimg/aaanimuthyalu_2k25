interface HeroSectionProps {
  totalAlbums: number;
}

export function HeroSection({ totalAlbums }: HeroSectionProps) {
  const handleExploreClick = () => {
    const target = document.getElementById("collection");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="border-b border-[#CBBDA8] bg-[#E9DDC8] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="animate-hero-in">
          {/* Editorial Archive Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CBBDA8] pb-4">
            <span className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#A32020] sm:text-[13px]">
              DIGITAL MEMORY ARCHIVE
            </span>
            <span className="font-sans text-xs font-medium uppercase tracking-[0.18em] tabular-nums text-[#292522] sm:text-[13px]">
              {totalAlbums} COLLECTIONS
            </span>
          </div>

          {/* Oversized Typographic Display Heading */}
          <h1 className="mt-8 font-display text-[clamp(3.4rem,13.5vw,11.25rem)] uppercase leading-[0.88] tracking-[0.04em] text-[#A32020] sm:mt-10">
            <span className="block">MEMORIES</span>
            <span className="block">THAT STAY.</span>
          </h1>

          {/* Minimal Outlined CTA */}
          <div className="mt-8 border-t border-[#CBBDA8] pt-7 sm:mt-12 sm:pt-8">
            <button
              type="button"
              onClick={handleExploreClick}
              className="w-fit border border-[#A32020] bg-transparent px-7 py-3.5 font-display text-base uppercase tracking-[0.1em] text-[#A32020] transition-colors duration-200 hover:border-[#791717] hover:bg-[#A32020] hover:text-[#F3EBDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E9DDC8] sm:px-9 sm:py-4 sm:text-lg cursor-pointer"
            >
              EXPLORE COLLECTION
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
