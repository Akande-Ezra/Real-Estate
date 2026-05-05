"use client";

import AdvancedSearch from "@/components/filters/AdvancedSearch";
import PropertyCard from "@/components/properties/PropertyCard";
import VirtualTourModal from "@/components/tours/VirtualTourModal";
import { mockProperties } from "@/data/mockProperties";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ListingsPage() {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<string>("");

  // Sort properties from lowest to highest price
  const sortedProperties = [...mockProperties].sort((a, b) => a.price - b.price);

  const handleTourClick = (title: string) => {
    setSelectedProperty(title);
    setIsTourOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Discover Properties</h1>
        <p className="text-foreground/60 mt-2 text-lg">Find your perfect home with our advanced filtering system.</p>
      </div>

      <AdvancedSearch />

      <div className="flex items-center justify-between mt-4">
        <h2 className="text-xl font-semibold">Showing {sortedProperties.length} results</h2>
        <div className="flex gap-2">
          <select className="bg-card border border-border outline-none rounded-lg px-3 py-2 text-sm font-medium focus:border-primary transition-colors cursor-pointer" defaultValue="low-to-high">
            <option value="recommended">Sort by: Recommended</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
            <option value="newest">Newest Matches</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {sortedProperties.map((prop, i) => (
          <motion.div
            key={prop.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <PropertyCard 
              property={prop} 
              onTourClick={() => handleTourClick(prop.title)} 
            />
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button className="px-6 py-3 bg-card border border-border hover:bg-foreground/5 font-medium rounded-xl transition-colors shadow-sm text-sm">
          Load More Properties
        </button>
      </div>

      <VirtualTourModal 
        isOpen={isTourOpen} 
        onClose={() => setIsTourOpen(false)} 
        propertyTitle={selectedProperty} 
      />
    </div>
  );
}
