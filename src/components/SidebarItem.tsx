import { LucideIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick: () => void;
  collapsed?: boolean;
}

export default function SidebarItem({ icon: Icon, label, active, onClick, collapsed }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
        active 
          ? "bg-gradient-to-r from-purple-600/20 to-pink-600/10 text-white" 
          : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
      )}
    >
      {active && (
        <motion.div 
          layoutId="active-sidebar"
          className="absolute left-0 w-1 h-6 bg-purple-500 rounded-r-full"
        />
      )}
      <Icon size={20} className={cn("shrink-0", active && "text-purple-500")} />
      {!collapsed && (
        <span className={cn("text-sm font-medium", active && "font-semibold")}>
          {label}
        </span>
      )}
      {!collapsed && active && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
      )}
    </button>
  );
}
