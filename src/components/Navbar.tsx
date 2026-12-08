import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "COLLECTION", href: "#collection" },
  { label: "ABOUT", href: "#about" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);

    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetId = href.replace("#", "");
    requestAnimationFrame(() => {
      const targetElement = document.getElementById(targetId);
      targetElement?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#CBBDA8] bg-[#E9DDC8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:h-16 sm:px-8">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="font-display text-xl uppercase tracking-[0.06em] text-[#A32020] transition-colors duration-200 hover:text-[#791717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] sm:text-2xl"
        >
          MEMORIES
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 sm:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="nav-underline py-1 font-display text-sm uppercase tracking-[0.08em] text-[#A32020] transition-colors duration-200 hover:text-[#791717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center border border-[#CBBDA8] bg-[#F3EBDD] text-[#A32020] transition-colors duration-200 hover:border-[#A32020] hover:text-[#791717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] sm:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Stacked Mobile Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#CBBDA8] bg-[#F3EBDD] px-5 py-3 sm:hidden"
        >
          <div className="flex flex-col divide-y divide-[#CBBDA8]/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="py-2.5 font-display text-base uppercase tracking-[0.08em] text-[#A32020] transition-colors duration-200 hover:text-[#791717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
