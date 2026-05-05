"use client";

import { useSavedProperties } from "@/context/SavedPropertiesContext";
import PropertyCard from "@/components/properties/PropertyCard";
import VirtualTourModal from "@/components/tours/VirtualTourModal";
import { useState } from "react";
import { motion } from "framer-motion";
import { HeartCrack, Compass } from "lucide-react";
import Link from "next/link";

export default function SavedHomesPage() {
  const { savedProperties } = useSavedProperties();
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<string>("");

  const handleTourClick = (title: string) => {
    setSelectedProperty(title);
    setIsTourOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Saved Homes</h1>
        <p className="text-foreground/60 mt-2 text-lg">
          Your curated list of favorite properties.
        </p>
      </div>

      {savedProperties.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-border rounded-2xl bg-card/50"
        >
          <div className="h-20 w-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
            <HeartCrack className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-bold mb-2">No saved homes yet</h2>
          <p className="text-foreground/60 max-w-md mb-8">
            You haven't saved any properties to your list. Explore our listings and tap the heart icon to save your favorites here.
          </p>
          <Link 
            href="/listings"
            className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            <Compass className="h-5 w-5" />
            Discover Properties
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedProperties.map((prop, i) => (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <PropertyCard 
                property={prop} 
                onTourClick={() => handleTourClick(prop.title)} 
              />
            </motion.div>
          ))}
        </div>
      )}

      <VirtualTourModal 
        isOpen={isTourOpen} 
        onClose={() => setIsTourOpen(false)} 
        propertyTitle={selectedProperty} 
      />
    </div>
  );
}
