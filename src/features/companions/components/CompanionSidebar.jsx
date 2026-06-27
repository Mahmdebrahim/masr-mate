import React from "react";
import { X, Star, MapPin } from "lucide-react";
import Button from "../../../shared/components/ui/Button";
import { Dropdown } from "primereact/dropdown";
import { ChevronDownIcon } from "lucide-react";

const CITIES = [
  "Cairo",
  "Alexandria",
  "Luxor",
  "Hurghada",
  "Sharm El Sheikh",
  "Giza",
  "Dahab",
  "Marsa Alam",
  "Taba",
];
const cityOptions = [
  { label: "All Cities", value: "" },
  ...CITIES.map((city) => ({ label: city, value: city })),
];
const LANGUAGES = [
  "English",
  "German",
  "French",
  "Japanese",
  "Spanish",
  "Italian",
];
const RATINGS = [3.0, 3.5, 4.0, 4.5];

const CompanionSidebar = ({ filters, onFilterChange, onClose }) => {
  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-7">
      {/* Mobile Header */}
      <div className="flex items-center justify-between lg:hidden mb-6">
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
        <button
          onClick={onClose}
          className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:flex items-center justify-between pb-2 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800">Filters</h2>
        <Button
          onClick={() => onFilterChange("reset", null)}
          variant={"secondary"}
          size={"sm"}
          className="rounded-full"
        >
          Clear All
        </Button>
      </div>

      {/* --- Companion Type --- */}
      <section>
        <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">
          Companion Type
        </h3>
        <div className="flex gap-2">
          {[
            { value: "Companion", label: "Local" },
            { value: "TourGuide", label: "Licensed" },
          ].map(({ value, label }) => (
            <Button
              variant={filters.type === value ? "primary" : "ghost"}
              size="sm"
              className="rounded-full"
              key={value}
              onClick={() => onFilterChange("type", value)}
            >
              {label}
            </Button>
          ))}
        </div>
      </section>

      {/* --- Max Price / Hour --- */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            Max Price / Hour
          </h3>
          <span className="text-sm font-bold text-brand-100">
            ${filters.maxHourlyRate}
          </span>
        </div>
        <input
          type="range"
          min={filters.type === "Companion" ? 5 : 10}
          max={filters.type === "Companion" ? 15 : 25}
          step={1}
          value={filters.maxHourlyRate}
          onChange={(e) =>
            onFilterChange("maxHourlyRate", parseInt(e.target.value))
          }
          className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-100"
        />
        <div className="flex justify-between mt-1.5 text-[10px] text-gray-400 font-medium">
          <span>${filters.type === "Companion" ? 5 : 10}</span>
          <span>${filters.type === "Companion" ? 15 : 25}</span>
        </div>
      </section>

      {/* --- Min Rating --- */}
      <section>
        <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">
          Minimum Rating
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {RATINGS.map((r) => (
            <button
              key={r}
              onClick={() =>
                onFilterChange("minRating", filters.minRating === r ? null : r)
              }
              className={`flex items-center justify-center gap-1.5 py-2 rounded-xl cursor-pointer text-xs font-semibold border transition-all ${
                filters.minRating === r
                  ? "bg-yellow-50 border-yellow-300 text-yellow-500"
                  : "bg-white border-gray-100 text-gray-500 hover:border-yellow-200"
              }`}
            >
              <Star
                className={`w-3 h-3 ${
                  filters.minRating === r
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
              {r}+
            </button>
          ))}
        </div>
      </section>

      {/* --- Language --- */}
      <section>
        <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">
          Language
        </h3>
        <div className="flex flex-wrap gap-1">
          {LANGUAGES.map((lang) => (
            <Button
              key={lang}
              variant={filters.language === lang ? "primary" : "ghost"}
              size="sm"
              className="rounded-full"
              onClick={() =>
                onFilterChange(
                  "language",
                  filters.language === lang ? "" : lang,
                )
              }
            >
              {lang}
            </Button>
          ))}
        </div>
      </section>

      {/* --- City --- */}
      <section>
        <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">
          City
        </h3>
        <div className="relative w-full">
          <Dropdown
            value={filters.city}
            options={cityOptions}
            onChange={(e) => onFilterChange("city", e.value)}
            placeholder="All Cities"
            optionLabel="label"
            optionValue="value"
            className="w-full custom-prime-dropdown"
          />
        </div>
      </section>
    </aside>
  );
};

export default CompanionSidebar;
