import { Search, Bell, Menu } from "lucide-react";

interface HeaderProps {
  onMenuToggle?: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="h-20 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 md:px-10">
      <div className="flex items-center gap-3 sm:gap-4 w-full">
        <button 
          onClick={onMenuToggle}
          className="lg:hidden p-2 -ml-2 text-foreground/70 hover:text-foreground transition-colors rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          <Menu className="h-6 w-6" />
        </button>
        <div className="hidden sm:flex bg-card border border-border rounded-full px-4 py-2 items-center w-full max-w-sm shadow-sm transition-all focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary">
          <Search className="h-4 w-4 text-foreground/50 mr-2" />
          <input 
            type="text" 
            placeholder="Search locations, zip codes..." 
            className="bg-transparent border-none outline-none w-full text-sm placeholder:text-foreground/40"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <button className="p-2 rounded-full hover:bg-foreground/5 transition-colors relative">
          <Bell className="h-5 w-5 text-foreground/70" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background"></span>
        </button>
        <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-gradient-to-tr from-primary to-blue-400 p-[2px] cursor-pointer shadow-sm hover:shadow-md transition-shadow">
          <div className="h-full w-full bg-card rounded-full flex items-center justify-center overflow-hidden">
             {/* Mock User Avatar */}
             <img src={"https://i.pravatar.cc/150?img=32"} alt="User" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
}
