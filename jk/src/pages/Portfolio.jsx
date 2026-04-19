import { useState } from "react";
import SectionHeader from "../components/SectionHeader";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [ setHoveredProject] = useState(null);

  const projects = [
    {
      title: "Enterprise Web Systems",
      desc: "High-performance business platforms engineered for conversion. We architect digital experiences that turn passive visitors into active revenue streams through psychological UX patterns and sub-second load times.",
      tags: ["React", "Node.js", "AWS", "SEO"],
      category: "Development",
      metric: "300% Avg. Conversion Lift",
      color: "from-blue-500 to-cyan-400"
    },
    {
      title: "Revenue Growth Engines",
      desc: "Precision-targeted acquisition campaigns that dominate market share. Our data-obsessed approach optimizes every rupee spent, delivering measurable ROI through multi-channel attribution and predictive analytics.",
      tags: ["Google Ads", "Meta Ads", "Analytics", "CRO"],
      category: "Marketing",
      metric: "5x Average ROAS",
      color: "from-orange-500 to-amber-400"
    },
    {
      title: "Brand Authority Systems",
      desc: "Strategic content ecosystems that establish market leadership. We craft compelling narratives combined with viral mechanics to build trust at scale and position your brand as the undeniable industry authority.",
      tags: ["Video Production", "Copywriting", "Brand Strategy", "Social"],
      category: "Content",
      metric: "10M+ Organic Reach",
      color: "from-purple-500 to-pink-400"
    },
    {
      title: "Scalable Product Architecture",
      desc: "Battle-tested MVPs and enterprise products built for hyper-growth. From zero to market dominance with bulletproof infrastructure, clean code architecture, and intuitive interfaces that users obsess over.",
      tags: ["MVP Development", "UI/UX Design", "Microservices", "Cloud"],
      category: "Product",
      metric: "99.9% Uptime Delivered",
      color: "from-green-500 to-emerald-400"
    }
  ];

  const filters = ["All", "Development", "Marketing", "Content", "Product"];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const stats = [
    { value: "150+", label: "Projects Delivered" },
    { value: "98%", label: "Client Retention" },
    { value: "50M+", label: "Revenue Generated" },
    { value: "24/7", label: "Support Coverage" }
  ];

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen overflow-hidden">
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Proof of Excellence"
          subtitle="Real results. Real impact. Zero excuses."
        />

        {/* Stats Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 font-medium mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-gray-900 text-white shadow-lg scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 mt-12 md:grid-cols-2">
          {filteredProjects.map((project, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              onMouseEnter={() => setHoveredProject(i)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Gradient Top Border */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`}></div>
              
              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

              <div className="relative p-8">
                {/* Category Badge */}
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gray-100 text-gray-600">
                    {project.category}
                  </span>
                  <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${project.color} text-white text-sm font-bold shadow-lg transform group-hover:scale-110 transition-transform`}>
                    {project.metric}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:${project.color} transition-all duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                  {project.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-sm px-4 py-2 rounded-full bg-gray-50 text-gray-700 font-medium border border-gray-200 group-hover:border-gray-300 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Link */}
                <div className="flex items-center text-gray-900 font-bold group-hover:text-orange-600 transition-colors cursor-pointer">
                  <span>View Case Study</span>
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>

              {/* Bottom Decoration */}
              <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${project.color} opacity-10 rounded-tl-full transform translate-x-16 translate-y-16 group-hover:translate-x-12 group-hover:translate-y-12 transition-transform duration-500`}></div>
            </div>
          ))}
        </div>

        {/* Trust Logos */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-8">Trusted By Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {["TechCorp", "GrowthLabs", "Innovate Inc", "ScaleUp", "NextGen"].map((brand, idx) => (
              <div key={idx} className="text-2xl font-black text-gray-400 hover:text-gray-600 transition-colors cursor-default">
                {brand}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 relative overflow-hidden rounded-3xl bg-gray-900 text-white p-12 md:p-16 text-center">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>

          <div className="relative">
            <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
              Ready to Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Elite?</span>
            </h3>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Stop settling for mediocre results. Your competitors aren't waiting, and neither should you. Let's build something that dominates your market.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="group inline-flex items-center justify-center bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 font-bold px-10 py-5 rounded-full shadow-2xl hover:shadow-orange-500/25 hover:scale-105 transition-all duration-300"
              >
                <span>Start Your Project</span>
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-10 py-5 rounded-full border-2 border-white/30 text-white font-bold hover:bg-white/10 hover:border-white/50 transition-all duration-300"
              >
                Schedule Strategy Call
              </a>
            </div>

            <p className="mt-8 text-sm text-gray-500">
              ⚡ Average project kickoff within 48 hours • 100% satisfaction guarantee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}