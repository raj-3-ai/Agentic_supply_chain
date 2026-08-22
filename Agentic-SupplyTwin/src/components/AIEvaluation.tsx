import { Sparkles, Terminal, ArrowRight, Download, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { toast } from "sonner";

export default function AIEvaluation() {
  const { simulationStatus, selectedDisruption, disruptedElement, agentResults } = useAppContext();

  const handleExport = () => {
    if (!agentResults) {
      toast.error("No results to export. Run simulation first.");
      return;
    }
    const element = document.createElement("a");
    const file = new Blob([agentResults.explanation || ""], {
      type: "text/plain",
    });
    element.href = URL.createObjectURL(file);
    element.download = `simulation-report-${new Date().getTime()}.txt`;
    document.body.appendChild(element);
    element.click();
    toast.success("Simulation report exported successfully.");
  };

  const handleApprove = () => {
    if (!agentResults) {
      toast.error("No strategy to approve.");
      return;
    }
    toast.success("Strategy Approved Successfully", {
      description: "Logistics agents have been alerted and rerouting is now in progress.",
      icon: <CheckCircle2 className="w-4 h-4 text-green-500" />,
    });
  };

  return (
    <footer
      id="ai-evaluation"
      className="h-[200px] border-t border-white/5 p-6 flex gap-6 bg-gradient-to-t from-brand-blue/5 to-transparent"
    >
      <div className="flex-grow glass rounded-3xl p-5 flex gap-5 items-center relative overflow-hidden group">
        {/* Subtle AI Scanline */}
        <motion.div
          animate={{ y: ["-100%", "300%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[2px] bg-brand-blue/30 blur-sm pointer-events-none"
        />

        <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center border border-brand-blue/20 shrink-0">
          <Sparkles className="w-6 h-6 text-brand-blue" />
        </div>

        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-brand-blue">
              AI Autonomous Reasoning
            </h2>
            <span className="px-1.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[8px] font-mono text-gray-500">
              Confidence: 94.2%
            </span>
          </div>
          <p className="text-gray-300 leading-relaxed text-xs line-clamp-2 italic">
            {simulationStatus === "completed" ? (
              agentResults?.explanation || "Decision finalized."
            ) : simulationStatus === "running" ? (
              <>
                Analyzing disruption and generating alternative
                configurations...
              </>
            ) : (
              <>
                Standing by for simulation parameters. The Agentic SupplyTwin is
                ready to analyze live disruptions and calculate strategies.
              </>
            )}
          </p>
        </div>

        <div className="flex gap-3 shrink-0 ml-4">
          <button
            onClick={handleExport}
            disabled={simulationStatus !== "completed"}
            className="px-3 h-9 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed border border-white/10 rounded-xl text-[10px] font-bold flex items-center gap-2 transition-all group/btn"
          >
            Export <Download className="w-3 h-3 group-hover/btn:translate-y-0.5 transition-transform" />
          </button>
          <button
            onClick={handleApprove}
            disabled={simulationStatus !== "completed"}
            className="px-4 h-9 bg-brand-blue hover:bg-blue-500 disabled:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl text-[10px] font-bold flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-brand-blue/20"
          >
            Approve Strategy <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="w-[380px] glass rounded-3xl p-5 flex flex-col justify-center border-dashed border-white/10 bg-transparent">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            Simulation Log
          </span>
          <div className="flex items-center gap-1.5">
            <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[9px] font-mono text-white/40 italic uppercase tracking-tighter">
              Live Feed
            </span>
          </div>
        </div>
        <div className="font-mono text-[10px] space-y-2 opacity-60">
          <p className="text-green-500/80">{">"} Neural mapping initialized...</p>
          <p className="text-blue-400/80">
            {">"} Reading supply network telemetry...
          </p>
          {simulationStatus !== "idle" && (
            <p className="text-purple-400/80">
              {">"} Event: {disruptedElement || selectedDisruption}
            </p>
          )}
          <p
            className={
              simulationStatus === "running"
                ? "text-brand-blue animate-pulse"
                : simulationStatus === "idle"
                  ? "animate-pulse"
                  : "text-brand-blue/80"
            }
          >
            {simulationStatus === "completed"
              ? "> Rerouting finalized."
              : simulationStatus === "running"
                ? "> Processing mitigation..."
                : "> Awaiting input..."}
          </p>
        </div>
      </div>

    </footer>
  );
}
