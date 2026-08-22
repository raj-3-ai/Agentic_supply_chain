import {
  Navigation,
  Warehouse,
  DollarSign,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "motion/react";
import { ReactNode } from "react";
import { useAppContext } from "../context/AppContext";

interface InsightCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  trend?: string;
  accent: "blue" | "purple" | "green" | "red";
}

function InsightCard({ label, value, icon, trend, accent }: InsightCardProps) {
  const accentColors = {
    blue: "text-brand-blue bg-brand-blue/10 border-brand-blue/20",
    purple: "text-brand-purple bg-brand-purple/10 border-brand-purple/20",
    green: "text-green-400 bg-green-400/10 border-green-500/20",
    red: "text-red-400 bg-red-400/10 border-red-500/20",
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass p-5 rounded-2xl flex flex-col gap-3 group relative overflow-hidden"
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${accentColors[accent]} transition-all group-hover:scale-110`}
      >
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1">
          {label}
        </p>
        <div className="flex items-end justify-between">
          <p className="text-[13px] font-bold text-white tracking-tight break-all leading-tight">
            {value}
          </p>
          {trend && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-green-400 mb-1">
              <ArrowUpRight className="w-3 h-3" />
              {trend}
            </div>
          )}
        </div>
      </div>
      <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div
          className={`w-1.5 h-1.5 rounded-full ${accent.startsWith("b") ? "bg-brand-blue shadow-[0_0_8px_#0ea5e9]" : accent.startsWith("p") ? "bg-brand-purple shadow-[0_0_8px_#a855f7]" : "bg-green-500 shadow-[0_0_8px_#22c55e]"}`}
        />
      </div>
    </motion.div>
  );
}

export default function InsightsPanel() {
  const { agentResults, simulationStatus, selectedDisruption } = useAppContext();

  return (
    <aside id="decision-insights" className="w-[380px] p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
      <div className="flex items-center justify-between">
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
          Decision Insights
        </h2>
        {simulationStatus === "completed" && agentResults && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-2 py-0.5 rounded-md bg-green-500/10 border border-green-500/20 text-[9px] font-bold text-green-500 uppercase tracking-tighter"
          >
            Optimal Route Selected
          </motion.span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InsightCard
          label="Best Route"
          value={
            simulationStatus === "completed" && agentResults
              ? agentResults.route
              : simulationStatus === "running"
                ? "Processing..."
                : "Pending..."
          }
          icon={<Navigation className="w-5 h-5" />}
          accent="blue"
          trend={
            simulationStatus === "completed" && agentResults
              ? "8% Faster"
              : undefined
          }
        />
        <InsightCard
          label="Top Supplier"
          value={
            simulationStatus === "completed" && agentResults
              ? agentResults.supplier
              : simulationStatus === "running"
                ? "Processing..."
                : "Pending..."
          }
          icon={<Warehouse className="w-5 h-5" />}
          accent="purple"
        />
        <InsightCard
          label="Delta Cost"
          value={
            simulationStatus === "completed" && agentResults
              ? `$${(agentResults.cost / 1000).toFixed(2)}K`
              : simulationStatus === "running"
                ? "Processing..."
                : "Pending..."
          }
          icon={<DollarSign className="w-5 h-5" />}
          accent="green"
          trend={
            simulationStatus === "completed" && agentResults ? "Saved 4%" : undefined
          }
        />
        <InsightCard
          label="Time Est."
          value={
            simulationStatus === "completed" && agentResults
              ? `${agentResults.time} Days`
              : simulationStatus === "running"
                ? "Processing..."
                : "Pending..."
          }
          icon={<Clock className="w-5 h-5" />}
          accent="blue"
        />
      </div>

      <div className="flex-grow space-y-6">
        <div className="p-5 rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[10px] font-bold text-white uppercase tracking-widest">
              Risk Heatmap
            </h3>
            <div className="flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${simulationStatus === 'running' ? 'bg-orange-500 animate-ping' : 'bg-brand-blue animate-pulse'}`} />
              <span className="text-[8px] font-mono text-gray-500 uppercase">
                {simulationStatus === 'running' ? 'Analyzing' : 'Monitoring'}
              </span>
            </div>
          </div>
          <div className="h-32 bg-black/40 rounded-xl border border-dashed border-white/10 flex items-center justify-center relative overflow-hidden p-2">
            <div className="grid grid-cols-12 grid-rows-6 gap-1 w-full h-full">
              {Array.from({ length: 72 }).map((_, i) => {
                // Deterministic "risk" based on index and disruption
                let risk = 0.1;
                const row = Math.floor(i / 12);
                const col = i % 12;

                if (selectedDisruption === "route_block") {
                  if (row === 2 || row === 3) risk = 0.8;
                  if (col > 4 && col < 8) risk = 0.9;
                } else if (selectedDisruption === "cyber_attack") {
                  risk = (Math.sin(i * 0.5) + 1) / 2;
                } else if (selectedDisruption === "supplier_failure") {
                  if (col < 3) risk = 0.7;
                } else if (selectedDisruption === "port_congestion") {
                  if (col > 8) risk = 0.85;
                } else if (selectedDisruption === "none") {
                  risk = 0.05 + (Math.random() * 0.1); // Low variation
                } else {
                   risk = 0.3;
                }

                // Add some "pulse" if running
                const finalRisk = simulationStatus === "running" ? Math.min(1, risk + Math.random() * 0.2) : risk;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: 1,
                      backgroundColor: finalRisk > 0.7 ? '#EF4444' : finalRisk > 0.4 ? '#F59E0B' : finalRisk > 0.2 ? '#3B82F6' : '#10B981',
                      scale: finalRisk > 0.7 ? [1, 1.1, 1] : 1
                    }}
                    transition={{ 
                      duration: 0.5, 
                      delay: i * 0.005,
                      scale: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                    }}
                    className="rounded-[2px] opacity-20"
                    style={{ 
                      opacity: finalRisk > 0.8 ? 0.6 : finalRisk > 0.5 ? 0.4 : 0.2 
                    }}
                  />
                );
              })}
            </div>
            
            {/* Overlay indicators */}
            {simulationStatus === "completed" && selectedDisruption !== "none" && (
              <div className="absolute inset-x-0 bottom-2 flex justify-center">
                <div className="px-2 py-0.5 bg-red-500/20 border border-red-500/30 rounded text-[8px] font-bold text-red-400 uppercase tracking-tighter backdrop-blur-sm">
                  Active Hazard Zones Detected
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent">
          <h3 className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">
            Supplier Health
          </h3>
          <div className="space-y-3">
            {[
              { name: "Shenzhen Logistics Co.", health: 98 },
              { name: "Maersk Line A/S", health: 92 },
              { name: "Oakland Intermodal", health: 45 },
            ].map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <span className="text-xs text-gray-400">{s.name}</span>
                <span
                  className={`text-[10px] font-bold ${s.health > 80 ? "text-green-500" : s.health > 50 ? "text-yellow-500" : "text-red-500"}`}
                >
                  {s.health}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
