"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Property } from "@/components/properties/PropertyCard";

interface SavedPropertiesContextType {
  savedProperties: Property[];
  toggleSaveProperty: (property: Property) => void;
  isSaved: (propertyId: string) => boolean;
}

const SavedPropertiesContext = createContext<SavedPropertiesContextType | undefined>(undefined);

export function SavedPropertiesProvider({ children }: { children: React.ReactNode }) {
  const [savedProperties, setSavedProperties] = useState<Property[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("savedProperties");
    if (saved) {
      try {
        setSavedProperties(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved properties from local storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("savedProperties", JSON.stringify(savedProperties));
    }
  }, [savedProperties, isLoaded]);

  const toggleSaveProperty = (property: Property) => {
    setSavedProperties((prev) => {
      const exists = prev.some((p) => p.id === property.id);
      if (exists) {
        return prev.filter((p) => p.id !== property.id);
      } else {
        return [...prev, property];
      }
    });
  };

  const isSaved = (propertyId: string) => {
    return savedProperties.some((p) => p.id === propertyId);
  };

  return (
    <SavedPropertiesContext.Provider value={{ savedProperties, toggleSaveProperty, isSaved }}>
      {children}
    </SavedPropertiesContext.Provider>
  );
}

export function useSavedProperties() {
  const context = useContext(SavedPropertiesContext);
  if (context === undefined) {
    throw new Error("useSavedProperties must be used within a SavedPropertiesProvider");
  }
  return context;
}
