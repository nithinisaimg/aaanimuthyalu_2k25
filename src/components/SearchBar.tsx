import { useRef } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape" && value) {
      event.preventDefault();
      onChange("");
    }
  };

  return (
    <div className="relative w-full">
      <label htmlFor="album-search" className="sr-only">
        Search your memories
      </label>

      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A32020]"
        aria-hidden="true"
      />

      <input
        ref={inputRef}
        id="album-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="SEARCH YOUR MEMORIES..."
        autoComplete="off"
        className="w-full rounded-[3px] border border-[#CBBDA8] bg-[#F3EBDD] py-2.5 pl-10 pr-10 font-sans text-xs font-medium tracking-[0.06em] text-[#292522] placeholder:text-[#292522]/55 transition-colors duration-200 focus:border-[#A32020] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />

      {value.length > 0 && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center text-[#A32020] transition-colors duration-200 hover:text-[#791717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
