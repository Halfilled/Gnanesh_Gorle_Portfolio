import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, Terminal, Zap, RefreshCw } from 'lucide-react';

export const SecurityAnalystMockup: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [activeAnalysis, setActiveAnalysis] = useState<'url' | 'bruteforce'>('url');

  const triggerScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 800);
  };

  return (
    <div className="w-full bg-[#101010] rounded-2xl border border-[#E6D5BD]/20 p-4 text-[#E6D5BD] shadow-xl overflow-hidden text-xs">
      
      {/* Top Threat Intel Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#D5360C] text-[#E6D5BD] flex items-center justify-center font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-[#E6D5BD] tracking-tight font-serif text-sm">AI Security Triage Engine</span>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-[#D5360C] font-bold border border-white/15">
            Gemini AI Active
          </span>
        </div>

        <button
          onClick={triggerScan}
          disabled={isScanning}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/10 hover:bg-[#D5360C] text-[#E6D5BD] hover:text-[#E6D5BD] transition-all border border-white/15 font-medium shadow-sm"
        >
          <RefreshCw className={`w-3 h-3 ${isScanning ? 'animate-spin' : ''}`} />
          <span className="text-[10px] font-mono">{isScanning ? 'Auditing...' : 'Run Scan'}</span>
        </button>
      </div>

      {/* Target Selector */}
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setActiveAnalysis('url')}
          className={`px-3 py-1 rounded-lg font-mono text-[10px] transition-colors ${
            activeAnalysis === 'url' ? 'bg-[#D5360C] text-[#E6D5BD] font-bold' : 'bg-white/10 text-[#E6D5BD]/70'
          }`}
        >
          Payload: Phishing / Malicious URL
        </button>
        <button
          onClick={() => setActiveAnalysis('bruteforce')}
          className={`px-3 py-1 rounded-lg font-mono text-[10px] transition-colors ${
            activeAnalysis === 'bruteforce' ? 'bg-[#D5360C] text-[#E6D5BD] font-bold' : 'bg-white/10 text-[#E6D5BD]/70'
          }`}
        >
          Auth: Brute-Force Spike Log
        </button>
      </div>

      {/* Threat Gauge & Triage Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-3">
        
        {/* Risk Score Widget in Warm Ivory (Col 5) */}
        <div className="sm:col-span-5 p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between shadow-sm">
          <div className="text-[10px] font-mono text-[#E6D5BD]/60 uppercase font-semibold">
            Calculated Risk Matrix
          </div>
          
          <div className="my-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold font-mono text-[#D5360C]">
              {activeAnalysis === 'url' ? '88' : '74'}
            </span>
            <span className="text-xs text-[#E6D5BD]/60 font-mono font-bold">/ 100 [HIGH]</span>
          </div>

          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mb-2">
            <div 
              className="bg-[#D5360C] h-full transition-all duration-500" 
              style={{ width: activeAnalysis === 'url' ? '88%' : '74%' }} 
            />
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-[#D5360C] font-mono font-bold">
            <AlertTriangle className="w-3 h-3" />
            <span>Entropy anomaly flagged</span>
          </div>
        </div>

        {/* Gemini AI Remediation Summary (Col 7) */}
        <div className="sm:col-span-7 p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-[#D5360C] font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#D5360C]" />
              Gemini AI Mitigation Playbook
            </span>
            <span className="text-[9px] text-[#E6D5BD]/60 font-semibold">Flask REST Hook</span>
          </div>

          {activeAnalysis === 'url' ? (
            <div className="space-y-1 text-[11px] text-[#E6D5BD]/90">
              <p className="font-mono text-[#E6D5BD] bg-white/10 p-1.5 rounded border border-white/10 truncate font-medium">
                Target: http://auth-login.anits-secure.xyz/portal/verify
              </p>
              <p className="text-[10px] text-[#E6D5BD]/70 leading-relaxed">
                <strong className="text-[#E6D5BD]">Analysis:</strong> Homograph domain attack imitating internal portal. Lexical entropy index is 4.82 (high threshold).
              </p>
              <div className="text-[10px] text-[#D5360C] font-mono pt-1 font-bold">
                Action: Block IP subnet &amp; invalidate active session tokens.
              </div>
            </div>
          ) : (
            <div className="space-y-1 text-[11px] text-[#E6D5BD]/90">
              <p className="font-mono text-[#E6D5BD] bg-white/10 p-1.5 rounded border border-white/10 truncate font-medium">
                Anomaly: 48 failed POST /api/login from 182.72.x.x
              </p>
              <p className="text-[10px] text-[#E6D5BD]/70 leading-relaxed">
                <strong className="text-[#E6D5BD]">Analysis:</strong> Dictionary attack detected against student registration IDs. Threshold violated (30 req/min).
              </p>
              <div className="text-[10px] text-[#D5360C] font-mono pt-1 font-bold">
                Action: Enforce CAPTCHA step &amp; throttle via Redis token bucket.
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Terminal Log Stream in Soft Black */}
      <div className="p-2.5 rounded-xl bg-black border border-white/10 text-[#E6D5BD] font-mono text-[10px] space-y-1 shadow-inner">
        <div className="flex items-center gap-1.5 text-[#E6D5BD]">
          <Terminal className="w-3 h-3 text-[#D5360C]" />
          <span>[SYSTEM AUDIT LOG &bull; FLASK BACKEND]</span>
        </div>
        <p className="truncate text-[#E6D5BD]/80">&gt; Ingesting network payload headers... OK</p>
        <p className="truncate text-[#D5360C]">&gt; Gemini AI inference complete: 3 heuristic rules matched</p>
      </div>

      {/* Footer Simulation Warning */}
      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-[#E6D5BD]/60 font-mono">
        <span>Flask &bull; Gemini API &bull; Python Engine</span>
        <span className="text-[#D5360C] font-semibold">&bull; Conceptual Mockup</span>
      </div>
    </div>
  );
};
