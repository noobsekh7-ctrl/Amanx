import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail, Play, CheckCircle2, Cpu, Sparkles, Workflow, Code, Zap, Layers, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [simulationState, setSimulationState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [activeStep, setActiveStep] = useState<number>(0);
  const [pulseCount, setPulseCount] = useState<number>(0);

  const steps = [
    { label: 'React Frontend', desc: 'UI trigger & user state captured', node: 'react' },
    { label: 'Node.js Backend', desc: 'Secure REST API & auth pipeline', node: 'node' },
    { label: 'n8n Automation', desc: 'Autonomous event router & orchestration', node: 'n8n' },
    { label: 'OpenAI Intelligence', desc: 'JSON reasoning, embeddings & scoring', node: 'openai' },
    { label: 'Sync & Notify', desc: 'Database updated & real-time webhook push', node: 'api' },
  ];

  const runSimulation = () => {
    if (simulationState === 'running') return;
    setSimulationState('running');
    setActiveStep(1);

    const timeouts = [
      setTimeout(() => setActiveStep(2), 900),
      setTimeout(() => setActiveStep(3), 1800),
      setTimeout(() => setActiveStep(4), 2700),
      setTimeout(() => setActiveStep(5), 3600),
      setTimeout(() => {
        setSimulationState('completed');
        setPulseCount((prev) => prev + 1);
      }, 4300),
      setTimeout(() => {
        setSimulationState('idle');
        setActiveStep(0);
      }, 7500),
    ];

    return () => timeouts.forEach(clearTimeout);
  };

  // Auto-pulse background indicator periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (simulationState === 'idle') {
        setPulseCount((prev) => prev + 1);
      }
    }, 6000);
    return () => clearInterval(interval);
  }, [simulationState]);

  return (
    <section
      id="top"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-[#F5A623]/8 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-[#2DD4BF]/8 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute -bottom-10 left-10 w-[350px] h-[250px] bg-[#212836]/40 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: 'radial-gradient(#F5A623 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text and CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161B22] border border-[#212836] shadow-inner text-xs sm:text-sm font-mono text-[#9CA3AF]">
              <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse"></span>
              <span className="text-[#F3F4F6] font-medium">{PERSONAL_INFO.name}</span>
              <span className="text-[#6B7280]">/</span>
              <span className="text-[#2DD4BF] font-semibold">{PERSONAL_INFO.title}</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F3F4F6] leading-[1.1]">
                I build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] to-[#FBBF24]">site</span> and the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] to-[#5EEAD4]">system</span> behind it.
              </h1>
              <p className="text-lg sm:text-xl text-[#9CA3AF] max-w-2xl font-normal leading-relaxed pt-2">
                Crafting performant, intuitive web applications and connecting them with autonomous AI workflows using <span className="text-[#F3F4F6] font-medium">n8n</span>, <span className="text-[#F3F4F6] font-medium">Node.js</span>, and the <span className="text-[#F3F4F6] font-medium">OpenAI API</span> to automate operations end-to-end.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                id="hero-cta-projects"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-[#0E1116] bg-gradient-to-r from-[#F5A623] to-[#FBBF24] hover:from-[#d98d13] hover:to-[#F5A623] rounded-xl shadow-lg shadow-[#F5A623]/20 hover:shadow-xl hover:shadow-[#F5A623]/30 transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                id="hero-cta-contact"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-medium text-[#F3F4F6] bg-[#161B22] hover:bg-[#1F2633] border border-[#2D3748] hover:border-[#F5A623]/40 rounded-xl transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <Mail className="w-4 h-4 text-[#F5A623]" />
                <span>Get in touch</span>
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#212836] max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#F5A623]">4+</div>
                <div className="text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">Years Dev Exp</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#2DD4BF]">20+</div>
                <div className="text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">Workflows Built</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#F3F4F6]">100%</div>
                <div className="text-xs font-mono text-[#9CA3AF] uppercase tracking-wider">Delivery Rate</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Node-Graph / Workflow Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-gradient-to-b from-[#161B22] to-[#12161F] border border-[#212836] p-5 sm:p-6 shadow-2xl overflow-hidden group">
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#212836]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#EF4444]/80"></span>
                    <span className="w-3 h-3 rounded-full bg-[#F59E0B]/80"></span>
                    <span className="w-3 h-3 rounded-full bg-[#10B981]/80"></span>
                  </div>
                  <span className="text-xs font-mono text-[#9CA3AF] ml-2">architecture.flow.json</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0E1116] border border-[#212836] text-[11px] font-mono text-[#2DD4BF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-ping"></span>
                  <span>LIVE SYSTEM</span>
                </div>
              </div>

              {/* Connected Visual Node Graph */}
              <div className="relative py-4 px-2 min-h-[300px] flex flex-col justify-between">
                {/* SVG Connecting Paths */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none z-0"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(245, 166, 35, 0.2))' }}
                >
                  {/* React -> Node */}
                  <path
                    d="M 80,45 L 80,105"
                    stroke="#2D3748"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {/* Node -> n8n */}
                  <path
                    d="M 80,135 L 200,185"
                    stroke={activeStep >= 2 ? '#F5A623' : '#2D3748'}
                    strokeWidth="2"
                    className={activeStep >= 2 ? 'transition-colors duration-300' : ''}
                  />
                  {/* n8n -> OpenAI */}
                  <path
                    d="M 230,205 L 310,135"
                    stroke={activeStep >= 3 ? '#2DD4BF' : '#2D3748'}
                    strokeWidth="2"
                    className={activeStep >= 3 ? 'transition-colors duration-300' : ''}
                  />
                  {/* OpenAI -> API / DB */}
                  <path
                    d="M 310,105 L 310,45"
                    stroke={activeStep >= 4 ? '#F5A623' : '#2D3748'}
                    strokeWidth="2"
                    className={activeStep >= 4 ? 'transition-colors duration-300' : ''}
                  />
                  {/* Direct API Loopback */}
                  <path
                    d="M 280,30 L 110,30"
                    stroke={activeStep >= 5 ? '#2DD4BF' : '#1F2633'}
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                </svg>

                {/* Node 1: React UI (Top-Left) */}
                <div className="relative z-10 flex items-center justify-between mb-4">
                  <div
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
                      activeStep === 1
                        ? 'bg-[#F5A623]/20 border-[#F5A623] shadow-lg shadow-[#F5A623]/20 scale-105'
                        : 'bg-[#161B22] border-[#2D3748] hover:border-[#6B7280]'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#0E1116] border border-[#212836] flex items-center justify-center text-[#61DAFB]">
                      <Code className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-[#F3F4F6]">React</div>
                      <div className="text-[10px] font-mono text-[#9CA3AF]">Frontend App</div>
                    </div>
                  </div>

                  {/* Node 5: API / DB Sync (Top-Right) */}
                  <div
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
                      activeStep === 5 || simulationState === 'completed'
                        ? 'bg-[#2DD4BF]/20 border-[#2DD4BF] shadow-lg shadow-[#2DD4BF]/20 scale-105'
                        : 'bg-[#161B22] border-[#2D3748]'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#0E1116] border border-[#212836] flex items-center justify-center text-[#2DD4BF]">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-[#F3F4F6]">API / DB</div>
                      <div className="text-[10px] font-mono text-[#9CA3AF]">Sync & Notify</div>
                    </div>
                  </div>
                </div>

                {/* Node 2: Node.js (Mid-Left) & Node 4: OpenAI (Mid-Right) */}
                <div className="relative z-10 flex items-center justify-between mb-4">
                  <div
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
                      activeStep === 2
                        ? 'bg-[#22C55E]/20 border-[#22C55E] shadow-lg shadow-[#22C55E]/20 scale-105'
                        : 'bg-[#161B22] border-[#2D3748]'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#0E1116] border border-[#212836] flex items-center justify-center text-[#22C55E]">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-[#F3F4F6]">Node.js</div>
                      <div className="text-[10px] font-mono text-[#9CA3AF]">Express API</div>
                    </div>
                  </div>

                  <div
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
                      activeStep === 4
                        ? 'bg-[#10A37F]/20 border-[#10A37F] shadow-lg shadow-[#10A37F]/20 scale-105'
                        : 'bg-[#161B22] border-[#2D3748]'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#0E1116] border border-[#212836] flex items-center justify-center text-[#10A37F]">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-[#F3F4F6]">OpenAI</div>
                      <div className="text-[10px] font-mono text-[#9CA3AF]">LLM & Logic</div>
                    </div>
                  </div>
                </div>

                {/* Center / Bottom Hub: n8n Workflow Engine */}
                <div className="relative z-10 flex justify-center mt-2">
                  <div
                    className={`flex items-center gap-3 px-5 py-3.5 rounded-xl border transition-all duration-300 ${
                      activeStep === 3
                        ? 'bg-[#EA580C]/25 border-[#EA580C] shadow-xl shadow-[#EA580C]/30 scale-110'
                        : 'bg-[#161B22] border-[#F5A623]/40'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#EA580C]/20 border border-[#EA580C]/50 flex items-center justify-center text-[#EA580C]">
                      <Workflow className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <div className="text-sm font-mono font-bold text-[#F3F4F6] flex items-center gap-1.5">
                        <span>n8n Engine</span>
                        <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-ping"></span>
                      </div>
                      <div className="text-[11px] font-mono text-[#9CA3AF]">Autonomous Orchestrator</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status / Log Console */}
              <div className="mt-5 pt-4 border-t border-[#212836] flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#9CA3AF] flex items-center gap-1.5">
                    <span className="text-[#F5A623]">❯</span>
                    {simulationState === 'running'
                      ? steps[activeStep - 1]?.desc || 'Executing nodes...'
                      : simulationState === 'completed'
                      ? 'Workflow finished with 0 errors (100% synced)'
                      : 'Workflow ready for trigger event'}
                  </span>
                  <span className="text-[#6B7280]">
                    {simulationState === 'running' ? `${activeStep}/5` : 'Status: OK'}
                  </span>
                </div>

                {/* Simulation Trigger Button */}
                <button
                  type="button"
                  id="btn-simulate-workflow"
                  onClick={runSimulation}
                  disabled={simulationState === 'running'}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all duration-200 ${
                    simulationState === 'running'
                      ? 'bg-[#212836] text-[#9CA3AF] cursor-not-allowed'
                      : 'bg-[#161B22] hover:bg-[#212836] text-[#F5A623] hover:text-white border border-[#F5A623]/30 hover:border-[#F5A623]'
                  }`}
                >
                  {simulationState === 'running' ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#F5A623]" />
                      <span>Simulating Data Packet Flow ({activeStep}/5)...</span>
                    </>
                  ) : simulationState === 'completed' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#2DD4BF]" />
                      <span>Payload Processed Successfully! Run Again</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Click to Test Live Automation Flow</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
