import React from "react";
import { Settings, Gamepad2, Trophy, LucideIcon } from "lucide-react";

interface TabNavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  disabledStates: Record<string, boolean>;
}

interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
}

export default function TabNavigation({
  activeTab,
  setActiveTab,
  disabledStates,
}: TabNavigationProps) {
  const tabs: Tab[] = [
    { id: "setup", label: "Configuração", icon: Settings },
    { id: "matches", label: "Jogos", icon: Gamepad2 },
    { id: "standings", label: "Classificação", icon: Trophy },
  ];

  return (
    <div className="flex justify-center mb-6 md:mb-8 text-white">
      <div className="glass-card p-1 md:p-1.5 rounded-2xl flex gap-1 md:gap-2 overflow-x-auto max-w-full">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => !disabledStates[tab.id] && setActiveTab(tab.id)}
            disabled={disabledStates[tab.id]}
            className={`
              relative px-4 py-2 md:px-6 md:py-3 rounded-xl font-bold text-xs md:text-base flex items-center justify-center gap-2 transition-all duration-300 flex-1 whitespace-nowrap
              ${
                activeTab === tab.id
                  ? "bg-sports-accent text-sports-navy shadow-lg shadow-sports-accent/25 translate-y-[-1px] md:translate-y-[-2px]"
                  : "text-sports-muted hover:text-white hover:bg-white/5"
              }
              ${disabledStates[tab.id] ? "opacity-40 cursor-not-allowed" : ""}
            `}
          >
            <tab.icon
              className={`w-4 h-4 md:w-5 md:h-5 ${
                activeTab === tab.id ? "stroke-[3px]" : ""
              }`}
            />
            {/* Hide label on very small screens if needed, but flex-1 wrapping might be better. 
                Let's keep it visible but allow shrinking or just smaller text. 
                Actually, removing hidden md:inline to keep labels but smaller text is safer for usability. */}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
