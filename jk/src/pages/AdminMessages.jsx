import { useEffect, useState } from "react";
import { 
  Search, 
  Filter, 
  Mail, 
  Calendar, 
  User, 
  MessageSquare, 
  MoreHorizontal, 
  Trash2, 
  Eye,
  CheckCircle2,
  Clock,
  Loader2,
  Inbox
} from "lucide-react";

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/admin/messages", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setMessages(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter messages based on search and status
  const filteredMessages = messages.filter((msg) => {
    const matchesSearch = 
      msg.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterStatus === "all") return matchesSearch;
    if (filterStatus === "recent") {
      const msgDate = new Date(msg.createdAt);
      const hoursAgo = (new Date() - msgDate) / (1000 * 60 * 60);
      return matchesSearch && hoursAgo < 24;
    }
    return matchesSearch;
  });

  // Stats
  const totalMessages = messages.length;
  const unreadMessages = messages.filter(m => {
    const hoursAgo = (new Date() - new Date(m.createdAt)) / (1000 * 60 * 60);
    return hoursAgo < 24;
  }).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
              <p className="text-slate-400 font-medium">Loading messages...</p>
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
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Contact Messages</h1>
            <p className="text-slate-400">Manage and respond to customer inquiries</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl border border-slate-800">
              <Mail className="w-5 h-5 text-blue-400" />
              <span className="text-white font-semibold">{totalMessages}</span>
              <span className="text-slate-500 text-sm">Total</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl border border-slate-800">
              <Clock className="w-5 h-5 text-emerald-400" />
              <span className="text-white font-semibold">{unreadMessages}</span>
              <span className="text-slate-500 text-sm">New</span>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search by name, email, or message..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 cursor-pointer"
            >
              <option value="all">All Messages</option>
              <option value="recent">Last 24 Hours</option>
            </select>
          </div>
        </div>

        {/* Messages Table */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden">
          {filteredMessages.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/80">
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Sender
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Contact
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Message
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Received
                      </div>
                    </th>
                    <th className="text-center py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredMessages.map((msg) => {
                    const isRecent = (new Date() - new Date(msg.createdAt)) / (1000 * 60 * 60) < 24;
                    
                    return (
                      <tr 
                        key={msg._id} 
                        className="hover:bg-slate-800/50 transition-colors group"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                              {msg.name?.charAt(0).toUpperCase() || "?"}
                            </div>
                            <div>
                              <p className="text-white font-medium">{msg.name || "Anonymous"}</p>
                              {isRecent && (
                                <span className="inline-flex items-center gap-1 text-xs text-emerald-400 mt-0.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                  New
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <a 
                            href={`mailto:${msg.email}`}
                            className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
                          >
                            {msg.email}
                          </a>
                        </td>
                        <td className="py-4 px-6">
                          <p className="text-slate-300 text-sm line-clamp-2 max-w-xs">
                            {msg.message}
                          </p>
                        </td>
                        <td className="py-4 px-6">
                          <div className="text-slate-400 text-sm">
                            {new Date(msg.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </div>
                          <div className="text-slate-500 text-xs mt-0.5">
                            {new Date(msg.createdAt).toLocaleTimeString("en-US", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all">
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all">
                              <Trash2 className="w-4 h-4" />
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
                <Inbox className="w-10 h-10 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No messages found</h3>
              <p className="text-slate-500 max-w-md">
                {searchTerm 
                  ? "No messages match your search criteria. Try adjusting your filters."
                  : "Your inbox is empty. New messages will appear here when customers reach out."}
              </p>
            </div>
          )}
        </div>

        {/* Pagination (Visual Only) */}
        {filteredMessages.length > 0 && (
          <div className="flex items-center justify-between pt-4">
            <p className="text-slate-500 text-sm">
              Showing <span className="text-white font-medium">{filteredMessages.length}</span> of{" "}
              <span className="text-white font-medium">{messages.length}</span> messages
            </p>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white hover:border-slate-700 transition-all text-sm">
                Previous
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm font-medium">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}