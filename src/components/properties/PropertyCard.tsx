"use client";

import { motion } from "framer-motion";
import { Bed, Bath, Square, MapPin, PlayCircle, Heart } from "lucide-react";
import { useState } from "react";
import { useSavedProperties } from "@/context/SavedPropertiesContext";

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  tags: string[];
  hasVirtualTour?: boolean;
}

export default function PropertyCard({ property, onTourClick }: { property: Property; onTourClick?: () => void }) {
  const [isHovered, setIsHovered] = useState(false);
  const { isSaved, toggleSaveProperty } = useSavedProperties();
  
  const liked = isSaved(property.id);

  return (
    <motion.div 
      className="group relative rounded-2xl bg-card border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 w-full cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
    >
      <div className="relative h-64 w-full overflow-hidden">
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          {property.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-background/80 backdrop-blur-md rounded-full text-xs font-semibold shadow-sm text-foreground">
              {tag}
            </span>
          ))}
        </div>
        
        <button 
          onClick={(e) => { e.stopPropagation(); toggleSaveProperty(property); }}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/50 backdrop-blur-md hover:bg-background/80 transition-colors"
        >
          <Heart className={`h-5 w-5 ${liked ? "fill-red-500 text-red-500" : "text-foreground"}`} />
        </button>

        {property.hasVirtualTour && (
          <button 
            onClick={(e) => { e.stopPropagation(); onTourClick?.(); }}
            className={`absolute z-10 inset-0 m-auto h-14 w-14 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center shadow-lg transition-all duration-300 ${isHovered ? "scale-110 opacity-100" : "scale-90 opacity-0"}`}
          >
            <PlayCircle className="h-8 w-8 ml-1" />
          </button>
        )}

        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
        <div className="absolute bottom-4 left-4 z-10 text-white">
          <p className="text-2xl font-bold tracking-tight">${property.price.toLocaleString()}</p>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col gap-3">
        <div>
          <h3 className="text-lg font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">{property.title}</h3>
          <p className="flex items-center text-sm text-foreground/60 mt-1">
            <MapPin className="h-4 w-4 mr-1 shrink-0" />
            <span className="truncate">{property.location}</span>
          </p>
        </div>

        <div className="h-[1px] w-full bg-border my-2"></div>

        <div className="flex items-center justify-between text-foreground/70 text-xs sm:text-sm">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Bed className="h-4 w-4 shrink-0" />
            <span className="font-medium">{property.beds}</span>
          </div>
          <div className="flex flex-1 justify-center items-center gap-1 sm:gap-1.5 border-x border-border/50 px-1 mx-1 sm:px-2 sm:mx-2">
            <Bath className="h-4 w-4 shrink-0" />
            <span className="font-medium">{property.baths}</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Square className="h-4 w-4 shrink-0" />
            <span className="font-medium">{property.sqft.toLocaleString()} <span className="text-[10px] opacity-70">sqft</span></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
