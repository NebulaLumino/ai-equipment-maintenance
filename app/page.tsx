"use client";
import { useState } from "react";

export default function EquipmentMaintenancePage() {
  const [equipment, setEquipment] = useState("");
  const [usageHours, setUsageHours] = useState("");
  const [environment, setEnvironment] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!equipment.trim()) { setError("Please describe the equipment."); return; }
    setError(""); setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert manufacturing equipment maintenance engineer. Generate a comprehensive preventive maintenance schedule and maintenance plan for:

Equipment: ${equipment}
Estimated Usage Hours per Week: ${usageHours || "Not specified"}
Operating Environment: ${environment || "Standard manufacturing floor"}

Include:
1. Equipment identification summary (type, criticality rating, MTBF estimate)
2. Daily inspection checklist (5-10 items)
3. Weekly maintenance tasks
4. Monthly / quarterly preventive maintenance tasks
5. Annual / biannual major service tasks
6. lubrication schedule with lubricant types and intervals
7. Parts replacement timeline (filters, belts, seals, etc.)
8. Calibration schedule if applicable
9. Spare parts inventory recommendations
10. Common failure modes and early warning signs
11. Total estimated maintenance cost per year
12. TPM (Total Productive Maintenance) implementation notes
13. OSHA / safety compliance checklist items

Format as markdown with tables for the schedule, checklists as bullet lists, and highlighted critical items.`,
        }),
      });
      const data = await res.json();
      if (data.output) setOutput(data.output);
      else setError(data.error || "Generation failed.");
    } catch { setError("Network error."); } finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">🔧 Equipment Maintenance Schedule Generator</h1>
        <p className="text-gray-400 text-lg mb-10">Generate comprehensive preventive maintenance schedules for manufacturing equipment powered by AI.</p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Equipment Description</label>
              <textarea className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none" rows={3} placeholder="e.g. CNC machining center, 5-axis VMC, injection molding press, industrial compressor..." value={equipment} onChange={e => setEquipment(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Usage Hours per Week</label>
              <input type="text" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="e.g. 40 hrs/week (1-shift), 80 hrs/week (2-shift)..." value={usageHours} onChange={e => setUsageHours(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Operating Environment</label>
              <input type="text" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="e.g. Climate-controlled fab, dusty welding bay, outdoor installation..." value={environment} onChange={e => setEnvironment(e.target.value)} />
            </div>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
            <button onClick={generate} disabled={loading} className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 transition-all disabled:opacity-50 shadow-lg shadow-purple-500/20">
              {loading ? "Generating Schedule..." : "Generate Maintenance Schedule"}
            </button>
          </div>
          <div>
            {loading && <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-8 text-center"><div className="text-purple-400 text-4xl mb-4 animate-spin">⚙️</div><p className="text-gray-400">Building maintenance schedule...</p></div>}
            {!loading && !output && <div className="bg-gray-800/20 border border-gray-800 rounded-xl p-8 text-center"><div className="text-gray-600 text-5xl mb-4">🔩</div><p className="text-gray-500 text-sm">Your maintenance schedule will appear here</p></div>}
            {output && <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 overflow-auto max-h-[600px]"><div className="prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: output }} /></div>}
          </div>
        </div>
      </div>
    </main>
  );
}
