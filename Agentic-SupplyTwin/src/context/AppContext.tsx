import { createContext, useContext, useState, ReactNode } from "react";
import { Node, Edge } from "reactflow";
import { initialNodes, initialEdges } from "../components/DigitalTwin";

interface AgentResults {
  route: string;
  supplier: string;
  cost: number;
  time: number;
  explanation?: string;
}

interface GraphData {
  nodes: Node[];
  edges: Edge[];
}

type DisruptionType =
  | "none"
  | "route_block"
  | "supplier_failure"
  | "cost_increase"
  | "labor_strike"
  | "port_congestion"
  | "cyber_attack"
  | string; // Allow specific IDs like block_F1_W1

interface AppState {
  selectedDisruption: DisruptionType;
  simulationStatus: "idle" | "running" | "completed";
  agentResults: AgentResults | null;
  originalGraph: GraphData | null;
  modifiedGraph: GraphData | null;
  disruptedElement: string | null;
  setSelectedDisruption: (disruption: DisruptionType) => void;
  runSimulation: () => void;
  resetSimulation: () => void;
  setOriginalGraph: (data: GraphData | null) => void;
  setModifiedGraph: (data: GraphData | null) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedDisruption, setSelectedDisruption] = useState<DisruptionType>("none");
  const [simulationStatus, setSimulationStatus] = useState<
    "idle" | "running" | "completed"
  >("idle");
  const [agentResults, setAgentResults] = useState<AgentResults | null>(null);
  const [originalGraph, setOriginalGraph] = useState<GraphData | null>(null);
  const [modifiedGraph, setModifiedGraph] = useState<GraphData | null>(null);
  const [disruptedElement, setDisruptedElement] = useState<string | null>(null);

  const runSimulation = () => {
    setSimulationStatus("running");
    setDisruptedElement(null);
    setAgentResults(null);

    setTimeout(() => {
      const baseGraph = originalGraph || {
        nodes: initialNodes,
        edges: initialEdges,
      };
      const newNodes = structuredClone(baseGraph.nodes);
      const newEdges = structuredClone(baseGraph.edges);
      let newDisruptedElementStr = "Unknown disruption";
      let failedNodeIds: string[] = [];
      let blockedEdgeIds: string[] = [];
      let highCostEdgeIds: string[] = [];

      // Handle specific and generic disruptions
      if (selectedDisruption.startsWith("block_")) {
        const edgeId = selectedDisruption.replace("block_", "");
        const edge = newEdges.find((e) => e.id === edgeId || `${e.source}-${e.target}` === edgeId);
        if (edge) {
          edge.style = { ...edge.style, stroke: "#EF4444", strokeDasharray: "5,5", opacity: 0.2 };
          blockedEdgeIds.push(edge.id);
          newDisruptedElementStr = `Route ${edge.source} → ${edge.target} blocked`;
        }
      } else if (selectedDisruption.startsWith("fail_")) {
        const nodeId = selectedDisruption.replace("fail_", "");
        const node = newNodes.find((n) => n.id === nodeId);
        if (node) {
          failedNodeIds.push(node.id);
          node.style = { ...node.style, background: "#374151", opacity: 0.2 };
          newEdges.forEach((e) => {
            if (e.source === node.id || e.target === node.id) {
              e.style = { ...e.style, opacity: 0.1 };
            }
          });
          newDisruptedElementStr = `${node.data.label} critical failure`;
        }
      } else if (selectedDisruption.startsWith("cost_")) {
        const edgeId = selectedDisruption.replace("cost_", "");
        const edge = newEdges.find((e) => e.id === edgeId || `${e.source}-${e.target}` === edgeId);
        if (edge) {
          edge.label = "Surge Pricing";
          highCostEdgeIds.push(edge.id);
          edge.style = { ...edge.style, stroke: "#F59E0B" };
          newDisruptedElementStr = `Cost surge on ${edge.source} → ${edge.target}`;
        }
      } else if (selectedDisruption === "route_block") {
        if (newEdges.length > 0) {
          const randomIndex = Math.floor(Math.random() * newEdges.length);
          const edge = newEdges[randomIndex];
          edge.style = { ...edge.style, stroke: "#EF4444", strokeDasharray: "5,5", opacity: 0.2 };
          blockedEdgeIds.push(edge.id);
          newDisruptedElementStr = `Route ${edge.source} → ${edge.target} blocked`;
        }
      } else if (selectedDisruption === "supplier_failure") {
        const supplierNodes = newNodes.filter((n) => n.data?.label?.toLowerCase().includes("supplier"));
        if (supplierNodes.length > 0) {
          const randomIndex = Math.floor(Math.random() * supplierNodes.length);
          const node = supplierNodes[randomIndex];
          failedNodeIds.push(node.id);
          node.style = { ...node.style, background: "#374151", opacity: 0.2 };
          newDisruptedElementStr = `${node.data.label} offline`;
        }
      } else if (selectedDisruption === "cost_increase") {
        if (newEdges.length > 0) {
          const randomIndex = Math.floor(Math.random() * newEdges.length);
          const edge = newEdges[randomIndex];
          highCostEdgeIds.push(edge.id);
          edge.label = "Premium Rate";
          edge.style = { ...edge.style, stroke: "#F59E0B" };
          newDisruptedElementStr = `Inflation impact on ${edge.source} → ${edge.target}`;
        }
      } else if (selectedDisruption === "cyber_attack") {
        const randomIndex = Math.floor(Math.random() * newNodes.length);
        const node = newNodes[randomIndex];
        failedNodeIds.push(node.id);
        node.style = { ...node.style, background: "#000", opacity: 0.2 };
        newDisruptedElementStr = `CYBER ATTACK: ${node.data.label} compromised`;
      } else if (selectedDisruption === "labor_strike") {
        const laborNodes = newNodes.filter((n) => n.data?.label?.toLowerCase().includes("factory") || n.data?.label?.toLowerCase().includes("warehouse"));
        if (laborNodes.length > 0) {
          const randomIndex = Math.floor(Math.random() * laborNodes.length);
          const node = laborNodes[randomIndex];
          node.style = { ...node.style, border: "2px solid #F87171", boxShadow: "0 0 15px rgba(248,113,113,0.5)" };
          newDisruptedElementStr = `Strike at ${node.data.label}`;
        }
      } else if (selectedDisruption === "port_congestion") {
        const warehouseEdges = newEdges.filter((e) => e.target.toLowerCase().includes("w") || e.source.toLowerCase().includes("w"));
        if (warehouseEdges.length > 0) {
          const randomIndex = Math.floor(Math.random() * warehouseEdges.length);
          const edge = warehouseEdges[randomIndex];
          edge.style = { ...edge.style, stroke: "#60A5FA", strokeDasharray: "2,2" };
          edge.label = "Congested";
          newDisruptedElementStr = `Logistics bottleneck at ${edge.source} → ${edge.target}`;
        }
      } else if (selectedDisruption === "none") {
        newDisruptedElementStr = "Normal Operations";
      }

      setModifiedGraph({ nodes: newNodes, edges: newEdges });
      setDisruptedElement(newDisruptedElementStr);

      // --- Multi-Agent Simulation Logic ---

      // 1. Pathfinding Agent: Finds all valid paths and selects the best one
      const findAllPaths = (
        nodes: Node[],
        edges: Edge[],
        failedNodes: string[],
        blockedEdges: string[],
      ) => {
        const paths: { nodes: string[]; cost: number; time: number }[] = [];
        const supplierNodes = nodes.filter(
          (n) => n.data?.label?.toLowerCase().includes("supplier") && !failedNodes.includes(n.id)
        );

        console.log("--- Pathfinding Agent Debug ---");
        console.log("Suppliers evaluated:", supplierNodes.map(s => s.id));
        console.log("Failed Nodes:", failedNodes);
        console.log("Blocked Edges:", blockedEdges);

        const dfs = (currentId: string, currentPath: string[], currentCost: number, currentTime: number) => {
          const currentNode = nodes.find((n) => n.id === currentId);
          if (!currentNode || failedNodes.includes(currentId)) return;

          if (
            currentNode.data?.label?.toLowerCase().includes("retailer") ||
            currentNode.data?.label?.toLowerCase().includes("store")
          ) {
            paths.push({ nodes: currentPath, cost: currentCost, time: currentTime });
            return;
          }

          const outgoingEdges = edges.filter(
            (e) => e.source === currentId && !blockedEdges.includes(e.id) && !failedNodes.includes(e.target)
          );

          for (const edge of outgoingEdges) {
            if (currentPath.includes(edge.target)) continue; // Avoid cycles

            let edgeCost = edge.data?.cost || 100;
            let edgeTime = edge.data?.time || 1;

            if (highCostEdgeIds.includes(edge.id)) edgeCost *= 1.5;

            dfs(edge.target, [...currentPath, edge.target], currentCost + edgeCost, currentTime + edgeTime);
          }
        };

        supplierNodes.forEach((s) => dfs(s.id, [s.id], 0, 0));
        
        console.log("All valid paths found:", paths.length);
        
        // Sort by cost, then by time
        const sortedPaths = paths.sort((a, b) => {
          if (a.cost !== b.cost) return a.cost - b.cost;
          return a.time - b.time;
        });

        if (sortedPaths.length > 0) {
          const minCost = sortedPaths[0].cost;
          // Find all paths within 10% of min cost for variation
          const topTierPaths = sortedPaths.filter(p => p.cost <= minCost * 1.1);
          
          console.log("Min Cost:", minCost);
          console.log("Top Tier Paths (within 10%):", topTierPaths.length);
          
          // Randomly select one from top tier paths
          const chosen = topTierPaths[Math.floor(Math.random() * topTierPaths.length)];
          console.log("Selected Path:", chosen);
          return [chosen, ...sortedPaths.filter(p => p !== chosen)];
        }

        return [];
      };

      const validPaths = findAllPaths(newNodes, newEdges, failedNodeIds, blockedEdgeIds);
      const bestPath = validPaths[0];

      let routeStr = "No valid route found";
      let chosenSupplier = "N/A";
      let totalCost = 0;
      let totalTime = 0;
      let explanation = "System is scanning for viable alternatives...";

      if (bestPath) {
        routeStr = bestPath.nodes.join(" → ");
        const firstNode = newNodes.find((n) => n.id === bestPath.nodes[0]);
        chosenSupplier = firstNode?.data?.label || "Alternative Source";
        totalCost = bestPath.cost;
        totalTime = bestPath.time;

        // Highlight best route in the graph
        for (let i = 0; i < bestPath.nodes.length - 1; i++) {
          const edge = newEdges.find(
            (e) => e.source === bestPath.nodes[i] && e.target === bestPath.nodes[i + 1]
          );
          if (edge) {
            edge.style = { 
              ...edge.style, 
              stroke: "#3b82f6", 
              strokeWidth: 5, 
              opacity: 1, 
              animated: true,
              filter: "drop-shadow(0 0 8px rgba(59, 130, 246, 0.8))"
            };
          }
        }
        
        if (selectedDisruption === "none") {
          explanation = `The system is operating under normal conditions. The autonomous routing agent has selected the absolute most efficient path ${routeStr} via ${chosenSupplier}, optimizing for standard landing costs ($${totalCost.toLocaleString()}) and baseline lead time (${totalTime} days).`;
        } else {
          explanation = `Due to a disruption affecting ${newDisruptedElementStr}, the system identified an optimal recovery path ${routeStr}. By selecting ${chosenSupplier}, we maintained operation with a total landing cost of $${totalCost.toLocaleString()} and a lead time of ${totalTime} days.`;
        }
      } else {
        totalCost = 5000;
        totalTime = 20;
        explanation = `CRITICAL ALERT: All primary and secondary routes are currently severed by ${newDisruptedElementStr}. No valid path to consumer nodes found. Immediate manual intervention required for supply chain continuity.`;
      }

      setAgentResults({
        route: routeStr,
        supplier: chosenSupplier,
        cost: Math.round(totalCost),
        time: Math.round(totalTime),
        explanation,
      });

      setSimulationStatus("completed");
    }, 2000);
  };

  const resetSimulation = () => {
    setSimulationStatus("idle");
    setAgentResults(null);
    setModifiedGraph(originalGraph);
    setDisruptedElement(null);
  };

  return (
    <AppContext.Provider
      value={{
        selectedDisruption,
        simulationStatus,
        agentResults,
        originalGraph,
        modifiedGraph,
        disruptedElement,
        setSelectedDisruption,
        runSimulation,
        resetSimulation,
        setOriginalGraph,
        setModifiedGraph,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
