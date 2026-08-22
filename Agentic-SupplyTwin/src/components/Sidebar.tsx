import {
  Play,
  Settings2,
  Database,
  AlertTriangle,
  RefreshCw,
  ChevronDown,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, ChangeEvent } from "react";
import { useAppContext } from "../context/AppContext";

export default function Sidebar() {
  const {
    selectedDisruption,
    setSelectedDisruption,
    runSimulation,
    resetSimulation,
    setOriginalGraph,
    setModifiedGraph,
    simulationStatus,
  } = useAppContext();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const riskLevel =
    simulationStatus === "completed"
      ? selectedDisruption === "none"
        ? "5%"
        : selectedDisruption === "route_block" || selectedDisruption === "cyber_attack"
        ? "85%"
        : selectedDisruption === "port_congestion" || selectedDisruption === "labor_strike"
        ? "65%"
        : "45%"
      : simulationStatus === "running"
        ? "60%"
        : "12%";

  const marginLevel =
    simulationStatus === "completed"
      ? selectedDisruption === "cost_increase" || selectedDisruption === "cyber_attack"
        ? "high"
        : selectedDisruption === "supplier_failure"
        ? "medium"
        : "low"
      : "low";

  const marginPercent =
    simulationStatus === "completed"
      ? selectedDisruption === "none"
        ? "2%"
        : selectedDisruption === "cost_increase" || selectedDisruption === "cyber_attack"
        ? "65%"
        : selectedDisruption === "supplier_failure"
        ? "35%"
        : "25%"
      : "4%";

  const marginColor =
    marginLevel === "high"
      ? "text-red-500"
      : marginLevel === "medium"
        ? "text-yellow-500"
        : "text-green-500";

  const marginBarColor =
    marginLevel === "high"
      ? "bg-red-500"
      : marginLevel === "medium"
        ? "bg-yellow-500"
        : "bg-green-500";

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      parseCSV(text);
    };
    reader.readAsText(file);

    // reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const parseCSV = (csvText: string) => {
    const lines = csvText.trim().split("\n");
    if (lines.length < 2) return;

    const nodes: any[] = [];
    const edges: any[] = [];

    // Skip header row
    for (let i = 1; i < lines.length; i++) {
      const row = lines[i].split(",").map((item) => item.trim());
      if (row.length < 3) continue;

      const [node_id, node_type, connected_to, cost, time] = row;

      const existingNode = nodes.find((n) => n.id === node_id);

      if (!existingNode) {
        let border = "#333";
        let shadow = "transparent";
        const typeLower = node_type.toLowerCase();

        let yPos = 150;
        if (typeLower.includes("supplier")) {
          border = "#22c55e";
          shadow = "rgba(34,197,94,0.3)";
          yPos = 50;
        } else if (typeLower.includes("factory")) {
          border = "#0ea5e9";
          shadow = "rgba(14,165,233,0.3)";
          yPos = 150;
        } else if (typeLower.includes("warehouse")) {
          border = "#a855f7";
          shadow = "rgba(168,85,247,0.3)";
          yPos = 250;
        } else if (
          typeLower.includes("retailer") ||
          typeLower.includes("store")
        ) {
          border = "#f97316";
          shadow = "rgba(249,115,22,0.3)";
          yPos = 350;
        }

        nodes.push({
          id: node_id,
          data: { label: `${node_type}: ${node_id}` },
          position: { x: 50 + (nodes.length % 5) * 200, y: yPos },
          style: {
            background: "#050505",
            color: "#fff",
            border: `1px solid ${border}`,
            boxShadow: `0 0 10px ${shadow}`,
            borderRadius: "8px",
            padding: "10px 20px",
            fontSize: "12px",
            fontWeight: "bold",
          },
        });
      }

      if (connected_to) {
        edges.push({
          id: `${node_id}-${connected_to}`,
          source: node_id,
          target: connected_to,
          animated: true,
          label: cost ? `$${cost}` : "",
          data: { cost: parseFloat(cost) || 100, time: parseFloat(time) || 1 },
          style: { stroke: "#444", strokeWidth: 2 },
        });
      }
    }

    setOriginalGraph({ nodes, edges });
    setModifiedGraph({ nodes, edges });
  };

  return (
    <aside
      id="sidebar-controls"
      className="w-80 border-r border-white/5 flex flex-col p-6 gap-8 select-none overflow-y-auto custom-scrollbar"
    >
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Settings2 className="w-4 h-4 text-brand-blue" />
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Control Panel
          </h2>
        </div>

        <div className="space-y-4">
          <input
            type="file"
            accept=".csv"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full group relative overflow-hidden h-11 bg-white/5 border border-white/10 rounded-xl hover:border-brand-blue/50 transition-all active:scale-[0.98]"
          >
            <div className="absolute inset-0 bg-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center justify-center gap-3">
              <Upload className="w-4 h-4 text-brand-blue" />
              <span className="text-sm font-medium">
                Upload CSV Supply Chain
              </span>
            </div>
          </button>

          <div className="space-y-2">
            <label className="text-[11px] font-semibold text-gray-500 ml-1">
              Disruption Scenario
            </label>
            <div className="relative group">
              <select
                value={selectedDisruption}
                onChange={(e) => setSelectedDisruption(e.target.value as any)}
                className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-sm appearance-none outline-none focus:border-brand-purple/50 transition-all cursor-pointer"
              >
                <option
                  className="bg-neutral-900"
                  value="none"
                >
                  No Disruption (Normal Operation)
                </option>
                <option
                  className="bg-neutral-900"
                  value="route_block"
                >
                  Random Route Blockage
                </option>
                <option
                  className="bg-neutral-900"
                  value="block_F1-W1"
                >
                  Block F1 → W1 (Primary Route)
                </option>
                <option
                  className="bg-neutral-900"
                  value="supplier_failure"
                >
                  Random Supplier Failure
                </option>
                <option
                  className="bg-neutral-900"
                  value="fail_S1"
                >
                  Critical Failure: Supplier S1
                </option>
                <option className="bg-neutral-900" value="cost_increase">
                  General Cost Increase (+25%)
                </option>
                <option className="bg-neutral-900" value="cost_F1-W1">
                  Surge Prices: F1 → W1
                </option>
                <option className="bg-neutral-900" value="labor_strike">
                  Labor Strike (Random)
                </option>
                <option className="bg-neutral-900" value="port_congestion">
                  Port Congestion (Logistics)
                </option>
                <option className="bg-neutral-900" value="cyber_attack">
                  Cyber Attack (System-wide)
                </option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none group-focus-within:rotate-180 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      <section className="flex-grow">
        <div className="p-4 rounded-2xl bg-brand-purple/5 border border-brand-purple/20 glow-purple">
          <h3 className="text-xs font-bold text-brand-purple uppercase mb-2 flex items-center gap-2">
            <AlertTriangle className="w-3 h-3" />
            Current Thresholds
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                <span>Latency Risk</span>
                <span>{riskLevel}</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: riskLevel }}
                  className="h-full bg-brand-purple"
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                <span>Margin Impact</span>
                <span className={`capitalize ${marginColor}`}>
                  {marginLevel}
                </span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: marginPercent }}
                  className={`h-full ${marginBarColor}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-3">
        <button
          onClick={runSimulation}
          className="w-full h-14 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-2xl flex items-center justify-center gap-3 font-bold transition-all hover:scale-[1.02] shadow-lg shadow-brand-blue/20"
        >
          <Play className="w-5 h-5 fill-current" />
          Run Simulation
        </button>
        <button
          onClick={resetSimulation}
          className="w-full h-11 border border-white/10 hover:bg-white/5 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          Reset Parameters
        </button>
      </div>
    </aside>
  );
}
