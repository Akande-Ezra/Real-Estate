"use client";

import { Building2, Users, ArrowUpRight, Percent, Calendar } from "lucide-react";
import { mockProperties } from "@/data/mockProperties";
import PropertyCard from "@/components/properties/PropertyCard";
import VirtualTourModal from "@/components/tours/VirtualTourModal";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<string>("");

  // Sort properties by price descending to show the most valuable ones
  const topValuedListings = [...mockProperties].sort((a, b) => b.price - a.price).slice(0, 4);

  const stats = [
    { label: "Total Revenue", value: "$4.2M", icon: ArrowUpRight, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Active Listings", value: "24", icon: Building2, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "New Clients", value: "156", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Conversion Rate", value: "8.4%", icon: Percent, color: "text-orange-500", bg: "bg-orange-500/10" }
  ];

  const handleTourClick = (title: string) => {
    setSelectedProperty(title);
    setIsTourOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Dashboard Overview</h1>
          <p className="text-foreground/60 mt-2 text-lg">Good morning, Agent. Here is what is happening with your properties today.</p>
        </div>
        <div className="flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-xl shadow-sm text-sm font-medium">
          <Calendar className="h-4 w-4 text-primary" />
          <span>October 24, 2024</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div> 
                  <p className="text-sm font-medium text-foreground/60">{stat.label}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Premium Listings</h2>
            <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">View all</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topValuedListings.map((prop, i) => (
              <motion.div
                key={prop.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
              >
                 <PropertyCard 
                  property={prop} 
                  onTourClick={() => handleTourClick(prop.title)} 
                 />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold">Market Activity</h2>
          <div className="bg-card border border-border rounded-2xl p-6 h-[400px] flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
            
            <div className="space-y-6 relative h-full flex flex-col justify-end">
              <div className="flex gap-2 items-end h-48 w-full">
                {[40, 70, 45, 90, 65, 85, 110].map((height, i) => (
                  <motion.div 
                    key={i} 
                    className="flex-1 bg-primary/20 hover:bg-primary/40 rounded-t-sm transition-colors cursor-pointer relative group"
                    style={{ height: `${height}%` }}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.5 + (i * 0.1), type: "spring" }}
                  >
                    <div className={`absolute -top-8 ${i === 0 ? 'left-0' : i === 6 ? 'right-0' : 'left-1/2 -translate-x-1/2'} bg-popover text-foreground border border-border text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity shadow-sm z-10 w-max`}>
                      {height}k views
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-foreground/50 font-medium">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <VirtualTourModal 
        isOpen={isTourOpen} 
        onClose={() => setIsTourOpen(false)} 
        propertyTitle={selectedProperty} 
      />
    </div>
  );
}
