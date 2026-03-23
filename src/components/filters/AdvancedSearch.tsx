"use client";

import { Search, SlidersHorizontal, MapPin, Building, DollarSign } from "lucide-react";
import { useState } from "react";

export default function AdvancedSearch() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-card w-full border border-border rounded-2xl p-2 shadow-sm relative z-20">
      <div className="flex flex-col xl:flex-row items-center gap-2">
        <div className="flex-1 flex items-center px-4 py-3 bg-background rounded-xl border border-border/50 focus-within:border-primary/50 transition-colors w-full">
          <MapPin className="h-5 w-5 text-primary mr-2 shrink-0" />
          <input 
            type="text" 
            placeholder="City, Neighborhood, or Zip" 
            className="w-full bg-transparent border-none outline-none placeholder:text-foreground/40 font-medium"
          />
        </div>

        <div className="flex flex-1 flex-col sm:flex-row items-center gap-2 w-full">
          <div className="flex-1 flex items-center px-4 py-3 bg-background rounded-xl border border-border/50 focus-within:border-primary/50 transition-colors w-full">
            <Building className="h-5 w-5 text-primary mr-2 shrink-0" />
            <select className="w-full bg-transparent border-none outline-none font-medium appearance-none cursor-pointer">
              <option value="">Property Type</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="condo">Condo</option>
            </select>
          </div>
          
          <div className="flex-1 flex items-center px-4 py-3 bg-background rounded-xl border border-border/50 focus-within:border-primary/50 transition-colors w-full">
            <DollarSign className="h-5 w-5 text-primary mr-1 shrink-0" />
            <select className="w-full bg-transparent border-none outline-none font-medium appearance-none cursor-pointer">
              <option value="">Price Range</option>
              <option value="0-500k">Under $500k</option>
              <option value="500k-1m">$500k - $1M</option>
              <option value="1m-3m">$1M - $3M</option>
              <option value="3m+">$3M+</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full xl:w-auto h-full mt-2 xl:mt-0">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`flex-1 xl:flex-none flex items-center justify-center p-3 rounded-xl border transition-colors h-[48px] ${isOpen ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-background border-border/50 text-foreground hover:bg-foreground/5'}`}
          >
            <SlidersHorizontal className="h-5 w-5" />
            <span className="ml-2 font-medium xl:hidden">Filters</span>
          </button>
          
          <button className="flex-1 xl:flex-none bg-primary hover:bg-blue-600 text-white font-semibold flex items-center justify-center transition-all shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 active:scale-95 rounded-xl h-[48px] px-8">
            <Search className="h-5 w-5 mr-2" />
            Search
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl p-6 shadow-xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-top-2">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-foreground/70 block">Bedrooms</label>
            <div className="flex gap-2">
              {["Any", "1+", "2+", "3+", "4+"].map(bed => (
                <button key={bed} className="flex-1 py-2 border border-border rounded-lg text-sm font-medium hover:border-primary hover:bg-primary/5 hover:text-primary transition-colors focus:bg-primary focus:text-white focus:border-primary">
                  {bed}
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="text-sm font-semibold text-foreground/70 block">Bathrooms</label>
            <div className="flex gap-2">
              {["Any", "1+", "2+", "3+", "4+"].map(bath => (
                <button key={bath} className="flex-1 py-2 border border-border rounded-lg text-sm font-medium hover:border-primary hover:bg-primary/5 hover:text-primary transition-colors focus:bg-primary focus:text-white focus:border-primary">
                  {bath}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 sm:col-span-2 md:col-span-1">
            <label className="text-sm font-semibold text-foreground/70 block">Features</label>
            <div className="flex flex-wrap gap-2">
              {["Pool", "Garage", "Garden", "Balcony", "Smart Home", "Security"].map(feat => (
                <button key={feat} className="px-4 py-2 border border-border rounded-full text-sm font-medium hover:border-primary hover:bg-primary/5 hover:text-primary transition-colors focus:bg-primary focus:text-white focus:border-primary">
                  {feat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
