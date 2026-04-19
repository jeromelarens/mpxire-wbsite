import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  MessageSquare,
  Users,
  Mail,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Activity,
  Zap,
} from "lucide-react";
import AdminSidebar from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";
import API_BASE_URL from "../config/api";

// Custom Tooltip for Charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-2xl">
        <p className="text-slate-400 text-sm mb-1">{label}</p>
        <p className="text-2xl font-bold text-white">
          {payload[0].value}
          <span className="text-sm font-normal text-slate-500 ml-1">count</span>
        </p>
      </div>
    );
  }
  return null;
};

// Stat Card Component
function StatCard({ title, value, subtitle, icon: IconComponent, trend, trendUp, color }) {
  const colors = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    emerald: "from-emerald-500 to-emerald-600",
    orange: "from-orange-500 to-orange-600",
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all duration-300 group">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colors[color]} shadow-lg`}>
          {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${trendUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
            {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>
      <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
      <p className="text-slate-500 text-xs">{subtitle}</p>
    </div>
  );
}

// Chart Card Component
function ChartCard({ title, data, color, icon: IconComponent }) {
  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-800 rounded-lg">
            {IconComponent && <IconComponent className="w-5 h-5 text-slate-400" />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="text-xs text-slate-500">Daily activity overview</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-medium text-emerald-400">Live</span>
        </div>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${title.replace(/\s+/g, '-')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#475569"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#475569"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: '5 5' }} />
            <Area
              type="monotone"
              dataKey="count"
              stroke={color}
              strokeWidth={3}
              fill={`url(#gradient-${title.replace(/\s+/g, '-')})`}
              dot={{ fill: color, strokeWidth: 2, stroke: '#0f172a', r: 4 }}
              activeDot={{ r: 6, fill: color, stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// Group data by date
function groupByDate(items) {
  const map = {};
  items.forEach((i) => {
    const d = new Date(i.createdAt || i.visitedAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    map[d] = (map[d] || 0) + 1;
  });

  return Object.keys(map).map((d) => ({
    date: d,
    count: map[d],
  }));
}

// Count today
function todayCount(items) {
  const today = new Date().toLocaleDateString();
  return items.filter(
    (i) => new Date(i.createdAt || i.visitedAt).toLocaleDateString() === today
  ).length;
}

export default function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [messages, setMessages] = useState([]);
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      fetch(`${API_BASE_URL}/admin/messages`, { headers }).then((res) => res.json()),
      fetch(`${API_BASE_URL}/admin/visitors`, { headers }).then((res) => res.json()),
    ])
      .then(([messagesData, visitorsData]) => {
        setMessages(messagesData);
        setVisitors(visitorsData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, [token]);

  const totalMessages = messages.length;
  const totalVisitors = visitors.length;
  const todayMessages = todayCount(messages);
  const todayVisitors = todayCount(visitors);

  const messageChart = groupByDate(messages);
  const visitorChart = groupByDate(visitors);

  const mockMessageData = [
    { date: "Jan 1", count: 4 },
    { date: "Jan 2", count: 7 },
    { date: "Jan 3", count: 12 },
    { date: "Jan 4", count: 8 },
    { date: "Jan 5", count: 15 },
    { date: "Jan 6", count: 18 },
    { date: "Jan 7", count: 24 },
  ];

  const mockVisitorData = [
    { date: "Jan 1", count: 45 },
    { date: "Jan 2", count: 52 },
    { date: "Jan 3", count: 38 },
    { date: "Jan 4", count: 65 },
    { date: "Jan 5", count: 78 },
    { date: "Jan 6", count: 92 },
    { date: "Jan 7", count: 108 },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950">
      <AdminSidebar />

      <div className="ml-72 flex-1 flex flex-col">
        <AdminTopbar user={user} />

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
            <p className="text-slate-400">Monitor your platform performance and user engagement</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Messages"
              value={loading ? "..." : totalMessages}
              subtitle="All time messages received"
              icon={MessageSquare}
              color="blue"
              trend="+12%"
              trendUp={true}
            />
            <StatCard
              title="Total Visitors"
              value={loading ? "..." : totalVisitors}
              subtitle="Unique platform visits"
              icon={Users}
              color="purple"
              trend="+8%"
              trendUp={true}
            />
            <StatCard
              title="Today's Messages"
              value={loading ? "..." : todayMessages}
              subtitle="Messages received today"
              icon={Mail}
              color="emerald"
              trend={todayMessages > 5 ? "+24%" : "-5%"}
              trendUp={todayMessages > 5}
            />
            <StatCard
              title="Today's Visitors"
              value={loading ? "..." : todayVisitors}
              subtitle="Active users today"
              icon={Eye}
              color="orange"
              trend="+18%"
              trendUp={true}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ChartCard
              title="Message Analytics"
              data={messageChart.length > 0 ? messageChart : mockMessageData}
              color="#3b82f6"
              icon={BarChart3}
            />
            <ChartCard
              title="Visitor Traffic"
              data={visitorChart.length > 0 ? visitorChart : mockVisitorData}
              color="#8b5cf6"
              icon={Activity}
            />
          </div>

          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 rounded-lg">
                  <Zap className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Recent Activity</h3>
                  <p className="text-xs text-slate-500">Latest platform interactions</p>
                </div>
              </div>
              <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {messages.slice(0, 3).map((msg, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{msg.name || "Anonymous"}</p>
                    <p className="text-slate-400 text-sm truncate">{msg.message || "No message content"}</p>
                  </div>
                  <span className="text-xs text-slate-500">
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
              {messages.length === 0 && !loading && (
                <div className="text-center py-8 text-slate-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p>No recent messages</p>
                </div>
              )}
            </div>
          </div>

          <Outlet />
        </main>
      </div>
    </div>
  );
}