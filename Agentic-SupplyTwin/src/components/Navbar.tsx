import { Box, Activity, ShieldCheck, ChevronDown, User, Settings, LogOut, HeartPulse, Zap, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { useAppContext } from "../context/AppContext";

export default function Navbar() {
  const { simulationStatus, selectedDisruption } = useAppContext();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = (menu: string) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <nav
      id="top-navbar"
      className="h-16 glass sticky top-0 z-50 px-6 flex items-center justify-between border-b border-white/5"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-brand-blue/20 flex items-center justify-center border border-brand-blue/30 glow-blue">
          <Box className="w-6 h-6 text-brand-blue" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2 uppercase">
            Agentic{" "}
            <span className="text-brand-blue text-opacity-80">SupplyTwin</span>
          </h1>
          <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">
            Autonomous Disruption Management
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6" ref={menuRef}>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-2 h-2 rounded-full bg-green-500"
          />
          <span className="text-xs font-semibold text-green-400">
            System Active
          </span>
        </div>

        <div className="flex items-center gap-4 text-gray-400 relative">
          <div className="relative">
            <Activity
              className={`w-5 h-5 hover:text-white transition-colors cursor-pointer ${activeMenu === "activity" ? "text-white" : ""}`}
              onClick={() => toggleMenu("activity")}
            />
            <AnimatePresence>
              {activeMenu === "activity" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-64 glass rounded-2xl p-4 border border-white/10 z-[60] shadow-2xl"
                >
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-brand-blue mb-3 flex items-center gap-2">
                    <HeartPulse className="w-3 h-3" /> Network Pulse
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-400">Throughput</span>
                      <span className="text-[10px] font-mono text-green-400">98.4%</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: "98.4%" }} className="h-full bg-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-400">Latency</span>
                      <span className="text-[10px] font-mono text-brand-blue">12.4ms</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-400">Active Agents</span>
                      <span className="text-[10px] font-mono text-white">4,201</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <ShieldCheck
              className={`w-5 h-5 hover:text-white transition-colors cursor-pointer ${activeMenu === "shield" ? "text-white" : ""}`}
              onClick={() => toggleMenu("shield")}
            />
            <AnimatePresence>
              {activeMenu === "shield" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-64 glass rounded-2xl p-4 border border-white/10 z-[60] shadow-2xl"
                >
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-brand-purple mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-3 h-3" /> Security Core
                  </h3>
                  <div className="space-y-2">
                    <div className="p-2 rounded-lg bg-green-500/5 border border-green-500/10 flex items-center justify-between">
                      <span className="text-[10px] text-green-400">Blockchain Sync</span>
                      <Zap className="w-3 h-3 text-green-400" />
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
                      <span className="text-[10px] text-gray-400">Quantum Encryption</span>
                      <span className="text-[8px] font-mono p-0.5 px-1 bg-brand-blue/20 rounded text-brand-blue">ACTIVE</span>
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
                      <span className="text-[10px] text-gray-400">Node Status</span>
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-white">Verified</span>
                        <Globe className="w-3 h-3 text-brand-blue" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <div 
              className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple p-[1px] cursor-pointer hover:ring-2 ring-brand-blue/20 transition-all"
              onClick={() => toggleMenu("profile")}
            >
              <div className="w-full h-full rounded-full bg-app-bg flex items-center justify-center overflow-hidden">
                <span className="text-[10px] font-bold text-white">OP—1</span>
              </div>
            </div>
            
            <AnimatePresence>
              {activeMenu === "profile" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-48 glass rounded-2xl p-2 border border-white/10 z-[60] shadow-2xl"
                >
                  <div className="p-3 border-b border-white/5 mb-2">
                    <p className="text-[11px] font-bold text-white">Lakki</p>
                    <p className="text-[9px] text-gray-500">Chief Logistics Officer</p>
                  </div>
                  <div className="space-y-1">
                    <button className="w-full flex items-center gap-2 p-2 hover:bg-white/5 rounded-xl transition-colors text-[10px] text-gray-400 hover:text-white">
                      <User className="w-3 h-3" /> Profile Settings
                    </button>
                    <button className="w-full flex items-center gap-2 p-2 hover:bg-white/5 rounded-xl transition-colors text-[10px] text-gray-400 hover:text-white">
                      <Settings className="w-3 h-3" /> Control Node Configuration
                    </button>
                    <button className="w-full flex items-center gap-2 p-2 hover:bg-red-500/10 rounded-xl transition-colors text-[10px] text-red-400">
                      <LogOut className="w-3 h-3" /> Terminate Session
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
}
