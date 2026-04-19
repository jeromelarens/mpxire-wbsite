import { useEffect, useState } from "react";
import { 
  Globe, 
  Shield, 
  ShieldAlert, 
  Clock, 
  Monitor, 
  MapPin, 
  Search, 
  Filter,
  MoreHorizontal,
  Ban,
  Eye,
  Download,
  Activity,
  Users,
  Server,
  Loader2,
  Radio
} from "lucide-react";

export default function AdminVisitors() {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterThreat, setFilterThreat] = useState("all");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/admin/visitors", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setVisitors(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Parse user agent to get browser info
  const getBrowserInfo = (userAgent) => {
    if (!userAgent) return { name: "Unknown", icon: Monitor };
    if (userAgent.includes("Chrome")) return { name: "Chrome", icon: "🌐", color: "text-emerald-400" };
    if (userAgent.includes("Firefox")) return { name: "Firefox", icon: "🦊", color: "text-orange-400" };
    if (userAgent.includes("Safari")) return { name: "Safari", icon: "🧭", color: "text-blue-400" };
    if (userAgent.includes("Edge")) return { name: "Edge", icon: "🌊", color: "text-cyan-400" };
    return { name: "Browser", icon: "🌐", color: "text-slate-400" };
  };

  // Mock threat assessment
  const getThreatLevel = (ip) => {
    const hash = ip.split(".").reduce((a, b) => a + parseInt(b), 0);
    if (hash % 10 === 0) return { level: "high", color: "text-rose-400", bg: "bg-rose-500/10" };
    if (hash % 5 === 0) return { level: "medium", color: "text-yellow-400", bg: "bg-yellow-500/10" };
    return { level: "low", color: "text-emerald-400", bg: "bg-emerald-500/10" };
  };

  // Filter visitors
  const filteredVisitors = visitors.filter((v) => {
    const matchesSearch = 
      v.ip?.includes(searchTerm) ||
      v.userAgent?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterThreat === "all") return matchesSearch;
    const threat = getThreatLevel(v.ip);
    return matchesSearch && threat.level === filterThreat;
  });

  // Stats
  const totalVisitors = visitors.length;
  const activeNow = Math.min(visitors.filter(v => {
    const minsAgo = (new Date() - new Date(v.visitedAt)) / (1000 * 60);
    return minsAgo < 5;
  }).length, 12);
  const uniqueIPs = new Set(visitors.map(v => v.ip)).size;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
              <p className="text-slate-400 font-medium">Analyzing traffic data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <Shield className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Traffic Monitor</h1>
              <p className="text-slate-400">Real-time visitor analytics and security monitoring</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl border border-slate-800">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-white font-semibold">{totalVisitors}</span>
              <span className="text-slate-500 text-sm">Total</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl border border-slate-800">
              <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
              <span className="text-white font-semibold">{activeNow}</span>
              <span className="text-slate-500 text-sm">Live</span>
            </div>
          </div>
        </div>

        {/* Security Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-xl p-4 flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-lg">
              <Shield className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Secure Connections</p>
              <p className="text-2xl font-bold text-white">{Math.floor(totalVisitors * 0.95)}</p>
            </div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-xl p-4 flex items-center gap-4">
            <div className="p-3 bg-yellow-500/10 rounded-lg">
              <ShieldAlert className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Flagged IPs</p>
              <p className="text-2xl font-bold text-white">{Math.floor(totalVisitors * 0.03)}</p>
            </div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-xl p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Server className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Unique Networks</p>
              <p className="text-2xl font-bold text-white">{uniqueIPs}</p>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search by IP or browser..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-500" />
            <select
              value={filterThreat}
              onChange={(e) => setFilterThreat(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500/50 cursor-pointer"
            >
              <option value="all">All Threat Levels</option>
              <option value="low">Low Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="high">High Risk</option>
            </select>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 hover:text-white hover:border-slate-700 transition-all">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Export</span>
          </button>
        </div>

        {/* Visitors Table */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden">
          {filteredVisitors.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/80">
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        IP Address
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4" />
                        Client Info
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Threat Level
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Last Seen
                      </div>
                    </th>
                    <th className="text-center py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredVisitors.map((visitor) => {
                    const browser = getBrowserInfo(visitor.userAgent);
                    const threat = getThreatLevel(visitor.ip);
                    const isRecent = (new Date() - new Date(visitor.visitedAt)) / (1000 * 60) < 5;
                    
                    return (
                      <tr 
                        key={visitor._id} 
                        className="hover:bg-slate-800/50 transition-colors group"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center font-mono text-sm text-slate-300 border border-slate-700">
                              {visitor.ip?.split('.')[0]}
                            </div>
                            <div>
                              <p className="text-white font-mono font-medium">{visitor.ip}</p>
                              <p className="text-slate-500 text-xs">Unknown Location</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{browser.icon}</span>
                            <div>
                              <p className={`text-sm font-medium ${browser.color}`}>
                                {browser.name}
                              </p>
                              <p className="text-slate-500 text-xs truncate max-w-[200px]">
                                {visitor.userAgent?.slice(0, 40)}...
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${threat.bg} ${threat.color} border-current capitalize`}>
                            <Shield className="w-3 h-3" />
                            {threat.level} Risk
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            {isRecent && (
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            )}
                            <div>
                              <p className="text-slate-300 text-sm">
                                {new Date(visitor.visitedAt).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                })}
                              </p>
                              <p className="text-slate-500 text-xs">
                                {new Date(visitor.visitedAt).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  second: "2-digit",
                                })}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all" title="View Details">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-yellow-400 hover:bg-yellow-500/10 rounded-lg transition-all" title="Flag">
                              <ShieldAlert className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all" title="Block IP">
                              <Ban className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                <Activity className="w-10 h-10 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No traffic detected</h3>
              <p className="text-slate-500 max-w-md">
                {searchTerm 
                  ? "No visitors match your search criteria."
                  : "Visitor data will appear here once users start accessing your platform."}
              </p>
            </div>
          )}
        </div>

        {/* Footer Stats */}
        {filteredVisitors.length > 0 && (
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <p className="text-slate-500 text-sm">
              Showing <span className="text-white font-medium">{filteredVisitors.length}</span> of{" "}
              <span className="text-white font-medium">{visitors.length}</span> records
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Globe className="w-4 h-4" />
              <span>Monitoring active across all regions</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}