export function Footer() {
  const scrollToCollection = () => {
    const target = document.getElementById("collection");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="about" className="scroll-mt-20 border-t border-[#CBBDA8] bg-[#E9DDC8] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <span className="font-display text-2xl uppercase tracking-[0.06em] text-[#A32020]">
            MEMORIES
          </span>
          <p className="mt-1.5 font-sans text-sm text-[#292522]">
            An archive of moments worth keeping.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={scrollToCollection}
            className="nav-underline py-1 font-display text-sm uppercase tracking-[0.08em] text-[#A32020] transition-colors duration-200 hover:text-[#791717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] cursor-pointer"
          >
            COLLECTIONS
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="nav-underline py-1 font-display text-sm uppercase tracking-[0.08em] text-[#A32020] transition-colors duration-200 hover:text-[#791717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] cursor-pointer"
          >
            BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
