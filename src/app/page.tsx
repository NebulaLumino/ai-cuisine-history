"use client";
import { useState } from "react";

function Page() {
  const [cuisine, setCuisine] = useState("");
  const [era, setEra] = useState("Any");
  const [region, setRegion] = useState("Any");
  const accent = "indigo";
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!cuisine.trim()) { setError("Please enter a cuisine to explore."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cuisine, era, region }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 bg-gradient-to-r from-${accent}-400 to-${accent}-600 bg-clip-text text-transparent`}>AI Cuisine History Explorer</h1>
        <p className="text-gray-400 text-sm">Discover the rich history, origins, and evolution of world cuisines</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Explore Cuisine History</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Cuisine *</label>
            <input value={cuisine} onChange={e => setCuisine(e.target.value)} placeholder="e.g., French cuisine, Sichuan, Aztec, Ottoman, Roman" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Historical Era</label>
            <select value={era} onChange={e => setEra(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-indigo-500">
              <option>Any</option><option>Ancient (pre-500 AD)</option><option>Medieval (500-1500)</option><option>Renaissance (1400-1600)</option><option>Early Modern (1500-1800)</option><option>19th Century</option><option>Modern (20th Century)</option><option>Contemporary</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Region</label>
            <select value={region} onChange={e => setRegion(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-indigo-500">
              <option>Any</option><option>Europe</option><option>Asia</option><option>Middle East</option><option>Africa</option><option>North America</option><option>South America</option><option>Oceania</option>
            </select>
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={`px-8 py-3 rounded-lg font-semibold text-white ${loading ? 'bg-indigo-700 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 transition-all'}`}>
          {loading ? "Researching..." : "Explore Cuisine History"}
        </button>
      </div>
      {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Cuisine History</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
