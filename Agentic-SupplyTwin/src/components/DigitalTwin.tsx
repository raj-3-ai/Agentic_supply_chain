import { MapPinned, Search, Maximize2, Minimize2, Loader2, Navigation, Factory, Warehouse, Store, Route, TriangleAlert } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Node, Edge } from "reactflow";

declare global { interface Window { L: any; } }

export const initialNodes: Node[] = [
  { id: "S1", data: { label: "Supplier: Pune", city: "Pune", lat: 18.5204, lng: 73.8567, type: "supplier", health: 94 }, position: { x: 0, y: 0 } },
  { id: "S2", data: { label: "Supplier: Mumbai", city: "Mumbai", lat: 19.0760, lng: 72.8777, type: "supplier", health: 89 }, position: { x: 0, y: 0 } },
  { id: "F1", data: { label: "Factory: Hyderabad", city: "Hyderabad", lat: 17.3850, lng: 78.4867, type: "factory", health: 91 }, position: { x: 0, y: 0 } },
  { id: "W1", data: { label: "Warehouse: Bengaluru", city: "Bengaluru", lat: 12.9716, lng: 77.5946, type: "warehouse", health: 96 }, position: { x: 0, y: 0 } },
  { id: "R1", data: { label: "Retailer: Chennai", city: "Chennai", lat: 13.0827, lng: 80.2707, type: "retailer", health: 98 }, position: { x: 0, y: 0 } },
];

export const initialEdges: Edge[] = [
  { id: "e1", source: "S1", target: "F1", data: { cost: 100, time: 1 }, label: "$100" },
  { id: "e2", source: "S2", target: "F1", data: { cost: 150, time: 2 }, label: "$150" },
  { id: "e3", source: "F1", target: "W1", data: { cost: 300, time: 1 }, label: "$300" },
  { id: "e4", source: "W1", target: "R1", data: { cost: 200, time: 1 }, label: "$200" },
];

const nodeColor: Record<string, string> = { supplier: "#22c55e", factory: "#0ea5e9", warehouse: "#a855f7", retailer: "#f97316" };
type RoadRoute = { coords: [number, number][]; distanceKm: number; durationHr: number };

function loadLeaflet(): Promise<any> {
  if (window.L) return Promise.resolve(window.L);
  return new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-supplytwin-leaflet]')) {
      const link = document.createElement("link"); link.rel = "stylesheet"; link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"; link.setAttribute("data-supplytwin-leaflet", "true"); document.head.appendChild(link);
    }
    const existing = document.querySelector('script[data-supplytwin-leaflet]') as HTMLScriptElement | null;
    if (existing) { if (window.L) resolve(window.L); else existing.addEventListener("load", () => resolve(window.L)); return; }
    const script = document.createElement("script"); script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; script.setAttribute("data-supplytwin-leaflet", "true"); script.onload = () => resolve(window.L); script.onerror = reject; document.body.appendChild(script);
  });
}

async function roadRoute(points: {lat:number;lng:number}[]): Promise<RoadRoute> {
  const coords = points.map(p => `${p.lng},${p.lat}`).join(";");
  const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=false`);
  if (!res.ok) throw new Error("Routing service unavailable");
  const data = await res.json(); const r = data.routes?.[0]; if (!r) throw new Error("No road route found");
  return { coords: r.geometry.coordinates.map((c:number[]) => [c[1], c[0]] as [number,number]), distanceKm: r.distance/1000, durationHr: r.duration/3600 };
}

export default function DigitalTwin() {
  const { simulationStatus, modifiedGraph, disruptedElement, agentResults } = useAppContext();
  const [isFullscreen, setIsFullscreen] = useState(false); const [searchQuery, setSearchQuery] = useState(""); const [mapReady, setMapReady] = useState(false); const [routing, setRouting] = useState(false);
  const [roadRoutes, setRoadRoutes] = useState<Record<string,RoadRoute>>({}); const [alternate, setAlternate] = useState<RoadRoute|null>(null);
  const mapEl = useRef<HTMLDivElement>(null); const mapRef = useRef<any>(null); const layerRef = useRef<any>(null);
  const nodes = modifiedGraph?.nodes.length ? modifiedGraph.nodes : initialNodes; const edges = modifiedGraph?.edges.length ? modifiedGraph.edges : initialEdges;
  const visibleNodes = useMemo(() => nodes.filter(n => !searchQuery || String(n.data?.label).toLowerCase().includes(searchQuery.toLowerCase())), [nodes, searchQuery]);
  const blockedEdge = useMemo(() => edges.find(e => (e.style as any)?.stroke === "#EF4444" || (e.style as any)?.opacity === .2), [edges]);

  useEffect(() => { let alive = true; loadLeaflet().then(L => { if (!alive || !mapEl.current) return; if (!mapRef.current) { const map=L.map(mapEl.current,{zoomControl:false,attributionControl:true}).setView([16.2,77],5); L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap contributors &copy; CARTO"}).addTo(map); L.control.zoom({position:"bottomright"}).addTo(map); mapRef.current=map; } setMapReady(true); setTimeout(()=>mapRef.current?.invalidateSize(),50); }).catch(()=>setMapReady(false)); return()=>{alive=false}; },[]);

  useEffect(() => {
    let cancelled=false; async function loadRoutes(){ setRouting(true); const next:Record<string,RoadRoute>={};
      await Promise.all(initialEdges.map(async e=>{ const a=initialNodes.find(n=>n.id===e.source)?.data; const b=initialNodes.find(n=>n.id===e.target)?.data; if(!a||!b)return; try{ next[e.id]=await roadRoute([a,b]); }catch{ next[e.id]={coords:[[a.lat,a.lng],[b.lat,b.lng]],distanceKm:0,durationHr:0}; } }));
      if(!cancelled){setRoadRoutes(next);setRouting(false);} }
    loadRoutes(); return()=>{cancelled=true};
  },[]);

  useEffect(()=>{ let cancelled=false; async function buildAlternative(){ if(simulationStatus!=="completed" || !blockedEdge){setAlternate(null);return;} const a=nodes.find(n=>n.id===blockedEdge.source)?.data; const b=nodes.find(n=>n.id===blockedEdge.target)?.data; if(!a||!b)return;
      const candidates=initialNodes.filter(n=>n.id!==blockedEdge.source&&n.id!==blockedEdge.target&&n.data?.type!=="retailer"); const via=candidates.sort((x,y)=>Math.hypot(x.data.lat-(a.lat+b.lat)/2,x.data.lng-(a.lng+b.lng)/2)-Math.hypot(y.data.lat-(a.lat+b.lat)/2,y.data.lng-(a.lng+b.lng)/2))[0]?.data;
      if(!via)return; try{const r=await roadRoute([a,via,b]);if(!cancelled)setAlternate(r);}catch{if(!cancelled)setAlternate(null);} }
    buildAlternative();return()=>{cancelled=true};
  },[simulationStatus,blockedEdge,disruptedElement]);

  useEffect(() => {
    if(!mapReady||!window.L||!mapRef.current)return; const L=window.L; if(layerRef.current)layerRef.current.remove(); const group=L.layerGroup().addTo(mapRef.current);layerRef.current=group;
    edges.forEach(edge=>{const a=nodes.find(n=>n.id===edge.source)?.data;const b=nodes.find(n=>n.id===edge.target)?.data;if(!a||!b)return;const style:any=edge.style||{};const isDisrupted=style.stroke==="#EF4444"||style.opacity===.2;const isSelected=style.stroke==="#3b82f6"||style.strokeWidth===5;const r=roadRoutes[edge.id];const coords=r?.coords||[[a.lat,a.lng],[b.lat,b.lng]];const color=isDisrupted?"#ef4444":isSelected?"#38bdf8":"#64748b";const line=L.polyline(coords,{color,weight:isSelected?6:4,opacity:isDisrupted?.7:.82,dashArray:isDisrupted?"10 10":undefined}).addTo(group);line.bindTooltip(`${a.city} → ${b.city}${r?.distanceKm?` · ${r.distanceKm.toFixed(0)} km · ${r.durationHr.toFixed(1)} h`:""}`,{sticky:true});});
    if(alternate){const alt=L.polyline(alternate.coords,{color:"#22d3ee",weight:7,opacity:.95,dashArray:"4 8"}).addTo(group);alt.bindTooltip(`AI Alternative · ${alternate.distanceKm.toFixed(0)} km · ${alternate.durationHr.toFixed(1)} h`,{sticky:true});}
    nodes.forEach(node=>{const d=node.data;if(!d?.lat||!d?.lng)return;const failed=(node.style as any)?.opacity===.2;const color=failed?"#ef4444":nodeColor[d.type]||"#38bdf8";const icon=L.divIcon({className:"",html:`<div style="width:34px;height:34px;border-radius:12px;background:#07111d;border:2px solid ${color};box-shadow:0 0 18px ${color}55;display:flex;align-items:center;justify-content:center;color:${color};font:700 10px Inter,sans-serif">${node.id}</div>`,iconSize:[34,34],iconAnchor:[17,17]});const marker=L.marker([d.lat,d.lng],{icon,opacity:failed?.45:1}).addTo(group);marker.bindPopup(`<div style="font-family:Inter,sans-serif;min-width:180px"><b>${d.label}</b><br/><span>${d.city}</span><hr style="opacity:.15"/>Health: <b>${d.health||90}%</b><br/>Type: ${d.type}</div>`);});
  },[mapReady,nodes,edges,simulationStatus,roadRoutes,alternate]);

  useEffect(()=>{setTimeout(()=>mapRef.current?.invalidateSize(),350)},[isFullscreen]); const focusNode=(node:Node)=>mapRef.current?.flyTo([node.data.lat,node.data.lng],8,{duration:1.2});
  const baseBlocked=blockedEdge?roadRoutes[blockedEdge.id]:null; const extraKm=alternate&&baseBlocked?Math.max(0,alternate.distanceKm-baseBlocked.distanceKm):0; const extraCost=Math.round(extraKm*28); const risk=alternate?"LOW":"MONITOR";

  return <section id="digital-twin" className={`flex-grow flex flex-col p-6 min-w-0 transition-all duration-300 ${isFullscreen?"fixed inset-0 z-50 bg-neutral-950 p-10":"relative"}`}>
    <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-3"><MapPinned className="w-5 h-5 text-brand-blue"/><div><h2 className="text-sm font-bold uppercase tracking-widest text-white">Geospatial Digital Twin</h2><p className="text-[9px] uppercase tracking-[.22em] text-gray-500 mt-1">Road-aware supply network · India</p></div></div><div className="flex items-center gap-2"><div className="h-8 px-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2"><Search className="w-4 h-4 text-gray-400"/><input placeholder="Search Places..." value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} className="bg-transparent outline-none text-[11px] text-gray-200 w-28"/></div><button onClick={()=>setIsFullscreen(!isFullscreen)} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10">{isFullscreen?<Minimize2 className="w-4 h-4"/>:<Maximize2 className="w-4 h-4"/>}</button></div></div>
    <div className="flex-grow glass rounded-[2rem] overflow-hidden relative min-h-[500px] border border-white/10"><div ref={mapEl} className="absolute inset-0 bg-[#07111d]"/>
      <div className="absolute top-4 left-4 z-[500] flex flex-col gap-2 max-w-[245px]"><div className="glass rounded-xl p-3 border border-white/10 backdrop-blur-xl"><div className="flex items-center justify-between text-[9px] uppercase tracking-widest text-gray-400 mb-2"><span>Network Nodes</span>{routing&&<span className="text-sky-400 flex gap-1 items-center"><Loader2 className="w-3 h-3 animate-spin"/> routing</span>}</div><div className="flex flex-wrap gap-1.5">{visibleNodes.map(n=><button key={n.id} onClick={()=>focusNode(n)} className="px-2 py-1 rounded-md bg-black/40 border border-white/10 text-[9px] hover:border-brand-blue/60">{n.data.city}</button>)}</div></div>{disruptedElement&&simulationStatus==="completed"&&<div className="rounded-xl p-3 bg-red-950/80 border border-red-500/30 backdrop-blur-xl"><div className="text-[9px] uppercase tracking-widest text-red-300 flex items-center gap-1"><TriangleAlert className="w-3 h-3"/>Active Event</div><div className="text-xs font-semibold text-white mt-1">{disruptedElement}</div></div>}</div>
      <div className="absolute bottom-4 left-4 z-[500] glass rounded-xl px-3 py-2 border border-white/10 backdrop-blur-xl flex items-center gap-4 text-[9px] uppercase tracking-wider"><span className="flex items-center gap-1.5"><Factory className="w-3 h-3 text-green-400"/> Supplier</span><span className="flex items-center gap-1.5"><Warehouse className="w-3 h-3 text-purple-400"/> Warehouse</span><span className="flex items-center gap-1.5"><Store className="w-3 h-3 text-orange-400"/> Retailer</span><span className="flex items-center gap-1.5"><Route className="w-3 h-3 text-cyan-400"/> AI reroute</span></div>
      {agentResults&&simulationStatus==="completed"&&<div className="absolute top-4 right-4 z-[500] w-72 glass rounded-xl p-4 border border-sky-500/20 backdrop-blur-xl"><div className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-sky-400"><Navigation className="w-3 h-3"/> Route Intelligence</div><div className="text-xs font-semibold text-white mt-2 leading-relaxed">{agentResults.route}</div>{alternate&&<><div className="mt-3 text-[9px] uppercase tracking-wider text-cyan-300">Plan B · AI Recommended</div><div className="grid grid-cols-2 gap-2 mt-2"><div className="bg-black/30 rounded-lg p-2"><div className="text-[8px] text-gray-500 uppercase">Distance</div><b className="text-xs">{alternate.distanceKm.toFixed(0)} km</b></div><div className="bg-black/30 rounded-lg p-2"><div className="text-[8px] text-gray-500 uppercase">Road ETA</div><b className="text-xs">{alternate.durationHr.toFixed(1)} h</b></div><div className="bg-black/30 rounded-lg p-2"><div className="text-[8px] text-gray-500 uppercase">Extra Cost</div><b className="text-xs">₹{extraCost.toLocaleString("en-IN")}</b></div><div className="bg-black/30 rounded-lg p-2"><div className="text-[8px] text-gray-500 uppercase">Risk</div><b className="text-xs text-green-400">{risk}</b></div></div><div className="mt-3 grid grid-cols-3 gap-1 text-center text-[8px]"><div className="rounded-md border border-red-500/20 bg-red-500/10 p-2"><b className="block text-red-300">PLAN A</b>Shortest<br/>High risk</div><div className="rounded-md border border-cyan-500/40 bg-cyan-500/10 p-2"><b className="block text-cyan-300">PLAN B ★</b>Reroute<br/>Low risk</div><div className="rounded-md border border-white/10 bg-white/5 p-2"><b className="block text-gray-300">PLAN C</b>Low cost<br/>Med risk</div></div></>}</div>}
      {simulationStatus==="running"&&<div className="absolute inset-0 z-[600] bg-black/55 backdrop-blur-sm flex flex-col items-center justify-center"><Loader2 className="w-10 h-10 text-brand-blue animate-spin"/><h3 className="mt-4 text-lg font-bold uppercase tracking-widest">Route agents analyzing network</h3><p className="text-xs text-gray-400 mt-2">Evaluating road distance, disruption, cost and lead time...</p></div>}{!mapReady&&<div className="absolute inset-0 z-[700] bg-[#07111d] flex items-center justify-center text-sm text-gray-400">Loading geographic map…</div>}
    </div>
  </section>;
}
