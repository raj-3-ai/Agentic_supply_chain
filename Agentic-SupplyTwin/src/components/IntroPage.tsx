/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import React, { useMemo, useRef, useEffect } from "react";
import { 
  Ship, 
  ShieldAlert, 
  Cpu, 
  ArrowRight, 
  Zap, 
  Users, 
  Globe, 
  Activity, 
  Server, 
  BrainCircuit,
  Boxes,
  TrendingUp
} from "lucide-react";

interface IntroPageProps {
  onStart: () => void;
}

// Subtle Starfield Component
const Starfield = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-blue-100 rounded-full opacity-40 shadow-[0_0_10px_rgba(255,255,255,0.8)]"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Abstract Circuit Pattern
const CircuitPattern = () => {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none z-0 text-brand-blue" xmlns="http://www.w3.org/2000/svg">
      <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
        <path d="M 0 50 L 30 50 L 40 40 L 70 40 L 80 50 L 100 50" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="30" cy="50" r="3" fill="currentColor" />
        <circle cx="70" cy="40" r="3" fill="currentColor" />
        <path d="M 50 0 L 50 20 L 60 30 L 60 70 L 50 80 L 50 100" fill="none" stroke="currentColor" strokeWidth="2" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  );
};

// New: Interactive Background Elements
const InteractiveBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX / innerWidth - 0.5);
      mouseY.set(clientY / innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  
  const meshX = useTransform(mouseX, [-0.5, 0.5], [30, -30]);
  const meshY = useTransform(mouseY, [-0.5, 0.5], [30, -30]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating Geometric Orbs (Bento style) */}
      <motion.div
        style={{
          x: useTransform(mouseX, [-0.5, 0.5], [-100, 100]),
          y: useTransform(mouseY, [-0.5, 0.5], [-100, 100]),
          rotate,
        }}
        className="absolute top-[5%] left-[10%] w-[500px] h-[500px] border border-white/[0.03] bg-brand-blue/5 rounded-full blur-3xl"
      />
      
      <motion.div
        style={{
          x: useTransform(mouseX, [-0.5, 0.5], [100, -100]),
          y: useTransform(mouseY, [-0.5, 0.5], [100, -100]),
          rotate: useTransform(rotate, (v) => -v * 0.5),
        }}
        className="absolute bottom-[0%] right-[0%] w-[600px] h-[600px] border border-white/[0.03] bg-brand-purple/5 rounded-full blur-3xl"
      />

      {/* SVG Neural Mesh / Connectivity illustration */}
      <motion.svg
        className="absolute inset-0 w-full h-full opacity-30"
        style={{ x: meshX, y: meshY }}
      >
        <defs>
          <linearGradient id="meshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        
        {/* Dynamic Connected Nodes */}
        {[
          { x: 20, y: 30 }, { x: 40, y: 20 }, { x: 70, y: 25 },
          { x: 85, y: 50 }, { x: 60, y: 70 }, { x: 30, y: 80 },
          { x: 15, y: 60 }, { x: 50, y: 45 }
        ].map((node, i) => (
          <React.Fragment key={i}>
            <motion.circle
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r="3"
              fill="#0ea5e9"
              className="drop-shadow-[0_0_10px_#0ea5e9]"
              animate={{
                r: [3, 5, 3],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            />
            {/* Connection lines to the next node */}
            <motion.line
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${node.x + (Math.sin(i) * 10)}%`}
              y2={`${node.y + (Math.cos(i) * 10)}%`}
              stroke="url(#meshGrad)"
              strokeWidth="1"
              strokeDasharray="4 4"
              animate={{
                strokeDashoffset: [0, -20],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </React.Fragment>
        ))}
      </motion.svg>

      {/* Scanning Laser Line */}
      <motion.div
        animate={{
          top: ["-10%", "110%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-blue/40 to-transparent shadow-[0_0_20px_rgba(14,165,233,0.5)] z-20"
      />

      {/* Abstract Tech Octagon */}
      <motion.div
        style={{
          rotate,
          scale: useTransform(scrollYProgress, [0, 0.5], [1, 1.2]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.15, 0.05]),
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[1px] border-brand-blue/30 [clip-path:polygon(30%_0%,_70%_0%,_100%_30%,_100%_70%,_70%_100%,_30%_100%,_0%_70%,_0%_30%)]"
      />

      {/* Background Grid that reacts to scroll */}
      <motion.div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ 
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
          y: useTransform(scrollYProgress, [0, 1], [0, -100])
        }}
      />
    </div>
  );
};

export default function IntroPage({ onStart }: IntroPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const springScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const rotateX = useTransform(springScroll, [0, 1], [5, -5]);
  const opacity = useTransform(springScroll, [0, 0.2, 0.8, 1], [1, 1, 0.8, 0.5]);

  const features = [
    {
      icon: <Cpu className="w-6 h-6 text-brand-blue" />,
      title: "Autonomous Agent Clusters",
      desc: "Distributed intelligent agents that monitor specific logistics nodes, capable of independent negotiation and rerouting when disruptions occur."
    },
    {
      icon: <Globe className="w-6 h-6 text-brand-purple" />,
      title: "Real-time Digital Twin",
      desc: "Mirroring physical supply chain assets in a virtual environment to predict impacts of weather, local strikes, or port congestion before they happen."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-red-400" />,
      title: "Hyper-Reactive Security",
      desc: "Instant threat detection across the network using multi-layered validation and state-locking to prevent cascading failures."
    }
  ];

  return (
    <div 
      ref={containerRef}
      className="relative z-10 w-full h-full overflow-y-auto custom-scrollbar bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/20 via-slate-950 to-slate-950 selection:bg-brand-blue/30"
    >
      <InteractiveBackground />
      <Starfield />
      <CircuitPattern />

      {/* Animated Floating Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div 
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-blue/30 rounded-full blur-[150px] mix-blend-screen" 
        />
        <motion.div 
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-purple/30 rounded-full blur-[120px] mix-blend-screen" 
        />
      </div>

      {/* Hero Section */}
      <motion.section 
        style={{ rotateX, opacity }}
        className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 overflow-hidden mt-12 mb-20 perspective-1000"
      >
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-50 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-purple/10 rounded-full blur-[100px]" />
        </div>

        {/* Floating Abstract "Grid" Background */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }}
        />

        <div className="relative z-10 max-w-5xl w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 mb-8 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl"
          >
            <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold">System Status: Active</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[12vw] md:text-[8vw] font-black leading-[0.9] tracking-tighter text-white mb-10"
          >
            AGENTIC <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-purple to-pink-500 animate-gradient">
              SUPPLY-TWIN
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed mb-12"
          >
            The next generation of supply chain intelligence. Autonomous agents 
            operating in synchrony to navigate the most complex global logistics disruptions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <button
              onClick={onStart}
              className="px-10 py-5 bg-white text-black font-black rounded-2xl flex items-center gap-3 hover:bg-brand-blue hover:text-white transition-all transform hover:-translate-y-1 shadow-[0_0_40px_rgba(255,255,255,0.1)] group cursor-pointer"
            >
              LAUNCH INTERFACE
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Narrative Section - The "Blog" Feel */}
      <div className="max-w-4xl mx-auto px-6 relative">
        {/* Floating Abstract Shape */}
        <motion.div
           style={{
             y: useTransform(springScroll, [0, 1], [0, 400]),
             rotate: useTransform(springScroll, [0, 1], [0, 360]),
           }}
           className="absolute -right-20 top-40 w-64 h-64 border border-brand-blue/20 rounded-[4rem] hidden lg:block opacity-20 pointer-events-none"
        />

        <section className="py-24 relative border-t border-white/5">
          <div className="flex flex-col md:flex-row gap-16 mb-32 items-center">
            <div className="flex-1 space-y-6 text-left">
              <h2 className="text-4xl font-black text-white leading-tight">
                Beyond Static Monitoring:<br />
                <span className="text-brand-blue">Active Resilience</span>
              </h2>
              <div className="h-1 w-20 bg-brand-blue rounded-full" />
              <p className="text-gray-400 leading-relaxed text-lg italic">
                "In traditional supply chain management, data is reflective—it tells you what happened. 
                In the Agentic SupplyTwin, data is predictive and actionable. Our agents don't just alert; they resolve."
              </p>
              <p className="text-gray-500 leading-relaxed">
                Modern logistics networks are brittle. A single storm in the Suez or a strike in Long Beach 
                can ripple across continents. The Agentic SupplyTwin creates a living mirror of your network, 
                where every container, ship, and warehouse is represented by an autonomous software agent.
              </p>
            </div>
            <div className="flex-1 relative w-full">
              <div className="aspect-square rounded-[3rem] overflow-hidden glass relative group">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Logistics network" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-app-bg to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-3 text-brand-blue mb-2">
                    <BrainCircuit className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest text-left">Neural Link</span>
                  </div>
                  <p className="text-white font-bold text-left">Predictive Routing Mesh 04.x</p>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 glass rounded-3xl flex flex-col items-center justify-center border-brand-purple/30 glow-purple">
                <p className="text-3xl font-black text-white">94%</p>
                <p className="text-[10px] text-gray-400 uppercase font-bold text-center px-2">Accuracy Improvement</p>
              </div>
            </div>
          </div>

          {/* Infrastructure Grid */}
          <div className="mb-32">
            <h3 className="text-sm font-mono uppercase tracking-[0.4em] text-gray-500 text-center mb-12">Core Capabilities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-10 rounded-[2.5rem] group hover:border-brand-blue/40 transition-all duration-500 text-left"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-blue/10 transition-all">
                    {f.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4">{f.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Detailed Content / Blog Section */}
          <div className="space-y-32 mb-32">
            <div className="flex flex-col md:flex-row-reverse gap-16 items-center">
              <div className="flex-1 text-left">
                <h3 className="text-3xl font-black text-white mb-6">The Multi-Agent Edge</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Traditional centralized systems suffer from the "bottleneck of decision." 
                  When 100 ports are affected by a global event, a central server takes time to optimize for all.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  Our system uses <strong>Federated Intelligence</strong>. Each agent—representing a 
                  specific node—is empowered to make micro-decisions. They communicate via a secure, 
                  high-speed mesh, negotiating for resources like storage space or shipping slots 
                  in real-time.
                </p>
                <div className="mt-10 flex gap-4">
                  <div className="flex-1 glass p-6 rounded-2xl border-white/5">
                    <Activity className="w-6 h-6 text-green-400 mb-3" />
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Uptime</p>
                    <p className="text-2xl font-black text-white">99.9%</p>
                  </div>
                  <div className="flex-1 glass p-6 rounded-2xl border-white/5">
                    <TrendingUp className="w-6 h-6 text-blue-400 mb-3" />
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Efficiency</p>
                    <p className="text-2xl font-black text-white">+24%</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 w-full">
                <img 
                  src="https://images.unsplash.com/photo-1494412574743-01927367831d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Data visualization" 
                  className="rounded-[3rem] shadow-2xl border border-white/10 opacity-80 w-full grayscale group-hover:grayscale-0 transition-all"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="flex-1 text-left">
                <h3 className="text-3xl font-black text-white mb-6">Digital Twin Symmetry</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  We don't just track objects; we track their <strong>functional state</strong>. 
                  The Digital Twin component of the platform simulates thousands of scenarios 
                  simultaneously.
                </p>
                <div className="space-y-6">
                  {[
                    { label: "Scenario A/B Testing", icon: <Boxes className="w-5 h-5" /> },
                    { label: "Predictive Maintenance", icon: <Zap className="w-5 h-5" /> },
                    { label: "Dynamic Inventory Leveling", icon: <TrendingUp className="w-5 h-5" /> }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                        {item.icon}
                      </div>
                      <span className="text-gray-400 group-hover:text-white transition-colors font-bold tracking-tight text-lg">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full">
                <img 
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1000" 
                  alt="High tech interface" 
                  className="rounded-[3rem] shadow-2xl border border-white/10 opacity-80 w-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Team Credits */}
          <div className="flex flex-col items-center text-center space-y-12 mb-32">
            <div>
              <h4 className="text-sm font-mono uppercase tracking-[0.4em] text-gray-500 mb-6">Development Consortium</h4>
              <p className="text-5xl font-black text-white mb-4 tracking-tighter">TEAM AIML</p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                 <div className="flex items-center gap-3 px-6 py-3 rounded-full glass border-white/5">
                    <Users className="w-5 h-5 text-brand-blue" />
                    <span className="text-sm font-bold text-gray-400">Collaborative Engineering</span>
                 </div>
                 <div className="flex items-center gap-3 px-6 py-3 rounded-full glass border-white/5">
                    <Boxes className="w-5 h-5 text-brand-purple" />
                    <span className="text-sm font-bold text-gray-400">Enterprise Ready</span>
                 </div>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="group relative px-20 py-10 bg-white text-black font-black text-2xl rounded-[2.5rem] overflow-hidden transition-all shadow-[0_0_100px_rgba(255,255,255,0.05)] hover:shadow-brand-blue/30 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-purple opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center justify-center gap-6 group-hover:text-white transition-colors">
                ENTER THE TWIN
                <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform" />
              </span>
            </motion.button>
            
            <div className="pt-12 border-t border-white/10 w-full flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-gray-600 text-sm font-medium">© 2026 Agentic SupplyTwin Intelligence Systems</p>
              <div className="flex gap-8">
                {["Terms", "Privacy", "Security", "Support"].map(l => (
                   <a key={l} href="#" className="text-xs text-gray-600 hover:text-white transition-colors font-bold uppercase tracking-widest">{l}</a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Decorative side text */}
      <div className="fixed top-1/2 -right-32 -translate-y-1/2 rotate-90 hidden xl:block select-none pointer-events-none z-0">
        <p className="text-[200px] font-black text-white/[0.015] tracking-tighter leading-none">AUTONOMY</p>
      </div>
      <div className="fixed top-1/2 -left-32 -translate-y-1/2 -rotate-90 hidden xl:block select-none pointer-events-none z-0">
        <p className="text-[200px] font-black text-white/[0.015] tracking-tighter leading-none">RESILIENCE</p>
      </div>
    </div>
  );
}

