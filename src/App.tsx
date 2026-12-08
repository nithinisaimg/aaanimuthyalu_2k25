import { useMemo, useState } from "react";
import {
  albums,
  CATEGORIES,
  type CategoryFilter,
} from "./data/albums";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SearchBar } from "./components/SearchBar";
import { CategoryFilters } from "./components/CategoryFilters";
import { AlbumGrid, type IndexedAlbum } from "./components/AlbumGrid";
import { Footer } from "./components/Footer";

export function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");

  const indexedAlbums: IndexedAlbum[] = useMemo(
    () =>
      albums.map((album, archiveIndex) => ({
        album,
        archiveIndex,
      })),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts = Object.fromEntries(
      CATEGORIES.map((category) => [category, 0])
    ) as Record<CategoryFilter, number>;

    counts.All = albums.length;
    for (const album of albums) {
      counts[album.category] = (counts[album.category] ?? 0) + 1;
    }

    return counts;
  }, []);

  const filteredAlbums = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return indexedAlbums.filter(({ album }) => {
      const matchesCategory =
        selectedCategory === "All" || album.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        album.title.toLowerCase().includes(normalizedQuery) ||
        album.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [indexedAlbums, searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#E9DDC8] text-[#292522]">
      <Navbar />

      <main className="flex-1">
        <HeroSection totalAlbums={albums.length} />

        {/* Album Collection Section */}
        <section id="collection" className="scroll-mt-20 bg-[#E9DDC8] py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            {/* Section Heading & Matching Album Count */}
            <div className="mb-8 flex flex-col gap-3 border-b border-[#CBBDA8] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-3xl uppercase tracking-[0.04em] text-[#A32020] sm:text-4xl">
                  THE COLLECTION
                </h2>
                <p className="mt-1.5 font-sans text-sm text-[#292522] sm:text-base">
                  Browse through the moments, places and experiences.
                </p>
              </div>

              <div
                aria-live="polite"
                className="font-sans text-xs font-medium uppercase tracking-[0.14em] tabular-nums text-[#292522]"
              >
                <span className="text-[#A32020]">{filteredAlbums.length}</span> OF{" "}
                <span className="text-[#A32020]">{albums.length}</span> COLLECTIONS
              </div>
            </div>

            {/* Search & Category Filters */}
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="w-full lg:max-w-sm">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>

              <CategoryFilters
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                categoryCounts={categoryCounts}
              />
            </div>

            {/* Album Grid */}
            <AlbumGrid
              albums={filteredAlbums}
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              onResetFilters={handleResetFilters}
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
